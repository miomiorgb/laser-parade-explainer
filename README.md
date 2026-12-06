# 光之利刃

从 2025 年九三阅兵现场影像导入的中文激光原理科普网页。页面主体和图片保存在 `site/`，可直接打开 `site/index.html`，无需安装依赖。

## 发布

推送至本项目的 GitHub 仓库，由 Cloudflare Workers 构建部署。部署命令为 `npx wrangler deploy`。静态资源目录和专用域名 `laser.miolearn.cn` 由 `wrangler.jsonc` 指定。

## 图片授权

阅兵影像由中国新闻社拍摄，截图来源为 [Wikimedia Commons 授权页](https://commons.wikimedia.org/wiki/File:LY-1_2025_V-J_Parade_CNS.png)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 授权。网页副本转为 WebP，版权及许可证沿用原图。
