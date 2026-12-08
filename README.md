# pi skills & extensions 同步

本仓库只保存 pi（@earendil-works/pi-coding-agent）的 **skills（技能）** 和 **extensions（扩展）**，以及一份不含密钥的 `settings.example.json`，用于在新电脑上安装 pi 后恢复这两部分。

## 仓库内容

| 路径 | 用途 |
|---|---|
| `skills/` | 全部技能（grilling、coding-principles、go-zero-spec、novel 系列、前端设计系列、ppt-master 等） |
| `extensions/` | 自定义扩展（tok-speed.ts 输出速度、tab-completion-indicator.ts 标签页状态、rtk.ts、confirm-alert.ts.disabled、pi-permission-system 配置） |
| `settings.example.json` | 可安全提交的 settings.json 片段（theme、shellPath、packages 等），**不含**密钥 |

**不包含**：`auth.json`（API key）、`models.json`、`mcp.json` 等敏感或机器相关配置，需要在新机器上单独配置。

**也不在仓库里**：`rtk` 二进制（17MB，装在 `~/.pi/agent/bin/`）和 `billion-context`（npm 包，走 `settings.json` 的 `packages`）。这两个装法与版本见下文 [rtk](#rtktoken-压缩-cli-代理) / [billion-context](#billion-context上下文压缩pi-原生插件) 两节。

## extensions/tok-speed.ts

pi 1.5.0 内核**不显示生成速度**（bundle 里搜不到 `tok/s` / `tokens/s`），该扩展在底部状态栏补上：

```
⚡ 42.3 tok/s · 1,204 tok · 28.4s      生成中实时刷新（120ms 节流）
⚡ 38.7 tok/s · 1,420 tok · 36.7s ✓    生成结束定稿
```

- 优先使用 provider 回传的 `usage.output` 计算；拿不到时按字符估算（CJK 1 字≈1 token，其他 4 字符≈1 token）
- `PI_TPS=0` 关闭显示；`PI_TPS_QUIET=1` 仅在结束后显示
- 放在 `~/.pi/agent/extensions/` 即每次启动自动加载，改动后 `/reload` 热重载

## rtk（token 压缩 CLI 代理）

[rtk-ai/rtk](https://github.com/rtk-ai/rtk) —— 单个 Rust 二进制，把 `ls` / `tree` / `read` / `git` / `test` / `docker` 等常见命令的输出在进模型之前先过滤压缩，官方口径省 60–90% token。本机放在 pi 自己的 bin 目录，跟着 pi 的 PATH 直接可用。

```bash
rtk --version    # rtk 1.3.0
which rtk        # Windows: ~/.pi/agent/bin/rtk.exe
rtk rewrite "ls -la"   # → rtk ls -la（exit 3 = 建议改写）
```

`extensions/rtk.ts` 在每次 bash 工具调用前跑一次 `rtk rewrite <cmd>`：有等价命令就改写，没有就原样放行；`rtk` 不在 PATH、或版本 < 0.23.0 时扩展自动禁用并提示。**改写规则全在 Rust 侧**（`rtk rewrite`），扩展只是个转发壳，改规则不用动 ts。

升级 / 安装（Windows）：

```powershell
curl -L -o rtk.zip https://github.com/rtk-ai/rtk/releases/latest/download/rtk-x86_64-pc-windows-msvc.zip
# 解压后把 rtk.exe 覆盖到 $env:USERPROFILE\.pi\agent\bin\rtk.exe
```

macOS / Linux：`brew install rtk-ai/tap/rtk`，或从 releases 取对应 tar.gz 放到 `~/.pi/agent/bin/`。

- 临时关闭：`RTK_DISABLED=1 pi`；或把 `extensions/rtk.ts` 改名为 `rtk.ts.disabled`
- 只影响 bash 工具，不影响其它工具

## billion-context（上下文压缩，pi 原生插件）

[ranxianglei/billion-context](https://github.com/ranxianglei/billion-context) —— 架在 pi 和模型 API 之间的压缩层：向对话注入 `compress` / `decompress` / `search_context` / `acp_status` / `acp_cache` 工具，**由模型自己决定**何时把一段历史折叠成分层摘要（不是硬截断），让 100K 窗口也能跑十亿 token 级别的长会话。

注意它**不是 skill**，是运行时插件 —— 在 `settings.json` 的 `packages` 里，仓库里只留这条配置和安装说明。

安装三步（原生模式，装完照常 `pi` 启动，不用启动器、不改 provider）：

```bash
npm install -g billion-context              # 提供 bili 命令
bili plugin install pi                      # settings.json 的 packages += "npm:billion-context"
pi update --extension npm:billion-context   # 让 pi 自己把包装进 ~/.pi/agent/npm
```

核对：

```bash
pi list        # 应列出 npm:billion-context -> ~/.pi/agent/npm/node_modules/billion-context
bili doctor    # lane pi = ok（host-managed）
```

- 配置文件：`~/.config/billion-context/billion-context.json`（默认 `{"providers":{}}`）
- 默认自带 pi 子代理工具 `acp_delegate` / `acp_delegate_wait` / `acp_delegate_cancel`；不要就在配置里加 `"pi": { "subagents": false }`
- `ACP_DEBUG=1 pi` 会把每次注入的 nudge 原文打到终端（不进模型上下文）
- 卸载：`bili plugin remove pi`（会留 `.bili-bak` 配置快照）
- **已知告警**：pi 1.5.0 上每次请求会打一行 `bili-plugin: legacy id lane bail — … rides without host msgids`。含义是消息身份钉定降级成服务端内容派生 id，压缩本身正常（实测 13.6K token 的文件读取 → 701 token 摘要，`acp_status` 可见 1 个活跃压缩块）。

## 新电脑恢复步骤

1. 安装 pi：

   ```bash
   npm install -g @earendil-works/pi-coding-agent
   ```

2. 把 skills 和 extensions 复制到 pi 的用户配置目录（Windows 默认 `~\.pi\agent`，macOS/Linux 为 `~/.pi/agent`）：

   ```powershell
   # Windows (PowerShell)
   git clone https://github.com/jiyindaohanli/pi-skills-other-configurations.git "$env:TEMP\pi-sync"
   Copy-Item "$env:TEMP\pi-sync\skills"  "$env:USERPROFILE\.pi\agent\skills"  -Recurse -Force
   Copy-Item "$env:TEMP\pi-sync\extensions" "$env:USERPROFILE\.pi\agent\extensions" -Recurse -Force
   ```

   ```bash
   # macOS / Linux
   git clone https://github.com/jiyindaohanli/pi-skills-other-configurations.git /tmp/pi-sync
   cp -r /tmp/pi-sync/skills      ~/.pi/agent/skills
   cp -r /tmp/pi-sync/extensions  ~/.pi/agent/extensions
   ```

3. 把 `settings.example.json` 里需要的键合并进全局 `settings.json`（跳过所有以 `_` 开头的说明键，`shellPath` 换成当前机器的路径）：

   | 键 | 作用 |
   |---|---|
   | `theme` | `system`（默认，跟随终端配色）\| `dark` \| `light` \| `light/dark`（跟随终端明暗） |
   | `enableSkillCommands` | 让 `/技能名` 出现在命令补全里 |
   | `shellPath` | Windows 下指向 pi 自带的 git-bash |
   | `fullscreenScrollbar` | 全屏模式滚动条：`always` \| `auto` \| `never` |
   | `fullscreenWheelScrollLines` | 全屏模式滚轮每格滚动行数（默认 3） |

4. 装 rtk（token 压缩）与 billion-context（上下文压缩），步骤见上面两节；两者都不在仓库里，因为一个是二进制、一个是 npm 包。

5. 其余配置（默认模型、API key、MCP 服务器）在新机器上单独执行 `pi` 引导或 `pi auth login` 完成。

## 日常同步

在任意一台机器上更新了 skills / extensions 后：

```bash
# 在本仓库的工作副本里
git add -A && git commit -m "sync" && git pull --rebase && git push
```

其他机器上重新执行上面的复制步骤即可。

> **注意**：pi 写 `settings.json` 时只覆盖它自己改动过的字段（`persistScopedSettings` 会先重读磁盘再合并），所以手工往里加 `theme` 之类的键不会被冲掉。
