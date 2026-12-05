# 复现《AI 到底创造了什么价值？》

仓库首页展示原始成片。可运行工程在 `examples/ai-value/`，全长 79.1 秒，共 25 个镜头。默认复现版改用随包提供的 Noto Sans SC 字体，字形与首页原片的阿里系字体略有差异；脚本、原录音和动画素材保持原案例内容。

## 完整操作

在仓库根目录：

```sh
python3 scripts/setup.py
python3 scripts/render.py stills
python3 scripts/render.py draft
python3 scripts/render.py final
python3 scripts/render.py final --clean
```

| 命令 | 输出 |
| --- | --- |
| stills | `examples/ai-value/out/stills/` 中 8 张 1080×1920 关键帧 |
| draft | `examples/ai-value/out/draft.mp4`，540×960 草片 |
| final | `examples/ai-value/out/final.mp4`，1080×1920、30 fps、带字幕 |
| final --clean | `examples/ai-value/out/final-clean.mp4`，无口播字幕，保留道具文字 |
| 每次 build/render | `out/AI_value_full.srt` 与 `out/AI_value_full.ass` |

MP4 旁的 `*.validation.json` 记录尺寸、时长、音视频轨和解码结果；`*.progress.json` 记录帧渲染进度。图像渲染完成后还要合成音频并验证，100% 帧进度不代表整条命令已完成。

## 快速检查片段

```sh
python3 scripts/render.py final --start 17.8 --duration 4 --output outputs/ppt-check.mp4
python3 scripts/render.py final --start 56 --duration 5 --output outputs/face-check.mp4
python3 scripts/render.py stills --times 17.8,20.7,24.5,58,76.7
```

`--start` 使用原片时间，音频同步裁切；不会将动作时间轴重新从零播放。逐帧时长以 30 fps 对齐。该范围可用于复核纸塔增长、人物脸部遮挡和结尾字幕。

## 如何改动

| 目标 | 修改文件 |
| --- | --- |
| 台词和字幕起止 | `assets/config.js` 中 LINES；检查 build.py 中末句延长处理 |
| 镜头动作、人物位置、推拉镜 | `assets/full-scenes.js` 与相关 demo-scenes.js 函数 |
| 人物与道具裁切 | `assets/demo-art.js`，修改后运行 `node scripts/export_asset_catalog.mjs` |
| 声音事件、案例总时长、尾帧 | `scripts/build.py`，并同步 config.js 与镜头边界 |
| 字体 | `fonts/fonts.json` 的路径；构建后检查关键帧排版 |
| 配色与字幕区域 | 相关绘图函数；SERIES_PROFILE.json 记录规范，不是自动覆盖所有代码的配置引擎 |

`full-config.js`、`full.html`、`full-clean.html` 为构建结果；不要只改这些生成文件。运行 `python3 scripts/render.py build` 后可通过 `python3 -m http.server 8000` 在浏览器打开 `http://localhost:8000/examples/ai-value/full.html`。浏览器预览包含原录音；导出的 MP4 另外合成代码音效。最终以 MP4 为准。

原版 Cinecode 位于 `vendor/cinecode/`，完整保留供学习与通用影片制作。当前案例的运行入口是仓库 `scripts/render.py`，避免使用原版初始化程序覆盖此案例的定制代码。
