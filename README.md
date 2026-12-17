# CentCanvas

**Aicentos 画布创作台** —— 把画布编排、AI 图片/视频/音频生成、参考图编辑、对话助手、提示词库和素材沉淀放在同一个界面里，适合探索视觉方案并连续迭代创作结果。

[English](README.en.md) · [Aicentos](https://aicentos.com) · [上游项目](https://github.com/basketikun/infinite-canvas)

> CentCanvas fork 自开源项目 [basketikun/infinite-canvas](https://github.com/basketikun/infinite-canvas)（MIT License），保留原作者署名与 [LICENSE](LICENSE) 版权声明；在此基础上接入 Aicentos 模型渠道与品牌。项目处于开发阶段，不保证历史本地数据兼容。

## 核心功能

- **无限画布**：多画布项目、节点拖拽缩放、连线、小地图、撤销重做、导入导出。
- **AI 创作**：文生图、图生图、参考图编辑、文本问答、音频与视频生成，模型渠道由你自己配置。
- **画布助手**：围绕选中节点与上游节点对话、生图，并把结果插回画布。
- **插件系统**：内置插件市场，可安装、更新、管理插件，也支持上传插件包；开发入口见 [plugins/template](plugins/template/)。
- **自定义接口调用**：可自定义生图 / 视频接口的调用方式，适配各类中转站与自建服务。
- **提示词库**：内置多个开源提示词来源，支持自定义标准 JSON 来源，浏览器直连拉取并缓存在本地。
- **三种运行形态**：纯 Web 版（静态站点，数据在浏览器）、CLI 本地版（数据与凭据在本机，支持 MCP 让 Codex、Claude Code 等 Agent 操作画布）、桌面版（Electron 窗口打开 CLI 本地版，需自行构建）。

## 接入 Aicentos（双协议）

在「设置 → 渠道」中新增渠道，填入你在 [aicentos.com](https://aicentos.com) 创建的 API Key，并按协议填写 Base URL —— **两种协议的地址不同，不要混用**：

| 协议 | Base URL | 说明 |
| --- | --- | --- |
| Claude（Anthropic 格式） | `https://aicentos.com` | **不带 `/v1`** |
| OpenAI 格式 | `https://aicentos.com/v1` | 带 `/v1` |

纯 Web 版中 API Key 只保存在浏览器本地，由浏览器直接请求模型服务；请勿在不可信的部署上填入自己的 Key。也可以改用其他 OpenAI / Claude 兼容渠道，填法相同。

## 快速开始

需要 Node.js 24（推荐）与 pnpm（仓库 `packageManager` 已锁定版本，`corepack enable` 即可）：

```bash
git clone https://github.com/aicentos/centcanvas.git
cd centcanvas
git checkout centfox
pnpm install --frozen-lockfile

pnpm dev:web   # 纯 Web 版，http://localhost:3000
pnpm dev       # CLI 本地版（功能完整，支持 MCP）
```

## 部署

### Cloudflare Pages（推荐，纯 Web 版）

仓库已带 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)：推送到 `centfox` 分支（命中 `apps/web/**`、`packages/**` 等路径）或手动 `workflow_dispatch` 时，构建 `apps/web/dist` 并用 `wrangler pages deploy` 发布。首次使用前在仓库 Settings → Secrets and variables → Actions 配置：

| 类型 | 名称 | 说明 |
| --- | --- | --- |
| Secret | `CLOUDFLARE_API_TOKEN` | 具备 Cloudflare Pages 编辑权限的 API Token |
| Secret | `CLOUDFLARE_ACCOUNT_ID` | Cloudflare 账户 ID |
| Variable（可选） | `CLOUDFLARE_PAGES_PROJECT` | Pages 项目名，默认 `centcanvas` |

本地手动部署同理：

```bash
pnpm install --frozen-lockfile
pnpm build:web
npx wrangler pages deploy apps/web/dist --project-name=centcanvas
```

### Docker（纯 Web 版）

```bash
docker build -t centcanvas .
docker run -d --name centcanvas -p 3000:3000 centcanvas
# 打开 http://localhost:3000
```

### 其他静态托管

`pnpm build:web` 的产物在 `apps/web/dist`，是纯静态站点，可托管到任意静态服务；需把未知路径回退到 `index.html`（SPA 路由）。

> CLI 本地版仅供个人本机使用：它没有登录保护，不要部署到服务器或开放给他人访问，否则任何能访问的人都能查看作品、使用你的模型密钥并在本机运行代码。多人访问请部署纯 Web 版。

## 开发

```bash
pnpm install --frozen-lockfile
pnpm dev:web        # Web 版开发（Vite 热更新）
pnpm dev            # CLI 本地版开发
pnpm dev:desktop    # 桌面版开发
pnpm build:web      # 构建 Web 版到 apps/web/dist
pnpm build:desktop  # 打包桌面版到 apps/desktop/dist/
pnpm test           # 运行各包测试
```

- 技术栈：Vite、React、React Router、TypeScript、Tailwind CSS、Zustand；pnpm workspace（`apps/*`、`packages/*`、`plugins/*`）。
- `centfox` 分支是 CentCanvas 的开发分支；CI（[`.github/workflows/ci.yml`](.github/workflows/ci.yml)）在 push / PR 到 `centfox` 时执行 `pnpm install` + `pnpm build:web`。
- 详细功能与开发文档见 [apps/docs](apps/docs/content/docs/)；画布操作见[节点操作手册](apps/docs/content/docs/canvas/canvas-node-manual.mdx)与[快捷键](apps/docs/content/docs/canvas/canvas-shortcuts.mdx)。

## 许可证与署名

[MIT License](LICENSE)。CentCanvas 基于 [basketikun/infinite-canvas](https://github.com/basketikun/infinite-canvas) 二次开发，原始版权归原作者 basketikun 所有，`LICENSE` 中的版权与许可声明予以保留；二次开发与再分发请同样保留原作者信息。
