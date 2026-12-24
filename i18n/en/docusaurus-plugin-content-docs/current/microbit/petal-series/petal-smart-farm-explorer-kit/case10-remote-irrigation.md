---
sidebar_position: 12
sidebar_label: "Case 10: Remote Irrigation · Watering from the Web"
description: "Control the pump on J2 with the SmartIoT web switch. Compare the switch position with what the pump actually does."
---

# Case 10: Remote Irrigation · Watering from the Web

import styles from '@site/docs/microbit/petal-series/petal-smart-farm-explorer-kit/_lesson.module.css'

<div className={styles.lesson}>

## Introduction

Control the pump on J2 with the SmartIoT web switch. Compare the switch position with what the pump actually does.

![Greenhouse pump controlled through Wi-Fi](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/daylight_case_10_intro.jpg)

## Learning Objectives

1. Receive web switch events through the Wi-Fi module on J3.

2. Compare the LED icons and pump behavior for the two switch events.

## Teaching Preparation

| Image | Item | Quantity | Notes |
| --- | --- | --- | --- |
| | Smart Farm Explorer Kit | 1 | Petal:bit, pump kit, Wi-Fi module and 2 four-pin cables |
| ![micro:bit](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/prep_microbit.png) | micro:bit | 1 | Prepare separately |
| ![PC](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/prep_pc.png) | PC | 1 | USB data cable and 2.4 GHz Wi-Fi required. |

## Lesson Introduction

When you turn the switch on, does water keep flowing? Ask a partner to watch the tube while you operate the switch.

## Project Implementation

### Hardware Connection

Disconnect power. Insert the micro:bit into the black slot on Petal:bit with its LEDs facing you. Use one four-pin cable per module as shown.

1. **J2** → pump driver, then plug the two-wire pump lead into the driver.
2. **J3** → Wi-Fi module.

![J2 to pump kit, J3 to Wi-Fi module](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/case10-petalbit-connection.png)

Connect Wi-Fi to the upper right port J3 and leave J4 below it empty. Secure the outlet tube over a collection cup before applying power.

### Programming Platform

Use the graphical programming platform [MakeCode](https://makecode.microbit.org/).

### Create a New Project

1. Open [MakeCode](https://makecode.microbit.org/).

   ![MakeCode home page](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_01_newproject_home.png)

2. Click **New Project**.

   ![Click New Project](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_02_newproject_click.png)

3. Enter a project name, such as `smart_farm_10`, and click **Create**.

   ![Name the project and click Create](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_03_name_create.png)

### Add the Extension

1. Click **Extensions** in the MakeCode toolbox.

   ![Click Extensions](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_04_extensions.png)

2. Search for `petal`.

   ![Search for petal](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_05_petal_search.png)

3. Select the petal extension with the ELECFREAKS logo.

### Write the Program

Create a device on [SmartIoT](https://www.smartiot.space/). In your own copy of the project below, enter the 2.4 GHz network name and password, your account’s `User Token` and the device `Topic`. Keep **J3** and **115200 baud**. Do not share a project containing passwords or tokens. See the [SmartIoT Quick Start](https://wiki.elecfreaks.com/en/smartiot/smartiot-quick-start/).

<p><a href={require('../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/program-case-10-en.png').default} target="_blank" rel="noopener noreferrer"><img src={require('../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/program-case-10-en.png').default} alt="Case 10 MakeCode blocks in English. Open full-size image" width="1141" height="1231" loading="lazy" /></a></p>

Use the preview below to view and run the complete program, or open the shared project in MakeCode to edit it.

<div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden' }}>
    <iframe
        title={"Case 10: Remote Irrigation · Watering from the Web MakeCode sample program"}
        src="https://makecode.microbit.org/S00825-83623-47060-49548?lang=en&embed=1"
        frameBorder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{ position: 'absolute', width: '100%', height: '100%' }}
    />
</div>

**MakeCode project:** [https://makecode.microbit.org/S00825-83623-47060-49548](https://makecode.microbit.org/S00825-83623-47060-49548)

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

Switch on to show a large heart and run the pump at **100% power for two seconds**. It then stops automatically. Switching off shows a small heart and sends a stop command. Switch off and on again for another trial.

![Case 10 demonstration](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/case_10_result.gif)

## Extended Knowledge

### Does the switch match the water flow?

Switching on sends one event. The pump runs for two seconds, so the water may stop while the switch still looks on. Compare the switch, the heart icon and the flow.

A dashboard cannot tell you whether a tube is bent or water reached the pot.

### Where should you check first?

If the icon stays the same, check the device and network. If it changes but no water appears, disconnect power before checking the driver, pump plug and tube.

### Try it: Time a watering cycle

One person calls out the click time. A partner notes when the icon changes and when water starts and stops. Reset the switch after each trial.

Repeat three times. Which is more consistent, the delay before water appears or the duration of flow? Suggest a reason.

</div>
