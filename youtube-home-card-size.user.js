// ==UserScript==
// @name         YouTube 首页卡片尺寸
// @namespace    local.youtube.home.cards
// @version      1.1
// @description  首页恢复较大的卡片，宽屏四列，窄屏自适应
// @author       JesseBa1
// @license      MIT
// @homepageURL  https://github.com/JesseBa1/youtube-home-card-size
// @supportURL   https://github.com/JesseBa1/youtube-home-card-size/issues
// @downloadURL  https://raw.githubusercontent.com/JesseBa1/youtube-home-card-size/main/youtube-home-card-size.user.js
// @updateURL    https://raw.githubusercontent.com/JesseBa1/youtube-home-card-size/main/youtube-home-card-size.user.js
// @match        https://www.youtube.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(() => {
    const style = document.createElement('style');
    style.id = 'yt-home-card-size';
    style.textContent =
        'ytd-browse[page-subtype="home"] ytd-rich-grid-renderer, ' +
        'ytd-browse[page-subtype="home"] ytd-rich-grid-row { --ytd-rich-grid-items-per-row: 4 !important; } ' +
        '@media (max-width: 1200px) { ' +
        'ytd-browse[page-subtype="home"] ytd-rich-grid-renderer, ' +
        'ytd-browse[page-subtype="home"] ytd-rich-grid-row { --ytd-rich-grid-items-per-row: 3 !important; } } ' +
        '@media (max-width: 850px) { ' +
        'ytd-browse[page-subtype="home"] ytd-rich-grid-renderer, ' +
        'ytd-browse[page-subtype="home"] ytd-rich-grid-row { --ytd-rich-grid-items-per-row: 2 !important; } } ' +
        '@media (max-width: 550px) { ' +
        'ytd-browse[page-subtype="home"] ytd-rich-grid-renderer, ' +
        'ytd-browse[page-subtype="home"] ytd-rich-grid-row { --ytd-rich-grid-items-per-row: 1 !important; } }';
    document.documentElement.appendChild(style);
})();
