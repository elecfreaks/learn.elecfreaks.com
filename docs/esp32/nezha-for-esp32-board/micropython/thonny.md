---
sidebar_position: 2
---

# Thonny 编程


使用Thonny IDE进行Micropython编程流程：

1、确保当前Nezha ESP32为**Micropython固件**且已**开机**。若是，跳到下一步；若不是，可先跳转到固件下载指导页[点击跳转](https://wiki.elecfreaks.com/esp32/nezha-for-esp32-board/firmware/device-studio)

2、在电脑上打开**Thonny.exe**。可在Thonny官方网站下载[Thonny下载](https://thonny.org/)

3、使用**USB-C线**连接Nezha ESP32主控盒与电脑，以下为**Thonny主界面**。

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-esp32-board-micropython-thonny-001.png" alt="Thonny主界面" width="800"/>

4、点击Thonny主界面右下角的**端口选择**按钮，选中Nezha ESP32连接的端口（请根据实际端口选择，示例图中为COM 6）。

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-esp32-board-micropython-thonny-002.png" alt="Thonny主界面" width="800"/>

5、连接成功，Thnny主界面左下方出现当前Nezha ESP32的**设备文件列表**。

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-esp32-board-micropython-thonny-003.png" alt="Thonny主界面" width="800"/>

6、使用Thonny完成Micropython编程，**右键**点击py格式文件，在弹出菜单中选择将程序**上传**到Nezha ESP32中。

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-esp32-board-micropython-thonny-004.png" alt="Thonny主界面" width="800"/>

7、脚本上传成功，左下方设备文件列表出现新上传的文件，此时即使断开连接，Nezha ESP32主控盒也可以直接运行对应脚本。

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-esp32-board-micropython-thonny-005.png" alt="Thonny主界面" width="800"/>
