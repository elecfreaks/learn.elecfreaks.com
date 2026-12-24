---
sidebar_position: 10
sidebar_label: "案例08：综合环境管家 · 本地闭环智能温室"
description: "让一块 micro:bit 同时管理浇水、灯光和温湿度显示。水泵看土壤湿度，彩虹灯看温度，OLED 在满足警报条件时显示提示。"
---

# 案例08：综合环境管家 · 本地闭环智能温室

import styles from './_lesson.module.css'

<div className={styles.lesson}>

## 简介

让一块 micro:bit 同时管理浇水、灯光和温湿度显示。水泵看土壤湿度，彩虹灯看温度，OLED 在满足警报条件时显示提示。

![连接灌溉装置、传感器、彩虹灯和显示屏的温室](./images/daylight_case_08_intro.jpg)

## 教学目标

1. 把土壤湿度、温度和空气湿度分配给不同的判断条件。

2. 按循环顺序追踪读数、动作和屏幕变化。

## 教学准备

| 图片 | 名称 | 数量 | 备注 |
| --- | --- | --- | --- |
|  | 未来农场套装 | 1 | 本节用到的配件见下方清单 |
| ![micro:bit](./images/prep_microbit.png) | micro:bit | 1 | 自行准备 |
| ![PC](./images/prep_pc.png) | PC | 1 | 自备电脑和 USB 数据线 |

**本节配件**　花瓣基础扩展板、土壤湿度传感器、水泵套件、RGB 彩虹灯、温湿度传感器、OLED 显示屏及 5 根四芯线。

## 课程引入

土壤很干，但空气很湿，水泵会开吗？先分别找出水泵和警报读取的变量，再对照屏幕判断。

## 项目制作

### 硬件连接

断开电源，将 micro:bit 的 LED 点阵朝向自己，插入花瓣基础扩展板（Petal:bit）的黑色插槽。按下图用四芯线连接模块。

1. **J1** 接土壤湿度传感器。
2. **J2** 接水泵驱动板，再把水泵的两芯插头接到驱动板。
3. **J4** 接 RGB 彩虹灯。
4. **IIC** 接温湿度传感器。
5. **IIC** 接 OLED 显示屏。

![J1 接土壤湿度传感器，J2 接水泵套件，J4 接 RGB 彩虹灯，IIC 接温湿度传感器，IIC 接 OLED 显示屏](./images/case08-petalbit-connection.png)

让土壤探针接触基质，温湿度传感器留在空气中。固定水管，把出水口对准接水杯。灯光由温度控制，遮住点阵不会触发补光。

### 编程平台

图形化编程平台 [MakeCode](https://makecode.microbit.org/)：[https://makecode.microbit.org/](https://makecode.microbit.org/)

### 新建项目

1. 打开 [https://makecode.microbit.org/](https://makecode.microbit.org/)

   ![MakeCode 首页](./images/setup_01_newproject_home.png)

2. 点 **New Project** 新建项目

   ![点击 New Project](./images/setup_02_newproject_click.png)

3. 输入项目名称（如 `smart_farm_08`）并点 **Create**

   ![输入项目名称并点击 Create](./images/setup_03_name_create.png)

### 添加软件库

1. 在 MakeCode 编程界面的 Toolbox 点击 **Extensions**

   ![点击 Extensions](./images/setup_04_extensions.png)

2. 在弹出页面搜索 `petal`

   ![搜索 petal](./images/setup_05_petal_search.png)

3. 选择 petal 软件库（图标带 ELECFREAKS 标识）

### 编写程序

<p><a href={require('./images/program-case-08-zh.png').default} target="_blank" rel="noopener noreferrer"><img src={require('./images/program-case-08-zh.png').default} alt="案例 08 的 MakeCode 中文积木程序，点击查看原图" width="1411" height="2606" loading="lazy" /></a></p>

点击下方预览直接查看/运行完整程序；也可点击链接在 MakeCode 编辑器中打开并改造：

<div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden' }}>
    <iframe
        title={"案例08：综合环境管家 · 本地闭环智能温室 MakeCode 示例程序"}
        src="https://makecode.microbit.org/S65394-32250-31499-11202?lang=zh-CN&embed=1"
        frameBorder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{ position: 'absolute', width: '100%', height: '100%' }}
    />
</div>

**MakeCode 分享链接**：[https://makecode.microbit.org/S65394-32250-31499-11202](https://makecode.microbit.org/S65394-32250-31499-11202)

> 你也可以通过以下网页直接下载程序到 micro:bit。

### 如何将程序下载到 micro:bit？

1. 使用 USB 线连接 PC 和 micro:bit V2。

   ![USB 连接 micro:bit](./images/download_01_usb.gif)

2. 连接成功后，电脑上会识别出一个名为 `MICROBIT` 的盘符。

   ![MICROBIT 盘符](./images/download_02_microbit_disk.png)

3. 在 MakeCode 左下角点 `...` ![点击左下角的 ...](./images/download_03_dots.png) → 选择 **Connect Device**。

   ![选择 Connect Device](./images/download_04_connect_device.png)

4. 在弹窗里点 **Next** ![Next](./images/download_05_next.png)。

5. 保持 USB 连接，在网页上点 **Pair** ![Pair 按钮](./images/download_07_pair.png)，从列表选 `BBC micro:bit CMSIS-DAP` 后点 **连接**。

   ![Pair 弹窗](./images/download_06_pair_popup.png)

   ![选择 BBC micro:bit CMSIS-DAP](./images/download_08_select_cmsis.png)

   ![连接成功](./images/download_09_connected.png)

6. 最后点 **Download** 把程序下载到 micro:bit。

   ![Download 按钮](./images/download_10_button.png)

### 结果

土壤读数低于 **30** 时，水泵以 100% 功率运行 2 秒。程序先用上轮温度判断是否亮白灯（低于 **25 °C** 亮，初值为 0），再读取并显示本轮温湿度。

温度高于 **35 °C** 或相对湿度低于 **80%** 时，OLED 显示 `Warning`，暂停 0.5 秒。

![案例 08 效果演示](./images/case_08_result.gif)

## 扩展知识

### 水泵怎样知道该停了？

在本节的温室里，探头先测土壤湿度，程序再决定要不要浇水。水渗到探头附近后，下一次读数随之改变，水泵也会作出新的响应。这种把动作结果再送回判断过程的做法叫作反馈。

水从管口流到探头需要时间。如果出水口太远，水还在路上，程序可能已经开始下一次判断。观察水泵连续启动的次数，有助于检查探头位置是否合适。

### 同一轮里的读数一样新吗？

程序先判断灯光，再读取本轮温度。开机时，温度变量的初值为 0。即使教室里已经很暖，灯也可能先亮一下。看懂执行顺序，就能解释这个短暂的现象。

### 试试看：在纸上跑两轮

假设两轮温度都为 28 °C，空气相对湿度为 85%，土壤读数先是 25，后来变成 42。画两行表格，依次填入水泵状态、判断灯光时的温度、灯光状态和屏幕提示。

比较两行，找出哪一次动作取决于上一轮的数据。若把读取温度移到控灯之前，第一轮会有什么变化？

</div>
