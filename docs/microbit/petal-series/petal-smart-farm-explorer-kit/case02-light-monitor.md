---
sidebar_position: 4
sidebar_label: "案例02：光照感知 · 光线小助手"
description: "用 micro:bit 的 LED 点阵感知环境光，在 OLED 上观察遮光前后的读数变化。"
---

# 案例02：光照感知 · 光线小助手

import styles from './_lesson.module.css'

<div className={styles.lesson}>

## 简介

用 micro:bit 的 LED 点阵感知环境光，在 OLED 上观察遮光前后的读数变化。

![智能温室搭建完成](./images/daylight_case_02_intro.jpg)

## 教学目标

1. 使用 `input.lightLevel()` 读取环境光。

2. 用 OLED 模块显示数值。

3. 比较遮光前后的光照读数。

## 教学准备

| 图片 | 名称 | 数量 | 备注 |
| --- | --- | --- | --- |
|  | 未来农场套装 | 1 | 取出花瓣基础扩展板、OLED 显示屏和 1 根四芯线 |
| ![micro:bit](./images/prep_microbit.png) | micro:bit | 1 | 自行准备 |
| ![PC](./images/prep_pc.png) | PC | 1 | 自备电脑和 USB 数据线 |

## 课程引入

植物靠光进行光合作用。阴天和室内光线弱，作物就"吃不饱"。温室里哪个位置更亮？我们可以用什么办法比较？

## 项目制作

### 硬件连接

1. 断开电源，将 micro:bit 的 LED 点阵朝向自己，插入花瓣基础扩展板（Petal:bit）的黑色插槽。
2. **IIC** 接 OLED 显示屏。

本节用 micro:bit 的 LED 点阵感光，测量时请让点阵朝向光源。无需外接光照传感器或 RGB 彩灯。

![IIC 接 OLED 显示屏](./images/case02-petalbit-connection.png)

### 编程平台

图形化编程平台 [MakeCode](https://makecode.microbit.org/)：[https://makecode.microbit.org/](https://makecode.microbit.org/)

### 新建项目

1. 打开 [https://makecode.microbit.org/](https://makecode.microbit.org/)

   ![MakeCode 首页](./images/setup_01_newproject_home.png)

2. 点 **New Project** 新建项目

   ![点击 New Project](./images/setup_02_newproject_click.png)

3. 输入项目名称（如 `smart_farm_02`）并点 **Create**

   ![输入项目名称并点击 Create](./images/setup_03_name_create.png)

### 添加软件库

1. 在 MakeCode 编程界面的 Toolbox 点击 **Extensions**

   ![点击 Extensions](./images/setup_04_extensions.png)

2. 在弹出页面搜索 `petal`

   ![搜索 petal](./images/setup_05_petal_search.png)

3. 选择 petal 软件库（图标带 ELECFREAKS 标识）

### 编写程序

<p><a href={require('./images/program-case-02-zh.png').default} target="_blank" rel="noopener noreferrer"><img src={require('./images/program-case-02-zh.png').default} alt="案例 02 的 MakeCode 中文积木程序，点击查看原图" width="563" height="821" loading="lazy" /></a></p>

点击下方预览直接查看/运行完整程序；也可点击链接在 MakeCode 编辑器中打开并改造：

<div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden' }}>
    <iframe
        title={"案例02：光照感知 · 光线小助手 MakeCode 示例程序"}
        src="https://makecode.microbit.org/_9LtTcbWdJgFJ?lang=zh-CN&embed=1"
        frameBorder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{ position: 'absolute', width: '100%', height: '100%' }}
    />
</div>

**MakeCode 分享链接**：[https://makecode.microbit.org/_9LtTcbWdJgFJ](https://makecode.microbit.org/_9LtTcbWdJgFJ)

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

OLED 显示 `Light:` 和 0～255 的相对光照值，约每秒更新一次。首次读数为 0，等下一次刷新后，用手遮住 micro:bit 的 LED 点阵，观察数值是否下降。移开手后，数值应回升。

![案例02 效果演示](./images/case_02_result.gif)

## 扩展知识

### 光照读数能告诉我们什么？

靠窗的一排菜苗和墙角的一排菜苗，即使每天同时浇水，长势也可能不同。叶片利用光进行光合作用。如果前排植株长高了，后排就可能有很长一段时间被遮住。只在中午测一次，容易错过这些变化。

micro:bit 用正面的 LED 点阵感知明暗。同一块板朝向窗户和背向窗户，读数往往不同。比较两个位置时，要让点阵朝向一致，也要留意自己的身体有没有挡住光。

### 植物也需要黑夜吗？

有些植物开花与每天连续的黑暗时长有关。例如，许多品种的菊花在夜晚足够长时才容易开花。如果夜里一直有灯光照着，花期就可能改变。因此，温室里除了控制灯的亮度，还要安排好开灯和关灯的时间。

### 试试看：给菜苗选位置

选窗边和教室内侧两个位置，保持点阵的高度和朝向相同。等 OLED 刷新几次，每处连续记录三个读数。上午和下午各做一次，把结果写在同一张表里。

哪一处在两个时段都更亮？如果两处的读数差距很大，先看看窗框、树影或书架的位置，再换个时间验证你的猜想。

</div>
