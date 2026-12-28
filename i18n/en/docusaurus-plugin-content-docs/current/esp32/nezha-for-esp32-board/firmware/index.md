---
title: "Firmware"
sidebar_label: "Firmware"
sidebar_position: 8
---

# Firmware Installation

# Update the Firmware

Follow these steps to update the firmware on the Nezha ESP32 Board.


## Method 1
**SmarToIot Flashing Page (Testing Only; We Recommend Method 2, the Official Flashing Procedure)**

Step 1: Open the [SmartIoT Firmware Buruning](https://www.smartiot.space/nezha/),If needed, switch the page language in the upper-right corner.


Step 2: After connecting the Nezha ESP32 Main Controller to your computer, click Connect in the upper-right corner of the page and select the corresponding **serial port**.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/esp32/images/nezha-esp32-board-firmware-burning-en-001.png" width="800"/>

Step 3: Under Select Device Capability, **choose the firmware** you need (Microblocks graphical programming / MicroPython programming), then click **Install selected firmware**.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/esp32/images/nezha-esp32-board-firmware-burning-en-002.png" width="800"/>


Step 4: Wait for the prompt confirming that the firmware has been flashed.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/esp32/images/nezha-esp32-board-firmware-burning-en-003.png" width="800"/>


Step 5: Disconnect and restart the Nezha ESP32 Main Controller.





## Method 2:

1. On the Microblocks platform (https://microblocks.fun/run-pilot/), go to the Settings menu in the top-left corner and turn on Advanced Mode,then select the option to update firmware from a URL.

![Select the firmware update from URL option](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/esp32/images/nezha-for-esp32-board-en-116.png)


2. Use the following URL to download the firmware file:

   **Firmware version:** V1.1.7
   **Firmware update date:** 26/12/10

Copy the url： https://www.smartiot.space/static_resource/NEZHA-ESP32-S3_all.bin

![Enter the firmware URL](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/esp32/images/nezha-for-esp32-board-en-117.jpg)

3. After the firmware file has downloaded, press and hold the power button to turn on the Nezha ESP32 Board. Connect the board to a computer with a USB-C data cable.

![Connect the board to a computer](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/esp32/images/nezha-for-esp32-board-en-118.png)

4. Select the corresponding serial port to begin the firmware update.

![Select the serial port](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/esp32/images/nezha-for-esp32-board-en-119.png)

5. When the update-complete message appears, disconnect the USB-C cable and restart the Nezha ESP32 Board.

![Firmware update complete](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/esp32/images/nezha-for-esp32-board-en-120.png)

***
