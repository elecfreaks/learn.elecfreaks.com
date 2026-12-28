---
sidebar_position: 8
---

# 固件烧录与切换

### 固件升级（可选项）

__为使用哪吒 ESP32 多功能主控盒升级最新版本固件__

__方法一：SmartoIot平台烧录(本方法仅测试版使用，推荐使用方法二官方烧录方法)__

- 步骤一：打开[测试烧录网页](https://www.smartiot.space/nezha/)

- 步骤二：连接电脑与哪吒ESP32主控之后，点击页面右上角连接，并选中对应的串口

  <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-esp32-board-firmware-burning-001.png" width="800"/>

- 步骤三：在“选择设备能力”一栏**选择所需固件**（Microblocks图形编程/Micropython编程),点击**烧录**

  <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-esp32-board-firmware-burning-002.png" width="800"/>

- 步骤四：等待固件烧录完成提示

  <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-esp32-board-firmware-burning-003.png" width="800"/>

- 步骤五：断开连接，重启哪吒ESP32主控盒


__方法二：Microblocks平台url固件升级__

- 步骤一：在Microblocks平台(https://microblocks.fun/run-pilot/)左上角设置菜单打开高级模式，并选择使用url进行固件升级

![选择使用url进行固件升级](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-116.png)

- 步骤二：下载想要升级的固件文件

【固件版本：V1.1.7  固件更新日期：26/12/10】

复制固件url：https://www.smartiot.space/static_resource/NEZHA-ESP32-S3_all.bin

![输入想要升级的固件url](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-117.png)

- 步骤三：固件文件下载完毕，长按电源键为哪吒ESP32多功能主控盒开机，并使用USB-C线连接电脑串口与主控盒

![连接电脑串口与主控盒](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-118.png)

- 步骤四：选择相应的串口进行固件升级

![选择串口](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-119.png)

- 步骤五：固件升级完成提示出现后，断开USB-C线并重启哪吒ESP32多功能主控盒即完成固件升级

![连接电脑串口与主控盒](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-120.png)


***
