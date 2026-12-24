---
sidebar_position: 7
sidebar_label: "Case 05: Automatic Irrigation · Watering by Soil Moisture"
description: "Use soil moisture to decide when to start a pump. Watch the reading on the OLED as water reaches the probe."
---

# Case 05: Automatic Irrigation · Watering by Soil Moisture

import styles from '@site/docs/microbit/petal-series/petal-smart-farm-explorer-kit/_lesson.module.css'

<div className={styles.lesson}>

## Introduction

Use soil moisture to decide when to start a pump. Watch the reading on the OLED as water reaches the probe.

![Greenhouse with a pump and soil probe](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/daylight_case_05_intro.jpg)

## Learning Objectives

1. Read the probe on J1 and control the pump on J2.

2. Predict when the pump will run and when it will stop.

## Teaching Preparation

| Image | Item | Quantity | Notes |
| --- | --- | --- | --- |
| | Smart Farm Explorer Kit | 1 | See the parts list below. |
| ![micro:bit](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/prep_microbit.png) | micro:bit | 1 | Prepare separately |
| ![PC](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/prep_pc.png) | PC | 1 | Prepare a USB data cable as well. |

**Kit parts**　Petal:bit, soil moisture probe, pump kit, OLED and 3 four-pin cables.

## Lesson Introduction

Water takes time to travel from the tube to the probe. What might the program do if the soil at the probe still feels dry after the first burst?

## Project Implementation

### Hardware Connection

Disconnect power. Insert the micro:bit into the black slot on Petal:bit with its LEDs facing you. Use one four-pin cable per module as shown.

1. **J1** → soil moisture probe.
2. **J2** → pump driver, then plug the two-wire pump lead into the driver.
3. **IIC** → OLED.

![J1 to soil moisture probe, J2 to pump kit, IIC to OLED](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/case05-petalbit-connection.png)

Insert the probe into the soil. Secure the outlet tube over a collection cup and keep the connectors and boards dry before applying power.

### Programming Platform

Use the graphical programming platform [MakeCode](https://makecode.microbit.org/).

### Create a New Project

1. Open [MakeCode](https://makecode.microbit.org/).

   ![MakeCode home page](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_01_newproject_home.png)

2. Click **New Project**.

   ![Click New Project](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_02_newproject_click.png)

3. Enter a project name, such as `smart_farm_05`, and click **Create**.

   ![Name the project and click Create](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_03_name_create.png)

### Add the Extension

1. Click **Extensions** in the MakeCode toolbox.

   ![Click Extensions](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_04_extensions.png)

2. Search for `petal`.

   ![Search for petal](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/setup_05_petal_search.png)

3. Select the petal extension with the ELECFREAKS logo.

### Write the Program

<p><a href={require('../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/program-case-05-en.png').default} target="_blank" rel="noopener noreferrer"><img src={require('../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/program-case-05-en.png').default} alt="Case 05 MakeCode blocks in English. Open full-size image" width="1211" height="1573" loading="lazy" /></a></p>

Use the preview below to view and run the complete program, or open the shared project in MakeCode to edit it.

<div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden' }}>
    <iframe
        title={"Case 05: Automatic Irrigation · Watering by Soil Moisture MakeCode sample program"}
        src="https://makecode.microbit.org/S07385-00120-67972-25420?lang=en&embed=1"
        frameBorder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{ position: 'absolute', width: '100%', height: '100%' }}
    />
</div>

**MakeCode project:** [https://makecode.microbit.org/S07385-00120-67972-25420](https://makecode.microbit.org/S07385-00120-67972-25420)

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

The OLED shows `Soil` and the reading. Below **30**, the pump runs at **50% power for one second** and the LEDs show a cross. At 30 or above, the pump stops, a check mark appears and the program pauses for one second. Dry soil can trigger another burst on the next pass.

![Case 05 demonstration](../../../../../../../docs/microbit/petal-series/petal-smart-farm-explorer-kit/images/case_05_result.gif)

## Extended Knowledge

### Why does the reading keep rising?

Water takes time to reach the roots. Even after the pump stops, moisture around the probe may still rise. A probe far from the outlet can report dry soil long enough to trigger another burst.

Drip irrigation delivers water near the roots. Tube length, bends and outlet height can all affect how much water reaches a plant during a burst.

### How would you choose a threshold?

This example uses 30. Try recording readings just after watering and again when your plant needs water. A different potting mix or plant may call for a different threshold.

### Try it: Measure one burst

Secure the tube over a measuring cup. Ask a partner to count pump starts while you record the total volume. Divide the volume by the number of starts.

Would you change the tube position or the watering duration first? Explain your choice.

</div>
