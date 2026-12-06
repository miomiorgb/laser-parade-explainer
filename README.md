# 光之利刃

从 2025 年九三阅兵现场影像导入的中文激光原理科普网页。内容包括现场照片、能级跃迁互动、光束特点、海雾观察和自测。页面与资源保存在 `site/`，可直接打开 `site/index.html`。

## 发布

生产站点为 [laser.miolearn.cn](https://laser.miolearn.cn/)。推送 GitHub 的 `main` 分支后，Cloudflare Workers 自动运行 `npx wrangler deploy`。静态资源目录和专用域名由 `wrangler.jsonc` 指定。

## 图片授权

阅兵影像由中国新闻社拍摄，截图来源为 [Wikimedia Commons 授权页](https://commons.wikimedia.org/wiki/File:LY-1_2025_V-J_Parade_CNS.png)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 授权。网页副本转为 WebP，版权及许可证沿用原图。

光学玻璃、灯塔和光纤图片为本课程科普视频制作的 AI 概念图，网页图注已标明。
