---
sidebar_position: 14
sidebar_label: "案例12：我的智慧农场 · 创意结业展示"
description: "小组完成智慧农场联调，展示三项数据上传、自动浇水、温度控灯和网页浇水，并用实际观察解释每次动作。"
---

# 案例12：我的智慧农场 · 创意结业展示

import styles from './_lesson.module.css'

<div className={styles.lesson}>

## 简介

小组完成智慧农场联调，展示三项数据上传、自动浇水、温度控灯和网页浇水，并用实际观察解释每次动作。

![用于结业展示的智慧农场](./images/daylight_case_12_intro.jpg)

## 教学目标

1. 分别测试本地自动控制和网页开关。

2. 用接线图、读数和运行记录说明一次故障的排查过程。

## 教学准备

| 图片 | 名称 | 数量 | 备注 |
| --- | --- | --- | --- |
|  | 未来农场套装 | 1 | 本节用到的配件见下方清单 |
| ![micro:bit](./images/prep_microbit.png) | micro:bit | 1 | 自行准备 |
| ![PC](./images/prep_pc.png) | PC | 1 | 自备 USB 数据线及 2.4 GHz Wi-Fi 网络 |

**本节配件**　花瓣基础扩展板、土壤湿度传感器、水泵套件、Wi-Fi 模块、RGB 彩虹灯、温湿度传感器、OLED 显示屏及 6 根四芯线。

## 课程引入

同样是水泵启动，可能是土壤太干，也可能是同伴点了开关。展示前，想想怎样安排两次实验，让观众辨认触发原因。

## 项目制作

### 硬件连接

断开电源，将 micro:bit 的 LED 点阵朝向自己，插入花瓣基础扩展板（Petal:bit）的黑色插槽。按下图用四芯线连接模块。

1. **J1** 接土壤湿度传感器。
2. **J2** 接水泵驱动板，再把水泵的两芯插头接到驱动板。
3. **J3** 接 Wi-Fi 模块。
4. **J4** 接 RGB 彩虹灯。
5. **IIC** 接温湿度传感器。
6. **IIC** 接 OLED 显示屏。

![J1 接土壤湿度传感器，J2 接水泵套件，J3 接 Wi-Fi 模块，J4 接 RGB 彩虹灯，IIC 接温湿度传感器，IIC 接 OLED 显示屏](./images/case12-petalbit-connection.png)

接线与第 11 节相同。固定水管，把出水口对准接水杯。先让土壤读数保持在 40 或以上，单独测试网页开关。

### 编程平台

图形化编程平台 [MakeCode](https://makecode.microbit.org/)：[https://makecode.microbit.org/](https://makecode.microbit.org/)

### 新建项目

1. 打开 [https://makecode.microbit.org/](https://makecode.microbit.org/)

   ![MakeCode 首页](./images/setup_01_newproject_home.png)

2. 点 **New Project** 新建项目

   ![点击 New Project](./images/setup_02_newproject_click.png)

3. 输入项目名称（如 `smart_farm_12`）并点 **Create**

   ![输入项目名称并点击 Create](./images/setup_03_name_create.png)

### 添加软件库

1. 在 MakeCode 编程界面的 Toolbox 点击 **Extensions**

   ![点击 Extensions](./images/setup_04_extensions.png)

2. 在弹出页面搜索 `petal`

   ![搜索 petal](./images/setup_05_petal_search.png)

3. 选择 petal 软件库（图标带 ELECFREAKS 标识）

### 编写程序

在 [SmartIoT](https://www.smartiot.space/) 创建设备。打开下方示例，在自己的项目中填写 2.4 GHz Wi-Fi 的名称、密码、账号的 `User Token` 和设备的 `Topic`。保留 **J3** 和波特率 **115200**。请勿公开带密码或令牌的项目。详见 [SmartIoT 快速上手](https://wiki.elecfreaks.com/smartiot/smartiot-quick-start/)。

<p><a href={require('./images/program-case-12-zh.png').default} target="_blank" rel="noopener noreferrer"><img src={require('./images/program-case-12-zh.png').default} alt="案例 12 的 MakeCode 中文积木程序，点击查看原图" width="1375" height="4226" loading="lazy" /></a></p>

点击下方预览直接查看/运行完整程序；也可点击链接在 MakeCode 编辑器中打开并改造：

<div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden' }}>
    <iframe
        title={"案例12：我的智慧农场 · 创意结业展示 MakeCode 示例程序"}
        src="https://makecode.microbit.org/_cMk7TrFyeEdb?lang=zh-CN&embed=1"
        frameBorder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{ position: 'absolute', width: '100%', height: '100%' }}
    />
</div>

**MakeCode 分享链接**：[https://makecode.microbit.org/_cMk7TrFyeEdb](https://makecode.microbit.org/_cMk7TrFyeEdb)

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

云端依次收到温度、空气湿度和土壤湿度。OLED 写入温湿度后随即清屏，再显示 `Soil Moisture` 和读数。温度低于 **25 °C** 时亮白灯。

土壤读数低于 **40** 或网页开关开启，都可触发 100% 功率的 2 秒浇水。网页开启时点阵滚动显示 `Watering`，关闭时显示小爱心并停泵。若土壤仍干，下一轮自动判断仍可启动水泵。

下图沿用案例 08 的实物演示，仅展示本地装置。云端数据请在本节的 SmartIoT 设备页核对。

![案例 08 本地装置演示](./images/case_08_result.gif)

## 扩展知识

### 水泵为什么启动了？

在这个项目中，读数低于 40 和有人打开网页开关，都能触发浇水。展示时如果两件事恰好同时发生，观众就很难判断是哪条指令起了作用。把两个条件拆开测试，才能让每个动作都有清楚的解释。

先让土壤读数保持在 40 或以上，操作一次网页开关。再把开关关掉，换用偏干的土样。两次试验都记录点阵提示、水泵动作和网页读数。

### 怎样展示一次排查？

选一次结果不符合预期的试验，写下当时的接线、读数和操作顺序。每次只调整一个条件，重新测试。如果现象消失了，再说明这次变化为什么有帮助。

### 试试看：请另一组复现

把接线图和测试记录交给另一组，请他们在不听口头提示的情况下，分别演示自动浇水和网页浇水。观察他们在哪一步停下来，问清楚缺少了什么信息。

根据反馈修改展示说明。最后用一句话说清下一版最想解决的问题，并给出一个能判断改进是否有效的测试。

</div>
