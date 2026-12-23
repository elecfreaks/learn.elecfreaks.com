# AI Lens Pro Wiki 框架（编写规划）

依据《AI Lens Pro 内部使用培训 · 图文版》。本文件为目录规划，目录与文件名为建议，不代表现有仓库。标记：【待补充】缺少资料；【待验证】需实机或版本确认；【待发布】需正式发布后上线。

## 首页导航
- 第一次使用 → 快速入门（无需编程）
- 使用某个识别功能 → AI 应用教程
- 学习新物体或人脸 → 自学习分类 / 人脸检测与姓名识别
- 设置隐私及续航 → 系统设置
- 语音对话与控制 → 聊天 App / AI Agent
- 与主控一起编程 → MicroBlocks / MakeCode（库与兼容性待验证）
- 查找问题 → FAQ 与资源

## 建议目录（Docusaurus）

```text
ai-lens-pro/
├── index.md                         产品首页
├── introduction/
│   ├── overview.md                  产品介绍及套装清单
│   ├── hardware.md                  按键及硬件接口
│   └── specifications.md            技术规格
├── quick-start/
│   ├── first-use.md                 开机、充电、首页及操作
│   └── first-ai-experience.md        第一次颜色识别
├── ai-apps/
│   ├── index.md                     应用总览与选择指南
│   ├── ball-recognition.md          小球识别
│   ├── color-recognition.md         颜色识别
│   ├── face-detection.md            人脸检测与姓名识别
│   ├── expression-recognition.md    表情识别
│   ├── gesture-recognition.md       手势识别
│   ├── pose-recognition.md          姿态识别
│   ├── line-tracking.md             巡线识别
│   ├── object-recognition.md        物体识别
│   ├── object-tracking.md           物体追踪
│   ├── card-recognition.md          卡片识别
│   ├── ocr.md                       光学字符识别
│   ├── code-recognition.md          图码识别
│   ├── self-learning.md             自学习分类
│   └── rhythm-detection.md          节奏检测
├── chat-agent/
│   ├── index.md                     聊天 App 介绍
│   ├── configure-agent.md           Agent配置
│   ├── voice-chat.md                语音对话
│   └── voice-control.md             语音控制
├── system-and-tools/
│   ├── settings.md                  系统设置概览
│   ├── privacy.md                   人脸姓名识别隐私开关
│   ├── power.md                     电源及无接触自动休眠
│   ├── camera-album.md              相机和相册
│   ├── remote-files.md              远程文件管理
│   └── firmware.md                  固件更新及版本记录
├── programming/
│   ├── index.md                     支持主控与平台对照
│   ├── hardware-connection.md       IIC接线与供电注意事项
│   ├── microblocks.md               Nezha ESP32连接及库加载
│   ├── makecode.md                  micro:bit连接及库加载
│   └── block-reference.md           积木说明与返回数据
├── examples/
│   ├── index.md                     按功能、平台查找案例
│   ├── color-rgb.md                 颜色识别控制RGB
│   └── gesture-robot.md             手势控制小车
└── support/
    ├── faq.md                       识别、连接、设置等问题
    └── downloads.md                 固件、识别卡、库、程序、支持
```

## 内置AI应用页面（14项）

| 分类 | 应用 | 需补充/验证的核心内容 |
|---|---|---|
| 基础视觉 | 小球识别、颜色识别 | 支持颜色、目标数量、参数、识别结果与范围 |
| 人体交互 | 人脸检测、表情识别、手势识别、姿态识别 | 支持类别、多人处理、姓名录入/识别/删除、隐私设置、实际识别示例 |
| 机器人感知 | 巡线识别、物体识别、物体追踪 | 支持类别、目标选择、追踪初始化与丢失、输出数据 |
| 信息读取 | 卡片识别、光学字符识别、图码识别 | 识别卡资源及ID、OCR字符范围、支持图码类型、返回格式 |
| AI学习 | 自学习分类 | 采集、训练或学习流程、类别上限、保存与清除、实测结果 |
| 声音 | 节奏检测 | 输入条件、参数、输出值及适用场景 |

上述为教程应解释的内容，不预设未确认的模型能力或具体数值。

## 其他页面重点及缺口

| 栏目 | 已有资料/内容 | 待补充或验证 |
|---|---|---|
| 产品介绍 | 产品按键和硬件接口图、首页App概览 | 最终规格、套装清单、充电/电源指示及功能键完整说明 |
| 快速入门 | 独立使用；选颜色识别App并观察屏幕结果 | 开关机、首次启动、手势/按键或触控的准确操作、实机截图 |
| 隐私 | 设置 → 应用设置；带姓名识别须打开相应隐私开关 | 开关名称、默认状态、姓名录入/管理/删除流程、授权与数据存储说明 |
| 功耗 | 设置 → 电源；自定义无接触自动休眠 | 休眠时长选项、判定机制、唤醒方式、休眠对IIC及Agent的影响 |
| 聊天 App | 配置Agent进行语音对话和控制；旧首页图未含聊天App | 新首页、聊天与配置界面、支持模型/网络/API、控制对象和指令、正式版本 |
| 工具 | 相机、相册、远程文件管理 | 拍摄/存储/传输/删除及权限流程；TF卡兼容规格 |
| 固件 | 独立产品更新入口规划 | 更新工具、正式下载地址、版本与更新/恢复操作 |
| 主控联动 | IIC；Nezha ESP32蓝色IIC接口；micro:bit需兼容扩展板 | 兼容型号与接线、MicroBlocks/MakeCode实际库路径及版本、初始化与数据返回；Floaino暂未接入 |
| 案例 | 颜色识别→RGB、手势→小车 | 实测接线、代码、预期效果、异常处理；按正式库能力扩展 |
| FAQ | 识别不到、姓名不显示、连接失败、自动休眠、Agent异常 | 实机复现、故障排查及技术支持链接 |

## 每个AI应用的统一教程模板
1. 功能简介：能识别什么，适用什么场景。
2. 本机操作：打开App，完成必要设置或学习，观察真实识别画面。
3. 参数和结果：支持的类型、输出含义、限制、识别条件。
4. 编程使用：链接到已验证的积木/API及示例（不支持时明确说明）。
5. 应用案例：可复现的输入、预期结果和故障排查。
6. 隐私或安全提示（仅适用时）。

## 发布优先级
- P0：产品介绍、快速入门、14个AI应用教程、隐私、电源、FAQ。
- P1：主控连接及积木说明、已验证项目、聊天App（正式发布后）、相机/相册/文件管理。
- P2：高级AI Agent控制、更多机器人和AI综合案例。

中文与英文Wiki保持相同目录与稳定链接。每个App使用独立页面，首页应用概览可链接到对应页面。现有Wiki位置和slug应先核对再迁移；内部测试和【待补充】标签不直接显示给客户。
