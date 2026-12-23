# Nezha ESP32 Wiki 框架（编写规划）

依据《Nezha ESP32 内部使用培训 · 系统与排版优化版》。本文件为目录规划，不是可直接上线的完整教程。目录名和文件名为建议，不代表已存在于仓库。标记：【待补充】缺少资料；【待验证】需实机或版本确认；【待发布】仅在正式发布验收后上线。

## 首页导航
- 第一次使用 → 快速入门
- 拖拽积木编程 → MicroBlocks
- Python 编程 → MicroPython / Thonny
- 自然语言编程 → ELECFREAKS-IDE
- 连线式 AI 编程 → Floaino（正式发布后展示）
- 语音交互与控制 → AI Agent
- 查找传感器、电机和案例 → 硬件扩展与套装
- 更新固件或遇到问题 → 固件更新 / FAQ

## 建议目录（Docusaurus）

```text
nezha-esp32/
├── index.md                         产品首页
├── introduction/
│   ├── overview.md                  产品介绍、核心卖点
│   ├── hardware.md                  按键、接口、板载功能
│   └── specifications.md            技术规格、电源及指示灯
├── quick-start/
│   ├── first-use.md                 开机、充电、基本按键
│   ├── choose-programming.md        固件与编程方式选择
│   └── first-project.md             第一个光照/RGB案例
├── onboard-system/
│   ├── microblocks-system.md        主界面、Program、System
│   └── micropython-system.md        主界面、配网、网络记忆
├── firmware/
│   ├── device-studio.md             固件烧录、切换及备份
│   └── release-notes.md              固件版本与更新记录
├── microblocks/
│   ├── online.md                    在线版、USB/BLE连接、加载库
│   ├── offline.md                   离线安装和编程
│   ├── program-management.md        项目保存与板端独立运行
│   ├── block-reference.md            积木库说明
│   └── examples/                    基础案例
├── micropython/
│   ├── thonny.md                    文本编程、文件与部署
│   ├── api-reference/               板载、传感器、电机等 API
│   ├── vibe-coding/
│   │   ├── index.md                 平台介绍与支持形态
│   │   ├── connect-device.md        选择形态、连接、同步
│   │   ├── configure-api.md          网页 AI 服务配置
│   │   └── first-project.md         自然语言编程、修改、运行
│   ├── floaino/
│   │   ├── index.md                 平台介绍与节点编程
│   │   ├── connect-device.md        正式版连接与 Ready 状态
│   │   ├── hardware-nodes.md         板载与 PlanetX 节点
│   │   └── examples.md              模拟流、摄像头 AI 联动
│   └── examples/                    MicroPython 基础案例
├── ai-agent/
│   ├── index.md                     板端 Agent 能力介绍
│   ├── configure-agent.md           Device Studio 配置与写入
│   ├── onboard-setup.md             板载配网及独立使用
│   ├── custom-hardware.md           硬件脚本和提示词
│   └── examples.md                  语音交互与控制案例
├── hardware-extension/
│   ├── compatibility.md             接口类型与兼容性表
│   ├── planetx.md                   行星系列模块索引
│   ├── smart-motor.md                智能电机、机器人控制
│   ├── ai-lens-pro.md               AI Lens Pro 联动
│   └── smart-iot.md                 联网、数据上传、仪表盘
├── kits-and-projects/
│   ├── climate-action-kit.md        城市气候守护套装入口
│   └── projects.md                  机器人、AI、IoT综合案例索引
└── support/
    ├── faq.md                       故障排查
    └── downloads.md                 固件、软件、库、代码、支持
```

## 页面内容和待补充项

| 栏目 | 应呈现的内容 | 需补充/验证 |
|---|---|---|
| 产品介绍 | 接口图、8+4接口、彩屏、光敏、双麦、IMU、RGB、扬声器、Wi-Fi/BLE、按键 | 最终规格、电源指示及充电/续航测试口径 |
| 快速入门 | A返回、B切换、C确认；固件选择；光照读取与RGB响应 | 出厂默认固件、首开流程、最终可运行示例 |
| 板载系统 | MicroBlocks Run/Save As/Load/Delete；系统查看蓝牙名、语言、部分传感器；MicroPython配网与网络记忆 | 系统菜单完整截图、可调用模块、网络及Agent配置实际步骤 |
| 固件 | https://www.smartiot.space/nezha/；连接、选固件、安装、成功状态；Flash清空警告 | 正式固件版本、兼容关系、恢复步骤；公开入口确认 |
| MicroBlocks | USB-C/BLE；Add Library；项目与板端程序管理 | 官方正式入口及库路径、离线安装包、支持系统、BLE离线实测；测试版入口 https://microblocks.fun/run-pilot/ 与路径 Work in Progress → PlanetX → Nezha → Nezha ESP32 仅作测试参考 |
| Thonny | https://thonny.org/；解释器、串口、Shell、F5、Files、独立运行 | 固件与库版本、完整API、启动规则、实测代码 |
| Vibe Coding | 选择主控盒/麦轮小车 → USB连接同步 → Agent API → 自然语言生成 → MicroPython修改 → 下载运行 | IDE正式网址、发布版本、兼容服务及配置、可运行案例；机器人脑袋和积木编辑【待发布/待验证】 |
| Floaino | https://floaino.com/playground；选设备→连接→Ready；板载和PlanetX节点、模拟输入、浏览器摄像头AI | 正式发布及直接连接实测；测试版7个py文件仅留内部测试资料，正式版不要求手动准备；AI Lens Pro暂未接入 |
| AI Agent | Wi-Fi、模型、API Key、角色、音色、硬件知识，写入并运行；无电脑配置与网络记忆 | 板载配置完整截图、支持服务、网络要求、完整robot_car.py和提示词、指令与安全限制；网页IDE API与板端Agent分开 |
| 硬件扩展 | 黄色模拟/数字、橙色数字、蓝色IIC、红色电机；PlanetX、智能电机、AI Lens Pro、Smart IoT | 模块及版本兼容表、接线图、具体程序、Smart IoT操作步骤 |
| 套装 | 气候套装入口、自动降温/遮阳、智慧低碳候车站、城市气候安全站 | 最终案例数及目录、搭建图、已验证程序；16案例扩展规划不直接当作已交付内容 |
| 支持 | 连接失败、找不到库、烧录失败、网络/API问题、程序无法独立运行 | 实测故障现象、解决方法、下载链接、技术支持入口 |

## 教程统一模板
1. 本节目标与效果图
2. 所需固件/版本、硬件、软件及前置教程
3. 接线图（板载实验可省略）
4. 操作步骤（截图配少量文字）
5. 完整可运行程序或可下载项目
6. 预期结果与常见问题
7. 下一步学习 / 相关API

## 发布优先级
- P0：产品介绍、快速入门、板载系统、固件、MicroBlocks、Thonny、FAQ。
- P1：已验证的API、Agent、硬件扩展、气候套装案例。
- P2：Vibe Coding/Floaino在各自正式发布且操作经过验证后上线；未完成的机器人形态、积木代码编辑不作客户承诺。

中文与英文文档建议采用相同目录结构，沿用现有Wiki的产品入口、slug及链接；目录迁移前核对现有仓库，避免断链。每个分类用index.md作为导航页，按sidebar_position排序，图片及程序使用稳定资源链接。所有【待补充】【待验证】【待发布】为内部编辑标记，不应直接显示在正式客户教程中。
