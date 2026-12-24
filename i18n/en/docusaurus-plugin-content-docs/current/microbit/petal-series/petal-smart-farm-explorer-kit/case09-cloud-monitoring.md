---
sidebar_position: 11
sidebar_label: "Case 09: Data to the Cloud · Live Farm Monitoring"
description: "Upload air temperature, relative humidity and soil moisture to SmartIoT. Follow the changes in all three readings on the web dashboard."
---

# Case 09: Data to the Cloud · Live Farm Monitoring

import styles from '@site/docs/microbit/petal-series/petal-smart-farm-explorer-kit/_lesson.module.css'

<div className={styles.lesson}>

## Introduction

Upload air temperature, relative humidity and soil moisture to SmartIoT. Follow the changes in all three readings on the web dashboard.

![Farm monitoring model with a Wi-Fi module](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/daylight_case_09_intro.jpg)

## Learning Objectives

1. Connect to SmartIoT through the Wi-Fi module on J3.

2. Identify the three graphs by their upload order.

## Teaching Preparation

| Image | Item | Quantity | Notes |
| --- | --- | --- | --- |
| | Smart Farm Explorer Kit | 1 | See the parts list below. |
| ![micro:bit](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/prep_microbit.png) | micro:bit | 1 | Prepare separately |
| ![PC](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/prep_pc.png) | PC | 1 | USB data cable and 2.4 GHz Wi-Fi required. |

**Kit parts**　Petal:bit, soil moisture probe, temperature and humidity sensor, Wi-Fi module and 3 four-pin cables.

## Lesson Introduction

Do soil moisture and air humidity rise together after watering? Compare their graphs over the same period to see which changes first.

## Project Implementation

### Hardware Connection

Disconnect power. Insert the micro:bit into the black slot on Petal:bit with its LEDs facing you. Use one four-pin cable per module as shown.

1. **J1** → soil moisture probe.
2. **IIC** → temperature and humidity sensor.
3. **J3** → Wi-Fi module.

![J1 to soil moisture probe, IIC to temperature and humidity sensor, J3 to Wi-Fi module](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/case09-petalbit-connection.png)

Leave the air sensor exposed and insert only the soil probe into the pot. Read the data on the dashboard. No OLED is required.

### Programming Platform

Use the graphical programming platform [MakeCode](https://makecode.microbit.org/).

### Create a New Project

1. Open [MakeCode](https://makecode.microbit.org/).

   ![MakeCode home page](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_01_newproject_home.png)

2. Click **New Project**.

   ![Click New Project](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_02_newproject_click.png)

3. Enter a project name, such as `smart_farm_09`, and click **Create**.

   ![Name the project and click Create](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_03_name_create.png)

### Add the Extension

1. Click **Extensions** in the MakeCode toolbox.

   ![Click Extensions](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_04_extensions.png)

2. Search for `petal`.

   ![Search for petal](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_05_petal_search.png)

3. Select the petal extension with the ELECFREAKS logo.

### Write the Program

Create a device on [SmartIoT](https://www.smartiot.space/). In your own copy of the project below, enter the 2.4 GHz network name and password, your account’s `User Token` and the device `Topic`. Keep **J3** and **115200 baud**. Do not share a project containing passwords or tokens. See the [SmartIoT Quick Start](https://wiki.elecfreaks.com/en/smartiot/smartiot-quick-start/).

<p><a href={require('../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/program-case-09-en.png').default} target="_blank" rel="noopener noreferrer"><img src={require('../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/program-case-09-en.png').default} alt="Case 09 MakeCode blocks in English. Open full-size image" width="1107" height="1152" loading="lazy" /></a></p>

Use the preview below to view and run the complete program, or open the shared project in MakeCode to edit it.

<div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden' }}>
    <iframe
        title={"Case 09: Data to the Cloud · Live Farm Monitoring MakeCode sample program"}
        src="https://makecode.microbit.org/S33971-35077-49390-44135?lang=en&embed=1"
        frameBorder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{ position: 'absolute', width: '100%', height: '100%' }}
    />
</div>

**MakeCode project:** [https://makecode.microbit.org/S33971-35077-49390-44135](https://makecode.microbit.org/S33971-35077-49390-44135)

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

Open the device details. **Data 1** is air temperature, **Data 2** is relative humidity and **Data 3** is soil moisture. The loop uploads these three values repeatedly. Add a little water to the pot and watch the third graph.

![Case 09 demonstration](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/case_09_result.gif)

## Extended Knowledge

### Which graph shows soil moisture?

Two sensors supply three values. The program sends air temperature first, relative humidity second and soil moisture third. The dashboard receives them in that order. Two lines can look similar while describing quite different things.

Even correct wiring can lead to a wrong conclusion if someone swaps the graph labels. Give each channel a clear name and unit.

### Does a flat line mean nothing changed?

Look at the latest timestamp. If time advances while the number stays constant, uploads are still arriving. If the time stops too, check the network and device identifier.

### Try it: Mark an event

Note the time, add a little water near the soil probe and watch all three graphs. Record which channel changes first and when.

Ask a partner to guess what happened from the record alone. Which graph supports the guess? What observation from the greenhouse would help?

</div>
