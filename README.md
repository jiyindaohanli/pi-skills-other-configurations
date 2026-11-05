# pi skills & extensions 同步

本仓库只保存 pi（@earendil-works/pi-coding-agent）的 **skills（技能）** 和 **extensions（扩展）**，以及一份不含密钥的 `settings.example.json`，用于在新电脑上安装 pi 后恢复这两部分。

## 仓库内容

| 路径 | 用途 |
|---|---|
| `skills/` | 全部技能（grilling、coding-principles、go-zero-spec、novel 系列、前端设计系列、ppt-master 等） |
| `extensions/` | 自定义扩展（tok-speed.ts 输出速度、tab-completion-indicator.ts 标签页状态、rtk.ts、confirm-alert.ts.disabled、pi-permission-system 配置） |
| `settings.example.json` | 可安全提交的 settings.json 片段（theme、shellPath 等），**不含**密钥 |

**不包含**：`auth.json`（API key）、`models.json`、`mcp.json` 等敏感或机器相关配置，需要在新机器上单独配置。

## extensions/tok-speed.ts

pi 1.5.0 内核**不显示生成速度**（bundle 里搜不到 `tok/s` / `tokens/s`），该扩展在底部状态栏补上：

```
⚡ 42.3 tok/s · 1,204 tok · 28.4s      生成中实时刷新（120ms 节流）
⚡ 38.7 tok/s · 1,420 tok · 36.7s ✓    生成结束定稿
```

- 优先使用 provider 回传的 `usage.output` 计算；拿不到时按字符估算（CJK 1 字≈1 token，其他 4 字符≈1 token）
- `PI_TPS=0` 关闭显示；`PI_TPS_QUIET=1` 仅在结束后显示
- 放在 `~/.pi/agent/extensions/` 即每次启动自动加载，改动后 `/reload` 热重载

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

4. 其余配置（默认模型、API key、MCP 服务器、packages）在新机器上单独执行 `pi` 引导或 `pi auth login` 完成。

## 日常同步

在任意一台机器上更新了 skills / extensions 后：

```bash
# 在本仓库的工作副本里
git add -A && git commit -m "sync" && git pull --rebase && git push
```

其他机器上重新执行上面的复制步骤即可。

> **注意**：pi 写 `settings.json` 时只覆盖它自己改动过的字段（`persistScopedSettings` 会先重读磁盘再合并），所以手工往里加 `theme` 之类的键不会被冲掉。
