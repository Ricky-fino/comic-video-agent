# 复古漫画案例入口

先读本文件和 SERIES_PROFILE.json；需要具体素材时查 assets/catalog.json。

此目录是 79.1 秒 AI 价值案例。原片角色、脚本、录音与时间轴随包提供。开源复现版采用 Noto Sans SC，首页原片字体不同。

从仓库根目录运行 scripts/render.py；详细命令见 ../../docs/reproduce-case.md。构建源为本目录 scripts/build.py，镜头源为 assets/full-scenes.js，字幕源为 assets/config.js。不要直接修改生成的 full.html 和 full-config.js。

建立新片请使用仓库 scripts/new_project.py，按新稿和录音重新编排镜头。既有动作包含本片内容和时间常量，不是任意文案自动套用模板。

修改先定位受影响镜头，检查中间帧与接缝。关键规则见 ../../references/visual-and-motion.md。
