---
title: "MakeCode"
sidebar_label: "MakeCode"
sidebar_position: 4
---

# MakeCode

Create a project in [MakeCode for micro:bit](https://makecode.microbit.org/), select **Extensions**, and search for and add `planetX-AI`. In the toolbox, expand **PlanetX_AI-Lens → AI Lens Pro** to find the blocks below.

This reference describes `pxt-PlanetX-AI` v1.1.2. To use a recognition function, initialize the camera and switch to the function, then use **get one frame from AI Lens Pro** to refresh the recognition results before reading or checking them. Boolean blocks return true or false; value and text blocks return numbers and strings. Some blocks have a **+** control that reveals additional parameters.

## Basic settings

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| initialize AI Lens Pro | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_initAiLensPro-en.png) | Initialize communication with the camera. | None. |
| switch function to main menu | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_switchApp-en.png) | Switch the camera to a function or recognition mode. | Function: select from the drop-down list. |
| set flashlight on brightness 80 % | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_setFlashLight-en.png) | Turn the fill light on or off; expand the block to set brightness. | State: on or off. Brightness: 0–100%, default 80%; 0 turns the light off and nonzero values below 5 are treated as 5%. |
| get one frame from AI Lens Pro | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_getOneFrame-en.png) | Refresh the recognition results for the current function. | None. |
| AI Lens Pro connect WiFi name wifi name password password | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_connectCameraWifi-en.png) | Connect the camera to a wireless network. | Wi-Fi name and password: text. |
| AI Lens Pro WiFi connected | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_isCameraWifiConnected-en.png) | Check whether the camera is connected to Wi-Fi. | None. |

## Ball recognition

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| image contains any ball | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsBall-en.png) | Check whether a ball of the selected color was detected. | Color: any, red, or blue. |
| get total number of balls from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageBallCount-en.png) | Return the number of detected balls. | None. |
| get center ball x coordinate value from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_selectedBallValue-en.png) | Return an attribute of the selected ball. | Selection: center or largest. Attribute: X, Y, size, or confidence. |

## Card recognition

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| image contains 0 number card | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsNumberCard-en.png) | Check whether the selected number card was detected. | Number: select from the drop-down list. |
| image contains A letter card | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsLetterCard-en.png) | Check whether the selected letter card was detected. | Letter: select from the drop-down list. |
| image contains forward traffic sign card | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsTrafficCard-en.png) | Check whether the selected traffic sign card was detected. | Traffic sign: select from the drop-down list. |
| image contains cat item card | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsItemCard-en.png) | Check whether the selected item card was detected. | Item: select from the drop-down list. |
| get total number of cards from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageCardCount-en.png) | Return the number of detected cards. | None. |
| get largest card x coordinate value from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_selectedCardValue-en.png) | Return an attribute of the selected card. | Card: largest or a specific card. Attribute: X, Y, size, confidence, or card ID. |

## Code recognition

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| image contains any code | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsCode-en.png) | Check whether the selected type of code was detected. | Type: any code, QR code, or barcode. |
| recognized code content is text | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageCodeEquals-en.png) | Check whether the decoded content matches the supplied text. | Content: text. |
| get recognized code content | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageCode-en.png) | Return the decoded code content as text. | None. |

## Color recognition

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| set color recognition mode to learn mode | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_setColorRecognitionMode-en.png) | Switch the color recognition mode. | Mode: learn or recognize. |
| image color is red | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageColorIs-en.png) | Check whether the recognized color at the center of the image matches the selection. | Color: select from the drop-down list. |
| get image color r value | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageRgbValue-en.png) | Return the selected color channel value at the center of the image. | Channel: R, G, or B. |
| image contains learned color ID 1 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsLearnedColor-en.png) | Check whether a learned color with the selected ID was detected. | Color ID: 1–30. |
| get learned color ID 1 r value from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_learnedColorValue-en.png) | Return an attribute of the learned color with the selected ID. | Color ID: 1–30. Attribute: select from the drop-down list. |

## Face recognition

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| image contains face | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsFace-en.png) | Check whether a face was detected. | None. |
| get total number of faces from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageFaceCount-en.png) | Return the number of detected faces. | None. |
| get face x coordinate value from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_centerFaceValue-en.png) | Return an attribute of the center face. | Attribute: coordinates, width, height, confidence, blink count, or mouth-open count. |
| get learned face confidence from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_learnedFaceConfidence-en.png) | Return the confidence for the learned face. | None. |
| get learned face name from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_learnedFaceName-en.png) | Return the name of the learned face as text. | None. |

## Expression recognition

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| image contains any expression | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsExpression-en.png) | Check whether the selected expression was detected. | Expression: choose from the drop-down list, or select any. |
| get total number of expressions from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageExpressionCount-en.png) | Return the number of detected expressions. | None. |
| get expression name from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_centerExpressionName-en.png) | Return the center face's expression name as text. | None. |

## Gesture recognition

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| image contains learned gesture | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsLearnedGesture-en.png) | Check whether a learned gesture was detected. | None. |
| image contains gesture gesture name | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsGesture-en.png) | Check whether a gesture with the specified name was detected. | Gesture name: text. |
| get gesture x coordinate value from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_centerGestureValue-en.png) | Return an attribute of the center gesture. | Attribute: coordinates, width, height, confidence, or ID. |
| get gesture name from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_centerGestureName-en.png) | Return the center gesture's name as text. | None. |

## Posture recognition

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| image contains human posture | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsPosture-en.png) | Check whether a human posture was detected. | None. |
| posture from image is standing | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_centerPostureIs-en.png) | Check whether the center person's posture matches the selection. | Posture: select from the drop-down list. |
| get human posture center x value from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_centerPostureValue-en.png) | Return an attribute of the center person's posture. | Attribute: ID, confidence, center coordinates, size, or key-point coordinates. |
| get human posture name from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_centerPostureName-en.png) | Return the center person's posture name as text. | None. |

## Object recognition

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| image contains any recognizable object | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsObject-en.png) | Check whether an object of the selected class was detected. | Object class: select from the drop-down list, or select any. |
| get total number of recognized objects from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageObjectCount-en.png) | Return the number of detected objects. | None. |
| get object x coordinate value from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_centerObjectValue-en.png) | Return an attribute of the center object. | Attribute: coordinates, width, height, confidence, or ID. |
| get object name from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_centerObjectName-en.png) | Return the center object's name as text. | None. |

## Object tracking

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| start tracking selected object top left X 220 top left Y 140 bottom right X 420 bottom right Y 340 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_startObjectTracking-en.png) | Start tracking an object in the selected rectangle. | Top-left X, top-left Y, bottom-right X, bottom-right Y; defaults: 220, 140, 420, 340. |
| stop object tracking | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_stopObjectTracking-en.png) | Stop tracking the current object. | None. |
| object tracking is running | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_objectTrackingRunning-en.png) | Check whether object tracking is running. | None. |
| object tracking target is lost | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_objectTrackingTargetLost-en.png) | Check whether the tracked target is lost. | None. |
| get object tracking target x coordinate value | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_trackingTargetValue-en.png) | Return an attribute of the tracked target. | Attribute: X, Y, width, height, or confidence. |

## Line recognition

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| get black line offset angle value from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_blackLineValue-en.png) | Return the selected black-line offset value. | Attribute: angle or distance. |
| image contains black line offset center center range ± 10 degrees | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsBlackLine-en.png) | Check whether the black line matches the selected direction. | Direction: left, right, or center. Expand the block to set the center range; default ±10°. |

## OCR

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| image contains text | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsText-en.png) | Check whether text was detected. | None. |
| text content from image is text | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageTextEquals-en.png) | Check whether the recognized text matches the supplied text. | Text: the content to compare. |
| get text content length value from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageTextValue-en.png) | Return an attribute of the recognized text. | Attribute: length or confidence. |
| get text content from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageText-en.png) | Return the recognized text. | None. |
| set OCR region top left X 0 top left Y 0 bottom right X 640 bottom right Y 480 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_setOcrRegion-en.png) | Set a rectangular region for OCR. | Top-left X, top-left Y, bottom-right X, bottom-right Y; defaults: 0, 0, 640, 480. |
| clear OCR region | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_resetOcrRegion-en.png) | Clear the configured OCR region. | None. |

## Self learning

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| learn center object as ID 1 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_learnCenterObjectAs-en.png) | Learn the object at the center of the image under an ID. | ID: 1–30, default 1. |
| clear learned object 0 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_clearLearnedObject-en.png) | Clear a learned object's data. | ID: 0–30; 0 means all learned objects. |
| image contains learned object 0 | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_imageContainsLearnedObject-en.png) | Check whether the specified learned object was detected. | ID: 0–30; 0 means any learned object. |
| get learned object id value from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_learnedObjectValue-en.png) | Return a value for the recognized learned object. | Attribute: ID or confidence. |

## Rhythm recognition

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| recognize audio at path /sound_touch/test.wav | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_recognizeAudioPath-en.png) | Recognize the audio at the specified path. | Path: text; default /sound_touch/test.wav. |
| record for 10 seconds and recognize | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_recordAndRecognizeRhythm-en.png) | Record for the specified duration and recognize the rhythm. | Seconds: input range 0–25, default 10; 0 does not start recording. |
| rhythm recognition succeeded | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_rhythmRecognitionSucceeded-en.png) | Check whether rhythm recognition succeeded. | None. |
| current rhythm bpm value | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/makecode-library/PlanetX_AILens_currentRhythmValue-en.png) | Return an attribute of the current rhythm result. | Attribute: BPM, beat count, or duration. |
