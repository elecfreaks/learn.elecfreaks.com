---
sidebar_position: 11
sidebar_label: "案例09：数据上云 · 农场实时监测站"
description: "把空气温度、相对湿度和土壤湿度上传到 SmartIoT，在网页上查看三项读数随时间的变化。"
---

# 案例09：数据上云 · 农场实时监测站

import styles from './_lesson.module.css'

<div className={styles.lesson}>

## 简介

把空气温度、相对湿度和土壤湿度上传到 SmartIoT，在网页上查看三项读数随时间的变化。

![连接 Wi-Fi 模块的农场监测装置](./images/daylight_case_09_intro.jpg)

## 教学目标

1. 通过 J3 上的 Wi-Fi 模块连接 SmartIoT。

2. 按数据发送顺序辨认三条曲线。

## 教学准备

| 图片 | 名称 | 数量 | 备注 |
| --- | --- | --- | --- |
|  | 未来农场套装 | 1 | 本节用到的配件见下方清单 |
| ![micro:bit](./images/prep_microbit.png) | micro:bit | 1 | 自行准备 |
| ![PC](./images/prep_pc.png) | PC | 1 | 自备 USB 数据线及 2.4 GHz Wi-Fi 网络 |

**本节配件**　花瓣基础扩展板、土壤湿度传感器、温湿度传感器、Wi-Fi 模块及 3 根四芯线。

## 课程引入

刚浇完水，土壤湿度和空气湿度会一起上升吗？如果能在同一时间轴上看两条曲线，就容易分辨变化的先后。

## 项目制作

### 硬件连接

断开电源，将 micro:bit 的 LED 点阵朝向自己，插入花瓣基础扩展板（Petal:bit）的黑色插槽。按下图用四芯线连接模块。

1. **J1** 接土壤湿度传感器。
2. **IIC** 接温湿度传感器。
3. **J3** 接 Wi-Fi 模块。

![J1 接土壤湿度传感器，IIC 接温湿度传感器，J3 接 Wi-Fi 模块](./images/case09-petalbit-connection.png)

温湿度传感器留在空气中，只有土壤探针插入基质。本节从网页查看数据，无需外接 OLED。

### 编程平台

图形化编程平台 [MakeCode](https://makecode.microbit.org/)：[https://makecode.microbit.org/](https://makecode.microbit.org/)

### 新建项目

1. 打开 [https://makecode.microbit.org/](https://makecode.microbit.org/)

   ![MakeCode 首页](./images/setup_01_newproject_home.png)

2. 点 **New Project** 新建项目

   ![点击 New Project](./images/setup_02_newproject_click.png)

3. 输入项目名称（如 `smart_farm_09`）并点 **Create**

   ![输入项目名称并点击 Create](./images/setup_03_name_create.png)

### 添加软件库

1. 在 MakeCode 编程界面的 Toolbox 点击 **Extensions**

   ![点击 Extensions](./images/setup_04_extensions.png)

2. 在弹出页面搜索 `petal`

   ![搜索 petal](./images/setup_05_petal_search.png)

3. 选择 petal 软件库（图标带 ELECFREAKS 标识）

### 编写程序

在 [SmartIoT](https://www.smartiot.space/) 创建设备。打开下方示例，在自己的项目中填写 2.4 GHz Wi-Fi 的名称、密码、账号的 `User Token` 和设备的 `Topic`。保留 **J3** 和波特率 **115200**。请勿公开带密码或令牌的项目。详见 [SmartIoT 快速上手](https://wiki.elecfreaks.com/smartiot/smartiot-quick-start/)。

<p><a href={require('./images/program-case-09-zh.png').default} target="_blank" rel="noopener noreferrer"><img src={require('./images/program-case-09-zh.png').default} alt="案例 09 的 MakeCode 中文积木程序，点击查看原图" width="904" height="1152" loading="lazy" /></a></p>

点击下方预览直接查看/运行完整程序；也可点击链接在 MakeCode 编辑器中打开并改造：

<div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden' }}>
    <iframe
        title={"案例09：数据上云 · 农场实时监测站 MakeCode 示例程序"}
        src="https://makecode.microbit.org/S33971-35077-49390-44135?lang=zh-CN&embed=1"
        frameBorder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{ position: 'absolute', width: '100%', height: '100%' }}
    />
</div>

**MakeCode 分享链接**：[https://makecode.microbit.org/S33971-35077-49390-44135](https://makecode.microbit.org/S33971-35077-49390-44135)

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

打开设备详情页。**Data 1** 是空气温度，**Data 2** 是相对湿度，**Data 3** 是土壤湿度。程序循环上传这三项数据。向土壤少量加水，观察第 3 条曲线的变化。

![案例 09 效果演示](./images/case_09_result.gif)

## 扩展知识

### 网页怎样知道哪一条是土壤湿度？

温室里的两只传感器一共提供三个读数。程序把空气温度放在第一个位置，相对湿度放在第二个位置，土壤湿度放在第三个位置。网页按这个顺序接收数据。即使两条曲线的数值接近，它们表示的量也可能完全不同。

如果把传感器的插口都接对了，图表名称却填反了，读图的人仍会得出错误结论。给每条曲线标上名称和单位，能帮助同伴快速核对。

### 曲线变平就是环境没变吗？

先看最近一条数据的时间。数值相同、时间持续更新，说明设备仍在上传。如果时间也停住了，就要先检查网络连接和设备编号。

### 试试看：给曲线做标记

记下浇水时间，向探头附近少量加水，观察三条曲线接下来的变化。写下最先发生变化的通道和时间。

请同伴只看记录猜测你做了什么。哪条曲线最能支持他的判断？还需要补充什么现场信息？

</div>
