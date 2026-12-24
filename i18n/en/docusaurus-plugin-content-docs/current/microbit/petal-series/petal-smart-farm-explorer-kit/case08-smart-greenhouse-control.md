---
sidebar_position: 10
sidebar_label: "Case 08: Integrated Environment Manager · Local Greenhouse Control"
description: "Use one micro:bit to control irrigation, lighting and a warning display. Soil moisture controls the pump and air temperature controls the RGB light."
---

# Case 08: Integrated Environment Manager · Local Greenhouse Control

import styles from '@site/docs/microbit/petal-series/petal-smart-farm-explorer-kit/_lesson.module.css'

<div className={styles.lesson}>

## Introduction

Use one micro:bit to control irrigation, lighting and a warning display. Soil moisture controls the pump and air temperature controls the RGB light.

![Greenhouse with irrigation, sensors, light and display](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/daylight_case_08_intro.jpg)

## Learning Objectives

1. Identify which reading controls each output.

2. Trace readings, actions and screen updates through a loop.

## Teaching Preparation

| Image | Item | Quantity | Notes |
| --- | --- | --- | --- |
| | Smart Farm Explorer Kit | 1 | See the parts list below. |
| ![micro:bit](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/prep_microbit.png) | micro:bit | 1 | Prepare separately |
| ![PC](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/prep_pc.png) | PC | 1 | Prepare a USB data cable as well. |

**Kit parts**　Petal:bit, soil moisture probe, pump kit, RGB light, temperature and humidity sensor, OLED and 5 four-pin cables.

## Lesson Introduction

If the soil is dry but the air is humid, will the pump start? Find the variables used for watering and for the warning before predicting the result.

## Project Implementation

### Hardware Connection

Disconnect power. Insert the micro:bit into the black slot on Petal:bit with its LEDs facing you. Use one four-pin cable per module as shown.

1. **J1** → soil moisture probe.
2. **J2** → pump driver, then plug the two-wire pump lead into the driver.
3. **J4** → RGB light.
4. **IIC** → temperature and humidity sensor.
5. **IIC** → OLED.

![J1 to soil moisture probe, J2 to pump kit, J4 to RGB light, IIC to temperature and humidity sensor, IIC to OLED](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/case08-petalbit-connection.png)

Place the soil probe in the pot and leave the air sensor exposed. Secure the tube over a collection cup. The light responds to temperature, so shading the LED display will not trigger it.

### Programming Platform

Use the graphical programming platform [MakeCode](https://makecode.microbit.org/).

### Create a New Project

1. Open [MakeCode](https://makecode.microbit.org/).

   ![MakeCode home page](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_01_newproject_home.png)

2. Click **New Project**.

   ![Click New Project](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_02_newproject_click.png)

3. Enter a project name, such as `smart_farm_08`, and click **Create**.

   ![Name the project and click Create](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_03_name_create.png)

### Add the Extension

1. Click **Extensions** in the MakeCode toolbox.

   ![Click Extensions](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_04_extensions.png)

2. Search for `petal`.

   ![Search for petal](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_05_petal_search.png)

3. Select the petal extension with the ELECFREAKS logo.

### Write the Program

<p><a href={require('../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/program-case-08-en.png').default} target="_blank" rel="noopener noreferrer"><img src={require('../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/program-case-08-en.png').default} alt="Case 08 MakeCode blocks in English. Open full-size image" width="1420" height="2606" loading="lazy" /></a></p>

Use the preview below to view and run the complete program, or open the shared project in MakeCode to edit it.

<div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden' }}>
    <iframe
        title={"Case 08: Integrated Environment Manager · Local Greenhouse Control MakeCode sample program"}
        src="https://makecode.microbit.org/S65394-32250-31499-11202?lang=en&embed=1"
        frameBorder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{ position: 'absolute', width: '100%', height: '100%' }}
    />
</div>

**MakeCode project:** [https://makecode.microbit.org/S65394-32250-31499-11202](https://makecode.microbit.org/S65394-32250-31499-11202)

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

Below a soil reading of **30**, the pump runs at full power for two seconds. The light shines white if the previous temperature is below **25 °C**. The starting value is zero. The program then reads and displays the current temperature and humidity.

If temperature exceeds **35 °C** or relative humidity falls below **80%**, the OLED displays `Warning` and the program pauses for half a second.

![Case 08 demonstration](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/case_08_result.gif)

## Extended Knowledge

### How does the pump know when to stop?

The probe measures the soil before the program decides whether to water. Water reaching the probe changes the next reading and affects the next decision. This is feedback.

If water travels slowly, another cycle may begin before the reading rises. Count consecutive bursts to check whether the probe is too far from the outlet.

### How old is the temperature reading?

The light uses the temperature saved before the current measurement. At startup that variable holds zero. The lamp may therefore come on briefly even in a warm room.

### Try it: Trace two passes

Assume a temperature of 28 °C and relative humidity of 85% throughout. The soil reading starts at 25 and rises to 42. For each pass, record the pump state, temperature used for lighting, lamp state and screen message.

Which action uses an older reading? What would change if the program read temperature before controlling the lamp?

</div>
