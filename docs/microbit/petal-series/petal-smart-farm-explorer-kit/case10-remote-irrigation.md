---
sidebar_position: 12
sidebar_label: "案例10：远程灌溉 · 网页端控制浇水"
description: "通过 SmartIoT 网页开关控制 J2 上的水泵，观察远程指令和现场动作的对应关系。"
---

# 案例10：远程灌溉 · 网页端控制浇水

import styles from './_lesson.module.css'

<div className={styles.lesson}>

## 简介

通过 SmartIoT 网页开关控制 J2 上的水泵，观察远程指令和现场动作的对应关系。

![通过 Wi-Fi 模块控制水泵的温室](./images/daylight_case_10_intro.jpg)

## 教学目标

1. 用 J3 上的 Wi-Fi 模块接收网页开关事件。

2. 比较开关打开、关闭时点阵和水泵的动作。

## 教学准备

| 图片 | 名称 | 数量 | 备注 |
| --- | --- | --- | --- |
|  | 未来农场套装 | 1 | 花瓣基础扩展板、水泵套件、Wi-Fi 模块及 2 根四芯线 |
| ![micro:bit](./images/prep_microbit.png) | micro:bit | 1 | 自行准备 |
| ![PC](./images/prep_pc.png) | PC | 1 | 自备 USB 数据线及 2.4 GHz Wi-Fi 网络 |

## 课程引入

在网页上打开开关后，水会一直流吗？请同伴观察水管出口，你负责操作网页，比较开关状态和实际出水时间。

## 项目制作

### 硬件连接

断开电源，将 micro:bit 的 LED 点阵朝向自己，插入花瓣基础扩展板（Petal:bit）的黑色插槽。按下图用四芯线连接模块。

1. **J2** 接水泵驱动板，再把水泵的两芯插头接到驱动板。
2. **J3** 接 Wi-Fi 模块。

![J2 接水泵套件，J3 接 Wi-Fi 模块](./images/case10-petalbit-connection.png)

本节把 Wi-Fi 模块接到右上方 J3，右下方 J4 留空。固定水管，把出水口对准接水杯，再接通电源。

### 编程平台

图形化编程平台 [MakeCode](https://makecode.microbit.org/)：[https://makecode.microbit.org/](https://makecode.microbit.org/)

### 新建项目

1. 打开 [https://makecode.microbit.org/](https://makecode.microbit.org/)

   ![MakeCode 首页](./images/setup_01_newproject_home.png)

2. 点 **New Project** 新建项目

   ![点击 New Project](./images/setup_02_newproject_click.png)

3. 输入项目名称（如 `smart_farm_10`）并点 **Create**

   ![输入项目名称并点击 Create](./images/setup_03_name_create.png)

### 添加软件库

1. 在 MakeCode 编程界面的 Toolbox 点击 **Extensions**

   ![点击 Extensions](./images/setup_04_extensions.png)

2. 在弹出页面搜索 `petal`

   ![搜索 petal](./images/setup_05_petal_search.png)

3. 选择 petal 软件库（图标带 ELECFREAKS 标识）

### 编写程序

在 [SmartIoT](https://www.smartiot.space/) 创建设备。打开下方示例，在自己的项目中填写 2.4 GHz Wi-Fi 的名称、密码、账号的 `User Token` 和设备的 `Topic`。保留 **J3** 和波特率 **115200**。请勿公开带密码或令牌的项目。详见 [SmartIoT 快速上手](https://wiki.elecfreaks.com/smartiot/smartiot-quick-start/)。

<p><a href={require('./images/program-case-10-zh.png').default} target="_blank" rel="noopener noreferrer"><img src={require('./images/program-case-10-zh.png').default} alt="案例 10 的 MakeCode 中文积木程序，点击查看原图" width="1008" height="1231" loading="lazy" /></a></p>

点击下方预览直接查看/运行完整程序；也可点击链接在 MakeCode 编辑器中打开并改造：

<div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden' }}>
    <iframe
        title={"案例10：远程灌溉 · 网页端控制浇水 MakeCode 示例程序"}
        src="https://makecode.microbit.org/S00825-83623-47060-49548?lang=zh-CN&embed=1"
        frameBorder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{ position: 'absolute', width: '100%', height: '100%' }}
    />
</div>

**MakeCode 分享链接**：[https://makecode.microbit.org/S00825-83623-47060-49548](https://makecode.microbit.org/S00825-83623-47060-49548)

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

打开网页开关，点阵显示大爱心，水泵以 **100% 功率运行 2 秒** 后自动停止。关闭开关，点阵显示小爱心，程序发出停泵指令。再试一次时，先关再开。

![案例 10 效果演示](./images/case_10_result.gif)

## 扩展知识

### 网页开关和水流会同时停吗？

打开网页开关会发送一次事件，水泵收到指令后按程序设定运行两秒。即使网页仍显示开启，水也可能已经停了。想知道浇水有没有完成，要把网页操作、主板图标和出水口的情况放在一起看。

远程灌溉时，屏幕能告诉你发出了什么指令，却不能直接告诉你水管有没有折弯，水是否真正流到了花盆里。

### 没有出水，先查哪里？

先看点阵有没有切换爱心图标。图标没变，检查设备是否在线、网页选中的设备是否正确。图标变了却没有水，先断电，再检查驱动板、水泵插头和水管。

### 试试看：两人合作计时

一人操作网页并报出点击时间，另一人记下图标变化、开始出水和停止出水的时间。每次试验结束后都把开关拨回关闭。

重复三次，比较等待出水的时间和实际出水的时间。哪一段更稳定？给出一个可能的原因。

</div>
