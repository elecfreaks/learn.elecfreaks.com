---
sidebar_position: 13
sidebar_label: "案例11：全功能智慧农场 · 云端集成"
description: "把空气温度、相对湿度和土壤湿度同时送到 OLED 和 SmartIoT，让水泵与彩虹灯按本地读数动作。"
---

# 案例11：全功能智慧农场 · 云端集成

import styles from './_lesson.module.css'

<div className={styles.lesson}>

## 简介

把空气温度、相对湿度和土壤湿度同时送到 OLED 和 SmartIoT，让水泵与彩虹灯按本地读数动作。

![带 Wi-Fi 和本地控制模块的智慧农场](./images/daylight_case_11_intro.jpg)

## 教学目标

1. 核对屏幕和云端的三项读数。

2. 找出控制水泵与灯光的两个变量，区分数据上传和远程控制。

## 教学准备

| 图片 | 名称 | 数量 | 备注 |
| --- | --- | --- | --- |
|  | 未来农场套装 | 1 | 本节用到的配件见下方清单 |
| ![micro:bit](./images/prep_microbit.png) | micro:bit | 1 | 自行准备 |
| ![PC](./images/prep_pc.png) | PC | 1 | 自备 USB 数据线及 2.4 GHz Wi-Fi 网络 |

**本节配件**　花瓣基础扩展板、土壤湿度传感器、水泵套件、Wi-Fi 模块、RGB 彩虹灯、温湿度传感器、OLED 显示屏及 6 根四芯线。

## 课程引入

如果网页能看到土壤湿度，是否就能直接控制水泵？在程序里分别找一找上传积木和水泵启动条件。

## 项目制作

### 硬件连接

断开电源，将 micro:bit 的 LED 点阵朝向自己，插入花瓣基础扩展板（Petal:bit）的黑色插槽。按下图用四芯线连接模块。

1. **J1** 接土壤湿度传感器。
2. **J2** 接水泵驱动板，再把水泵的两芯插头接到驱动板。
3. **J3** 接 Wi-Fi 模块。
4. **J4** 接 RGB 彩虹灯。
5. **IIC** 接温湿度传感器。
6. **IIC** 接 OLED 显示屏。

![J1 接土壤湿度传感器，J2 接水泵套件，J3 接 Wi-Fi 模块，J4 接 RGB 彩虹灯，IIC 接温湿度传感器，IIC 接 OLED 显示屏](./images/case11-petalbit-connection.png)

先检查两侧的 J1～J4，再检查 IIC 接线。固定出水管，把出水口对准接水杯。

### 编程平台

图形化编程平台 [MakeCode](https://makecode.microbit.org/)：[https://makecode.microbit.org/](https://makecode.microbit.org/)

### 新建项目

1. 打开 [https://makecode.microbit.org/](https://makecode.microbit.org/)

   ![MakeCode 首页](./images/setup_01_newproject_home.png)

2. 点 **New Project** 新建项目

   ![点击 New Project](./images/setup_02_newproject_click.png)

3. 输入项目名称（如 `smart_farm_11`）并点 **Create**

   ![输入项目名称并点击 Create](./images/setup_03_name_create.png)

### 添加软件库

1. 在 MakeCode 编程界面的 Toolbox 点击 **Extensions**

   ![点击 Extensions](./images/setup_04_extensions.png)

2. 在弹出页面搜索 `petal`

   ![搜索 petal](./images/setup_05_petal_search.png)

3. 选择 petal 软件库（图标带 ELECFREAKS 标识）

### 编写程序

在 [SmartIoT](https://www.smartiot.space/) 创建设备。打开下方示例，在自己的项目中填写 2.4 GHz Wi-Fi 的名称、密码、账号的 `User Token` 和设备的 `Topic`。保留 **J3** 和波特率 **115200**。请勿公开带密码或令牌的项目。详见 [SmartIoT 快速上手](https://wiki.elecfreaks.com/smartiot/smartiot-quick-start/)。

<p><a href={require('./images/program-case-11-zh.png').default} target="_blank" rel="noopener noreferrer"><img src={require('./images/program-case-11-zh.png').default} alt="案例 11 的 MakeCode 中文积木程序，点击查看原图" width="1375" height="3481" loading="lazy" /></a></p>



点击下方预览直接查看/运行完整程序；也可点击链接在 MakeCode 编辑器中打开并改造：

<div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden' }}>
    <iframe
        title={"案例11：全功能智慧农场 · 云端集成 MakeCode 示例程序"}
        src="https://makecode.microbit.org/_AekceqTebTR5?lang=zh-CN&embed=1"
        frameBorder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{ position: 'absolute', width: '100%', height: '100%' }}
    />
</div>

**MakeCode 分享链接**：[https://makecode.microbit.org/_AekceqTebTR5](https://makecode.microbit.org/_AekceqTebTR5)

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

OLED 和云端依次显示温度、空气湿度、土壤湿度。土壤读数低于 **40** 时，水泵以 100% 功率运行 2 秒。温度低于 **25 °C** 时，彩虹灯亮白光。

本节程序只上传数据，未监听网页开关。下一节再加入远程浇水。

下图沿用案例 08 的实物演示，仅展示本地装置。云端数据请在本节的 SmartIoT 设备页核对。

![案例 08 本地装置演示](./images/case_08_result.gif)

## 扩展知识

### 三个读数各自去了哪里？

一轮循环里，程序先读取温度、空气湿度和土壤湿度，再把同一组数据交给云端和显示屏。接下来，土壤湿度决定水泵是否启动，温度决定彩虹灯是否亮起。空气湿度也会显示和上传，但本节没有用它控制水泵。

查找故障时，可以从现象反推。灯的状态不对，先看温度值；水泵启动过于频繁，先查土壤读数和探头位置。

### 能看数据就能操作设备吗？

这节课的程序能向网页发送读数。要让网页控制水泵，还得让主板监听开关事件。对照第 10 节，找一找接收指令的积木出现在哪里。

### 试试看：核对一组记录

请一人读出 OLED 的三个数字，另一人记下网页最近一次更新的数据和时间。等两轮后再比一次。

如果屏幕先变、网页稍后才变，怎样区分上传延迟和通道顺序填错？先核对名称，再比较同一时段的变化。

</div>
