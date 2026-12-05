---
name: comic-video-agent
description: 制作中文复古职场漫画短视频，把确认后的口播和录音转为分层人物动画、独立字幕与 MP4。适用于 AI 职场吐槽、复用漫画人物素材、复现 AI 价值案例、局部修改镜头、导出有字幕或无字幕视频，以及安装和排查本仓库的视频运行环境。
---

# 中文漫画视频制作

把本文件所在目录记为 KIT。用户当前要求和最新修改稿优先。始终在用户指定的新项目目录工作，不覆盖已交付案例。

## 选择入口

- 安装或排查：读 `docs/installation.md`，运行 `python3 KIT/scripts/doctor.py`。缺依赖时运行 `python3 KIT/scripts/setup.py`；本地案例不需要 API key。
- 复现现有案例：读 `docs/reproduce-case.md`，使用 `scripts/render.py`。无需重写脚本、重新生成图片或录音。
- 新选题：读 `references/writing.md`；先提交口播供用户确认。尚未确认时停留在脚本阶段。用户已经提供定稿或明确要求继续制作时直接进入下一阶段。
- 新视频：读 `docs/new-video.md`，运行 `scripts/new_project.py` 建立独立副本，再读新片的 `STATE.md`、`VIDEO_START.md` 与 `SERIES_PROFILE.json`。
- 修改现有视频：先读状态卡和用户意见，定位受影响镜头的函数，先渲染该段与接缝。稳定工具直接运行；不默认全文读取打包后的 HTML 和全部历史记录。
- 非本系列的影片、广告或 Three.js 作品：转到 `vendor/cinecode/SKILL.md`。这是保留的原版流程；它的工具、模板与授权也在该目录中。

## 口播、声音与素材

1. 使用当前确认稿，分清谁在做什么。对照句节拍相近，重音落在动作。保留用户认可的比喻，结尾一句收住。核查和制作备注另存。
2. 用录音确定每句起止及镜头转折。字幕不凭文字长度均分；音频不变速、不随意改词。新片必须替换案例的录音、字幕及时间轴。
3. 查询 `assets/catalog.json` 中需要的角色、道具、裁切框和锚点。先复用已确认素材。缺少的图像用用户可用的生图工具制作；画面不生成字幕，文字由代码绘制。不要承诺安装本仓库会自动提供生图或配音服务。
4. 视觉采用旧纸、墨线、网点和有限色，人物道具分层，材质随物体运动。主体居中上方，底部留字幕区域。遵循 `references/visual-and-motion.md`。

## 制作与检查

保留每镜的起止时间、动作、道具、镜头运动和台词，先检查开场、复杂动作及结尾。草片使用 540×960，高清使用 1080×1920，均为 30 fps。新片的长宽比例可按用户要求重新设计；不要只拉伸现有画面。

常用命令（项目路径可以包含空格，使用引号）：

```sh
python3 KIT/scripts/render.py stills --project PROJECT
python3 KIT/scripts/render.py draft --project PROJECT
python3 KIT/scripts/render.py final --project PROJECT --start 17.8 --duration 4
python3 KIT/scripts/render.py final --project PROJECT
python3 KIT/scripts/render.py final --project PROJECT --clean
```

当前案例的 `scripts/build.py`、`assets/config.js` 和 `assets/full-scenes.js` 含有本片专用时间点，不是任意 JSON 输入即可生成新片的引擎。按新脚本修改这些文件。禁止只换标题便把案例当作新视频。

每轮收齐意见后统一修正，检查中间帧的脸部遮挡、手与道具连接、脚底承托、字幕可读性和接缝。`render.py` 自动核对尺寸、时长、音视频轨并完整解码；这不代替视觉复核或用户听音。交付 MP4、SRT/ASS 与明确路径，记录哪些改动仍待处理。
