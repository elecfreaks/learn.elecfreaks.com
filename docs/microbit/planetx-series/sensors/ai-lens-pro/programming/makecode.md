---
sidebar_position: 4
---

# MakeCode

在 [MakeCode micro:bit](https://makecode.microbit.org/) 中新建项目，选择**扩展**，搜索并添加 `planetX-AI`。在积木工具箱中展开 **行星X_AI → AI Lens Pro**，即可找到以下积木。

本页对应 `pxt-PlanetX-AI` v1.1.2。使用识别功能时，先初始化摄像头并切换到相应功能，再使用“从AI摄像头Pro获取一帧图像”更新识别结果，然后读取或判断结果。下表中的“判断”返回真或假，“数值”和“文本”分别返回数字和字符串；“执行”积木用于执行操作。部分积木点击 **+** 可展开额外参数。

## 基础设置

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 初始化AI摄像头Pro | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_initAiLensPro.png) | 执行：初始化摄像头与主控之间的通信。 | 无 |
| 切换功能为 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_switchApp.png) | 执行：切换摄像头功能页面或识别模式。 | 功能：从下拉列表选择 |
| 设置补光灯 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_setFlashLight.png) | 执行：开启或关闭补光灯，并可展开设置亮度。 | 开/关；亮度：0～100%，默认80%；0关闭补光灯，非零亮度最低按5%处理 |
| 从AI摄像头Pro获取一帧图像 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_getOneFrame.png) | 执行：刷新当前功能的识别结果。 | 无 |
| AI摄像头Pro连接WiFi | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_connectCameraWifi.png) | 执行：连接指定无线网络。 | 名称、密码：文本 |
| AI摄像头Pro WiFi已连接？ | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_isCameraWifiConnected.png) | 判断：检查摄像头的Wi-Fi连接状态。 | 无 |

## 小球识别

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 图像中包含小球 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsBall.png) | 判断：是否检测到指定颜色的小球。 | 颜色：任意、红色或蓝色 |
| 获取小球总个数 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageBallCount.png) | 数值：读取检测到的小球数量。 | 无 |
| 获取小球的值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_selectedBallValue.png) | 数值：读取选定小球的指定属性。 | 目标：中心或最大；属性：X坐标、Y坐标、大小或置信度 |

## 卡片识别

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 图像中包含数字卡片 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsNumberCard.png) | 判断：是否检测到指定数字卡片。 | 数字：从下拉列表选择 |
| 图像中包含字母卡片 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsLetterCard.png) | 判断：是否检测到指定字母卡片。 | 字母：从下拉列表选择 |
| 图像中包含交通符号卡片 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsTrafficCard.png) | 判断：是否检测到指定交通符号卡片。 | 符号：从下拉列表选择 |
| 图像中包含物品卡片 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsItemCard.png) | 判断：是否检测到指定物品卡片。 | 物品：从下拉列表选择 |
| 获取卡片总个数 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageCardCount.png) | 数值：读取检测到的卡片数量。 | 无 |
| 获取卡片的值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_selectedCardValue.png) | 数值：读取选定卡片的指定属性。 | 卡片：最大或指定卡片；属性：坐标、大小、置信度或卡片ID |

## 图码识别

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 图像中识别到图码 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsCode.png) | 判断：是否识别到指定类型的图码。 | 类型：任意图码、二维码或条形码 |
| 识别到的图码内容为 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageCodeEquals.png) | 判断：识别内容是否与输入文本相同。 | 内容：文本 |
| 获取识别到的图码内容 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageCode.png) | 文本：读取图码的解码内容。 | 无 |

## 颜色识别

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 设置颜色识别模式 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_setColorRecognitionMode.png) | 执行：切换颜色识别工作模式。 | 模式：学习模式或识别模式 |
| 图像中的颜色为 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageColorIs.png) | 判断：图像中心识别颜色是否为指定颜色。 | 颜色：从下拉列表选择 |
| 获取颜色的RGB数值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageRgbValue.png) | 数值：读取图像中心颜色的通道值。 | 通道：R、G或B |
| 图像中包含指定ID的颜色 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsLearnedColor.png) | 判断：是否检测到指定的已学习颜色。 | 颜色ID：1～30 |
| 获取指定ID颜色的值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_learnedColorValue.png) | 数值：读取已学习颜色的指定属性。 | 颜色ID：1～30；属性：从下拉列表选择 |

## 人脸识别

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 图像中包含人脸 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsFace.png) | 判断：是否检测到人脸。 | 无 |
| 获取人脸总个数 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageFaceCount.png) | 数值：读取检测到的人脸数量。 | 无 |
| 获取人脸的值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_centerFaceValue.png) | 数值：读取中心人脸的指定属性。 | 属性：坐标、宽高、置信度、眨眼次数或张嘴次数 |
| 获取已学习人脸的置信度 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_learnedFaceConfidence.png) | 数值：读取已学习人脸的置信度。 | 无 |
| 获取已学习人脸的姓名 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_learnedFaceName.png) | 文本：读取已学习人脸的姓名。 | 无 |

## 表情识别

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 图像中包含表情 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsExpression.png) | 判断：是否识别到指定表情。 | 表情：从下拉列表选择，也可选择任意 |
| 获取表情总个数 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageExpressionCount.png) | 数值：读取表情识别结果数量。 | 无 |
| 获取表情名称 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_centerExpressionName.png) | 文本：读取中心人脸的表情名称。 | 无 |

## 手势识别

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 图像中包含已学习手势 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsLearnedGesture.png) | 判断：是否检测到已学习的手势。 | 无 |
| 图像中包含手势 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsGesture.png) | 判断：是否识别到指定名称的手势。 | 手势名称：文本 |
| 获取手势的值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_centerGestureValue.png) | 数值：读取中心手势的指定属性。 | 属性：坐标、宽高、置信度或ID |
| 获取手势名称 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_centerGestureName.png) | 文本：读取中心手势的名称。 | 无 |

## 姿态识别

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 图像中包含人体姿态 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsPosture.png) | 判断：是否检测到人体姿态。 | 无 |
| 人体姿态为 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_centerPostureIs.png) | 判断：中心人物是否处于指定姿态。 | 姿态：从下拉列表选择 |
| 获取人体姿态的值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_centerPostureValue.png) | 数值：读取中心人体姿态的指定属性。 | 属性：ID、置信度、中心坐标、宽高或关键点坐标等 |
| 获取人体姿态的名称 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_centerPostureName.png) | 文本：读取中心人体姿态的名称。 | 无 |

## 物体识别

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 图像中包含可识别物体 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsObject.png) | 判断：是否检测到指定类别的物体。 | 物体类别：从下拉列表选择，也可选择任意 |
| 获取识别物品的总个数 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageObjectCount.png) | 数值：读取检测到的物体数量。 | 无 |
| 获取物体的值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_centerObjectValue.png) | 数值：读取中心物体的指定属性。 | 属性：坐标、宽高、置信度或ID |
| 获取物体的名称 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_centerObjectName.png) | 文本：读取中心物体的名称。 | 无 |

## 物体追踪

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 开始追踪选定框中的物体 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_startObjectTracking.png) | 执行：使用选定框开始追踪目标。 | 左上X、左上Y、右下X、右下Y；默认分别为220、140、420、340 |
| 停止物体追踪 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_stopObjectTracking.png) | 执行：停止当前追踪。 | 无 |
| 追踪功能运行中 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_objectTrackingRunning.png) | 判断：追踪功能是否正在运行。 | 无 |
| 追踪目标丢失 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_objectTrackingTargetLost.png) | 判断：当前追踪目标是否丢失。 | 无 |
| 获取物体追踪目标的值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_trackingTargetValue.png) | 数值：读取追踪目标的指定属性。 | 属性：X坐标、Y坐标、宽度、高度或置信度 |

## 巡线识别

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 获取黑线的偏移值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_blackLineValue.png) | 数值：读取黑线的偏移数据。 | 属性：角度或距离 |
| 图像中包含指定方向的黑线 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsBlackLine.png) | 判断：黑线是否符合指定方向。 | 方向：左、右或基本居中；可展开居中角度范围，默认±10° |

## 光学字符识别（OCR）

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 图像中包含文字 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsText.png) | 判断：是否识别到文字。 | 无 |
| 文字内容为 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageTextEquals.png) | 判断：识别文字是否与输入文本相同。 | 文字：文本 |
| 获取文字内容的值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageTextValue.png) | 数值：读取文字识别结果的属性。 | 属性：长度或置信度 |
| 获取文字内容 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageText.png) | 文本：读取识别到的文字。 | 无 |
| 设置OCR识别区域 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_setOcrRegion.png) | 执行：设置文字识别的矩形区域。 | 左上X、左上Y、右下X、右下Y；默认分别为0、0、640、480 |
| 清除OCR识别区域 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_resetOcrRegion.png) | 执行：清除已设置的OCR区域。 | 无 |

## 特征学习

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 学习图像中心的对象为ID | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_learnCenterObjectAs.png) | 执行：学习图像中心的对象并指定ID。 | ID：1～30，默认1 |
| 清除已学习的对象 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_clearLearnedObject.png) | 执行：清除指定对象的学习数据。 | ID：0～30；0表示全部对象 |
| 图像中包含已学习对象 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsLearnedObject.png) | 判断：是否检测到指定的已学习对象。 | ID：0～30；0表示任意已学习对象 |
| 获取已学习对象的值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_learnedObjectValue.png) | 数值：读取学习对象的识别数据。 | 属性：ID或置信度 |

## 节奏识别

| 积木名称 | 积木图片 | 积木用法 | 积木参数 |
| --- | --- | --- | --- |
| 识别路径中的音频 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_recognizeAudioPath.png) | 执行：识别指定路径的音频。 | 路径：文本，默认 /sound_touch/test.wav |
| 开始录音并识别 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_recordAndRecognizeRhythm.png) | 执行：录音指定时长并进行节奏识别。 | 秒数：积木输入范围0～25，默认10；输入0时不启动录音 |
| 节奏识别成功？ | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_rhythmRecognitionSucceeded.png) | 判断：节奏识别是否成功。 | 无 |
| 当前节奏的值 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_currentRhythmValue.png) | 数值：读取节奏识别结果的指定属性。 | 属性：BPM、节拍数或时长 |
