# Comic Video Agent

AI 漫画视频制作项目，基于 [Cinecode](https://github.com/sarpstar/cinecode) 扩展中文制作流程与复古职场漫画模板。

**当前已发布：成片截图、带原声的视频片段与动画预览。Skill 安装包、可复现工程和教程正在整理。**

## 案例：AI 到底创造了什么价值？

《AI 到底创造了什么价值？》采用复古职场漫画风格，通过分层人物、道具动画、镜头运动和独立字幕呈现完整口播。

原片：**79.1 秒 · 1080 × 1920 · 30 fps**。

## 动画预览

<a href="media/clips/01-ppt-expansion-and-summary.mp4"><img src="media/ppt-preview.gif" width="300" alt="AI 将三句话扩写成三十页 PPT，纸塔随机器动作增长"></a>

[观看带原声的完整片段](media/clips/01-ppt-expansion-and-summary.mp4)

## 成片截图

| PPT 扩成三十页 | 压缩成一句话 | 三句话绕一圈回来 |
| --- | --- | --- |
| <img src="media/screenshots/01-ppt-expansion.png" width="240" alt="PPT 纸塔增长，背景、战略、项目意义同屏"> | <img src="media/screenshots/02-summary-machine.png" width="240" alt="领导与机器人使用压缩机器"> | <img src="media/screenshots/03-notes-round-trip.png" width="240" alt="员工与机器人之间的文档传递"> |

| AI 批量投递与筛选 | 卖卡与卖 Token | 账单先提升了 |
| --- | --- | --- |
| <img src="media/screenshots/04-resume-filter.png" width="240" alt="两台机器人分别投递和筛选简历"> | <img src="media/screenshots/05-token-sellers.png" width="240" alt="卖卡与卖 Token 的商贩"> | <img src="media/screenshots/06-growing-bill.png" width="240" alt="Token 账单增长，人物无语反应"> |

## 代表性视频片段

点击标题打开 MP4；片段保留原片配音、音效和字幕，预览尺寸为 720 × 1280。

| 片段 | 原片时间 | 展示内容 |
| --- | --- | --- |
| [PPT 扩写与压缩](media/clips/01-ppt-expansion-and-summary.mp4) | 12.40–30.64 秒 | 三句话、纸塔增长、摇柄与压辊联动、总结结果、文档传递 |
| [AI 投递与筛选简历](media/clips/02-resume-ai-vs-ai.mp4) | 41.52–55.16 秒 | 双方动作配合、连续文件流、筛选与角色反应 |
| [Token 计费与账单](media/clips/03-token-billing.mp4) | 63.36–79.10 秒 | 商贩、两次计费、账单增长与结尾 |

## 制作方式

- 使用统一人物与道具素材，保持造型、墨线和网点风格一致。
- 人物、手臂、纸张和机器分别控制，镜头围绕动作推进。
- 口播驱动镜头与字幕时间轴，中文文字独立绘制。
- 通过本地 Canvas/Skia 渲染画面，使用 FFmpeg 编码与合成音频。
