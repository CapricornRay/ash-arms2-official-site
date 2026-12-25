# Ash Arms II Official Site

《灰烬战线2：月之暗面》多语言官方网站前端源码。

## 功能

- 简体中文、English、日本語、한국어、Русский 五语切换
- 首页测试招募弹窗、可开关的 Steam 愿望单与侧边官方社区
- 52 秒静音实机循环和可切换的 PV01 背景音乐
- 分类新闻、六章五语世界观、三名 DOLLS 格纳库展示与三支官方影像
- 居中双品牌页脚、商务合作和招聘邮箱
- 响应式桌面、平板、移动端布局
- 首屏扫描、滚动渐变、栏目切换和悬停反馈
- `prefers-reduced-motion` 无动画兼容
- 官方 X、YouTube、Bilibili、微博、小红书入口
- 所有图片均为项目素材的网页优化副本

中文首页的「参与测试」使用 `app/content.ts` 中的 `siteLinks.questionnaire`。先用未登录的浏览器验证问卷能填写，再配置公开作答链接。地址为空时，所有语言均显示待开放说明。配置后也只有中文首页显示报名入口。`siteLinks.company` 指向日文企业站。

官网根路径是独立的月面遥测启动页，预载首页标志和海报后进入 `/home/`。直接访问 HOME 或站内锚点也可打开相应内容。启动页以经纬线绘制旋转月球，背景主等高线和球面月盆轮廓取自 NASA Scientific Visualization Studio 的 [CGI Moon Kit](https://svs.gsfc.nasa.gov/4720/) 月球高程图（LRO/LOLA，Ernie Wright）。

## 本地运行

### Windows 一键启动

双击项目根目录中的：

```text
一键启动本地官网.bat
```

首次运行会自动安装依赖，随后打开 `http://127.0.0.1:41733/`。关闭标题为
`Ash Arms II Local Server` 的命令行窗口即可停止网站。

### 命令行启动

```powershell
npm.cmd install
npm.cmd run local
```

生产构建：

```powershell
npm.cmd run build
```

PowerShell 禁止执行 `npm.ps1` 时，直接使用 `npm.cmd` 即可，无需修改系统执行策略。

## GitHub Pages 发布

项目已包含 `.github/workflows/deploy-pages.yml`，推送到 `main` 分支后会自动构建并发布
`dist/client`。在仓库的 `Settings → Pages` 中将 `Source` 设为 `GitHub Actions`。

预期访问地址：

```text
https://capricornray.github.io/ash-arms2-official-site/
```

本地验证 GitHub Pages 构建：

```powershell
$env:GITHUB_ACTIONS = "true"
npm.cmd test
Remove-Item Env:GITHUB_ACTIONS
```

## 更新「最新动态」

在 [app/news/articles.ts](app/news/articles.ts) 的 `articles` 数组内增加一篇稿件即可。列表、封面、文章和分享信息会在构建时生成。配图放在 `public/media/`，使用独立文件名，建议 16∶9 横图，人物或载具放在画面中部。请勿覆盖其他页面共用的图片。

1. 参照 `gameplay-reveal` 填写一条记录。`slug` 使用小写英文、数字和连字符，全站唯一，发布后保留原值。修改标题或调整置顶不会改变原链接。
2. `date` 使用 `YYYY-MM-DD`，只负责展示和排序，没有定时发布功能。`category` 可用 `important`（重要）、`dev`（开发日志）、`film`（影像）、`event`（活动）或 `lore`（世界观）。`cover` 为相对 `public/media/` 的文件名。
3. `editions` 只放准备发布的语种，支持 `zh`、`en`、`ja`、`ko`、`ru`。每种语言都填写 `title`、`summary` 和 `body`，可单独指定 `pinned: true` 和 `cover`。缺少译文的语言不会列出或生成该文。首页按置顶优先、日期从新到旧显示，全部和各分类最多各 4 条。独立列表每页 6 条。
4. `body` 按数组顺序显示，字符串是一段正文。可插入 `{ heading: "小标题" }`、`{ image: "示例.webp", caption: "图注" }`、`{ video: "示例.mp4", poster: "封面.jpg", caption: "视频说明" }` 或 `{ href: "https://…", label: "链接文字" }`。不要粘贴 HTML。长图和多页概念册可用 `{ gallery: ["news/01.webp", "news/02.webp"], caption: "展开阅读" }`，参照 `cm108` 和 `gameplay-faq`。
5. 需要按钮时，在译文中添加 `action: "steam"` 或中文限定的 `action: "apply"`。链接从 `app/content.ts` 的 `siteLinks` 读取。问卷关闭时清空 `questionnaire`，并改写或取消置顶过期公告。不要把管理链接、答卷或联系方式名单写入新闻。
6. 日文稿需同步到企业站时，才在文章顶层添加 `corporate: "NEWS"` 或 `corporate: "PRODUCTS"`。企业站按时间排序，不继承游戏站置顶状态。

**官号稿件**沿用原帖日期。同一天的动态将发布时间较晚的放在前面。中文根据[哔哩哔哩官号](https://space.bilibili.com/3546856793573803/dynamic)整理，日文、英文、韩文和俄文根据 [X 官号](https://x.com/Asharms2_Staff)的原创内容整理和翻译。保留原图中的文字，在正文提供对应语言的内容。仅收录官号自己的图文和视频，引用其他账号时只摘取官号自己发布的部分。历史活动标明是否已结束。

在稿件顶层的 `sources.bilibili` 和 `sources.x` 分别填对应平台的单条原帖网址，中文详情只展示前者，其余语种只展示后者。两地同日同内容可合用一条记录，如 `gameplay-reveal`。发帖日期或内容不同则分开记录，如 `cm108` 与 `c108-thanks`。站内独立稿件可省略 `sources`。官图静态保存在 `public/media/news/`，三个世界观封面取自同版 CM108 概念册的第 1、3、4 张。新增帖子需人工校对后在数据文件中更新，网站不会自动抓取。

用 `npm.cmd run local` 查看 [中文首页动态](http://127.0.0.1:41733/home/?lang=zh#news)、[新闻列表](http://127.0.0.1:41733/news/zh/) 和 [文章示例](http://127.0.0.1:41733/news/zh/cm108/)。地址规则为 `/news/{语言}/{slug}/`，部署时自动加站点目录。复制链接会采用当前访问域名，本地预览链接只能在本机打开。

发布前按上面的 GitHub Pages 构建命令运行测试。核对独立链接能刷新、封面与标题匹配、手机换行、分类与问卷语言。现有工作流在推送 `main` 后公开部署，未审定草稿应留在本地。

## 常用修改位置

- 动态稿件、置顶与同步范围见 `app/news/articles.ts`，分类、排序、页数和链接见 `app/news/catalog.ts`。
- 页面结构与交互：`app/home-client.tsx`
- 静态路由入口：`app/page.tsx`
- 五语文案、社区链接：`app/content.ts`
- 改版交互及样式：`app/showcase.tsx`、`app/showcase.css`，基础样式在 `app/globals.css`
- 世界观正式文案：`app/world.json`，按五种语言保留六个章节
- 标题、SEO、图标：`app/layout.tsx`
- 图片素材：`public/media/`

Steam 地址统一在 `app/content.ts` 的 `siteLinks.steam` 维护。商店开放后，核对地址并将同文件的 `steamWishlistOpen` 改为 `true`，重新构建发布即可恢复五语首页按钮、已设置 `action: "steam"` 的文章按钮和分享摘要中的愿望单提示。
