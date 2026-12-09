<div align="center">

# 🧪 AI-Lab · 酱鸡的 AI 实战实验室

**按期收录零基础也能复现的开源 AI 项目、创意动效 Demo、Agent Skill 实测与保姆级提示词模板**

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![Episodes](https://img.shields.io/badge/Episodes-EP01%20Updated-ff5526)](#%E6%8C%89%E6%9C%9F%E9%A1%B9%E7%9B%AE%E7%B4%A2%E5%BC%95)
[![GitHub Stars](https://img.shields.io/github/stars/zero7room/ai-lab?style=social)](https://github.com/zero7room/ai-lab)

<p>
  <img src="./ep01-papercraft-worlds/docs/images/demo-unfold.gif" alt="EP01 纯代码 3D 立体纸雕世界实机演示" width="720" />
</p>

*点个 **Star ⭐** 收藏本实验室，后续每期视频的完整源码、工程案例与提问模板都会按期同步更新在这里！*

</div>

---

## 📚 按期项目索引

| 期数 | 目录入口 | 核心主题 | 技术栈 / 关联 Skill | 亮点速览 |
| :---: | :--- | :--- | :--- | :--- |
| **EP 01** | [`ep01-papercraft-worlds/`](./ep01-papercraft-worlds/) | **0 积分做 3D 立体书 & 粘土定格动画** | `Three.js` · `xikhar/papercraft` · `lemomo-ai/lemo-animi` | 6 个 100% 纯代码 3D 立体纸雕世界 + 昼夜流转 + 随行翻折 + 自动化渲染 MP4 |
| **EP 02** | *持续更新中…* | 敬请期待（欢迎在视频评论区或 Issue 许愿） | — | — |

---

## 🗂️ 仓库结构说明

```text
ai-lab/
├── README.md                     # 实验室总导航（按期持续更新）
├── ep01-papercraft-worlds/       # 第 01 期：纯代码 3D 立体纸雕六界源码与图文说明
│   ├── README.md                 # 详细图文文档与运行指南
│   ├── gallery.html              # 六界画廊总入口
│   ├── index.html                # 3D 实时交互入口
│   └── docs/images/              # 实机预览图与动图
├── prompts/                      # 每期实测可直接抄的提问模板合集
│   └── ep01-animation-skills.md  # 第 01 期：papercraft & lemo-animi 提问模板
└── skills/                       # 自研与整理的 Agent Skill 收藏区
```

---

## 🌟 本期精选预览：EP 01 · 六界纯代码 3D 立体纸雕

> 0 生图模型 · 0 视频大模型 · 100% 浏览器纯代码实时生成，点击进入 👉 [`ep01-papercraft-worlds/README.md`](./ep01-papercraft-worlds/README.md)

<p align="center">
  <img src="./ep01-papercraft-worlds/docs/images/00-six-worlds-collage.jpg" alt="六界原创立体纸雕总览" width="100%" />
</p>

### 快速本地体验 EP 01

```bash
git clone https://github.com/zero7room/ai-lab.git
cd ai-lab/ep01-papercraft-worlds
npm install
npm run dev
# 浏览器打开 http://localhost:4173/gallery.html 即可点击漫游全部 6 个 3D 立体世界！
```

---

## 💡 提示词模板 & Skill 清单

- 📝 **第 01 期小白直接抄作业模板**（含 `papercraft` 与 `lemo-animi` 一键安装指令 + 亲子绘本/科普短片实测 Prompt）：[`prompts/ep01-animation-skills.md`](./prompts/ep01-animation-skills.md)
- 🛠️ **自定义与推荐 Skill 目录**：[`skills/README.md`](./skills/README.md)

---

## 📄 开源协议

本仓库代码采用 [MIT License](./LICENSE) 开源，欢迎 Star ⭐、Fork 与二次创作！
