---
sidebar_position: 9
sidebar_label: "案例07：环境警报 · 温湿度异常提醒"
description: "读取空气温度和相对湿度。当任一读数达到设定值，彩虹灯亮红光，OLED 和 micro:bit 点阵显示警报。"
---

# 案例07：环境警报 · 温湿度异常提醒

import styles from './_lesson.module.css'

<div className={styles.lesson}>

## 简介

读取空气温度和相对湿度。当任一读数达到设定值，彩虹灯亮红光，OLED 和 micro:bit 点阵显示警报。

![装有温湿度传感器、彩虹灯和 OLED 的温室](./images/daylight_case_07_intro.jpg)

## 教学目标

1. 用温湿度传感器、彩虹灯和 OLED 制作可视警报。

2. 用“或”判断两个条件，区分达到阈值和超过阈值。

## 教学准备

| 图片 | 名称 | 数量 | 备注 |
| --- | --- | --- | --- |
|  | 未来农场套装 | 1 | 本节用到的配件见下方清单 |
| ![micro:bit](./images/prep_microbit.png) | micro:bit | 1 | 自行准备 |
| ![PC](./images/prep_pc.png) | PC | 1 | 自备电脑和 USB 数据线 |

**本节配件**　花瓣基础扩展板、RGB 彩虹灯、温湿度传感器、OLED 显示屏及 3 根四芯线。

## 课程引入

温室里不一定同时又热又湿。如果只有湿度升高，怎样让管理员也能发现？先预测哪种情况会亮红灯。

## 项目制作

### 硬件连接

断开电源，将 micro:bit 的 LED 点阵朝向自己，插入花瓣基础扩展板（Petal:bit）的黑色插槽。按下图用四芯线连接模块。

1. **J4** 接 RGB 彩虹灯。
2. **IIC** 接温湿度传感器。
3. **IIC** 接 OLED 显示屏。

![J4 接 RGB 彩虹灯，IIC 接温湿度传感器，IIC 接 OLED 显示屏](./images/case07-petalbit-connection.png)

让温湿度传感器周围保持通风。把彩虹灯放在能和 OLED 一起看见的位置，便于同时观察。

### 编程平台

图形化编程平台 [MakeCode](https://makecode.microbit.org/)：[https://makecode.microbit.org/](https://makecode.microbit.org/)

### 新建项目

1. 打开 [https://makecode.microbit.org/](https://makecode.microbit.org/)

   ![MakeCode 首页](./images/setup_01_newproject_home.png)

2. 点 **New Project** 新建项目

   ![点击 New Project](./images/setup_02_newproject_click.png)

3. 输入项目名称（如 `smart_farm_07`）并点 **Create**

   ![输入项目名称并点击 Create](./images/setup_03_name_create.png)

### 添加软件库

1. 在 MakeCode 编程界面的 Toolbox 点击 **Extensions**

   ![点击 Extensions](./images/setup_04_extensions.png)

2. 在弹出页面搜索 `petal`

   ![搜索 petal](./images/setup_05_petal_search.png)

3. 选择 petal 软件库（图标带 ELECFREAKS 标识）

### 编写程序

<p><a href={require('./images/program-case-07-zh.png').default} target="_blank" rel="noopener noreferrer"><img src={require('./images/program-case-07-zh.png').default} alt="案例 07 的 MakeCode 中文积木程序，点击查看原图" width="1919" height="2081" loading="lazy" /></a></p>

点击下方预览直接查看/运行完整程序；也可点击链接在 MakeCode 编辑器中打开并改造：

<div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden' }}>
    <iframe
        title={"案例07：环境警报 · 温湿度异常提醒 MakeCode 示例程序"}
        src="https://makecode.microbit.org/S62425-59545-55623-68126?lang=zh-CN&embed=1"
        frameBorder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{ position: 'absolute', width: '100%', height: '100%' }}
    />
</div>

**MakeCode 分享链接**：[https://makecode.microbit.org/S62425-59545-55623-68126](https://makecode.microbit.org/S62425-59545-55623-68126)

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

温度达到 **35 °C** 或相对湿度达到 **70%** 时，彩虹灯亮红光，OLED 显示 `ALERT！`，点阵滚动显示同一提示。两项都低于阈值时，灯灭，OLED 显示温湿度。本例只有灯光和文字提示。

![案例 07 效果演示](./images/case_07_result.gif)

## 扩展知识

### 两个条件，哪一个能触发警报？

温室里有时气温不高，空气却很潮湿。如果程序要求两个条件同时成立，就会漏掉只有湿度偏高的情况。本节用“或”把两项判断连在一起，其中任何一项达到阈值，灯和屏幕都会提醒你。

红灯容易从远处看到，文字能让走近温室的人知道出现了警报。要进一步判断原因，还需要查看触发前的温度和相对湿度。

### 刚好等于阈值会怎样？

把 35 °C 和 70% 写在两张卡片上。积木里的“大于或等于”把边界值也包括在内。若把它换成“大于”，恰好处在边界上的读数就会得到不同结果。

### 试试看：做四张测试卡

在纸上分别写下四组温度和相对湿度：34 °C 与 69%、35 °C 与 69%、34 °C 与 70%、35 °C 与 70%。请同伴逐张读出数据，你来判断灯会不会亮红。

哪一张卡片能帮你发现有人把“或”写成了“且”？用两个条件各自的判断结果解释。

</div>
