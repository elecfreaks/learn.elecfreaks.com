---
sidebar_position: 3
sidebar_label: 案例01：智能温室 · 搭建初体验
description: 完成温室组装，学习 micro:bit 图标显示与按钮交互。
---

# 案例01：智能温室 · 搭建初体验

import styles from './_lesson.module.css'

<div className={styles.lesson}>

## 简介

完成温室物理组装，并编写第一段程序：开机显示爱心图标，按 A 键滚动"Smart Farm"，按 B 键显示"Sensors Ready"，作为"搭建完成"的欢迎仪式。

![智能温室搭建完成](./images/daylight_case_01_intro.jpg)

## 教学目标

1. 认识套装结构与各硬件所在接口。

2. 完成温室静态组装并通电检查按键和显示。

3. 掌握 micro:bit 显示图标与按钮交互的基础编程。

## 教学准备

| 图片 | 名称 | 数量 | 备注 |
| --- | --- | --- | --- |
|  | 未来农场套装 | 1 | 取出椴木结构件和花瓣基础扩展板 |
| ![micro:bit](./images/prep_microbit.png) | micro:bit | 1 | 自行准备 |
| ![PC](./images/prep_pc.png) | PC | 1 | 自备电脑和 USB 数据线 |

## 课程引入

真正的农场在播种前要先搭好大棚。我们的"智能温室"也一样——先把骨架和硬件装好，再让程序赋予它"生命"。想一想：组装完成后的第一件事，用什么方式告诉别人"我准备好了"最有趣？

## 项目制作

### 硬件连接

断开电源，将 micro:bit 的 **LED 点阵和 A、B 键朝向自己**，把下方的金色触点插入花瓣基础扩展板（Petal:bit）的黑色插槽。两侧和底部的接口都留空。

本节只使用主板上的点阵和按键。按 B 键显示的 `Sensors Ready` 是预设文字，程序不会检测外接传感器。

![micro:bit 插入花瓣基础扩展板，外接接口全部留空](./images/case01-microbit-petalbit-connection.png)

### 编程平台

图形化编程平台 [MakeCode](https://makecode.microbit.org/)：[https://makecode.microbit.org/](https://makecode.microbit.org/)

### 新建项目

1. 打开 [https://makecode.microbit.org/](https://makecode.microbit.org/)

   ![MakeCode 首页](./images/setup_01_newproject_home.png)

2. 点 **New Project** 新建项目

   ![点击 New Project](./images/setup_02_newproject_click.png)

3. 输入项目名称（如 `smart_farm_01`）并点 **Create**

   ![输入项目名称并点击 Create](./images/setup_03_name_create.png)

### 添加软件库（可选）

本节只用到内置积木，可以直接跳到**编写程序**，到第二节再添加 petal 软件库。

1. 在 MakeCode 编程界面的 Toolbox 点击 **Extensions**

   ![点击 Extensions](./images/setup_04_extensions.png)

2. 在弹出页面搜索 `petal`

   ![搜索 petal](./images/setup_05_petal_search.png)

3. 选择 petal 软件库（图标带 ELECFREAKS 标识）

### 编写程序

<p><a href={require('./images/program-case-01-zh.png').default} target="_blank" rel="noopener noreferrer"><img src={require('./images/program-case-01-zh.png').default} alt="案例 01 的 MakeCode 中文积木程序，点击查看原图" width="549" height="860" loading="lazy" /></a></p>

点击下方预览直接查看/运行完整程序；也可点击链接在 MakeCode 编辑器中打开并改造：

<div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden' }}>
    <iframe
        title="智能温室 · 搭建初体验 MakeCode 示例程序"
        src="https://makecode.microbit.org/S07013-71294-18599-42695?lang=zh-CN&embed=1"
        frameBorder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{ position: 'absolute', width: '100%', height: '100%' }}
    />
</div>

**MakeCode 分享链接**：[https://makecode.microbit.org/S07013-71294-18599-42695](https://makecode.microbit.org/S07013-71294-18599-42695)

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

开机后，micro:bit 显示爱心图标；按 A 键滚动显示 "Smart Farm"；按 B 键显示 "Sensors Ready"。

![案例01 效果演示](./images/case_01_result.gif)

## 扩展知识

### 温室为什么要开窗？

早春的夜里，露地里的番茄苗容易受冻。白天，阳光穿过温室的玻璃或透明薄膜，照暖土壤和植株。关上窗，可以减少棚内暖空气和外界冷空气的交换。到了晴天中午，棚里又可能太热，这时就要开窗通风，或者拉上遮阳网。

同一扇窗，早晚的用法不同。种植者除了看时间，还会比较棚内外的温度，观察叶片上有没有凝结的水珠，再决定开多大的窗、开多久。

### 从一座温室到城市农场

学校的菜园、楼顶的小温室和郊外的大棚，都能让蔬菜离餐桌更近。有些城市农场把种植架叠成好几层，下层叶片照不到太阳，就用 LED 灯补光。滴灌管把水送到根部，多余的水还可以收集起来，处理后再利用。

这样做节省了土地和水，但灯、风扇和水泵都要用电。怎样判断什么时候该开灯，什么时候可以只靠自然光？

### 试试看：温室会自己判断吗？

按下 B 键，屏幕会滚动显示 “Sensors Ready”。遮住窗户再按一次，文字变了吗？找一找程序中显示这句话的积木。如果想让温室根据明暗给出不同的提示，程序还需要先读到什么数据？

</div>
