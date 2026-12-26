---
title: "Case Study: AI Text Command Display"
sidebar_label: "Case Study: AI Text Command Display"
sidebar_position: 6
slug: /microbit/planetx-series/sensors/ai-lens-pro/optical-character-recognition
---

# Case Study: AI Text Command Display

[App tutorial](../ai-apps/ocr.md)

Read words on paper and use them to switch display patterns

## Introduction

Use optical character recognition to read ordinary printed text signs and display matching patterns on micro:bit. These are ordinary printed text signs, not the supplied traffic-symbol cards.

<!-- Image placeholder: completed text command display -->
![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/ai-lens-pro-opticalcharacterrecognition-01.gif)

## Learning Objectives

1. Understand how OCR reads text from an image.
2. Check for text and retrieve its content.

## Materials

| Item | Quantity | Image |
| --- | --- | --- |
| AI Lens Pro | 1 | <!-- Image placeholder: AI Lens Pro --> |
| micro:bit and compatible breakout board with IIC port | 1 set | <!-- Image placeholder: controller and board --> |
| IIC cable and USB data cable | 1 each | <!-- Image placeholder: cables --> |
| GO and STOP signs, black text on white paper | 1 each | <!-- Image placeholder: text signs --> |
| Camera stand | 1 | <!-- Image placeholder: stand --> |

## Build the Model

Mount the camera and micro:bit so the printed signs face the lens with minimal glare.

## Hardware Connection

1. Turn off the power, install micro:bit, and connect AI Lens Pro to the board's **IIC port**.
2. Fix the camera so the signs face it directly, minimizing glare and tilt.
3. Connect micro:bit to the computer with a USB data cable to view text output.
4. Power on AI Lens Pro before running the controller program.

<!-- Image placeholder: wiring and sign placement -->

## Software Setup

This project uses **Microsoft MakeCode** for block-based programming.

1. Open [MakeCode](https://makecode.microbit.org/) and create a project named “AI Text Command Display.”
2. In **Extensions**, search for `planetX-AI` and add the AI Lens Pro extension.
3. In the toolbox, find the **AI Lens Pro** Basic Settings and OCR blocks, and the micro:bit text comparison, serial, and LED pattern blocks.
4. After downloading and connecting the device, open MakeCode's device data viewer to observe the raw OCR text.

## Program Overview

Read the text from one frame, output it through serial, and compare the complete result. `GO` shows a forward arrow, `STOP` shows a square outline, other text shows a question mark, and no text clears the screen.

[Open the example program](https://makecode.microbit.org/_8igMc7fRp1Um).

See the detailed steps below.

## Demonstration

Recognizing GO or STOP displays the corresponding pattern. Unfamiliar text displays a question mark, and removing the sign clears the screen.

[See the demonstration image above](#introduction).

<!-- Video placeholder: raw OCR text and corresponding patterns -->

## Example Program: Switch Patterns with Text Commands

### How It Works

Read the text from one frame, output it through serial, and compare the complete result. `GO` shows a forward arrow, `STOP` shows a square outline, other text shows a question mark, and no text clears the screen.

### Display Settings

| OCR result | LED display |
| --- | --- |
| GO | Forward arrow |
| STOP | Square outline |
| Other valid text | Custom question mark |
| No text recognized | Clear screen |

### Build the Program

The following text describes the block logic:

```text
On start
    Initialize AI Lens Pro
    Switch to OCR

Forever
    Capture a frame from AI Lens Pro
    If image contains text
        Set Text = recognized text
        Serial write Text
        If Text = "STOP"
            Show square outline
        Else if Text = "GO"
            Show forward arrow
        Else
            Show custom question mark
    Else
        Set Text = empty string
        Clear screen
    Pause 300 ms
```

<!-- Image placeholder: complete text command display MakeCode blocks -->
### Example Program

<div
    style={{
        position: 'relative',
        paddingBottom: '60%',
        overflow: 'hidden',
    }}
>
    <iframe
        src="https://makecode.microbit.org/_8igMc7fRp1Um"
        frameborder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
        }}
    />
</div>

[Open the Text Command Display MakeCode blocks](https://makecode.microbit.org/_8igMc7fRp1Um)

**Program Notes:** Show one sign at a time with a single line of clear text. Verify the workflow with short English commands first, then try other characters supported by the installed model. Detecting text does not guarantee that it was read correctly; compare the output with the original.

## Download the Program

1. Connect micro:bit with a USB data cable and download the program.
2. Power on the camera, start the controller, and open the device data viewer.
3. Show GO, STOP, and other text. Compare the serial output and patterns, then remove the sign.

## Teaching Notes

Use the following sections for classroom activities, discussion and further exploration.

## Detailed Learning Objectives

1. Understand how OCR reads text from an image.
2. Check for text and retrieve its content.
3. Compare string matching with checking whether text exists.
4. Observe how font, lighting, tilt, and whitespace affect results.

## Learning Connections

Complete the [Desktop Object Inspector](./object-recognition.md) first.

Compare the previous lesson's category name with the raw text read here. Keep the GO and STOP signs; later, you can replace display patterns with car start and stop actions.

Next lesson: [Target Position Indicator](./object-tracking.md).

## Questions and Extensions

1. Why might text be recognized without triggering its pattern?
2. What changes when a sign is tilted, made smaller, or printed in another font?
3. How could you handle surrounding spaces and differences in case?
4. Can you compare text commands with decoded QR or barcode content as two input methods?
