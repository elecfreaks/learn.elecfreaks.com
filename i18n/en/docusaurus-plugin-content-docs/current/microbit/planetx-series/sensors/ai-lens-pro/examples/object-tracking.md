---
title: "Case Study: AI Target Position Indicator"
sidebar_label: "Case Study: AI Target Position Indicator"
sidebar_position: 7
slug: /microbit/planetx-series/sensors/ai-lens-pro/object-tracking
---

# Case Study: AI Target Position Indicator

[App tutorial](../ai-apps/object-tracking.md)

Select an object and continuously indicate its horizontal position

## Introduction

Select an object in the image and show whether it is left, centered, right or lost on micro:bit.

<!-- Image placeholder: completed target position indicator -->
![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/ai-lens-pro-objecttracking-01.gif)

## Learning Objectives

1. Distinguish object category recognition from selected-target tracking.
2. Set a selection box and start or stop tracking.

## Materials

| Item | Quantity | Image |
| --- | --- | --- |
| AI Lens Pro | 1 | <!-- Image placeholder: AI Lens Pro --> |
| micro:bit and compatible breakout board with IIC port | 1 set | <!-- Image placeholder: controller and board --> |
| IIC cable and USB data cable | 1 each | <!-- Image placeholder: cables --> |
| Distinctive, textured toy or model | 1 | <!-- Image placeholder: target --> |
| Stand and contrasting background | 1 set | <!-- Image placeholder: test area --> |

## Build the Model

Fix the camera and micro:bit in place, then position a clearly contrasting target at the image center.

## Hardware Connection

1. Turn off the power, install micro:bit, and connect the camera to the board's **IIC port**.
2. Mount the camera and keep its position fixed during testing.
3. Place the target at the image center with a clear contrast against the background.
4. Power on AI Lens Pro before starting the controller.

<!-- Image placeholder: wiring and target selection -->

## Software Setup

This project uses **Microsoft MakeCode** for block-based programming.

1. Open [MakeCode](https://makecode.microbit.org/) and create a project named “AI Target Position Indicator.”
2. In **Extensions**, search for `planetX-AI` and add the AI Lens Pro extension.
3. In the toolbox, find the **AI Lens Pro** Basic Settings and object tracking blocks, and the micro:bit button event and LED display blocks.

## Program Overview

A selects the current object in the box; B stops tracking. The main loop only refreshes and reads results. Show a direction for a valid target, a question mark for a lost target, and a blank screen when tracking is inactive.

[Open the example program](https://makecode.microbit.org/_5gWXjbhMDHr0).

See the detailed steps below.

## Demonstration

The LED display indicates when the target is on the left, in the center, or on the right. Moving it out of frame produces a lost-target prompt; stopping tracking clears the screen.

[See the demonstration image above](#introduction).

<!-- Video placeholder: selection, horizontal tracking, loss, and reselection -->

## Example Program: Indicate Left, Center, or Right

### How It Works

A selects the current object in the box; B stops tracking. The main loop only refreshes and reads results. Show a direction for a valid target, a question mark for a lost target, and a blank screen when tracking is inactive.

### Display Settings

| State or position | Display |
| --- | --- |
| Not started or stopped | Clear screen |
| Tracking active but target lost | Question mark |
| X below 280 | Left arrow |
| X from 280 to 360 | Small central square |
| X above 360 | Right arrow |

### Build the Program

The following text describes the block logic:

```text
On start
    Initialize AI Lens Pro
    Switch to Object Tracking
    Clear screen
On button A pressed
    Start tracking object in box (220, 140, 420, 340)
On button B pressed
    Stop object tracking
    Clear screen

Forever
    Capture a frame from AI Lens Pro
    If tracking is active
        If tracked object is lost
            Show custom question mark
        Else
            Set X = tracked object's X position
            If X < 280
                Show left arrow
            Else if X > 360
                Show right arrow
            Else
                Show small central square
    Else
        Clear screen
    Pause 100 ms
```

<!-- Image placeholder: complete target position indicator MakeCode blocks -->
### Example Program

<div
    style={{
        position: 'relative',
        paddingBottom: '60%',
        overflow: 'hidden',
    }}
>
    <iframe
        src="https://makecode.microbit.org/_5gWXjbhMDHr0"
        frameborder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
        }}
    />
</div>

[Open the Target Position Indicator MakeCode blocks](https://makecode.microbit.org/_5gWXjbhMDHr0)

**Program Notes:** Do not automatically select another object when the target is lost. Observe whether your firmware recovers the original target. If not, press B, place the target back inside the box, and press A to select it again.

## Download the Program

1. Connect micro:bit with a USB data cable and download from MakeCode.
2. Power on the camera, start the controller, place the target in the box, and press A.
3. Move the object slowly left and right, then out of frame. Press B to stop tracking.

## Teaching Notes

Use the following sections for classroom activities, discussion and further exploration.

## Detailed Learning Objectives

1. Distinguish object category recognition from selected-target tracking.
2. Set a selection box and start or stop tracking.
3. Check tracking activity and target-loss states.
4. Use target coordinates to build a position indicator.

## Learning Connections

Complete the [Text Command Display](./optical-character-recognition.md) first.

Move from asking “What is it?” to “Where is it?” Build a horizontal position indicator and record the center range. Later, transfer this coordinate-error logic to the face-tracking mount and ball pickup car.

Next lesson: [Model Classification Assistant](./self-learning-classification.md).

## Questions and Extensions

1. Why should the selection box contain only one target where possible?
2. What happens when similar objects cross paths?
3. How could the position indicator become a motor-driven camera mount?
4. Could changes in target width and height indicate whether it is moving nearer or farther away?
