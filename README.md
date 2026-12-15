# 数字密码暴破安全计算报告

> **6 位纯数字密码 vs 12 位小写字母与数字混合密码：被暴力破解的时间差多少倍？**
> 副标题：数学职业小组课题研究

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-在线浏览-brightgreen)](https://peigen72.github.io/password-report/)
[![License](https://img.shields.io/badge/用途-学习与科普-blue)](#说明)

一份中英双语、图文结合的安全计算报告，以两组 ZIP（ZipCrypto）加密文件为对照，计算并验证两类密码在纯枚举暴力破解下的时间差距。

## 在线浏览

- **报告首页**：https://peigen72.github.io/password-report/
- **离线单文件版**：https://peigen72.github.io/password-report/password-report-standalone.html

![报告首页预览](https://peigen72.github.io/password-report/assets/img/start.png)

## 报告内容

1. **开场**：为什么要比较密码长度与字符集。
2. **时间计算**：列出算式，讲解键空间、每秒尝试次数与平均破解时间；区分 62 字符满集与 36 字符小写字母+数字两种模型。
3. **A/B 对照实验**：Group A 为 6 位纯数字，Group B 为 12 位小写字母与数字混合；记录两个 AI Agent 的完整实验过程与验证结果。
4. **密码的边界**：结合 Android/Windows 锁屏、信用卡、QQ/微信等现实场景，说明密码长度与复杂性之外的因素。

页面支持中文/English 切换，PC 端与移动端均可阅读。

## 实验截图

| 实验起始界面 | Group A 实验结束 |
| :---: | :---: |
| ![实验起始界面](https://peigen72.github.io/password-report/assets/img/start.png) | ![Group A 实验结束](https://peigen72.github.io/password-report/assets/img/a-final.png) |

| Group B 实验结束 | 验证截图 |
| :---: | :---: |
| ![Group B 实验结束](https://peigen72.github.io/password-report/assets/img/b-final.png) | ![验证截图](https://peigen72.github.io/password-report/assets/img/b-verify.png) |

图片独立链接：

| 图片 | 链接 |
| --- | --- |
| 实验起始界面 | https://peigen72.github.io/password-report/assets/img/start.png |
| Group A 实验结束 | https://peigen72.github.io/password-report/assets/img/a-final.png |
| Group B 实验结束 | https://peigen72.github.io/password-report/assets/img/b-final.png |
| 验证截图 | https://peigen72.github.io/password-report/assets/img/b-verify.png |

## 仓库结构

```text
.
├── index.html                         # 报告首页（依赖 assets 目录）
├── password-report-standalone.html    # 单文件离线版，图片与样式均已内嵌
├── assets/
│   ├── style.css
│   ├── main.js                        # 语言切换、锚点等交互
│   └── img/                           # 4 张实验截图
├── .nojekyll                          # 让 GitHub Pages 直接按静态文件发布
└── README.md
```

## 本地预览

```bash
git clone https://github.com/peigen72/password-report.git
cd password-report
# 直接双击 index.html，或启动一个本地静态服务器
python -m http.server 8000
```

然后访问 `http://localhost:8000/`。如果只需要单文件，直接打开 `password-report-standalone.html` 即可。

## 说明

- 本仓库用于学习、科普与实验记录，不构成任何安全承诺或攻击指导。
- 报告中的时间估算依赖假设的尝试速率，仅用于说明数量级差异，不代表任何具体设备的实测性能。
- 文中涉及的 Android/Windows、信用卡、QQ/微信等均为公开机制说明，未包含任何真实账号或凭据。
