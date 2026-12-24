---
sidebar_position: 9
sidebar_label: "Case 07: Environmental Alarm · Temperature and Humidity Alerts"
description: "Measure air temperature and relative humidity. If either reaches its threshold, the RGB light turns red and the OLED and micro:bit display an alert."
---

# Case 07: Environmental Alarm · Temperature and Humidity Alerts

import styles from '@site/docs/microbit/petal-series/petal-smart-farm-explorer-kit/_lesson.module.css'

<div className={styles.lesson}>

## Introduction

Measure air temperature and relative humidity. If either reaches its threshold, the RGB light turns red and the OLED and micro:bit display an alert.

![Greenhouse with a temperature and humidity sensor, RGB light and OLED](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/daylight_case_07_intro.jpg)

## Learning Objectives

1. Build a visual alert using the sensor, RGB light and OLED.

2. Test how an OR condition behaves exactly at each threshold.

## Teaching Preparation

| Image | Item | Quantity | Notes |
| --- | --- | --- | --- |
| | Smart Farm Explorer Kit | 1 | See the parts list below. |
| ![micro:bit](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/prep_microbit.png) | micro:bit | 1 | Prepare separately |
| ![PC](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/prep_pc.png) | PC | 1 | Prepare a USB data cable as well. |

**Kit parts**　Petal:bit, RGB light, temperature and humidity sensor, OLED and 3 four-pin cables.

## Lesson Introduction

A greenhouse can get damp without getting hot. Should a rise in humidity alone trigger the red light? Make a prediction before checking the program.

## Project Implementation

### Hardware Connection

Disconnect power. Insert the micro:bit into the black slot on Petal:bit with its LEDs facing you. Use one four-pin cable per module as shown.

1. **J4** → RGB light.
2. **IIC** → temperature and humidity sensor.
3. **IIC** → OLED.

![J4 to RGB light, IIC to temperature and humidity sensor, IIC to OLED](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/case07-petalbit-connection.png)

Allow air to circulate around the sensor. Place the RGB light where you can watch it alongside the OLED.

### Programming Platform

Use the graphical programming platform [MakeCode](https://makecode.microbit.org/).

### Create a New Project

1. Open [MakeCode](https://makecode.microbit.org/).

   ![MakeCode home page](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_01_newproject_home.png)

2. Click **New Project**.

   ![Click New Project](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_02_newproject_click.png)

3. Enter a project name, such as `smart_farm_07`, and click **Create**.

   ![Name the project and click Create](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_03_name_create.png)

### Add the Extension

1. Click **Extensions** in the MakeCode toolbox.

   ![Click Extensions](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_04_extensions.png)

2. Search for `petal`.

   ![Search for petal](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_05_petal_search.png)

3. Select the petal extension with the ELECFREAKS logo.

### Write the Program

<p><a href={require('../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/program-case-07-en.png').default} target="_blank" rel="noopener noreferrer"><img src={require('../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/program-case-07-en.png').default} alt="Case 07 MakeCode blocks in English. Open full-size image" width="2659" height="2081" loading="lazy" /></a></p>

Use the preview below to view and run the complete program, or open the shared project in MakeCode to edit it.

<div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden' }}>
    <iframe
        title={"Case 07: Environmental Alarm · Temperature and Humidity Alerts MakeCode sample program"}
        src="https://makecode.microbit.org/S62425-59545-55623-68126?lang=en&embed=1"
        frameBorder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{ position: 'absolute', width: '100%', height: '100%' }}
    />
</div>

**MakeCode project:** [https://makecode.microbit.org/S62425-59545-55623-68126](https://makecode.microbit.org/S62425-59545-55623-68126)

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

At **35 °C or above** or **70% relative humidity or above**, the light turns red. The OLED shows `ALERT！` and the LED display scrolls the message. Below both thresholds, the light goes out and the OLED shows both readings. The alert is visual only.

![Case 07 demonstration](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/case_07_result.gif)

## Extended Knowledge

### Which condition triggers the alert?

A greenhouse can be damp without being hot. Requiring both conditions would miss a rise in humidity alone. The OR block triggers the warning as soon as either reading reaches its threshold.

The red light is visible from a distance. Someone standing closer can read the message. To find the cause, check the temperature and humidity just before the alert.

### What happens at the boundary?

Write 35 °C and 70% on two cards. The comparison includes equality. If you changed it to “greater than”, a reading exactly on the boundary would give a different result.

### Try it: Test four pairs

Write these pairs on paper: 34 °C and 69%, 35 °C and 69%, 34 °C and 70%, and 35 °C and 70%. Have a partner read each pair aloud while you predict the light.

Which pair could reveal that someone used AND instead of OR? Explain each comparison separately.

</div>
