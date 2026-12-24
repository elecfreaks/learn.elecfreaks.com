---
sidebar_position: 8
sidebar_label: "Case 06: Automatic Lighting · Light-Controlled Rainbow RGB"
description: "Use the micro:bit LED display to sense light. The RGB light shines white in dim conditions and switches off when the room brightens."
---

# Case 06: Automatic Lighting · Light-Controlled Rainbow RGB

import styles from '@site/docs/microbit/petal-series/petal-smart-farm-explorer-kit/_lesson.module.css'

<div className={styles.lesson}>

## Introduction

Use the micro:bit LED display to sense light. The RGB light shines white in dim conditions and switches off when the room brightens.

![Greenhouse with a Rainbow RGB module](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/daylight_case_06_intro.jpg)

## Learning Objectives

1. Read ambient light with `input.lightLevel()`.

2. Watch the RGB light on J4 respond as the reading crosses a threshold.

## Teaching Preparation

| Image | Item | Quantity | Notes |
| --- | --- | --- | --- |
| | Smart Farm Explorer Kit | 1 | Petal:bit, RGB light and 1 four-pin cable |
| ![micro:bit](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/prep_microbit.png) | micro:bit | 1 | Prepare separately |
| ![PC](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/prep_pc.png) | PC | 1 | Prepare a USB data cable as well. |

## Lesson Introduction

A cloud passes over the greenhouse. How can you turn on a light when it gets dark and turn it off when the sun comes out?

## Project Implementation

### Hardware Connection

Disconnect power. Insert the micro:bit into the black slot on Petal:bit with its LEDs facing you. Use one four-pin cable per module as shown.

1. **J4** → RGB light.

![J4 to RGB light](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/case06-petalbit-connection.png)

The LED display senses light, so no external light sensor is needed. Point the RGB light toward the plants and away from the display.

### Programming Platform

Use the graphical programming platform [MakeCode](https://makecode.microbit.org/).

### Create a New Project

1. Open [MakeCode](https://makecode.microbit.org/).

   ![MakeCode home page](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_01_newproject_home.png)

2. Click **New Project**.

   ![Click New Project](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_02_newproject_click.png)

3. Enter a project name, such as `smart_farm_06`, and click **Create**.

   ![Name the project and click Create](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_03_name_create.png)

### Add the Extension

1. Click **Extensions** in the MakeCode toolbox.

   ![Click Extensions](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_04_extensions.png)

2. Search for `petal`.

   ![Search for petal](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_05_petal_search.png)

3. Select the petal extension with the ELECFREAKS logo.

### Write the Program

<p><a href={require('../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/program-case-06-en.png').default} target="_blank" rel="noopener noreferrer"><img src={require('../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/program-case-06-en.png').default} alt="Case 06 MakeCode blocks in English. Open full-size image" width="1406" height="893" loading="lazy" /></a></p>

Use the preview below to view and run the complete program, or open the shared project in MakeCode to edit it.

<div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden' }}>
    <iframe
        title={"Case 06: Automatic Lighting · Light-Controlled Rainbow RGB MakeCode sample program"}
        src="https://makecode.microbit.org/_doMbueU2MRCo?lang=en&embed=1"
        frameBorder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{ position: 'absolute', width: '100%', height: '100%' }}
    />
</div>

**MakeCode project:** [https://makecode.microbit.org/_doMbueU2MRCo](https://makecode.microbit.org/_doMbueU2MRCo)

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

The RGB light shines white below **100** and turns off at 100 or above. This is a relative reading from 0 to 255. Cover the LED display and then uncover it to test the response.

![Case 06 demonstration](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/case_06_result.gif)

## Extended Knowledge

### How does the light detect darkness?

Leaves can shade one corner of a greenhouse while sunlight reaches another. A sensor hidden in shade may switch the light on too soon. To sample the light reaching a leaf, position the LED display close to it.

The RGB light models a greenhouse switch. Growers also consider the crop, its stage of growth and the hours of daylight it receives. One reading cannot describe an entire day.

### Why might the light flicker?

If the lamp shines directly on the LED display, switching on can raise the reading above 100. The program then turns the lamp off. The reading falls and the cycle repeats.

### Try it: Find a better position

Slowly shade the display with a card until the lamp turns on. Keep the card still. Aim the lamp at the display and then toward the plants. Compare the results.

Repeat near a window. What should both groups keep the same for a fair comparison?

</div>
