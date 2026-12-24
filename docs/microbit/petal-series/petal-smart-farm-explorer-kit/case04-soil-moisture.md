---
sidebar_position: 6
sidebar_label: "案例04：土壤监测 · 土壤的\"口渴指数\""
description: "把土壤湿度传感器插入基质，在 OLED 上读出 0～100 的相对湿度值，比较浇水前后的变化。"
---

# 案例04：土壤监测 · 土壤的"口渴指数"

import styles from './_lesson.module.css'

<div className={styles.lesson}>

## 简介

把土壤湿度传感器插入基质，在 OLED 上读出 0～100 的相对湿度值，比较浇水前后的变化。

![土壤湿度探头和 OLED 显示屏](./images/daylight_case_04_intro.jpg)

## 教学目标

1. 从 J1 读取土壤湿度，并在 OLED 上显示。

2. 用同一支探头比较不同位置的干湿程度。

## 教学准备

| 图片 | 名称 | 数量 | 备注 |
| --- | --- | --- | --- |
|  | 未来农场套装 | 1 | 花瓣基础扩展板、土壤湿度传感器、OLED 显示屏及 2 根四芯线 |
| ![micro:bit](./images/prep_microbit.png) | micro:bit | 1 | 自行准备 |
| ![PC](./images/prep_pc.png) | PC | 1 | 自备电脑和 USB 数据线 |

## 课程引入

花盆表面的土已经干了，根部也缺水吗？试着在浇水前后各测一次，观察水需要多久才能到达探头。

## 项目制作

### 硬件连接

断开电源，将 micro:bit 的 LED 点阵朝向自己，插入花瓣基础扩展板（Petal:bit）的黑色插槽。按下图用四芯线连接模块。

1. **J1** 接土壤湿度传感器。
2. **IIC** 接 OLED 显示屏。

![J1 接土壤湿度传感器，IIC 接 OLED 显示屏](./images/case04-petalbit-connection.png)

只把探针部分插入土壤，接头留在土面上方。

### 编程平台

图形化编程平台 [MakeCode](https://makecode.microbit.org/)：[https://makecode.microbit.org/](https://makecode.microbit.org/)

### 新建项目

1. 打开 [https://makecode.microbit.org/](https://makecode.microbit.org/)

   ![MakeCode 首页](./images/setup_01_newproject_home.png)

2. 点 **New Project** 新建项目

   ![点击 New Project](./images/setup_02_newproject_click.png)

3. 输入项目名称（如 `smart_farm_04`）并点 **Create**

   ![输入项目名称并点击 Create](./images/setup_03_name_create.png)

### 添加软件库

1. 在 MakeCode 编程界面的 Toolbox 点击 **Extensions**

   ![点击 Extensions](./images/setup_04_extensions.png)

2. 在弹出页面搜索 `petal`

   ![搜索 petal](./images/setup_05_petal_search.png)

3. 选择 petal 软件库（图标带 ELECFREAKS 标识）

### 编写程序

<p><a href={require('./images/program-case-04-zh.png').default} target="_blank" rel="noopener noreferrer"><img src={require('./images/program-case-04-zh.png').default} alt="案例 04 的 MakeCode 中文积木程序，点击查看原图" width="871" height="821" loading="lazy" /></a></p>

点击下方预览直接查看/运行完整程序；也可点击链接在 MakeCode 编辑器中打开并改造：

<div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden' }}>
    <iframe
        title={"案例04：土壤监测 · 土壤的\"口渴指数\" MakeCode 示例程序"}
        src="https://makecode.microbit.org/S67954-68312-51166-62160?lang=zh-CN&embed=1"
        frameBorder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{ position: 'absolute', width: '100%', height: '100%' }}
    />
</div>

**MakeCode 分享链接**：[https://makecode.microbit.org/S67954-68312-51166-62160](https://makecode.microbit.org/S67954-68312-51166-62160)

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

屏幕显示 `Soil` 和 0～100 的读数，约每秒更新一次。向探针附近少量浇水，等水渗下去后，读数通常会上升。

![案例 04 效果演示](./images/case_04_result.gif)

## 扩展知识

### 同一盆土为什么有两个读数？

给花盆浇水后，靠近出水口的土先变湿，另一边可能还很干。水会沿着土粒之间的空隙往下渗，也会顺着盆壁流走。把探头插在出水口正下方，读数可能很快升高，但这时远处的根还没接触到水。

土壤湿度探头只能反映附近的情况。如果要判断根部有没有得到水，可以先看看根主要分布在哪一层，再决定探头插多深。换了新土，也要重新观察浇水前后的读数。

### 屏幕上的 60 代表什么？

程序把探头的信号换算成 0～100 的相对读数。数字越大，表示探头附近越湿。屏幕显示 60，不能据此推算一杯土里有多少毫升水。比较两盆土时，尽量保持土质、松紧程度和插入深度相同。

### 试试看：追踪一滴水

在盆边和盆中央各选一个位置，给探针做一个深度标记。先测两处，再从盆边慢慢加少量水。一分钟后按相同顺序重测，记录两个位置各增加了多少。

哪一处变化更大？再等几分钟测一次，看看两处的差距有没有缩小。下一节要靠这支探头控制水泵，你会把它放在哪里？

</div>
