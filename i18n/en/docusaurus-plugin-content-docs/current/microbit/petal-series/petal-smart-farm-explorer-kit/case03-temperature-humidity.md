---
sidebar_position: 5
sidebar_label: "Case 03: Greenhouse Weather Station · Temperature and Humidity"
description: "Read air temperature and humidity with the IIC temperature and RH sensor and display both readings on the OLED to build a miniature weather station."
---

# Case 03: Greenhouse Weather Station · Temperature and Humidity

import styles from '@site/docs/microbit/petal-series/petal-smart-farm-explorer-kit/_lesson.module.css'

<div className={styles.lesson}>

## Introduction

Read air temperature and humidity with the IIC temperature and RH sensor and display both readings on the OLED to build a miniature weather station.

![Case 03 smart greenhouse](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/daylight_case_03_intro.jpg)

## Learning Objectives

1. Read the temperature (°C) and humidity (%) values from the temperature and RH sensor.

2. Display the two readings in separate areas on the OLED.

## Teaching Preparation

| Image | Item | Quantity | Notes |
| --- | --- | --- | --- |
| | Smart Farm Explorer Kit | 1 | Use Petal:bit, the temperature and humidity sensor, the OLED and two 4-pin cables. |
| ![micro:bit](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/prep_microbit.png) | micro:bit | 1 | Prepare separately |
| ![PC](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/prep_pc.png) | PC | 1 | Prepare a USB data cable as well. |

## Lesson Introduction

Temperature and humidity are two important numbers to watch in a greenhouse. Excessive heat or moisture can make crops vulnerable to disease. Displaying both readings gives the greenhouse a health dashboard.

## Project Implementation

### Hardware Connection

1. Disconnect power. Insert the micro:bit into the black slot on Petal:bit with its LED display facing you.
2. **IIC** → temperature and humidity sensor.
3. **IIC** → OLED.

Leave J1–J4 empty.

![Temperature and humidity sensor and OLED connected to IIC](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/case03-petalbit-connection.png)

### Programming Platform

Use the graphical programming platform [MakeCode](https://makecode.microbit.org/).

### Create a New Project

1. Open [MakeCode](https://makecode.microbit.org/).

   ![MakeCode home page](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_01_newproject_home.png)

2. Click **New Project**.

   ![Click New Project](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_02_newproject_click.png)

3. Enter a project name, such as `smart_farm_03`, and click **Create**.

   ![Name the project and click Create](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_03_name_create.png)

### Add the Extension

1. Click **Extensions** in the MakeCode toolbox.

   ![Click Extensions](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_04_extensions.png)

2. Search for `petal`.

   ![Search for petal](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_05_petal_search.png)

3. Select the petal extension with the ELECFREAKS logo.

### Write the Program

<p><a href={require('../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/program-case-03-en.png').default} target="_blank" rel="noopener noreferrer"><img src={require('../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/program-case-03-en.png').default} alt="Case 03 MakeCode blocks in English. Open full-size image" width="1154" height="1080" loading="lazy" /></a></p>

Use the preview below to view and run the complete program, or open the shared project in MakeCode to edit it.

<div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden' }}>
    <iframe
        title={"Case 03: Greenhouse Weather Station · Temperature and Humidity MakeCode sample program"}
        src="https://makecode.microbit.org/_gpq3TD447FP7?lang=en&embed=1"
        frameBorder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{ position: 'absolute', width: '100%', height: '100%' }}
    />
</div>

**MakeCode project:** [https://makecode.microbit.org/_gpq3TD447FP7](https://makecode.microbit.org/_gpq3TD447FP7)

> You can also download the program to your micro:bit from the webpage.

### Download the Program to micro:bit

1. Connect the PC to your micro:bit V2 with a USB cable.

   ![Connect micro:bit by USB](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/download_01_usb.gif)

2. A drive named `MICROBIT` appears on the computer when the connection succeeds.

   ![MICROBIT drive](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/download_02_microbit_disk.png)

3. Click `...` ![Click the three dots](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/download_03_dots.png) at the bottom left of MakeCode, then select **Connect Device**.

   ![Select Connect Device](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/download_04_connect_device.png)

4. Click **Next** ![Click Next](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/download_05_next.png) in the dialog.

5. Keep the USB cable connected and click **Pair** ![Click Pair](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/download_07_pair.png). Select `BBC micro:bit CMSIS-DAP` from the list and click **Connect**.

   ![Pairing dialog](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/download_06_pair_popup.png)

   ![Select BBC micro:bit CMSIS-DAP](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/download_08_select_cmsis.png)

   ![Device connected](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/download_09_connected.png)

6. Click **Download** to transfer the program to micro:bit.

   ![Click Download](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/download_10_button.png)

### Result

The OLED shows `Temperature` (°C) above `Humidity` (% RH). The program pauses for one second after each update.

![Case 03 demonstration](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/case_03_result.gif)

## Extended Knowledge

### Why read both numbers?

On a cool morning, droplets often hang inside a greenhouse. Air next to the cover cools overnight. If it gets cold enough, water vapor condenses into droplets.

The OLED shows relative humidity. As air cools, relative humidity can rise even when no extra water enters the air.

### What might a grower miss?

Damp leaves can favor disease. A reading at noon may miss a humid spell at dawn. Growers compare overnight readings with outdoor conditions to decide when to ventilate.

### Try it: Track an open door

Keep the sensor in a shaded spot away from water droplets. Record the time, temperature and relative humidity before opening the model door. Open it and record both values every minute for five minutes without moving the sensor.

Which reading changes first? If neither changes much, compare conditions inside and outside the model. When could you try again?

</div>
