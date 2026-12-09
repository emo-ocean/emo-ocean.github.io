# 博客维护

## 访问入口

- [博客首页](https://emo-ocean.github.io/)
- [潮汐游艺厅（内置小游戏）](https://emo-ocean.github.io/games/)
- [文章与标签](https://emo-ocean.github.io/tag.html)
- [RSS 订阅](https://emo-ocean.github.io/rss.xml)

## 内容与配置

本站使用 [Gmeek](https://github.com/Meekdai/Gmeek) 生成静态博客。
站点标题、副标题、头像、全局注入资源与导航扩展位于 [config.json](config.json)。

自定义主题与交互小游戏的源文件统一放在根目录 `static/` 下，Gmeek 每次全量构建时都会将其原样复制到 `docs/`，不会被覆盖：

- `static/theme/ocean-atelier.css` / `static/theme/ocean-atelier.js`：全站「潮汐画室」视觉风格、动态潮纹画布、首页内置游艺展台、标签实时筛选、文章目录与图片灯箱，以及昼夜主题联动。
- `static/games/index.html`：独立游艺厅画廊页（访问路径 `/games/`）。
- `static/games/tide-lantern.html`：《潮汐弈灯》（涟漪共振小游戏）。
- `static/games/prism-chart.html`：《折光海图》（光学折射解谜，含 10 张手作海图与无限随机星图）。
- `static/games/paper-skiff.html`：《孤舟乘风》（水墨乘浪滑翔）。
- `static/games/echo-stones.html`：《回声石阵》（金缮瓷砖合成）。

[构建工作流](.github/workflows/Gmeek.yml) 会在仓库所有者新建或编辑 Issue 时运行，
也会每天于 UTC 16:00（北京时间次日 00:00）定时运行，并支持在 Actions 页面手动触发。
Issue 会进入博客内容生成流程；维护说明、主题样式和小游戏应修改根目录 `static/` 与 `config.json`。

## 生成与部署

工作流运行 Gmeek 后，会更新 `docs/`、`backup/` 和 `blogBase.json`，
再将 `docs/` 作为 GitHub Pages 产物部署。
维护文章时应通过 Issue 编辑内容；修改 `config.json` 或 `static/` 后，需手动触发 Actions 中的 `build Gmeek` 工作流以重新生成并发布。
直接修改生成的 HTML 可能会在下次构建时被覆盖。
