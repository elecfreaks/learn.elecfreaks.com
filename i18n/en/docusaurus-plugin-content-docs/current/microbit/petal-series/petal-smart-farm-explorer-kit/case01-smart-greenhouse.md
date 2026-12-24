---
sidebar_position: 3
sidebar_label: "Case 01: Smart Greenhouse · First Build"
description: "Assemble the greenhouse and write your first program: show a heart at startup, scroll \"Smart Farm\" when button A is pressed, and display \"Sensors Ready\" when button B is pressed to celebrate completion."
---

# Case 01: Smart Greenhouse · First Build

import styles from '@site/docs/microbit/petal-series/petal-smart-farm-explorer-kit/_lesson.module.css'

<div className={styles.lesson}>

## Introduction

Assemble the greenhouse and write your first program: show a heart at startup, scroll "Smart Farm" when button A is pressed, and display "Sensors Ready" when button B is pressed to celebrate completion.

![Case 01 smart greenhouse](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/daylight_case_01_intro.jpg)

## Learning Objectives

1. Identify the kit structure and the ports used by each component.

2. Complete the greenhouse assembly and perform a power-on check.

3. Learn basic micro:bit programming for icons and button interactions.

## Teaching Preparation

| Image | Item | Quantity | Notes |
| --- | --- | --- | --- |
| | Smart Farm Explorer Kit | 1 | Use the wooden parts and Petal:bit. |
| ![micro:bit](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/prep_microbit.png) | micro:bit | 1 | Prepare separately |
| ![PC](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/prep_pc.png) | PC | 1 | Prepare a USB data cable as well. |

## Lesson Introduction

A real farm needs a greenhouse before seeds can be planted. Our smart greenhouse is similar: assemble its frame and hardware, then bring it to life with a program. After assembly, what would be a fun way to tell everyone, "I am ready"?

## Project Implementation

### Hardware Connection

Disconnect power. Hold the micro:bit with the **LED display and buttons A and B facing you**, then slide its gold edge connector into the black slot on Petal:bit. Leave all side and bottom ports empty.

This lesson uses only the LED display and buttons. Pressing B shows the preset message `Sensors Ready` without checking for sensors.

![micro:bit inserted into Petal:bit with all sensor ports empty](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/case01-microbit-petalbit-connection.png)

### Programming Platform

Use the graphical programming platform [MakeCode](https://makecode.microbit.org/).

### Create a New Project

1. Open [MakeCode](https://makecode.microbit.org/).

   ![MakeCode home page](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_01_newproject_home.png)

2. Click **New Project**.

   ![Click New Project](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_02_newproject_click.png)

3. Enter a project name, such as `smart_farm_01`, and click **Create**.

   ![Name the project and click Create](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_03_name_create.png)

### Add the Extension (Optional)

This program uses only built-in blocks. You can skip to **Write the Program** and add the petal extension in Case 02.

1. Click **Extensions** in the MakeCode toolbox.

   ![Click Extensions](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_04_extensions.png)

2. Search for `petal`.

   ![Search for petal](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_05_petal_search.png)

3. Select the petal extension with the ELECFREAKS logo.

### Write the Program

<p><a href={require('../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/program-case-01-en.png').default} target="_blank" rel="noopener noreferrer"><img src={require('../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/program-case-01-en.png').default} alt="Case 01 MakeCode blocks in English. Open full-size image" width="578" height="860" loading="lazy" /></a></p>

Use the preview below to view and run the complete program, or open the shared project in MakeCode to edit it.

<div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden' }}>
    <iframe
        title={"Case 01: Smart Greenhouse · First Build MakeCode sample program"}
        src="https://makecode.microbit.org/S07013-71294-18599-42695?lang=en&embed=1"
        frameBorder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{ position: 'absolute', width: '100%', height: '100%' }}
    />
</div>

**MakeCode project:** [https://makecode.microbit.org/S07013-71294-18599-42695](https://makecode.microbit.org/S07013-71294-18599-42695)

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

At startup, micro:bit shows a heart. Press A to scroll "Smart Farm", or press B to display "Sensors Ready".

![Case 01 demonstration](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/case_01_result.gif)

## Extended Knowledge

### Why open a greenhouse window?

On a cool spring morning, sunlight passes through the glass and warms the soil and seedlings. Keeping the windows closed slows the exchange of warm indoor air with cold outdoor air. By noon, the same greenhouse may be too hot. Growers compare indoor and outdoor temperatures before opening a window or drawing a shade.

### Growing food in a city

Rooftop greenhouses bring fresh vegetables closer to city kitchens. Some farms stack growing trays to save space. The upper trays shade the lower ones, so growers use LED lights to reach the leaves below. Drip irrigation delivers water to the roots. Excess water can be collected, treated and reused.

Lights, fans and pumps use electricity. How could a grower decide when daylight alone is enough?

### Try it: What does button B tell you?

Press B, cover a window of the model and press B again. Does the message change? Find the block that displays “Sensors Ready”. What would the program need to measure before it could tell you whether the plants need more light?

</div>
