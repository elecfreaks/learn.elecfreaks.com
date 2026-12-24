---
sidebar_position: 8
sidebar_label: "案例06：智能补光 · 光照联动彩虹灯"
description: "用 micro:bit 的 LED 点阵感知明暗。光线变暗时，RGB 彩虹灯亮白光，光线变亮时熄灭。"
---

# 案例06：智能补光 · 光照联动彩虹灯

import styles from './_lesson.module.css'

<div className={styles.lesson}>

## 简介

用 micro:bit 的 LED 点阵感知明暗。光线变暗时，RGB 彩虹灯亮白光，光线变亮时熄灭。

![装有 RGB 彩虹灯的温室](./images/daylight_case_06_intro.jpg)

## 教学目标

1. 用 `input.lightLevel()` 读取环境光。

2. 设置亮灯条件，观察 J4 上的彩虹灯怎样响应。

## 教学准备

| 图片 | 名称 | 数量 | 备注 |
| --- | --- | --- | --- |
|  | 未来农场套装 | 1 | 花瓣基础扩展板、RGB 彩虹灯及 1 根四芯线 |
| ![micro:bit](./images/prep_microbit.png) | micro:bit | 1 | 自行准备 |
| ![PC](./images/prep_pc.png) | PC | 1 | 自备电脑和 USB 数据线 |

## 课程引入

窗外的云遮住太阳，温室里随之变暗。怎样让灯在光线变弱时亮起，又在太阳出来后自动熄灭？

## 项目制作

### 硬件连接

断开电源，将 micro:bit 的 LED 点阵朝向自己，插入花瓣基础扩展板（Petal:bit）的黑色插槽。按下图用四芯线连接模块。

1. **J4** 接 RGB 彩虹灯。

![J4 接 RGB 彩虹灯](./images/case06-petalbit-connection.png)

本节用主板点阵感光，不需要外接光照传感器。让彩虹灯朝向植物，避开正对点阵的位置。

### 编程平台

图形化编程平台 [MakeCode](https://makecode.microbit.org/)：[https://makecode.microbit.org/](https://makecode.microbit.org/)

### 新建项目

1. 打开 [https://makecode.microbit.org/](https://makecode.microbit.org/)

   ![MakeCode 首页](./images/setup_01_newproject_home.png)

2. 点 **New Project** 新建项目

   ![点击 New Project](./images/setup_02_newproject_click.png)

3. 输入项目名称（如 `smart_farm_06`）并点 **Create**

   ![输入项目名称并点击 Create](./images/setup_03_name_create.png)

### 添加软件库

1. 在 MakeCode 编程界面的 Toolbox 点击 **Extensions**

   ![点击 Extensions](./images/setup_04_extensions.png)

2. 在弹出页面搜索 `petal`

   ![搜索 petal](./images/setup_05_petal_search.png)

3. 选择 petal 软件库（图标带 ELECFREAKS 标识）

### 编写程序

<p><a href={require('./images/program-case-06-zh.png').default} target="_blank" rel="noopener noreferrer"><img src={require('./images/program-case-06-zh.png').default} alt="案例 06 的 MakeCode 中文积木程序，点击查看原图" width="1375" height="893" loading="lazy" /></a></p>

点击下方预览直接查看/运行完整程序；也可点击链接在 MakeCode 编辑器中打开并改造：

<div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden' }}>
    <iframe
        title={"案例06：智能补光 · 光照联动彩虹灯 MakeCode 示例程序"}
        src="https://makecode.microbit.org/_doMbueU2MRCo?lang=zh-CN&embed=1"
        frameBorder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{ position: 'absolute', width: '100%', height: '100%' }}
    />
</div>

**MakeCode 分享链接**：[https://makecode.microbit.org/_doMbueU2MRCo](https://makecode.microbit.org/_doMbueU2MRCo)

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

点阵测得的相对光照值低于 **100** 时，彩虹灯亮白光，达到 100 时熄灭。读数范围为 0～255。用手遮住点阵再移开，观察灯光变化。

![案例 06 效果演示](./images/case_06_result.gif)

## 扩展知识

### 一盏小灯怎样判断天黑了？

温室靠窗的位置和被叶片遮住的角落，亮度可能相差很大。如果把感光的点阵放在阴影里，即使外面天还很亮，灯也可能提前打开。要让补光灯反映叶片接收到的光，可以先把感光位置选在叶片附近。

本节用 RGB 彩虹灯模拟补光开关。生产温室还要根据作物种类、生长阶段和每天的日照时间决定补多少光。仅凭一次明暗读数，不能判断一株植物全天得到的光是否足够。

### 灯为什么会反复亮灭？

如果灯正对着点阵，开灯后读数就可能升到 100 以上，程序随即关灯。灯一灭，读数又落到 100 以下，于是下一轮又亮起来。把灯朝向植物，让点阵朝向窗户，可以减少这种干扰。

### 试试看：找出合适的灯位

先用一张纸板慢慢遮住点阵，记下灯亮时纸板的位置。保持纸板不动，把灯从朝向点阵转到朝向植物，比较两次亮灭情况。

换到靠窗处重复一次。如果要让两组同学公平比较，除了纸板的位置，还要保持哪些条件相同？

</div>
