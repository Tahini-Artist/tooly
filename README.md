# Tooly / 图利

在线工具箱 — 综合性开发与日常工具，支持中英双语，覆盖开发、编码、数据、网络、文档与其它常用场景。

## 功能概览

- **首页**：分类入口、我的收藏、最近使用（最近 5 个）、推荐工具、全局搜索
- **收藏与最近使用**：localStorage 持久化，无需登录
- **博客**：`/blog` 列表与文章页，便于 SEO/GEO；**博客已国际化**：语言随站内切换（cookie 同步），列表/文章标题与描述按当前语言显示，可选用 `slug.zh.mdx` / `slug.en.mdx` 分语言正文
- **中英切换**：导航与文案双语，语言存 localStorage

### 工具分类与清单

**1. 开发工具 (Developer)**  
JSON 格式化/校验/压缩、JSON↔XML、JSON↔YAML、JSON 转实体类（Java/C#/TypeScript/Go）、XML 与 JSON 互转、SQL 格式化/压缩、正则表达式测试、时间戳与日期互转、JWT 解码、Cron 表达式生成/校验。

**2. 编码与加密 (Encode / Crypto)**  
URL 编码/解码、Base64 编解码、HTML 转义/反转义、Unicode/UTF-8 编解码、字符串转义（C/JS 风格）、MD5 / SHA 系列哈希。

**3. 数据与格式 (Data & Format)**  
UUID/GUID 生成（单个、批量）、随机字符串生成、随机密码生成、CSV/TSV 分隔符转换、文本/列表转 JSON。

**4. 网络与请求 (Network)**  
我的 IP / User-Agent 查看、IP 与数字互转、HTTP 对照表（状态码、方法、Content-Type）、Curl 转各语言代码。

**5. 文档与对照表 (Reference)**  
ASCII 对照表、常用端口表。

**6. 其他 (Others)**  
文本差异对比、二维码生成、进制转换（二/八/十/十六）。

## 技术栈

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS
- 纯前端工具（除「我的 IP」需请求公网 API 外，无后端）

## 开发

```bash
npm install
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000)。开发模式下会监听 `content/tools/*.json`，修改并保存后工具列表会自动重新生成并热更新。

## 构建

```bash
npm run build
npm start
```

## 项目结构

- `app/` — 页面与布局
- `components/` — 公共组件与工具 UI
- `content/tools/` — **工具注册（文件驱动）**：每个工具一个 JSON，名称、描述、分类均在此配置，构建时自动合并并渲染
- `content/blog/` — 博客 Markdown/MDX
- `lib/` — 工具列表生成结果、i18n、收藏/最近逻辑
- `messages/` — 中英文案
- `contexts/` — Locale 等上下文
- `scripts/generate-tools.mjs` — 扫描 `content/tools/*.json` 生成 `lib/tools-data.generated.json`
- `types/` — 第三方库类型声明（如 md5、qrcode）

### 博客国际化

- 博客列表与文章页会读取当前语言（与顶栏切换一致，通过 cookie `tooly-lang` 同步）。
- **标题/描述**：在 frontmatter 中写 `title`、`titleZh`、`description`、`descriptionZh`，列表与文章页会按当前语言显示对应字段。
- **正文分语言（可选）**：同一篇文章可建 `slug.zh.mdx` 与 `slug.en.mdx`，会按当前语言加载对应文件；若只有 `slug.mdx` 则始终使用该文件。

### 新增/修改工具

- **只改名称、描述、分类**：编辑或新增 `content/tools/{id}.json`，然后 `npm run build` 即可，页面自动更新。
- **全新类型的工具**：除上述 JSON 外，需在 `components/tools/` 写 React 组件，并在 `components/ToolRunner.tsx` 的 `TOOL_MAP` 中注册一次。
- 详见 `content/tools/README.md`。

## License

Apache-2.0，见 [LICENSE](LICENSE)。
