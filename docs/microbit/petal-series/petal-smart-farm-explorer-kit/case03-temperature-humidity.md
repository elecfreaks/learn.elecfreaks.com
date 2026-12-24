---
sidebar_position: 5
sidebar_label: "案例03：温室气象站 · 温湿度实时监测"
description: "用 IIC 温湿度传感器读取空气温度与湿度，在 OLED 上分行显示，打造迷你气象站。"
---

# 案例03：温室气象站 · 温湿度实时监测

import styles from './_lesson.module.css'

<div className={styles.lesson}>

## 简介

用 IIC 温湿度传感器读取空气温度与湿度，在 OLED 上分行显示，打造迷你气象站。

![智能温室搭建完成](./images/daylight_case_03_intro.jpg)

## 教学目标

1. 读取 `温湿度传感器 温度(℃) 值` 与 `湿度(%) 值`。

2. 在 OLED 上分行展示两项数据。

## 教学准备

| 图片 | 名称 | 数量 | 备注 |
| --- | --- | --- | --- |
|  | 未来农场套装 | 1 | 取出花瓣基础扩展板、温湿度传感器、OLED 显示屏和 2 根四芯线 |
| ![micro:bit](./images/prep_microbit.png) | micro:bit | 1 | 自行准备 |
| ![PC](./images/prep_pc.png) | PC | 1 | 自备电脑和 USB 数据线 |

## 课程引入

大棚里最该盯紧的两个数字是温度和湿度。太热或太湿，作物都容易生病。把它们放在屏幕上，就像给温室装了一块"健康看板"。

## 项目制作

### 硬件连接

1. 断开电源，将 micro:bit 的 LED 点阵朝向自己，插入花瓣基础扩展板（Petal:bit）的黑色插槽。
2. **IIC** 接温湿度传感器。
3. **IIC** 接 OLED 显示屏。

两侧 J1～J4 留空。

![温湿度传感器和 OLED 显示屏分别接 IIC](./images/case03-petalbit-connection.png)

### 编程平台

图形化编程平台 [MakeCode](https://makecode.microbit.org/)：[https://makecode.microbit.org/](https://makecode.microbit.org/)

### 新建项目

1. 打开 [https://makecode.microbit.org/](https://makecode.microbit.org/)

   ![MakeCode 首页](./images/setup_01_newproject_home.png)

2. 点 **New Project** 新建项目

   ![点击 New Project](./images/setup_02_newproject_click.png)

3. 输入项目名称（如 `smart_farm_03`）并点 **Create**

   ![输入项目名称并点击 Create](./images/setup_03_name_create.png)

### 添加软件库

1. 在 MakeCode 编程界面的 Toolbox 点击 **Extensions**

   ![点击 Extensions](./images/setup_04_extensions.png)

2. 在弹出页面搜索 `petal`

   ![搜索 petal](./images/setup_05_petal_search.png)

3. 选择 petal 软件库（图标带 ELECFREAKS 标识）

### 编写程序

<p><a href={require('./images/program-case-03-zh.png').default} target="_blank" rel="noopener noreferrer"><img src={require('./images/program-case-03-zh.png').default} alt="案例 03 的 MakeCode 中文积木程序，点击查看原图" width="810" height="1080" loading="lazy" /></a></p>

点击下方预览直接查看/运行完整程序；也可点击链接在 MakeCode 编辑器中打开并改造：

<div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden' }}>
    <iframe
        title={"案例03：温室气象站 · 温湿度实时监测 MakeCode 示例程序"}
        src="https://makecode.microbit.org/_gpq3TD447FP7?lang=zh-CN&embed=1"
        frameBorder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{ position: 'absolute', width: '100%', height: '100%' }}
    />
</div>

**MakeCode 分享链接**：[https://makecode.microbit.org/_gpq3TD447FP7](https://makecode.microbit.org/_gpq3TD447FP7)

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

OLED 上方显示 `Temperature`（温度，°C），下方显示 `Humidity`（相对湿度，%）。每次更新后，程序暂停 1 秒再继续读取。

![案例03 效果演示](./images/case_03_result.gif)

## 扩展知识

### 温度和湿度为什么要一起看？

清晨走进温室，有时会看到薄膜内侧挂着一排小水珠。夜里气温下降，靠近薄膜的空气也会变冷。当空气冷到一定程度，部分水汽就会凝结成水珠。

屏幕上的 Humidity 表示相对湿度。即使空气中的水汽没有增加，温度下降时，相对湿度也可能升高。只看湿度数字，很难判断刚才是有人浇了水，还是温室里变冷了。

### 种植者怎样用这些记录？

叶片长时间潮湿，某些病害就更容易发生。种植者会查看夜间和清晨的温湿度记录，再结合棚外天气决定何时通风。若只在中午查看一次，就可能看不到清晨最潮湿的时段。

### 试试看：做一份通风记录

把传感器固定在背阴、通风的位置，避开阳光直射和水滴。打开温室门前，记下时间、温度和相对湿度。开门后每隔一分钟记录一次，连续记录五分钟，期间不要移动传感器。

哪项读数先变化？如果变化很小，比较一下门内外的空气条件，想想还可以在一天中的什么时间再试一次。

</div>
