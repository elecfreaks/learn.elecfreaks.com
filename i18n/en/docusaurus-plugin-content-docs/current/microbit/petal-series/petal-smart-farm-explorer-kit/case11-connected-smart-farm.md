---
sidebar_position: 13
sidebar_label: "Case 11: Complete Smart Farm · Cloud Integration"
description: "Display air temperature, relative humidity and soil moisture on the OLED and send all three readings to SmartIoT. Local readings control the pump and light."
---

# Case 11: Complete Smart Farm · Cloud Integration

import styles from '@site/docs/microbit/petal-series/petal-smart-farm-explorer-kit/_lesson.module.css'

<div className={styles.lesson}>

## Introduction

Display air temperature, relative humidity and soil moisture on the OLED and send all three readings to SmartIoT. Local readings control the pump and light.

![Smart farm with local controls and Wi-Fi](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/daylight_case_11_intro.jpg)

## Learning Objectives

1. Compare the readings on the OLED and the dashboard.

2. Identify the two control variables and distinguish data uploads from remote commands.

## Teaching Preparation

| Image | Item | Quantity | Notes |
| --- | --- | --- | --- |
| | Smart Farm Explorer Kit | 1 | See the parts list below. |
| ![micro:bit](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/prep_microbit.png) | micro:bit | 1 | Prepare separately |
| ![PC](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/prep_pc.png) | PC | 1 | USB data cable and 2.4 GHz Wi-Fi required. |

**Kit parts**　Petal:bit, soil moisture probe, pump kit, Wi-Fi module, RGB light, temperature and humidity sensor, OLED and 6 four-pin cables.

## Lesson Introduction

If the dashboard shows soil moisture, can it also start the pump? Look for the upload blocks and the condition that starts watering.

## Project Implementation

### Hardware Connection

Disconnect power. Insert the micro:bit into the black slot on Petal:bit with its LEDs facing you. Use one four-pin cable per module as shown.

1. **J1** → soil moisture probe.
2. **J2** → pump driver, then plug the two-wire pump lead into the driver.
3. **J3** → Wi-Fi module.
4. **J4** → RGB light.
5. **IIC** → temperature and humidity sensor.
6. **IIC** → OLED.

![J1 to soil moisture probe, J2 to pump kit, J3 to Wi-Fi module, J4 to RGB light, IIC to temperature and humidity sensor, IIC to OLED](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/case11-petalbit-connection.png)

Check J1–J4 on the sides first, then the IIC connections. Secure the outlet tube over a collection cup.

### Programming Platform

Use the graphical programming platform [MakeCode](https://makecode.microbit.org/).

### Create a New Project

1. Open [MakeCode](https://makecode.microbit.org/).

   ![MakeCode home page](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_01_newproject_home.png)

2. Click **New Project**.

   ![Click New Project](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_02_newproject_click.png)

3. Enter a project name, such as `smart_farm_11`, and click **Create**.

   ![Name the project and click Create](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_03_name_create.png)

### Add the Extension

1. Click **Extensions** in the MakeCode toolbox.

   ![Click Extensions](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_04_extensions.png)

2. Search for `petal`.

   ![Search for petal](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_05_petal_search.png)

3. Select the petal extension with the ELECFREAKS logo.

### Write the Program

Create a device on [SmartIoT](https://www.smartiot.space/). In your own copy of the project below, enter the 2.4 GHz network name and password, your account’s `User Token` and the device `Topic`. Keep **J3** and **115200 baud**. Do not share a project containing passwords or tokens. See the [SmartIoT Quick Start](https://wiki.elecfreaks.com/en/smartiot/smartiot-quick-start/).

<p><a href={require('../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/program-case-11-en.png').default} target="_blank" rel="noopener noreferrer"><img src={require('../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/program-case-11-en.png').default} alt="Case 11 MakeCode blocks in English. Open full-size image" width="1406" height="3481" loading="lazy" /></a></p>

Use the preview below to view and run the complete program, or open the shared project in MakeCode to edit it.

<div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden' }}>
    <iframe
        title={"Case 11: Complete Smart Farm · Cloud Integration MakeCode sample program"}
        src="https://makecode.microbit.org/_AekceqTebTR5?lang=en&embed=1"
        frameBorder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{ position: 'absolute', width: '100%', height: '100%' }}
    />
</div>

**MakeCode project:** [https://makecode.microbit.org/_AekceqTebTR5](https://makecode.microbit.org/_AekceqTebTR5)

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

The OLED and dashboard show temperature, humidity and soil moisture in that order. Below a soil reading of **40**, the pump runs at full power for two seconds. Below **25 °C**, the RGB light shines white.

This program uploads data without listening for web switch events. Case 12 adds remote watering.

The clip from Case 08 illustrates the local hardware only. Check this project’s cloud readings on the SmartIoT device page.

![Local hardware demonstration from Case 08](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/case_08_result.gif)

## Extended Knowledge

### Where do the readings go?

The program sends the same temperature, air humidity and soil readings to the cloud and OLED. Soil moisture controls the pump. Temperature controls the light. Air humidity appears in both displays but does not control watering.

If the lamp behaves unexpectedly, check temperature first. If the pump starts too often, check the probe position and soil reading.

### Can the dashboard send a command?

Uploading readings and responding to a switch require different blocks. Compare this project with Case 10. Which one listens for switch events?

### Try it: Compare two records

Read the three OLED values aloud while a partner records the latest dashboard values and timestamp. Repeat after two cycles.

If the screen changes first, how could you distinguish a delay from swapped labels? Compare channel names and changes over the same period.

</div>
