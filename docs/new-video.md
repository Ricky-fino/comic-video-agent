# 用同一套素材制作下一条视频

这个项目提供可复用的人物、道具、动作实现和完整参考工程。制作新视频仍需要按新脚本编排镜头；当前没有“填任意文案就自动生成全部动画”的参数化引擎。

## 1. 确认新脚本

把主题、受众、目标时长交给 AI。先形成口播，再根据用户修改确认当前稿。已确认稿不恢复旧版本。职场吐槽使用具体场景和动作推进，结尾一句收住。

可直接使用：

> 使用 comic-video-agent，为“一个人用 AI 写长邮件，另一个人用 AI 总结”写一条约 60 秒的职场吐槽口播。先给我脚本，确认前不开始制作视频。

## 2. 建立新项目

```sh
python3 scripts/new_project.py projects/my-next-video
```

这是原案例的可运行副本。`STATE.md` 会明确提醒尚未替换的部分。命令拒绝覆盖同名目录。把最新稿放入 `script.md`，录音放入 `audio/narration.flac`；其他格式可用 `ffmpeg -i input.wav -c:a flac audio/narration.flac` 转为无损 FLAC。

## 3. 按录音建立时间轴

逐句记录开始、结束、字幕。抽查开场、转折和末句。每个镜头写明时段、主体动作、使用素材和画面变化。新片长度以自己的录音为准；同时修改 config.js、build.py 和 full-scenes.js 的相关长度与边界。参考案例 25 镜头不是数量要求。

素材 `assets/catalog.json` 共 33 项与 1 个背景。先选择能表现新动作的角色和道具。缺少的素材另行生成；生图需要使用者的工具或服务。已有本片素材全部随包提供。

## 4. 修改镜头代码

可以复用纸塔增长、压辊联动、文件流、计费、账单等动作，但必须修改与新片不符的台词、道具文字、场景函数和时间常量。不要仅替换字幕和录音。

可直接交给 AI：

> 脚本已确认。使用 projects/my-next-video 中的录音与脚本，读取素材索引，复用已有角色与纸张动画。先更新每句时间轴和分镜，再实现新镜头，保留原案例。完成关键帧与局部检查后输出草片。

## 5. 检查并导出

```sh
python3 scripts/render.py stills --project projects/my-next-video --times 0,5,10
python3 scripts/render.py draft --project projects/my-next-video
python3 scripts/render.py final --project projects/my-next-video
```

检查手与物件连接、运动中间帧、脸部遮挡、脚底承托、字幕和接缝。收齐一轮意见后一起修正。只改局部时用 `--start` 与 `--duration` 验证，通过后再出全片。交付有字幕视频、按需无字幕版和字幕文件。
