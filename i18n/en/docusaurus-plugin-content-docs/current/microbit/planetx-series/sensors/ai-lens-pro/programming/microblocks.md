---
title: "MicroBlocks"
sidebar_label: "MicroBlocks"
sidebar_position: 3
---

# MicroBlocks

Open [MicroBlocks](https://www.smartiot.space/microblocks/), select **Add Library**, and choose **Work in Progress → Planet X → Planet X AI Lens Pro**. The blocks below correspond to library version 2.3.

Switch the camera to the required function and use **AI Lens Pro capture image** to refresh the recognition results before reading or checking them. Blocks that ask whether an item is present return true or false; other reporter blocks return a number or text as described below. Confidence values in this library are integer percentages (0–100%).

## Basic settings

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| switch function to [option] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_switch_to-en.png) | Switch the camera to a function or recognition mode. | Function: select from the drop-down list. |
| set flashlight [option] brightness [number] % | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_set_flashlight-en.png) | Turn the fill light on or off and set its brightness. | State: on or off; brightness: number. |
| AI Lens Pro capture image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_get_one_frame-en.png) | Refresh the recognition results for the current function. | None. |

## Face recognition

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| image contains face | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_face-en.png) | Check whether a face was detected. | None. |
| get total number of faces from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_face_count-en.png) | Return the number of detected faces. | None. |
| get face [option] value from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_center_face_value-en.png) | Return an attribute of the center face. | Attribute: coordinates, width, height, confidence, blink count, or mouth-open count. |
| get learned face confidence (%) from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_learned_face_confidence-en.png) | Return the confidence for the learned face. | None. |
| get learned face name from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_learned_face_name-en.png) | Return the name of the learned face as text. | None. |

## Self learning

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| learn center object as ID [number] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_learn_center_object_as-en.png) | Learn the object at the center of the image under an ID. | Object ID: number. |
| clear learned object [number] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_clear_learned_object-en.png) | Clear a learned object's data. | Object ID: number; 0 means all learned objects. |
| image contains learned object [number] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_learned_object-en.png) | Check whether the specified learned object was detected. | Object ID: number; 0 means any learned object. |
| get learned object [option] value from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_learned_object_value-en.png) | Return a value for the recognized learned object. | Attribute: ID or confidence. |

## Gesture recognition

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| image contains learned gesture | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_learned_gesture-en.png) | Check whether a learned gesture was detected. | None. |
| image contains gesture [text] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_gesture-en.png) | Check whether a gesture with the specified name was detected. | Gesture name: text. |
| get gesture [option] value from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_center_gesture_value-en.png) | Return an attribute of the center gesture. | Attribute: coordinates, width, height, confidence, or ID. |
| get gesture name from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_center_gesture_name-en.png) | Return the center gesture's name as text. | None. |

## Rhythm recognition

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| recognize audio at path [text] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_recognize_audio_path-en.png) | Recognize the audio at the specified path. | Audio path: text. |
| record for [number] seconds and recognize | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_record_and_recognize_rhythm-en.png) | Record for the specified duration and recognize the rhythm. | Duration in seconds: number. |
| rhythm recognition succeeded | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_rhythm_recognition_succeeded-en.png) | Check whether rhythm recognition succeeded. | None. |
| current rhythm [option] value | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_current_rhythm_value-en.png) | Return an attribute of the current rhythm result. | Attribute: BPM, beat count, or duration in milliseconds. |

## Wi-Fi

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| AI Lens Pro connect WiFi name [text] password [text] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_connect_camera_wifi-en.png) | Connect the camera to a wireless network. | Wi-Fi name and password: text. |
| AI Lens Pro WiFi connected | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_is_camera_wifi_connected-en.png) | Check whether the camera is connected to Wi-Fi. | None. |

## Ball recognition

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| image contains [option] ball | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_ball-en.png) | Check whether a ball of the selected color was detected. | Color: any, red, or blue. |
| get total number of balls from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_ball_count-en.png) | Return the number of detected balls. | None. |
| get [option] ball [option] value from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_selected_ball_value-en.png) | Return an attribute of the selected ball. | Selection: center or largest. Attribute: X, Y, size, or confidence. |

## Object recognition

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| image contains [option] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_object-en.png) | Check whether an object of the selected class was detected. | Object class: select from the drop-down list, or select any. |
| get total number of recognized objects from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_object_count-en.png) | Return the number of detected objects. | None. |
| get object [option] value from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_center_object_value-en.png) | Return an attribute of the center object. | Attribute: coordinates, width, height, confidence, or ID. |
| get object name from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_center_object_name-en.png) | Return the center object's name as text. | None. |

## Optical character recognition (OCR)

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| image contains text | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_text-en.png) | Check whether text was detected. | None. |
| text content from image is [text] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_text_equals-en.png) | Check whether the recognized text matches the supplied text. | Text: the content to compare. |
| get text content [option] value from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_text_value-en.png) | Return an attribute of the recognized text. | Attribute: length or confidence. |
| get text content from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_text-en.png) | Return the recognized text. | None. |
| set OCR region top left X [number] top left Y [number] bottom right X [number] bottom right Y [number] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_set_ocr_region-en.png) | Set a rectangular region for OCR. | Top-left X and Y, bottom-right X and Y: numbers. |
| clear OCR region | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_reset_ocr_region-en.png) | Clear the configured OCR region. | None. |

## Object tracking

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| start tracking selected object top left X [number] top left Y [number] bottom right X [number] bottom right Y [number] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_start_object_tracking-en.png) | Start tracking an object in the selected rectangle. | Top-left X and Y, bottom-right X and Y: numbers. |
| stop object tracking | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_stop_object_tracking-en.png) | Stop tracking the current object. | None. |
| object tracking is running | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_object_tracking_running-en.png) | Check whether object tracking is running. | None. |
| object tracking target is lost | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_object_tracking_target_lost-en.png) | Check whether the tracked target is lost. | None. |
| get object tracking target [option] value | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_tracking_target_value-en.png) | Return an attribute of the tracked target. | Attribute: X, Y, width, height, or confidence. |

## Expression recognition

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| image contains [option] expression | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_expression-en.png) | Check whether the selected expression was detected. | Expression: choose from the drop-down list, or select any. |
| get total number of expressions from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_expression_count-en.png) | Return the number of detected expressions. | None. |
| get expression name from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_center_expression_name-en.png) | Return the center face's expression name as text. | None. |

## Posture recognition

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| image contains human posture | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_posture-en.png) | Check whether a human posture was detected. | None. |
| posture from image is [option] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_center_posture_is-en.png) | Check whether the center person's posture matches the selection. | Posture: select from the drop-down list. |
| get human posture [option] value from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_center_posture_value-en.png) | Return an attribute of the center person's posture. | Attribute: ID, confidence, center coordinates, size, or key-point coordinates. |
| get human posture name from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_center_posture_name-en.png) | Return the center person's posture name as text. | None. |

## Color recognition

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| set color recognition mode to [option] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_set_color_recognition_mode-en.png) | Switch the color recognition mode. | Mode: learn or recognize. |
| image color is [option] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_color_is-en.png) | Check whether the recognized color at the center of the image matches the selection. | Color: select from the drop-down list. |
| get image color [option] value | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_rgb_value-en.png) | Return the selected color channel value at the center of the image. | Channel: R, G, or B. |
| image contains learned color ID [number] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_learned_color-en.png) | Check whether a learned color with the selected ID was detected. | Color ID: number. |
| get learned color ID [number] [option] value from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_learned_color_value-en.png) | Return an attribute of the learned color with the selected ID. | Color ID: number; attribute: select from the menu. |

## Card recognition

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| image contains [option] number card | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_number_card-en.png) | Check whether the selected number card was detected. | Number: select from the drop-down list. |
| image contains [option] letter card | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_letter_card-en.png) | Check whether the selected letter card was detected. | Letter: select from the drop-down list. |
| image contains [option] traffic sign card | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_traffic_card-en.png) | Check whether the selected traffic sign card was detected. | Traffic sign: select from the drop-down list. |
| image contains [option] item card | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_item_card-en.png) | Check whether the selected item card was detected. | Item: select from the drop-down list. |
| get total number of cards from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_card_count-en.png) | Return the number of detected cards. | None. |
| get [option] card [option] value from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_selected_card_value-en.png) | Return an attribute of the selected card. | Card: largest or a specific card. Attribute: X, Y, size, confidence, or card ID. |

## Code recognition

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| image contains [option] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_code-en.png) | Check whether the selected type of code was detected. | Type: any code, QR code, or barcode. |
| recognized code content is [text] | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_code_equals-en.png) | Check whether the decoded content matches the supplied text. | Content: text. |
| get recognized code content | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_code-en.png) | Return the decoded code content as text. | None. |

## Line recognition

| Block | Image | Usage | Parameters |
| --- | --- | --- | --- |
| get black line offset [option] value from image | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_black_line_value-en.png) | Return the selected black-line offset value. | Attribute: angle or distance. |
| image contains black line offset [option] center range ± [number] degrees | ![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/microblocks-library/planetX_aiLensPro_image_contains_black_line-en.png) | Check whether the black line matches the selected direction. | Direction: select from the menu; center range: number of degrees. |
