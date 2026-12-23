---
sidebar_position: 3
---

# MicroBlocks

打开 [MicroBlocks](https://www.smartiot.space/microblocks/)，选择**添加积木库**，依次进入 **正在开发中 → 行星 → AI摄像头Pro** 并打开积木库。以下说明对应该库的 2.3 版本。

使用识别功能时，先将摄像头切换到相应功能，再使用“获取一帧图像”刷新识别结果，然后读取或判断结果。判断积木返回真或假；数值和文本积木分别返回数字和字符串。该库中的置信度以 0～100 的整数百分比表示。

## 基础设置

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 切换功能为 [选项] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_switch_to.png) | 执行：切换摄像头功能页面或识别模式。 | 功能：从下拉列表选择 |
| 设置补光灯 [选项] 亮度 [数值] % | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_set_flashlight.png) | 执行：开启或关闭补光灯并设置亮度。 | 开/关；亮度：数值（%） |
| 获取一帧图像 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_get_one_frame.png) | 执行：刷新当前功能的识别结果。 | 无 |

## 人脸识别

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 图像中包含人脸 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_face.png) | 判断：是否检测到人脸。 | 无 |
| 获取图像中的人脸总数 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_face_count.png) | 数值：读取检测到的人脸数量。 | 无 |
| 获取图像中人脸的 [选项] 值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_center_face_value.png) | 数值：读取中心人脸的指定属性。 | 属性：坐标、宽高、置信度、眨眼次数或张嘴次数 |
| 获取图像中已学习人脸的置信度（%） | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_learned_face_confidence.png) | 数值：读取已学习人脸的置信度。 | 无 |
| 获取图像中已学习人脸的名称 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_learned_face_name.png) | 文本：读取已学习人脸的姓名。 | 无 |

## 特征学习

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 将图像中央的物体学习为 ID [数值] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_learn_center_object_as.png) | 执行：学习图像中心的对象并指定ID。 | 对象ID：数值 |
| 清除已学习的物体 [数值] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_clear_learned_object.png) | 执行：清除指定对象的学习数据。 | 对象ID：数值；0表示全部已学习对象 |
| 图像中包含已学习的物体 [数值] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_learned_object.png) | 判断：是否检测到指定的已学习对象。 | 对象ID：数值；0表示任意已学习对象 |
| 获取图像中已学习物体的 [选项] 值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_learned_object_value.png) | 数值：读取学习对象的识别数据。 | 属性：ID或置信度 |

## 手势识别

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 图像中包含已学习的手势 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_learned_gesture.png) | 判断：是否检测到已学习的手势。 | 无 |
| 图像中包含手势 [文本] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_gesture.png) | 判断：是否识别到指定名称的手势。 | 手势名称：文本 |
| 获取图像中手势的 [选项] 值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_center_gesture_value.png) | 数值：读取中心手势的指定属性。 | 属性：坐标、宽高、置信度或ID |
| 获取图像中的手势名称 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_center_gesture_name.png) | 文本：读取中心手势的名称。 | 无 |

## 节奏识别

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 识别路径 [文本] 的音频 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_recognize_audio_path.png) | 执行：识别指定路径的音频。 | 音频路径：文本 |
| 录音 [数值] 秒并识别 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_record_and_recognize_rhythm.png) | 执行：录音指定时长并进行节奏识别。 | 录音时长：秒 |
| 节奏识别成功 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_rhythm_recognition_succeeded.png) | 判断：节奏识别是否成功。 | 无 |
| 当前节奏的 [选项] 值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_current_rhythm_value.png) | 数值：读取节奏识别结果的指定属性。 | 属性：BPM、节拍数或时长（毫秒） |

## Wi-Fi

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 连接 WiFi 名称 [文本] 密码 [文本] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_connect_camera_wifi.png) | 执行：连接指定无线网络。 | Wi-Fi名称、密码：文本 |
| 已连接 WiFi? | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_is_camera_wifi_connected.png) | 判断：检查摄像头的Wi-Fi连接状态。 | 无 |

## 小球识别

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 图像中包含 [选项] 球 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_ball.png) | 判断：是否检测到指定颜色的小球。 | 颜色：任意、红色或蓝色 |
| 获取图像中的球总数 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_ball_count.png) | 数值：读取检测到的小球数量。 | 无 |
| 获取图像中 [选项] 球的 [选项] 值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_selected_ball_value.png) | 数值：读取选定小球的指定属性。 | 目标：中心或最大；属性：X坐标、Y坐标、大小或置信度 |

## 物体识别

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 图像中包含 [选项] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_object.png) | 判断：是否检测到指定类别的物体。 | 物体类别：从下拉列表选择，也可选择任意 |
| 获取图像中识别到的物体总数 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_object_count.png) | 数值：读取检测到的物体数量。 | 无 |
| 获取图像中物体的 [选项] 值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_center_object_value.png) | 数值：读取中心物体的指定属性。 | 属性：坐标、宽高、置信度或ID |
| 获取图像中的物体名称 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_center_object_name.png) | 文本：读取中心物体的名称。 | 无 |

## 光学字符识别（OCR）

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 图像中包含文字 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_text.png) | 判断：是否识别到文字。 | 无 |
| 图像中的文字内容为 [文本] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_text_equals.png) | 判断：识别文字是否与输入文本相同。 | 文字：文本 |
| 获取图像中文字的 [选项] 值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_text_value.png) | 数值：读取文字识别结果的属性。 | 属性：长度或置信度 |
| 获取图像中的文字内容 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_text.png) | 文本：读取识别到的文字。 | 无 |
| 设置文字识别区域 左上角 X [数值] Y [数值] 右下角 X [数值] Y [数值] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_set_ocr_region.png) | 执行：设置文字识别的矩形区域。 | 左上角X、Y和右下角X、Y：数值 |
| 清除文字识别区域 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_reset_ocr_region.png) | 执行：清除已设置的OCR区域。 | 无 |

## 物体追踪

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 开始追踪选中物体 左上角 X [数值] Y [数值] 右下角 X [数值] Y [数值] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_start_object_tracking.png) | 执行：使用选定框开始追踪目标。 | 左上角X、Y和右下角X、Y：数值 |
| 停止物体追踪 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_stop_object_tracking.png) | 执行：停止当前追踪。 | 无 |
| 物体追踪正在运行 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_object_tracking_running.png) | 判断：追踪功能是否正在运行。 | 无 |
| 物体追踪目标已丢失 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_object_tracking_target_lost.png) | 判断：当前追踪目标是否丢失。 | 无 |
| 获取物体追踪目标的 [选项] 值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_tracking_target_value.png) | 数值：读取追踪目标的指定属性。 | 属性：X坐标、Y坐标、宽度、高度或置信度 |

## 表情识别

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 图像中包含 [选项] 表情 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_expression.png) | 判断：是否识别到指定表情。 | 表情：从下拉列表选择，也可选择任意 |
| 获取图像中的表情总数 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_expression_count.png) | 数值：读取表情识别结果数量。 | 无 |
| 获取图像中的表情名称 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_center_expression_name.png) | 文本：读取中心人脸的表情名称。 | 无 |

## 姿态识别

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 图像中包含人体姿态 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_posture.png) | 判断：是否检测到人体姿态。 | 无 |
| 图像中的人体姿态为 [选项] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_center_posture_is.png) | 判断：中心人物是否处于指定姿态。 | 姿态：从下拉列表选择 |
| 获取图像中人体姿态的 [选项] 值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_center_posture_value.png) | 数值：读取中心人体姿态的指定属性。 | 属性：ID、置信度、中心坐标、宽高或关键点坐标等 |
| 获取图像中的人体姿态名称 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_center_posture_name.png) | 文本：读取中心人体姿态的名称。 | 无 |

## 颜色识别

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 设置颜色识别模式为 [选项] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_set_color_recognition_mode.png) | 执行：切换颜色识别工作模式。 | 模式：学习模式或识别模式 |
| 图像颜色为 [选项] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_color_is.png) | 判断：图像中心识别颜色是否为指定颜色。 | 颜色：从下拉列表选择 |
| 获取图像颜色的 [选项] 值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_rgb_value.png) | 数值：读取图像中心颜色的通道值。 | 通道：R、G或B |
| 图像中包含已学习的颜色 ID [数值] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_learned_color.png) | 判断：是否检测到指定的已学习颜色。 | 颜色ID：数值 |
| 获取图像中已学习颜色 ID [数值] 的 [选项] 值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_learned_color_value.png) | 数值：读取已学习颜色的指定属性。 | 颜色ID：数值；属性：从下拉列表选择 |

## 卡片识别

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 图像中包含数字 [选项] 卡片 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_number_card.png) | 判断：是否检测到指定数字卡片。 | 数字：从下拉列表选择 |
| 图像中包含字母 [选项] 卡片 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_letter_card.png) | 判断：是否检测到指定字母卡片。 | 字母：从下拉列表选择 |
| 图像中包含 [选项] 交通标志卡片 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_traffic_card.png) | 判断：是否检测到指定交通符号卡片。 | 符号：从下拉列表选择 |
| 图像中包含 [选项] 物品卡片 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_item_card.png) | 判断：是否检测到指定物品卡片。 | 物品：从下拉列表选择 |
| 获取图像中的卡片总数 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_card_count.png) | 数值：读取检测到的卡片数量。 | 无 |
| 获取图像中 [选项] 卡片的 [选项] 值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_selected_card_value.png) | 数值：读取选定卡片的指定属性。 | 卡片：最大或指定卡片；属性：坐标、大小、置信度或卡片ID |

## 图码识别

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 图像中包含 [选项] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_code.png) | 判断：是否识别到指定类型的图码。 | 类型：任意图码、二维码或条形码 |
| 识别到的码内容为 [文本] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_code_equals.png) | 判断：识别内容是否与输入文本相同。 | 内容：文本 |
| 获取识别到的码内容 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_code.png) | 文本：读取图码的解码内容。 | 无 |

## 巡线识别

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 获取图像中黑线偏移的 [选项] 值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_black_line_value.png) | 数值：读取黑线的偏移数据。 | 属性：角度或距离 |
| 图像中包含向 [选项] 偏移的黑线 居中范围 ± [数值] 度 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_black_line.png) | 判断：黑线是否符合指定方向。 | 方向：从下拉列表选择；居中范围：角度 |
