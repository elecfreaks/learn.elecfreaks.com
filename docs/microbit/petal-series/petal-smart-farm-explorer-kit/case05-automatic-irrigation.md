---
sidebar_position: 7
sidebar_label: "案例05：智能灌溉 · 土壤联动自动浇水"
description: "用土壤湿度读数决定是否启动水泵，在 OLED 上观察浇水前后的变化。"
---

# 案例05：智能灌溉 · 土壤联动自动浇水

import styles from './_lesson.module.css'

<div className={styles.lesson}>

## 简介

用土壤湿度读数决定是否启动水泵，在 OLED 上观察浇水前后的变化。

![带水泵和土壤湿度探头的温室](./images/daylight_case_05_intro.jpg)

## 教学目标

1. 用 J1 读取土壤湿度，用 J2 控制水泵。

2. 根据读数判断水泵何时启动、何时停止。

## 教学准备

| 图片 | 名称 | 数量 | 备注 |
| --- | --- | --- | --- |
|  | 未来农场套装 | 1 | 本节用到的配件见下方清单 |
| ![micro:bit](./images/prep_microbit.png) | micro:bit | 1 | 自行准备 |
| ![PC](./images/prep_pc.png) | PC | 1 | 自备电脑和 USB 数据线 |

**本节配件**　花瓣基础扩展板、土壤湿度传感器、水泵套件、OLED 显示屏及 3 根四芯线。

## 课程引入

如果水刚流出，探头旁的土还没湿，程序会怎样判断？把出水口和探头的位置记下来，准备观察第一次浇水。

## 项目制作

### 硬件连接

断开电源，将 micro:bit 的 LED 点阵朝向自己，插入花瓣基础扩展板（Petal:bit）的黑色插槽。按下图用四芯线连接模块。

1. **J1** 接土壤湿度传感器。
2. **J2** 接水泵驱动板，再把水泵的两芯插头接到驱动板。
3. **IIC** 接 OLED 显示屏。

![J1 接土壤湿度传感器，J2 接水泵套件，IIC 接 OLED 显示屏](./images/case05-petalbit-connection.png)

将探针插进土里，固定出水管，保持接头和电路板干燥。先把出水口对准接水杯，再通电观察。

### 编程平台

图形化编程平台 [MakeCode](https://makecode.microbit.org/)：[https://makecode.microbit.org/](https://makecode.microbit.org/)

### 新建项目

1. 打开 [https://makecode.microbit.org/](https://makecode.microbit.org/)

   ![MakeCode 首页](./images/setup_01_newproject_home.png)

2. 点 **New Project** 新建项目

   ![点击 New Project](./images/setup_02_newproject_click.png)

3. 输入项目名称（如 `smart_farm_05`）并点 **Create**

   ![输入项目名称并点击 Create](./images/setup_03_name_create.png)

### 添加软件库

1. 在 MakeCode 编程界面的 Toolbox 点击 **Extensions**

   ![点击 Extensions](./images/setup_04_extensions.png)

2. 在弹出页面搜索 `petal`

   ![搜索 petal](./images/setup_05_petal_search.png)

3. 选择 petal 软件库（图标带 ELECFREAKS 标识）

### 编写程序

<p><a href={require('./images/program-case-05-zh.png').default} target="_blank" rel="noopener noreferrer"><img src={require('./images/program-case-05-zh.png').default} alt="案例 05 的 MakeCode 中文积木程序，点击查看原图" width="1098" height="1573" loading="lazy" /></a></p>

点击下方预览直接查看/运行完整程序；也可点击链接在 MakeCode 编辑器中打开并改造：

<div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden' }}>
    <iframe
        title={"案例05：智能灌溉 · 土壤联动自动浇水 MakeCode 示例程序"}
        src="https://makecode.microbit.org/S07385-00120-67972-25420?lang=zh-CN&embed=1"
        frameBorder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{ position: 'absolute', width: '100%', height: '100%' }}
    />
</div>

**MakeCode 分享链接**：[https://makecode.microbit.org/S07385-00120-67972-25420](https://makecode.microbit.org/S07385-00120-67972-25420)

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

OLED 显示 `Soil` 和读数。判断值低于 **30** 时，水泵以 **50% 功率运行 1 秒**，点阵显示叉号。达到 30 时，水泵关闭，点阵显示对勾并暂停 1 秒。土壤仍干时，下一轮可能再次启动。

![案例 05 效果演示](./images/case_05_result.gif)

## 扩展知识

### 水泵停了，读数为什么还在变？

水从管口流出后，要先经过表层土壤，再逐渐渗到根部。水泵已经停下，探头附近的水分却可能还在增加。如果探头离管口太远，程序再次检查时读数仍然偏低，就可能接着浇第二次。

农场使用滴灌时，会把出水口安排在根系附近。水量不仅取决于水泵开了多久，还会受到管子长度、弯折程度和出水口高度的影响。

### 阈值应该怎样选？

本节用 30 作为练习的分界值。换一种土或换一种植物，合适的浇水时机也可能改变。先记录刚浇过水和准备再次浇水时的读数，再考虑把分界值设在哪里。

### 试试看：量一次出水量

固定出水管，用带刻度的杯子接水。请同伴数水泵启动了几次，你负责记录总水量。用总水量除以启动次数，估算每次能浇多少水。

如果想让水均匀地渗到根部，你会先调整出水口的位置，还是调整每次的浇水时间？说说理由。

</div>
