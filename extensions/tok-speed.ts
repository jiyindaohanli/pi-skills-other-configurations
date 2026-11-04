/**
 * Token Speed Extension — 输出速度（tok/s）状态栏指示
 *
 * pi 1.5.0 内核不显示生成速度，本扩展在底部状态栏实时显示：
 *
 *   ⚡ 42.3 tok/s · 1,204 tok · 28.4s
 *
 * 计算方式：
 *   - 流式期间优先用 provider 回传的 partial.usage.output（最准），
 *     拿不到时回退到字符估算（CJK 按 1 字符≈1 token，其余按 4 字符≈1 token）。
 *   - 生成结束后（message_end）改用 usage.output / 实际耗时，得到最终值。
 *
 * 环境变量：
 *   PI_TPS=0       关闭本扩展的状态栏显示
 *   PI_TPS_QUIET=1 结束后只保留最终值，中途不刷新（减少 TUI 重绘）
 */

import type { ExtensionAPI, ExtensionContext } from "@earendil-works/pi-coding-agent";

const ENABLED = process.env.PI_TPS !== "0";
const QUIET = process.env.PI_TPS_QUIET === "1";
const KEY = "tok-speed";
const LIVE_REFRESH_MS = 120;

type Run = {
	start: number;
	chars: number;
	cjk: number;
	liveTokens: number;
	lastPush: number;
};

let run: Run | null = null;

function isCjk(code: number): boolean {
	return (
		(code >= 0x4e00 && code <= 0x9fff) || // CJK 统一表意
		(code >= 0x3400 && code <= 0x4dbf) || // 扩展 A
		(code >= 0x3040 && code <= 0x30ff) || // 日文假名
		(code >= 0xac00 && code <= 0xd7af) || // 韩文
		(code >= 0xf900 && code <= 0xfaff) || // 兼容表意
		(code >= 0x3000 && code <= 0x303f) // CJK 标点
	);
}

function addChars(delta: string): void {
	if (!run || !delta) return;
	run.chars += delta.length;
	for (let i = 0; i < delta.length; i++) {
		if (isCjk(delta.charCodeAt(i))) run.cjk++;
	}
}

/** 字符估算：CJK 约 1 token/字，其他约 1 token/4 字符 */
function estimateTokens(chars: number, cjk: number): number {
	const other = Math.max(0, chars - cjk);
	return Math.round(cjk + other / 4);
}

function fmt(n: number): string {
	if (n >= 10000) return `${(n / 1000).toFixed(1)}k`;
	return n.toLocaleString("en-US");
}

function push(ctx: ExtensionContext, text: string | undefined): void {
	try {
		ctx.ui.setStatus(KEY, text);
	} catch {
		/* 非 TUI 模式（print/json）下没有状态栏 */
	}
}

function liveText(tokens: number, elapsedMs: number): string {
	const secs = elapsedMs / 1000;
	if (tokens <= 0) return `⚡ … · 0 tok`;
	if (secs < 0.25) return `⚡ … · ${fmt(tokens)} tok`;
	const tps = tokens / secs;
	return `⚡ ${tps.toFixed(1)} tok/s · ${fmt(tokens)} tok · ${secs.toFixed(1)}s`;
}

export default function (pi: ExtensionAPI) {
	if (!ENABLED) return;

	pi.on("message_start", async (event, ctx) => {
		if (event.message.role !== "assistant") return;
		run = { start: Date.now(), chars: 0, cjk: 0, liveTokens: 0, lastPush: 0 };
		push(ctx, `⚡ … · 0 tok`);
	});

	pi.on("message_update", async (event, ctx) => {
		if (!run || event.message.role !== "assistant") return;
		const ev = event.assistantMessageEvent;
		if (!ev) return;

		if (ev.type === "text_delta" || ev.type === "thinking_delta" || ev.type === "toolcall_delta") {
			addChars(ev.delta);
		} else if (ev.type !== "start" && ev.type !== "done" && ev.type !== "error") {
			// *_start / *_end：不累加，避免重复计数
		}

		const reported = ev.partial?.usage?.output ?? 0;
		if (reported > run.liveTokens) run.liveTokens = reported;

		if (QUIET) return;
		const now = Date.now();
		if (now - run.lastPush < LIVE_REFRESH_MS) return;
		run.lastPush = now;

		const tokens = run.liveTokens > 0 ? run.liveTokens : estimateTokens(run.chars, run.cjk);
		push(ctx, liveText(tokens, now - run.start));
	});

	pi.on("message_end", async (event, ctx) => {
		if (event.message.role !== "assistant") return;
		const r = run;
		run = null;
		if (!r) return;

		const elapsedMs = Date.now() - r.start;
		const usage = event.message.usage;
		const tokens = usage?.output && usage.output > 0 ? usage.output : estimateTokens(r.chars, r.cjk);

		if (event.message.errorMessage) {
			push(ctx, `⚡ 出错 · ${fmt(tokens)} tok · ${(elapsedMs / 1000).toFixed(1)}s`);
			return;
		}
		push(ctx, `${liveText(tokens, elapsedMs)} ✓`);
	});

	// 会话结束/中断时清掉残留状态，避免遗留上一轮的数字
	pi.on("agent_end", async (_event, ctx) => {
		run = null;
	});
}
