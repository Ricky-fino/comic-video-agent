# Comic Video Agent

[![三系统安装与渲染检查](https://github.com/Ricky-fino/comic-video-agent/actions/workflows/smoke.yml/badge.svg)](https://github.com/Ricky-fino/comic-video-agent/actions/workflows/smoke.yml)

AI 漫画视频制作项目，基于 [Cinecode](https://github.com/sarpstar/cinecode) 扩展中文制作流程与复古职场漫画模板。

**现已提供：完整 Cinecode 副本、中文漫画制作 Skill、可运行案例、素材与原声，以及安装和制作教程。**

| 从这里开始 | 内容 |
| --- | --- |
| [新电脑安装](docs/installation.md) | 环境、依赖、Skill 安装与故障处理 |
| [复现这个案例](docs/reproduce-case.md) | 关键帧、草片、高清、无字幕版、局部片段 |
| [制作新视频](docs/new-video.md) | 从确认脚本、录音到新分镜与输出 |
| [验证记录](docs/validation.md) | 已执行测试及平台范围 |
| [来源与授权](THIRD_PARTY_NOTICES.md) | Cinecode、字体、素材和运行依赖 |

## 快速开始

安装 Node.js 22+、Python 3.9+ 和 FFmpeg 后，在本仓库目录执行：

```sh
python3 scripts/setup.py
python3 scripts/render.py final --start 17.8 --duration 4
```

输出：`examples/ai-value/out/final.mp4`。去掉时间参数即可渲染完整 79.1 秒案例。内置案例不需要 API key；新图片和新配音使用自己的工具。完整工程已包含在仓库中，Download ZIP 或 clone 后均可使用。

Windows、macOS、Linux 全新环境的依赖安装及短片渲染均已通过自动验证，详见[验证记录](docs/validation.md)。

本案例可直接复现；新视频仍需让 AI 按新脚本修改分镜与时间轴。默认复现版使用随包提供的 Noto Sans SC，下面展示的是原成片，字形略有不同。

## 案例：AI 到底创造了什么价值？

《AI 到底创造了什么价值？》采用复古职场漫画风格，通过分层人物、道具动画、镜头运动和独立字幕呈现完整口播。

原片：**79.1 秒 · 1080 × 1920 · 30 fps**。

## 动画预览

<img src="media/ppt-preview.gif" width="300" alt="AI 将三句话扩写成三十页 PPT，纸塔随机器动作增长">

[观看带原声的视频片段](#代表性视频片段)

## 成片截图

| PPT 扩成三十页 | 压缩成一句话 | 三句话绕一圈回来 |
| --- | --- | --- |
| <img src="media/screenshots/01-ppt-expansion.png" width="240" alt="PPT 纸塔增长，背景、战略、项目意义同屏"> | <img src="media/screenshots/02-summary-machine.png" width="240" alt="领导与机器人使用压缩机器"> | <img src="media/screenshots/03-notes-round-trip.png" width="240" alt="员工与机器人之间的文档传递"> |

| AI 批量投递与筛选 | 卖卡与卖 Token | 账单先提升了 |
| --- | --- | --- |
| <img src="media/screenshots/04-resume-filter.png" width="240" alt="两台机器人分别投递和筛选简历"> | <img src="media/screenshots/05-token-sellers.png" width="240" alt="卖卡与卖 Token 的商贩"> | <img src="media/screenshots/06-growing-bill.png" width="240" alt="Token 账单增长，人物无语反应"> |

## 代表性视频片段

可在下方播放器中观看。片段保留原片配音、音效和字幕，预览尺寸为 720 × 1280；播放器默认静音，点击音量按钮可开启声音。

### 1. PPT 扩写与压缩

原片 12.40–30.64 秒：三句话、纸塔增长、摇柄与压辊联动、总结结果、文档传递。

https://github.com/user-attachments/assets/c76cb745-8715-4b56-8332-ca3879e53e75

[下载 MP4](media/clips/01-ppt-expansion-and-summary.mp4?raw=true)

### 2. AI 投递与筛选简历

原片 41.52–55.16 秒：双方动作配合、连续文件流、筛选与角色反应。

https://github.com/user-attachments/assets/a02560c1-7ba9-4b18-a774-b522d4ca72f1

[下载 MP4](media/clips/02-resume-ai-vs-ai.mp4?raw=true)

### 3. Token 计费与账单

原片 63.36–79.10 秒：商贩、两次计费、账单增长与结尾。

https://github.com/user-attachments/assets/e753871d-46a7-467e-88eb-eaff5fcc361a

[下载 MP4](media/clips/03-token-billing.mp4?raw=true)

## 制作方式

- 使用统一人物与道具素材，保持造型、墨线和网点风格一致。
- 人物、手臂、纸张和机器分别控制，镜头围绕动作推进。
- 口播驱动镜头与字幕时间轴，中文文字独立绘制。
- 通过本地 Canvas/Skia 渲染画面，使用 FFmpeg 编码与合成音频。
