# YouTube 首页卡片尺寸

一个轻量的 UserScript，用来调整 YouTube 首页视频网格的每行卡片数量：宽屏显示四列，窄屏逐级自适应，避免默认布局下卡片显得过小。

## 功能

- 首页每行卡片数随窗口宽度自适应：
  - `> 1200px`：4 列
  - `≤ 1200px`：3 列
  - `≤ 850px`：2 列
  - `≤ 550px`：1 列
- 仅作用于 YouTube 首页，不影响搜索结果、频道页、播放页等
- 纯 CSS 注入，无网络请求，也不需要任何额外权限

## 安装

1. 在浏览器中安装一个用户脚本管理器，例如 [Tampermonkey](https://www.tampermonkey.net/) 或 [Violentmonkey](https://violentmonkey.github.io/)。
2. 打开 [`youtube-home-card-size.user.js`](./youtube-home-card-size.user.js)，点击页面上的 **Raw**，脚本管理器会弹出安装确认。
3. 安装完成后打开 <https://www.youtube.com/> 首页即可看到效果。脚本里的 `@downloadURL` / `@updateURL` 已指向本仓库，后续更新可由脚本管理器自动检查。

## 自定义

在脚本中找到下面这些值，按需修改即可：

- `--ytd-rich-grid-items-per-row: 4 !important`：宽屏每行卡片数
- `@media (max-width: 1200px)` 等断点：控制不同窗口宽度下的列数

例如想让宽屏每行显示 5 张卡片，把第一个 `4` 改成 `5` 即可。

## 兼容性

- 适用于 Chrome / Edge / Firefox 上的 Tampermonkey、Violentmonkey 等主流脚本管理器
- 依赖 YouTube 首页的 `ytd-rich-grid-renderer` / `ytd-rich-grid-row` 元素；如果 YouTube 调整页面结构，可能需要更新选择器

## 许可

[MIT](./LICENSE)
