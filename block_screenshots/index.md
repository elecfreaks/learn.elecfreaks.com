# AI Lens Pro MakeCode 积木

扩展：pxt-PlanetX-AI v1.1.2；语言：简体中文。每张图片保留积木库中的默认参数。

| 分类 | 积木 | Block ID | API | 图片 | 状态 |
| --- | --- | --- | --- | --- | --- |
| Color recognition | 设置颜色识别模式为, 学习模式, has input | `PlanetX_AILens_setColorRecognitionMode` | `PlanetX_AILens.setColorRecognitionMode` | [PNG](planetx-ai/color-recognition/PlanetX_AILens_setColorRecognitionMode.png) | success |
| Basic settings | 初始化AI摄像头Pro | `PlanetX_AILens_initAiLensPro` | `PlanetX_AILens.initAiLensPro` | [PNG](planetx-ai/basic-settings/PlanetX_AILens_initAiLensPro.png) | success |
| Basic settings | 切换功能为, 主菜单, has input | `PlanetX_AILens_switchApp` | `PlanetX_AILens.switchApp` | [PNG](planetx-ai/basic-settings/PlanetX_AILens_switchApp.png) | success |
| Basic settings | 设置补光灯, 开, 调节亮度为, 80, %, has inputs | `PlanetX_AILens_setFlashLight` | `PlanetX_AILens.setFlashLight` | [PNG](planetx-ai/basic-settings/PlanetX_AILens_setFlashLight.png) | success |
| Basic settings | 从AI摄像头Pro获取一帧图像 | `PlanetX_AILens_getOneFrame` | `PlanetX_AILens.getOneFrame` | [PNG](planetx-ai/basic-settings/PlanetX_AILens_getOneFrame.png) | success |
| Basic settings | AI摄像头Pro 连接WiFi 名称, wifi name, 密码, password, has inputs | `PlanetX_AILens_connectCameraWifi` | `PlanetX_AILens.connectCameraWifi` | [PNG](planetx-ai/basic-settings/PlanetX_AILens_connectCameraWifi.png) | success |
| Basic settings | AI摄像头Pro WiFi已连接？ | `PlanetX_AILens_isCameraWifiConnected` | `PlanetX_AILens.isCameraWifiConnected` | [PNG](planetx-ai/basic-settings/PlanetX_AILens_isCameraWifiConnected.png) | success |
| Ball recognition | 图像中包含, 任意, 小球, has input | `PlanetX_AILens_imageContainsBall` | `PlanetX_AILens.imageContainsBall` | [PNG](planetx-ai/ball-recognition/PlanetX_AILens_imageContainsBall.png) | success |
| Ball recognition | 从图像中获取小球的总个数 | `PlanetX_AILens_imageBallCount` | `PlanetX_AILens.imageBallCount` | [PNG](planetx-ai/ball-recognition/PlanetX_AILens_imageBallCount.png) | success |
| Ball recognition | 从图像中获取, 中心, 小球的, X坐标, 值, has inputs | `PlanetX_AILens_selectedBallValue` | `PlanetX_AILens.selectedBallValue` | [PNG](planetx-ai/ball-recognition/PlanetX_AILens_selectedBallValue.png) | success |
| Card recognition | 图像中包含, 0, 数字卡片, has input | `PlanetX_AILens_imageContainsNumberCard` | `PlanetX_AILens.imageContainsNumberCard` | [PNG](planetx-ai/card-recognition/PlanetX_AILens_imageContainsNumberCard.png) | success |
| Card recognition | 图像中包含, A, 字母卡片, has input | `PlanetX_AILens_imageContainsLetterCard` | `PlanetX_AILens.imageContainsLetterCard` | [PNG](planetx-ai/card-recognition/PlanetX_AILens_imageContainsLetterCard.png) | success |
| Card recognition | 图像中包含, 前进, 交通符号卡片, has input | `PlanetX_AILens_imageContainsTrafficCard` | `PlanetX_AILens.imageContainsTrafficCard` | [PNG](planetx-ai/card-recognition/PlanetX_AILens_imageContainsTrafficCard.png) | success |
| Card recognition | 图像中包含, 猫, 物品卡片, has input | `PlanetX_AILens_imageContainsItemCard` | `PlanetX_AILens.imageContainsItemCard` | [PNG](planetx-ai/card-recognition/PlanetX_AILens_imageContainsItemCard.png) | success |
| Card recognition | 从图像中获取卡片总个数 | `PlanetX_AILens_imageCardCount` | `PlanetX_AILens.imageCardCount` | [PNG](planetx-ai/card-recognition/PlanetX_AILens_imageCardCount.png) | success |
| Card recognition | 从图像中获取, 最大, 卡片的, X坐标, 值, has inputs | `PlanetX_AILens_selectedCardValue` | `PlanetX_AILens.selectedCardValue` | [PNG](planetx-ai/card-recognition/PlanetX_AILens_selectedCardValue.png) | success |
| Color recognition | 图像中的颜色为, 红色, has input | `PlanetX_AILens_imageColorIs` | `PlanetX_AILens.imageColorIs` | [PNG](planetx-ai/color-recognition/PlanetX_AILens_imageColorIs.png) | success |
| Color recognition | 从图像中获取颜色的, R数值, has input | `PlanetX_AILens_imageRgbValue` | `PlanetX_AILens.imageRgbValue` | [PNG](planetx-ai/color-recognition/PlanetX_AILens_imageRgbValue.png) | success |
| Color recognition | 图像中包含ID为, 1, 的颜色, has input | `PlanetX_AILens_imageContainsLearnedColor` | `PlanetX_AILens.imageContainsLearnedColor` | [PNG](planetx-ai/color-recognition/PlanetX_AILens_imageContainsLearnedColor.png) | success |
| Color recognition | 从图像中获取ID为, 1, 的颜色, R, 值, has inputs | `PlanetX_AILens_learnedColorValue` | `PlanetX_AILens.learnedColorValue` | [PNG](planetx-ai/color-recognition/PlanetX_AILens_learnedColorValue.png) | success |
| Face recognition | 图像中包含人脸 | `PlanetX_AILens_imageContainsFace` | `PlanetX_AILens.imageContainsFace` | [PNG](planetx-ai/face-recognition/PlanetX_AILens_imageContainsFace.png) | success |
| Face recognition | 从图像中获取人脸的总个数 | `PlanetX_AILens_imageFaceCount` | `PlanetX_AILens.imageFaceCount` | [PNG](planetx-ai/face-recognition/PlanetX_AILens_imageFaceCount.png) | success |
| Face recognition | 从图像中获取人脸的, X坐标, 值, has input | `PlanetX_AILens_centerFaceValue` | `PlanetX_AILens.centerFaceValue` | [PNG](planetx-ai/face-recognition/PlanetX_AILens_centerFaceValue.png) | success |
| Face recognition | 从图像中获取已学习人脸的置信度 | `PlanetX_AILens_learnedFaceConfidence` | `PlanetX_AILens.learnedFaceConfidence` | [PNG](planetx-ai/face-recognition/PlanetX_AILens_learnedFaceConfidence.png) | success |
| Face recognition | 从图像中获取已学习人脸的姓名 | `PlanetX_AILens_learnedFaceName` | `PlanetX_AILens.learnedFaceName` | [PNG](planetx-ai/face-recognition/PlanetX_AILens_learnedFaceName.png) | success |
| Expression recognition | 图像中包含, 任意, 表情, has input | `PlanetX_AILens_imageContainsExpression` | `PlanetX_AILens.imageContainsExpression` | [PNG](planetx-ai/expression-recognition/PlanetX_AILens_imageContainsExpression.png) | success |
| Expression recognition | 从图像中获取表情的总个数 | `PlanetX_AILens_imageExpressionCount` | `PlanetX_AILens.imageExpressionCount` | [PNG](planetx-ai/expression-recognition/PlanetX_AILens_imageExpressionCount.png) | success |
| Expression recognition | 从图像中获取表情的名称 | `PlanetX_AILens_centerExpressionName` | `PlanetX_AILens.centerExpressionName` | [PNG](planetx-ai/expression-recognition/PlanetX_AILens_centerExpressionName.png) | success |
| Gesture recognition | 图像中包含已学习手势 | `PlanetX_AILens_imageContainsLearnedGesture` | `PlanetX_AILens.imageContainsLearnedGesture` | [PNG](planetx-ai/gesture-recognition/PlanetX_AILens_imageContainsLearnedGesture.png) | success |
| Gesture recognition | 图像中包含手势, gesture name, has input | `PlanetX_AILens_imageContainsGesture` | `PlanetX_AILens.imageContainsGesture` | [PNG](planetx-ai/gesture-recognition/PlanetX_AILens_imageContainsGesture.png) | success |
| Gesture recognition | 从图像中获取手势的, X坐标, 值, has input | `PlanetX_AILens_centerGestureValue` | `PlanetX_AILens.centerGestureValue` | [PNG](planetx-ai/gesture-recognition/PlanetX_AILens_centerGestureValue.png) | success |
| Gesture recognition | 从图像中获取手势的名称 | `PlanetX_AILens_centerGestureName` | `PlanetX_AILens.centerGestureName` | [PNG](planetx-ai/gesture-recognition/PlanetX_AILens_centerGestureName.png) | success |
| Posture recognition | 图像中包含人体姿态 | `PlanetX_AILens_imageContainsPosture` | `PlanetX_AILens.imageContainsPosture` | [PNG](planetx-ai/posture-recognition/PlanetX_AILens_imageContainsPosture.png) | success |
| Posture recognition | 从图像中获取的人体姿态为, 站立, has input | `PlanetX_AILens_centerPostureIs` | `PlanetX_AILens.centerPostureIs` | [PNG](planetx-ai/posture-recognition/PlanetX_AILens_centerPostureIs.png) | success |
| Posture recognition | 从图像中获取人体姿态的, X中心, 值, has input | `PlanetX_AILens_centerPostureValue` | `PlanetX_AILens.centerPostureValue` | [PNG](planetx-ai/posture-recognition/PlanetX_AILens_centerPostureValue.png) | success |
| Posture recognition | 从图像中获取人体姿态的名称 | `PlanetX_AILens_centerPostureName` | `PlanetX_AILens.centerPostureName` | [PNG](planetx-ai/posture-recognition/PlanetX_AILens_centerPostureName.png) | success |
| Object recognition | 图像中包含, 任意可识别物体, has input | `PlanetX_AILens_imageContainsObject` | `PlanetX_AILens.imageContainsObject` | [PNG](planetx-ai/object-recognition/PlanetX_AILens_imageContainsObject.png) | success |
| Object recognition | 从图像中获取识别物品的总个数 | `PlanetX_AILens_imageObjectCount` | `PlanetX_AILens.imageObjectCount` | [PNG](planetx-ai/object-recognition/PlanetX_AILens_imageObjectCount.png) | success |
| Object recognition | 从图像中获取物体的, X坐标, 值, has input | `PlanetX_AILens_centerObjectValue` | `PlanetX_AILens.centerObjectValue` | [PNG](planetx-ai/object-recognition/PlanetX_AILens_centerObjectValue.png) | success |
| Object recognition | 从图像中获取物体的名称 | `PlanetX_AILens_centerObjectName` | `PlanetX_AILens.centerObjectName` | [PNG](planetx-ai/object-recognition/PlanetX_AILens_centerObjectName.png) | success |
| Object tracking | 开始追踪选定框中的物体 选定框：左上X, 220, 左上Y, 140, 右下X, 420, 右下Y, 340, has inputs | `PlanetX_AILens_startObjectTracking` | `PlanetX_AILens.startObjectTracking` | [PNG](planetx-ai/object-tracking/PlanetX_AILens_startObjectTracking.png) | success |
| Object tracking | 停止物体追踪 | `PlanetX_AILens_stopObjectTracking` | `PlanetX_AILens.stopObjectTracking` | [PNG](planetx-ai/object-tracking/PlanetX_AILens_stopObjectTracking.png) | success |
| Object tracking | 追踪功能运行中 | `PlanetX_AILens_objectTrackingRunning` | `PlanetX_AILens.objectTrackingRunning` | [PNG](planetx-ai/object-tracking/PlanetX_AILens_objectTrackingRunning.png) | success |
| Object tracking | 追踪目标丢失 | `PlanetX_AILens_objectTrackingTargetLost` | `PlanetX_AILens.objectTrackingTargetLost` | [PNG](planetx-ai/object-tracking/PlanetX_AILens_objectTrackingTargetLost.png) | success |
| Object tracking | 获取物体追踪目标的, X坐标, 值, has input | `PlanetX_AILens_trackingTargetValue` | `PlanetX_AILens.trackingTargetValue` | [PNG](planetx-ai/object-tracking/PlanetX_AILens_trackingTargetValue.png) | success |
| Line recognition | 从图像中获取黑线的偏移, 角度, 值, has input | `PlanetX_AILens_blackLineValue` | `PlanetX_AILens.blackLineValue` | [PNG](planetx-ai/line-recognition/PlanetX_AILens_blackLineValue.png) | success |
| Line recognition | 图像中包含, 基本居中, 的黑线 居中范围设置为 ±, 10, °, has inputs | `PlanetX_AILens_imageContainsBlackLine` | `PlanetX_AILens.imageContainsBlackLine` | [PNG](planetx-ai/line-recognition/PlanetX_AILens_imageContainsBlackLine.png) | success |
| OCR | 图像中包含文字 | `PlanetX_AILens_imageContainsText` | `PlanetX_AILens.imageContainsText` | [PNG](planetx-ai/ocr/PlanetX_AILens_imageContainsText.png) | success |
| OCR | 从图像中获取文字内容为, text, has input | `PlanetX_AILens_imageTextEquals` | `PlanetX_AILens.imageTextEquals` | [PNG](planetx-ai/ocr/PlanetX_AILens_imageTextEquals.png) | success |
| OCR | 从图像中获取文字内容的, 长度, 值, has input | `PlanetX_AILens_imageTextValue` | `PlanetX_AILens.imageTextValue` | [PNG](planetx-ai/ocr/PlanetX_AILens_imageTextValue.png) | success |
| OCR | 从图像中获取文字的内容 | `PlanetX_AILens_imageText` | `PlanetX_AILens.imageText` | [PNG](planetx-ai/ocr/PlanetX_AILens_imageText.png) | success |
| Code recognition | 图像中识别到, 任意图码, has input | `PlanetX_AILens_imageContainsCode` | `PlanetX_AILens.imageContainsCode` | [PNG](planetx-ai/code-recognition/PlanetX_AILens_imageContainsCode.png) | success |
| Code recognition | 识别到的图码内容为, text, has input | `PlanetX_AILens_imageCodeEquals` | `PlanetX_AILens.imageCodeEquals` | [PNG](planetx-ai/code-recognition/PlanetX_AILens_imageCodeEquals.png) | success |
| Code recognition | 获取识别到的图码内容 | `PlanetX_AILens_imageCode` | `PlanetX_AILens.imageCode` | [PNG](planetx-ai/code-recognition/PlanetX_AILens_imageCode.png) | success |
| OCR | 设置OCR识别区域 左上X, 0, 左上Y, 0, 右下X, 640, 右下Y, 480, has inputs | `PlanetX_AILens_setOcrRegion` | `PlanetX_AILens.setOcrRegion` | [PNG](planetx-ai/ocr/PlanetX_AILens_setOcrRegion.png) | success |
| OCR | 清除OCR识别区域 | `PlanetX_AILens_resetOcrRegion` | `PlanetX_AILens.resetOcrRegion` | [PNG](planetx-ai/ocr/PlanetX_AILens_resetOcrRegion.png) | success |
| Self learning | 学习图像中心的对象为ID, 1, has input | `PlanetX_AILens_learnCenterObjectAs` | `PlanetX_AILens.learnCenterObjectAs` | [PNG](planetx-ai/self-learning/PlanetX_AILens_learnCenterObjectAs.png) | success |
| Self learning | 清除已学习的对象, 0, has input | `PlanetX_AILens_clearLearnedObject` | `PlanetX_AILens.clearLearnedObject` | [PNG](planetx-ai/self-learning/PlanetX_AILens_clearLearnedObject.png) | success |
| Self learning | 图像中包含已学习对象, 0, has input | `PlanetX_AILens_imageContainsLearnedObject` | `PlanetX_AILens.imageContainsLearnedObject` | [PNG](planetx-ai/self-learning/PlanetX_AILens_imageContainsLearnedObject.png) | success |
| Self learning | 从图像中获取对象的, ID, has input | `PlanetX_AILens_learnedObjectValue` | `PlanetX_AILens.learnedObjectValue` | [PNG](planetx-ai/self-learning/PlanetX_AILens_learnedObjectValue.png) | success |
| Rhythm recognition | 识别路径, /sound_touch/test.wav, 中的音频, has input | `PlanetX_AILens_recognizeAudioPath` | `PlanetX_AILens.recognizeAudioPath` | [PNG](planetx-ai/rhythm-recognition/PlanetX_AILens_recognizeAudioPath.png) | success |
| Rhythm recognition | 开始, 10, 秒录音并识别, has input | `PlanetX_AILens_recordAndRecognizeRhythm` | `PlanetX_AILens.recordAndRecognizeRhythm` | [PNG](planetx-ai/rhythm-recognition/PlanetX_AILens_recordAndRecognizeRhythm.png) | success |
| Rhythm recognition | 节奏识别成功？ | `PlanetX_AILens_rhythmRecognitionSucceeded` | `PlanetX_AILens.rhythmRecognitionSucceeded` | [PNG](planetx-ai/rhythm-recognition/PlanetX_AILens_rhythmRecognitionSucceeded.png) | success |
| Rhythm recognition | 当前节奏的, BPM, 值, has input | `PlanetX_AILens_currentRhythmValue` | `PlanetX_AILens.currentRhythmValue` | [PNG](planetx-ai/rhythm-recognition/PlanetX_AILens_currentRhythmValue.png) | success |
