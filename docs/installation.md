# 新电脑安装

本包包含原始 Cinecode、中文漫画制作入口、人物与道具、原案例录音、中文字体和渲染程序。内置案例的图片和声音已经提供，复现不需要生图服务、配音服务或 API key。安装依赖需要联网；安装完成后可离线渲染。

## 1. 准备运行环境

需要 Node.js **22 或以上**、Python **3.9 或以上**，以及包含 `libx264`、AAC 的 FFmpeg（含 ffprobe）。漫画案例使用 Skia，不需要 Chrome。原版 Cinecode 的浏览器／Three.js 路线另需 Chrome，见其原版 README。

macOS（已有 Homebrew）：

```sh
brew install node python ffmpeg
```

Windows（PowerShell，已有 winget）：

```powershell
winget install OpenJS.NodeJS.LTS
winget install Python.Python.3.12
winget install Gyan.FFmpeg
```

Windows 安装后重新打开终端，以下命令中的 `python3` 可改为 `py -3`。本包脚本不依赖 Bash。

Ubuntu / Debian：安装 Node.js 22+，再执行 `sudo apt install python3 ffmpeg`。系统源中的 Node 版本可能偏旧，使用 [Node.js 官方安装页](https://nodejs.org/en/download)提供的当前平台方法。

检查：

```sh
node --version
python3 --version
ffmpeg -version
ffprobe -version
```

## 2. 下载并安装项目依赖

可在仓库页面选择 **Code → Download ZIP** 并解压，也可以：

```sh
git clone https://github.com/Ricky-fino/comic-video-agent.git
cd comic-video-agent
python3 scripts/setup.py
```

`setup.py` 只在当前项目安装固定版本 `@napi-rs/canvas@0.1.100`，随后检查其原生组件、字体与 FFmpeg；不安装全局 npm 包，不收集或要求密钥。平台对应的原生依赖由 npm 选择。请保留 npm 自动生成的 `package-lock.json`，便于记录该次安装。

## 3. 验证第一段视频

```sh
python3 scripts/render.py final --start 17.8 --duration 4
```

输出为 `examples/ai-value/out/final.mp4`，4 秒、1080×1920，包含字幕和原声。实际渲染速度取决于 CPU。

## 4. 安装给 AI 客户端

若只是运行案例，无需此步。要让支持目录式 Skill 的客户端发现它，把**整个项目**装入该客户端的技能目录，不要只复制 SKILL.md：

```sh
python3 scripts/install.py --target ~/.agents/skills
```

上例为 `.agents/skills` 目录布局；若你的客户端使用 `.codex/skills`、`.claude/skills` 或自定义路径，替换 `--target`。程序会创建 `comic-video-agent/` 与 `cinecode/` 两个目录，后者是原始 Cinecode 副本。目标已存在时停止，避免覆盖已有安装。

安装后的项目有独立的依赖目录，再运行一次：

```sh
cd ~/.agents/skills/comic-video-agent
python3 scripts/setup.py
```

在客户端中刷新技能列表或开启新会话。可以说：

> 使用 comic-video-agent，先检查环境，再复现内置案例的 17.8–21.8 秒片段。

路径式 Skill 的发现方式因客户端而异。也可直接让 AI 读取安装目录中的 SKILL.md。订阅和 AI 生图／配音能力由使用者自己的客户端提供。

## 故障处理

| 现象 | 处理 |
| --- | --- |
| 找不到 node、ffmpeg、ffprobe | 安装系统依赖并重新打开终端，检查 PATH |
| `Cannot find module '@napi-rs/canvas'` | 在项目根目录重新运行 setup.py |
| 原生组件无法载入 | 删除本项目 node_modules 后重新安装；不要从其他系统复制 node_modules |
| npm 下载失败 | 检查网络、代理和 npm registry 后重试；已有完整 npm 缓存可用 `setup.py --offline` |
| 字体缺失或方框字 | 确认 fonts/ 中两款 Noto 字体完整，运行 doctor.py |
| 修改字幕后又变回去 | 修改 assets/config.js 或 scripts/build.py，不直接改生成的 full-config.js |
| 文件仍显示旧视频 | 检查实际 output 路径，播放器重新载入，留意有字幕和 clean 版的区别 |

Windows、macOS、Linux 全新环境已通过安装与短片渲染验证，完整记录见 [validation.md](validation.md)。
