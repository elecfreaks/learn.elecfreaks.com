---
sidebar_position: 14
sidebar_label: "Case 12: My Smart Farm · Creative Final Showcase"
description: "Test your farm as a team. Demonstrate data uploads, automatic watering, temperature-controlled lighting and remote watering. Explain what triggered each action."
---

# Case 12: My Smart Farm · Creative Final Showcase

import styles from '@site/docs/microbit/petal-series/petal-smart-farm-explorer-kit/_lesson.module.css'

<div className={styles.lesson}>

## Introduction

Test your farm as a team. Demonstrate data uploads, automatic watering, temperature-controlled lighting and remote watering. Explain what triggered each action.

![Smart farm ready for a group demonstration](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/daylight_case_12_intro.jpg)

## Learning Objectives

1. Test automatic watering separately from the web switch.

2. Use the wiring diagram and readings to explain how you diagnosed a fault.

## Teaching Preparation

| Image | Item | Quantity | Notes |
| --- | --- | --- | --- |
| | Smart Farm Explorer Kit | 1 | See the parts list below. |
| ![micro:bit](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/prep_microbit.png) | micro:bit | 1 | Prepare separately |
| ![PC](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/prep_pc.png) | PC | 1 | USB data cable and 2.4 GHz Wi-Fi required. |

**Kit parts**　Petal:bit, soil moisture probe, pump kit, Wi-Fi module, RGB light, temperature and humidity sensor, OLED and 6 four-pin cables.

## Lesson Introduction

The pump starts. Did the soil get too dry, or did a teammate click the switch? Plan two demonstrations that let the audience tell the difference.

## Project Implementation

### Hardware Connection

Disconnect power. Insert the micro:bit into the black slot on Petal:bit with its LEDs facing you. Use one four-pin cable per module as shown.

1. **J1** → soil moisture probe.
2. **J2** → pump driver, then plug the two-wire pump lead into the driver.
3. **J3** → Wi-Fi module.
4. **J4** → RGB light.
5. **IIC** → temperature and humidity sensor.
6. **IIC** → OLED.

![J1 to soil moisture probe, J2 to pump kit, J3 to Wi-Fi module, J4 to RGB light, IIC to temperature and humidity sensor, IIC to OLED](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/case12-petalbit-connection.png)

Keep the wiring from Case 11. Secure the outlet tube over a collection cup. Start with a soil reading of at least 40 to isolate the web switch.

### Programming Platform

Use the graphical programming platform [MakeCode](https://makecode.microbit.org/).

### Create a New Project

1. Open [MakeCode](https://makecode.microbit.org/).

   ![MakeCode home page](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_01_newproject_home.png)

2. Click **New Project**.

   ![Click New Project](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_02_newproject_click.png)

3. Enter a project name, such as `smart_farm_12`, and click **Create**.

   ![Name the project and click Create](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_03_name_create.png)

### Add the Extension

1. Click **Extensions** in the MakeCode toolbox.

   ![Click Extensions](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_04_extensions.png)

2. Search for `petal`.

   ![Search for petal](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_05_petal_search.png)

3. Select the petal extension with the ELECFREAKS logo.

### Write the Program

Create a device on [SmartIoT](https://www.smartiot.space/). In your own copy of the project below, enter the 2.4 GHz network name and password, your account’s `User Token` and the device `Topic`. Keep **J3** and **115200 baud**. Do not share a project containing passwords or tokens. See the [SmartIoT Quick Start](https://wiki.elecfreaks.com/en/smartiot/smartiot-quick-start/).

<p><a href={require('../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/program-case-12-en.png').default} target="_blank" rel="noopener noreferrer"><img src={require('../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/program-case-12-en.png').default} alt="Case 12 MakeCode blocks in English. Open full-size image" width="1406" height="4226" loading="lazy" /></a></p>

Use the preview below to view and run the complete program, or open the shared project in MakeCode to edit it.

<div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden' }}>
    <iframe
        title={"Case 12: My Smart Farm · Creative Final Showcase MakeCode sample program"}
        src="https://makecode.microbit.org/_cMk7TrFyeEdb?lang=en&embed=1"
        frameBorder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{ position: 'absolute', width: '100%', height: '100%' }}
    />
</div>

**MakeCode project:** [https://makecode.microbit.org/_cMk7TrFyeEdb](https://makecode.microbit.org/_cMk7TrFyeEdb)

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

The dashboard receives temperature, humidity and soil moisture in order. The OLED briefly writes temperature and humidity, then clears and shows `Soil Moisture` and its value. The light shines white below **25 °C**.

A soil reading below **40** or a switch-on event can trigger two seconds of watering at full power. Switching on scrolls `Watering`. Switching off shows a small heart and stops the pump. Dry soil can trigger it again on the next pass.

The clip from Case 08 illustrates the local hardware only. Check this project’s cloud readings on the SmartIoT device page.

![Local hardware demonstration from Case 08](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/case_08_result.gif)

## Extended Knowledge

### Why did the pump start?

A soil reading below 40 and a web switch event can both start watering. If they happen together, your audience may struggle to identify the cause.

Keep the reading at 40 or above and use the switch. Then switch off and test a drier sample. Record the LED message, pump action and dashboard values each time.

### How can you explain a fault?

Choose an unexpected result. Record the wiring, readings and sequence of actions. Change one condition and repeat the test. Explain how the change affected the outcome.

### Try it: Swap instructions

Give another team your diagram and test notes. Ask them to demonstrate both watering modes without spoken hints. Watch where they pause and ask what information they needed.

Revise your instructions. Name one improvement for your next version and a test that would show whether it worked.

</div>
