<p align="left"><a href="../README.md">← 返回 AI-Lab 总仓库</a></p>

<div align="center">

# 🏮 Papercraft Worlds · 六界纯代码 3D 立体纸雕世界

**0 生图模型 · 0 视频大模型 · 0 外部贴图与音频 · 100% 纯代码（Three.js + Canvas + Web Audio）实时生成**

[![Three.js](https://img.shields.io/badge/Three.js-0.187.0-black?logo=three.js)](https://threejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![Skill: xikhar/papercraft](https://img.shields.io/badge/Built%20with-xikhar%2Fpapercraft-ff5526)](https://github.com/xikhar/papercraft)

<p>
  <img src="./docs/images/demo-unfold.gif" alt="立体纸雕从纸面自动立起实机演示" width="760" />
</p>

*所有房屋、拱桥、树木、星象仪、水流光影、纸张纹路与毛毡钢琴配乐，全部由浏览器实时代码生成。*

</div>

---

## ✨ 项目简介

**Papercraft Worlds** 是基于开源 AI Agent Skill [`xikhar/papercraft`](https://github.com/xikhar/papercraft) 实测构建的 **6 个 100% 原创 3D 立体折纸书世界**与电影级短片渲染工程。

与传统需要 Blender / C4D 精细建模、或依赖 AI 视频平台抽卡烧积分的方案不同，本项目完全用 **纯代码程序化折纸结构 + Canvas 多层手绘印制纹理 + Three.js 实时渲染** 构建：

- 📖 **真实立体书机关**：一键合上/展开整本立体书，支持「随行翻折」模式——角色走到哪儿，沿途树木、拱桥和房屋自动从纸面带过冲回弹地立起来。
- 🌅 **四时刻丝滑日夜流转**：支持晨光、暮金、绯霞、星夜实时渐变，联动窗灯、街灯点光源、萤火虫、孔明灯与主角手提灯笼。
- 🎹 **纯代码毛毡钢琴与纸张拟音**：零外部音频文件，Web Audio API 实时合成童话风钢琴曲及空间化翻折/脚步声。
- 🎬 **一键自动化导出高清成片**：内置 Playwright + Headless Chrome + FFmpeg 离线确定性渲染管线，可直接输出 1600×900 剧照、六界画廊图鉴与带音轨 MP4 视频。

---

## 🌍 六大原创立体纸雕世界

打开 `gallery.html` 可浏览全部 6 个原创立体世界，点击任意卡片即可直接进入 3D 实时漫游：

<p align="center">
  <img src="./docs/images/00-six-worlds-collage.jpg" alt="六界原创立体纸雕总览" width="100%" />
</p>

| 01 · 星潮灯屿（奇幻岛屿） | 02 · 星象古书阁（室内剖面） | 03 · 巨鲸珊瑚海沟（深海奇观） |
| :---: | :---: | :---: |
| <img src="./docs/images/world-01-astral.jpg" alt="星潮灯屿" width="320" /> | <img src="./docs/images/world-02-library.jpg" alt="星象古书阁" width="320" /> | <img src="./docs/images/world-03-whale.jpg" alt="巨鲸珊瑚海沟" width="320" /> |
| 观星塔三轴星象仪、朱红月亮拱桥、提灯漫游 | 宝石玫瑰窗、炉火壁炉、旋转天球仪与魔法书 | 母子座头鲸、亚特兰蒂斯遗迹、珍珠巨蚌 |

| 04 · 暮光摩天轮乐园（机械乐园） | 05 · 红岩热气球峡谷（自然奇观） | 06 · 蔚蓝海岸小镇（海滨港湾） |
| :---: | :---: | :---: |
| <img src="./docs/images/world-04-carnival.jpg" alt="暮光摩天轮乐园" width="320" /> | <img src="./docs/images/world-05-canyon.jpg" alt="红岩热气球峡谷" width="320" /> | <img src="./docs/images/world-06-seaside.jpg" alt="蔚蓝海岸小镇" width="320" /> |
| 维多利亚摩天轮、旋转木马、马戏帐篷与气球 | 三层红岩石拱、阶梯方山、绿洲营地与热气球 | 红白灯塔、彩色海崖排屋、蓝顶教堂与帆船 |

---

## 🎨 旗舰世界《星潮灯屿》工艺细节

### 1. 立体书展开瞬间 & 纸雕近景细节

| 立体书从桌面立起瞬间 | 朱红月亮拱桥 & 提灯小观星师近景 |
| :---: | :---: |
| <img src="./docs/images/01-midrise-unfold.jpg" alt="立体书展开瞬间" width="460" /> | <img src="./docs/images/07-closeup-hero-bridge.jpg" alt="月亮拱桥近景" width="460" /> |

### 2. 四时刻光影流转 & 网页实时交互面板

| 晨光全景 | 绯霞交互控制台 | 星夜萤火虫 |
| :---: | :---: | :---: |
| <img src="./docs/images/02-day-overview.jpg" alt="晨光全景" width="320" /> | <img src="./docs/images/08-interactive-ui-dusk.jpg" alt="实时交互面板" width="320" /> | <img src="./docs/images/05-night-overview.jpg" alt="星夜全景" width="320" /> |

- **三层八角折纸观星塔 + 实心镂空三轴星象仪**：可随整本立体书一键压平折叠并逐层弹起。
- **物理步行场（`WalkField`）**：角色可真实走过朱红弧形拱桥、穿过镂空月亮门，全步态通过 `0` 穿模检测。
- **网页交互控制栏**：支持 `WASD`/方向键漫游、鼠标拖拽视角、一键切换晨光/暮金/绯霞/星夜、合上立体书、随行翻折与导演运镜模式。

---

## 🚀 快速开始

### 1. 本地实时体验（零构建，30 秒跑起来）

```bash
git clone https://github.com/zero7room/ai-lab.git
cd ai-lab/ep01-papercraft-worlds
npm install
npm run dev
```

启动后在浏览器打开以下任意入口：

| 访问地址 | 说明 |
| :--- | :--- |
| `http://localhost:4173/gallery.html` | **六界画廊总入口**（点击任意卡片实时进入 3D 世界） |
| `http://localhost:4173/` | 旗舰世界《星潮灯屿》默认交互模式 |
| `http://localhost:4173/?proximity` | **随行翻折模式**（角色走到哪，周边景物从纸面立起） |
| `http://localhost:4173/?director` | **电影导演运镜模式**（自动滑轨推拉 + 昼夜流转） |
| `http://localhost:4173/?world=library` | 直接进入指定世界（支持 `astral` / `library` / `whale` / `carnival` / `canyon` / `seaside`） |

### 2. 自动化渲染高清剧照与 MP4 成片

需要本机已安装 Google Chrome 与 FFmpeg：

```bash
# 渲染全部 6 个世界的高清图 + 1920x1080 六界总览图鉴
npm run render:collage

# 渲染《星潮灯屿》多时刻高清剧照与近景
npm run render:stills

# 渲染 20 秒 1280x720@30fps 导演运镜成片（含程序化钢琴配乐 + 纸张拟音）
npm run render:video
```

所有本地渲染输出默认写入 `renders/` 目录（已加入 `.gitignore`，保持仓库轻量整洁）。

---

## 📁 项目结构

```text
papercraft-worlds/
├── gallery.html            # 六界原创立体纸雕总览画廊页
├── index.html              # 3D 交互控制台与 Three.js ImportMap 入口
├── lib/                    # Papercraft 纯代码核心引擎（2D/3D 折纸、动效、生态、配乐与拟音）
├── src/
│   ├── main.js             # 多世界路由与启动器
│   ├── harness.js          # 渲染管线、移轴景深、步行物理场与录制框架
│   ├── palette.js          # 原创色板、四时刻灯光预设与五声钢琴乐谱
│   ├── prints.js           # Canvas 多层手绘拼贴纹理印制器
│   ├── structures.js       # 观星塔星象仪、月亮桥、月亮门、茶屋与提灯主角
│   ├── craft-kit.js        # 通用可复用折纸组件工具箱
│   ├── scene.js            # 《星潮灯屿》场景编排、随行翻折与导演运镜
│   └── worlds.js           # 其余 5 大原创世界构建逻辑
├── scripts/render.mjs      # Playwright + Chrome + FFmpeg 离线自动化渲染脚本
└── docs/images/            # README 与画廊使用的轻量压缩预览图及动图
```

---

## 🙌 致谢与参考

- 底层纯代码 3D 立体纸雕引擎与 AI Agent Skill 方法论源自开源项目：[`xikhar/papercraft`](https://github.com/xikhar/papercraft)
- 如果你想用自己的 AI Agent（Claude Code / Codex / OpenCode 等）一句话生成属于你的立体书世界，可直接安装原 Skill：
  ```bash
  npx skills add xikhar/papercraft
  ```
- 本仓库代码采用 [MIT License](./LICENSE) 开源，欢迎 Star、Fork 和二次创作！
