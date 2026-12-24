---
sidebar_position: 6
sidebar_label: "Case 04: Soil Monitoring · The Soil Thirst Index"
description: "Insert the soil moisture probe into the potting mix. Compare the readings on the OLED before and after watering."
---

# Case 04: Soil Monitoring · The Soil Thirst Index

import styles from '@site/docs/microbit/petal-series/petal-smart-farm-explorer-kit/_lesson.module.css'

<div className={styles.lesson}>

## Introduction

Insert the soil moisture probe into the potting mix. Compare the readings on the OLED before and after watering.

![Greenhouse with a soil moisture probe and OLED](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/daylight_case_04_intro.jpg)

## Learning Objectives

1. Read soil moisture on J1 and display the value on the OLED.

2. Compare dry and damp soil using the same probe.

## Teaching Preparation

| Image | Item | Quantity | Notes |
| --- | --- | --- | --- |
| | Smart Farm Explorer Kit | 1 | Petal:bit, soil moisture probe, OLED and 2 four-pin cables |
| ![micro:bit](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/prep_microbit.png) | micro:bit | 1 | Prepare separately |
| ![PC](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/prep_pc.png) | PC | 1 | Prepare a USB data cable as well. |

## Lesson Introduction

The top of a pot can look dry while the roots are still damp. How long does it take water to reach the probe after you water the pot?

## Project Implementation

### Hardware Connection

Disconnect power. Insert the micro:bit into the black slot on Petal:bit with its LEDs facing you. Use one four-pin cable per module as shown.

1. **J1** → soil moisture probe.
2. **IIC** → OLED.

![J1 to soil moisture probe, IIC to OLED](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/case04-petalbit-connection.png)

Insert only the sensing end into the soil. Keep the connector above the surface.

### Programming Platform

Use the graphical programming platform [MakeCode](https://makecode.microbit.org/).

### Create a New Project

1. Open [MakeCode](https://makecode.microbit.org/).

   ![MakeCode home page](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_01_newproject_home.png)

2. Click **New Project**.

   ![Click New Project](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_02_newproject_click.png)

3. Enter a project name, such as `smart_farm_04`, and click **Create**.

   ![Name the project and click Create](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_03_name_create.png)

### Add the Extension

1. Click **Extensions** in the MakeCode toolbox.

   ![Click Extensions](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_04_extensions.png)

2. Search for `petal`.

   ![Search for petal](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_05_petal_search.png)

3. Select the petal extension with the ELECFREAKS logo.

### Write the Program

<p><a href={require('../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/program-case-04-en.png').default} target="_blank" rel="noopener noreferrer"><img src={require('../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/program-case-04-en.png').default} alt="Case 04 MakeCode blocks in English. Open full-size image" width="979" height="821" loading="lazy" /></a></p>

Use the preview below to view and run the complete program, or open the shared project in MakeCode to edit it.

<div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden' }}>
    <iframe
        title={"Case 04: Soil Monitoring · The Soil Thirst Index MakeCode sample program"}
        src="https://makecode.microbit.org/S67954-68312-51166-62160?lang=en&embed=1"
        frameBorder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{ position: 'absolute', width: '100%', height: '100%' }}
    />
</div>

**MakeCode project:** [https://makecode.microbit.org/S67954-68312-51166-62160](https://makecode.microbit.org/S67954-68312-51166-62160)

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

The OLED shows `Soil` and a relative reading from 0 to 100 about once a second. Add a little water near the probe. The value should rise as water reaches it.

![Case 04 demonstration](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/case_04_result.gif)

## Extended Knowledge

### Why do two spots give different readings?

Water reaches the soil below the tube first. It may then seep between grains or run down the side of the pot. A probe directly under the outlet can give a high reading while roots across the pot are still dry.

A probe samples only the soil around it. Check where most roots grow before choosing a depth. If you replace the potting mix, compare readings before and after watering again.

### What does 60 mean?

The program converts the signal to a relative scale from 0 to 100. Higher readings indicate wetter soil. A reading of 60 cannot tell you how many milliliters of water the pot contains.

### Try it: Follow the water

Mark a depth on the probe. Measure near the rim and in the center at that depth. Add a little water near the rim. Measure both spots after one minute and again a few minutes later.

Did the gap narrow? Where would you place a probe to control a pump?

</div>
