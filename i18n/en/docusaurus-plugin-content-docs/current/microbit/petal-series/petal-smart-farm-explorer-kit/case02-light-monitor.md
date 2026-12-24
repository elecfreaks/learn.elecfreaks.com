---
sidebar_position: 4
sidebar_label: "Case 02: Light Sensing · Your Light Assistant"
description: "Use the micro:bit LED display to sense light. Watch the reading on the OLED change as you shade the display."
---

# Case 02: Light Sensing · Your Light Assistant

import styles from '@site/docs/microbit/petal-series/petal-smart-farm-explorer-kit/_lesson.module.css'

<div className={styles.lesson}>

## Introduction

Use the micro:bit LED display to sense light. Watch the reading on the OLED change as you shade the display.

![Case 02 smart greenhouse](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/daylight_case_02_intro.jpg)

## Learning Objectives

1. Read ambient light with `input.lightLevel()`.

2. Display a numerical reading on the OLED.

3. Compare readings in bright light and shade.

## Teaching Preparation

| Image | Item | Quantity | Notes |
| --- | --- | --- | --- |
| | Smart Farm Explorer Kit | 1 | Use Petal:bit, the OLED and one 4-pin cable. |
| ![micro:bit](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/prep_microbit.png) | micro:bit | 1 | Prepare separately |
| ![PC](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/prep_pc.png) | PC | 1 | Prepare a USB data cable as well. |

## Lesson Introduction

Plants use light for photosynthesis. On cloudy days or indoors, weak light can leave crops short of energy. How could you tell which spot in the greenhouse gets more light?

## Project Implementation

### Hardware Connection

1. Disconnect power. Insert the micro:bit into the black slot on Petal:bit with its LED display facing you.
2. **IIC** → OLED.

The micro:bit LED display senses light. Keep it uncovered while taking a reading. No external light sensor or RGB module is needed.

![OLED connected to IIC](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/case02-petalbit-connection.png)

### Programming Platform

Use the graphical programming platform [MakeCode](https://makecode.microbit.org/).

### Create a New Project

1. Open [MakeCode](https://makecode.microbit.org/).

   ![MakeCode home page](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_01_newproject_home.png)

2. Click **New Project**.

   ![Click New Project](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_02_newproject_click.png)

3. Enter a project name, such as `smart_farm_02`, and click **Create**.

   ![Name the project and click Create](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_03_name_create.png)

### Add the Extension

1. Click **Extensions** in the MakeCode toolbox.

   ![Click Extensions](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_04_extensions.png)

2. Search for `petal`.

   ![Search for petal](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_05_petal_search.png)

3. Select the petal extension with the ELECFREAKS logo.

### Write the Program

<p><a href={require('../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/program-case-02-en.png').default} target="_blank" rel="noopener noreferrer"><img src={require('../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/program-case-02-en.png').default} alt="Case 02 MakeCode blocks in English. Open full-size image" width="832" height="821" loading="lazy" /></a></p>

Use the preview below to view and run the complete program, or open the shared project in MakeCode to edit it.

<div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden' }}>
    <iframe
        title={"Case 02: Light Sensing · Your Light Assistant MakeCode sample program"}
        src="https://makecode.microbit.org/_9LtTcbWdJgFJ?lang=en&embed=1"
        frameBorder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{ position: 'absolute', width: '100%', height: '100%' }}
    />
</div>

**MakeCode project:** [https://makecode.microbit.org/_9LtTcbWdJgFJ](https://makecode.microbit.org/_9LtTcbWdJgFJ)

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

The OLED shows `Light:` and a value from 0 to 255. The first reading is 0. Wait for the next update, then shade the micro:bit LED display. The number should drop and rise again when you remove your hand. The screen updates about once a second.

![Case 02 demonstration](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/case_02_result.gif)

## Extended Knowledge

### How much light reaches the leaves?

Seedlings beside a window may grow differently from those near a wall, even with the same watering schedule. Plants use light for photosynthesis. As the front row grows taller, it may shade the plants behind it for part of the day. A single reading at noon could miss that shadow.

The micro:bit senses light with its LED display. Turn it away from the window and watch the reading change. Keep the display facing the same way when you compare locations.

### Do plants need darkness?

For many varieties of chrysanthemum, flowering depends on long, uninterrupted nights. A lamp left on overnight can change when the flowers appear. Growers plan when to switch lights off as well as how bright to make them.

### Try it: Choose a spot for seedlings

Compare a windowsill with a spot farther inside the room. Hold the board at the same height and angle. Wait for the OLED to refresh, then write down three readings at each spot. Repeat in the afternoon.

Which spot was brighter both times? Look for shadows cast by a window frame, tree or shelf that might explain your results.

</div>
