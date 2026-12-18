---
title: "Programming with Thonny"
sidebar_label: "Programming with Thonny"
sidebar_position: 2
---

# Programming with Thonny

**MicroPython Programming Workflow in Thonny IDE**

1、Make sure your Nezha ESP32 is running the MicroPython firmware and is powered on. If it is, proceed to the next step; if not, first go to the [firmware guide](https://wiki.elecfreaks.com/en/esp32/nezha-for-esp32-board/firmware/device-studio/).

2、Open **Thonny.exe** on your computer. You can get it from the official Thonny website [Thonny IDE](https://thonny.org/).

3、Use a **USB-C cable** to connect the Nezha ESP32 Main Controller to your computer. The **Thonny main interface** is shown below.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/esp32/images/nezha-esp32-board-micropython-thonny-en-001.png" alt="Thonny主界面" width="800"/>

4、Click the **port selection** button in the lower-right corner of the Thonny main interface and select the port the Nezha ESP32 is connected to (**Note: Please choose your actual port; COM 6 is used in the example image**).

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/esp32/images/nezha-esp32-board-micropython-thonny-en-002.png" alt="Thonny主界面" width="800"/>

5、Once connected, the **device file list** of the current Nezha ESP32 appears in the lower-left corner of the Thonny main interface.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/esp32/images/nezha-esp32-board-micropython-thonny-en-003.png" alt="Thonny主界面" width="800"/>

6、Complete your MicroPython programming in Thonny, then **right-click** the .py file and select the option to **upload** the program to the Nezha ESP32 from the pop-up menu.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/esp32/images/nezha-esp32-board-micropython-thonny-en-004.png" alt="Thonny主界面" width="800"/>

7、When the script uploads successfully, the new file appears in the device file list in the lower-left corner. From then on, the Nezha ESP32 Main Controller can run the script directly even after it is disconnected.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/esp32/images/nezha-esp32-board-micropython-thonny-en-005.png" alt="Thonny主界面" width="800"/>
