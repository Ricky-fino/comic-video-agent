# 来源与授权

## 原始 Cinecode

- 作者：Sarp Yıldız（sarpstar）。来源：https://github.com/sarpstar/cinecode
- `vendor/cinecode/` 保留制作本案例时安装的完整副本，不是本项目原创。
- MIT 授权原文位于 `vendor/cinecode/LICENSE`。原版风格库保留 `styles/LICENSE-lemo-opuscar` 与原版致谢。
- `vendor/cinecode-provenance.json` 记录每个文件的 Git blob SHA。除四份 README 外，安装副本与记录的上游提交逐文件一致；README 保留当时安装版本。
- 本仓库新增的中文流程、本地渲染入口、案例工程与原版分开存放，不覆盖上游。

## 字体

可运行案例包含 **Noto Sans SC 2.002** 的 Bold、Regular 原始 OTF 文件，未修改字体内部名称或字形。字体内部版权声明：© 2014–2020 Adobe (http://www.adobe.com/)。字体元数据声明 SIL Open Font License 1.1；许可全文随字体保存于 `examples/ai-value/fonts/OFL.txt`。官方项目：https://github.com/notofonts/noto-cjk 。

首页原成片使用阿里妈妈数黑体和阿里巴巴普惠体，字体文件不随本仓库再分发。仓库复现版默认使用 Noto，字形、字宽和部分画面排版会与原成片略有差异。若拥有合适的字体使用授权，可以在本地修改 `fonts/fonts.json`，再检查文字边界。

## 案例素材与声音

本案例的分层漫画素材由项目制作时的图像生成工具生成；声音为用户提供并授权随案例发布的原录音，音效由代码合成。原始参考视频和参考图片不包含在仓库中。案例素材来源记录见 `examples/ai-value/ASSETS.md`。

## 运行依赖

- `@napi-rs/canvas`：MIT，https://github.com/Brooooooklyn/canvas ，由 npm 在安装时下载，不将本机 node_modules 打包发布。
- FFmpeg：由使用者安装；其具体构建包含的组件和授权以该发行版为准。本仓库不打包 FFmpeg 可执行文件。
- Python 与 Node.js：由使用者安装，不打包运行时。

根目录 LICENSE 适用于本项目新增代码、流程文档和案例工程。第三方文件保留各自授权。
