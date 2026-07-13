# Ash Arms II Official Site

《灰烬战线2：月之暗面》多语言官方网站前端源码。

## 功能

- 简体中文、English、日本語、한국어、Русский 五语切换
- Steam（PC only）预约/愿望单入口
- 响应式桌面、平板、移动端布局
- 首屏扫描、状态脉冲、滚动显现、悬停反馈等 UI 动画
- `prefers-reduced-motion` 无动画兼容
- 官方 X、YouTube、Bilibili、微博、小红书入口
- 所有图片均为项目素材的网页优化副本

## 本地运行

### Windows 一键启动

双击项目根目录中的：

```text
一键启动本地官网.bat
```

首次运行会自动安装依赖，随后打开 `http://[::1]:41733`。关闭标题为
`Ash Arms II Local Server` 的命令行窗口即可停止网站。

### 命令行启动

```bash
npm install
npm run local
```

生产构建：

```bash
npm run build
```

## 常用修改位置

- 页面结构与交互：`app/page.tsx`
- 五语文案、社区链接：`app/content.ts`
- 色彩、布局、动画、移动端规则：`app/globals.css`
- 标题、SEO、图标：`app/layout.tsx`
- 图片素材：`public/media/`

Steam 地址定义在 `app/page.tsx` 顶部的 `STEAM_URL`。如果正式商店地址发生变化，只需修改这一处。
