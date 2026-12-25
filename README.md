# Ash Arms II Official Site

《灰烬战线2：月之暗面》多语言官方网站前端源码。

## 功能

- 简体中文、English、日本語、한국어、Русский 五语切换
- 首页测试招募弹窗、Steam 愿望单与侧边官方社区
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

## 常用修改位置

- 页面结构与交互：`app/home-client.tsx`
- 静态路由入口：`app/page.tsx`
- 五语文案、社区链接：`app/content.ts`
- 改版交互及样式：`app/showcase.tsx`、`app/showcase.css`，基础样式在 `app/globals.css`
- 世界观正式文案：`app/world.json`，按五种语言保留六个章节
- 标题、SEO、图标：`app/layout.tsx`
- 图片素材：`public/media/`

Steam 地址定义在 `app/home-client.tsx` 顶部的 `STEAM_URL`。如果正式商店地址发生变化，只需修改这一处。
