---
title: "Case Study: AI Face-Tracking Pan-Tilt Camera"
sidebar_label: "Case Study: AI Face-Tracking Pan-Tilt Camera"
sidebar_position: 13
slug: /microbit/planetx-series/sensors/ai-lens-pro/face-detection
---

# Case Study: AI Face-Tracking Pan-Tilt Camera

[App tutorial](../ai-apps/face-detection.md)

Keep a face near the center of the image by moving the camera

## Introduction

Use AI Lens Pro face coordinates to explore two-axis camera tracking. Verify the program, stopping logic and travel limits before automatic movement; participation on camera must be voluntary.

<!-- Image placeholder: completed face-tracking pan-tilt camera -->
![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/ai-lens-pro-facedetection-01.gif)

## Learning Objectives

1. Distinguish face detection from identifying a learned face.
2. Read a face's center X and Y coordinates.

## Materials

| Item | Quantity | Image |
| --- | --- | --- |
| AI Lens Pro | 1 | <!-- Image placeholder: AI Lens Pro --> |
| Nezha Pro breakout box with micro:bit | 1 | <!-- Image placeholder: Nezha Pro --> |
| PlanetX Smart Brick Motor | 2 | <!-- Image placeholder: smart motors --> |
| Two-axis mount and base | 1 set | <!-- Image placeholder: pan-tilt mechanism --> |
| IIC and motor cables | As required | <!-- Image placeholder: cables --> |

## Build the Model

Assemble a two-axis mount and base, and secure the camera where both axes can move freely.

## Hardware Connection

1. Turn off the power and insert micro:bit into the Nezha Pro breakout box.
2. Fix AI Lens Pro to the mount and connect it to the **IIC port**.
3. Connect the horizontal motor to **M1** and the vertical motor to **M2**.
4. Place the mount near the middle of its travel. Leave slack in the cables and check the usable range of each axis.
5. Power on AI Lens Pro and wait for its main menu before starting the controller program.

<!-- Image placeholder: IIC, M1, M2 wiring and axis directions -->

**Note:** Test each axis separately at low speed and check which directions correspond to positive and negative speeds. Set suitable angle limits to prevent reaching mechanical stops or winding up cables.

## Software Setup

This project uses **Microsoft MakeCode** for block-based programming.

1. Open [MakeCode](https://makecode.microbit.org/) and create a project named “AI Face-Tracking Pan-Tilt Camera.”
2. In **Extensions**, search for `planetX-AI` and add the AI Lens Pro extension.
3. Search for `nezha2` and add the Nezha Pro extension. The reference program uses `pxt-nezha2`.
4. In the toolbox, find the **AI Lens Pro** Basic Settings and face recognition and frame refresh blocks, and the Nezha Pro motor start and stop blocks.

<!-- Image placeholder: face recognition and Nezha Pro motor categories -->

## Program Overview

Calculate horizontal error **Ex = X - Cx** and vertical error **Ey = Y - Cy**. Use higher speeds for larger errors, lower speeds near the center, and stop within the center range. Capture only one frame per loop so both axes use the same face position.

See the detailed steps below.

**Before testing:** The reference program and physical travel limits have not been verified. Keep the motors stopped until safe limits, stopping and emergency power-off are tested.

## Demonstration

The intended result is for the mount to bring a moving face near the center and stop on target loss or at a travel limit. The demonstration image does not verify the stopping logic.

[See the demonstration image above](#introduction).

<!-- Video placeholder: two-axis tracking, target loss, and travel limits -->

## Example Program: Two-Axis Tracking with Stepped Speeds

**Before testing:** The reference program and physical travel limits have not been verified. Keep the motors stopped until safe limits, stopping and emergency power-off are tested.

### How It Works

Calculate horizontal error **Ex = X - Cx** and vertical error **Ey = Y - Cy**. Use higher speeds for larger errors, lower speeds near the center, and stop within the center range. Capture only one frame per loop so both axes use the same face position.

### Speed Settings

| Axis error | Motor speed | Action |
| --- | ---: | --- |
| Ex ≤ -40 | M1: 15% | Turn left faster |
| -40 < Ex ≤ -10 | M1: 5% | Turn left slowly |
| -10 < Ex < 10 | M1: 0% | Stop horizontal movement |
| 10 ≤ Ex < 40 | M1: -5% | Turn right slowly |
| Ex ≥ 40 | M1: -15% | Turn right faster |
| Ey ≤ -30 | M2: -30% | Tilt upward faster |
| -30 < Ey ≤ -10 | M2: -10% | Tilt upward slowly |
| -10 < Ey < 10 | M2: 0% | Stop vertical movement |
| 10 ≤ Ey < 30 | M2: 10% | Tilt downward slowly |
| Ey ≥ 30 | M2: 30% | Tilt downward faster |

These are initial tuning values. Your transmission may require lower speeds or different error ranges.

### Build the Program

Open the existing [face-tracking pan-tilt MakeCode reference program](https://makecode.microbit.org/_167gxtLXVfkv). It uses thresholds centered near (160, 120) and has no stop branch for missing faces. Check your device's coordinate scale and add stop and travel-limit handling before use.

The following is the recommended block logic:

```text
On start
    Initialize AI Lens Pro
    Switch to Face Recognition
    Set Cx = 320, Cy = 240 (adjust after measurement)
    Stop M1 and M2

Forever
    Capture a frame from AI Lens Pro
    If image contains face
        Set Ex = face X position - Cx
        Set Ey = face Y position - Cy
        Set M1 speed according to the horizontal error table
        Set M2 speed according to the vertical error table
        If an axis has reached a limit and is commanded farther outward
            Stop that axis
    Else
        Stop M1 and M2
    Pause 50 ms
```

<!-- Image placeholder: complete blocks with face-loss stop and travel limits -->

**Program Notes:** A center range reduces repeated movement caused by small recognition fluctuations. Use motor angle feedback for limits: establish each axis's starting angle and permitted range, then allow only inward motion when an axis reaches its boundary.

## Download the Program

1. Prepare and verify the complete program, travel limits and stopping method before downloading it to micro:bit.
2. Keep the motors stopped while recording the center coordinates and how readings change in each direction.
3. Under supervision, test one axis at low speed before both axes, then verify stopping on target loss and at travel limits.

## Teaching Notes

Use the following sections for classroom activities, discussion and further exploration.

## Detailed Learning Objectives

1. Distinguish face detection from identifying a learned face.
2. Read a face's center X and Y coordinates.
3. Control two axes with a center range and stepped speeds.
4. Define stop conditions for target loss and mechanical travel limits.

## Learning Connections

Complete the [Gesture Command Car](./gesture-recognition.md) first.

Reuse the Target Position Indicator's coordinate ranges and replace arrows with motor directions. Add the vertical axis after horizontal tracking works, building feedback-control tuning experience for aligning the car with a ball later.

Next lesson: [Color Sorting Station](./color-recognition.md).

## Questions and Extensions

1. Why can a very small center range cause repeated back-and-forth motion?
2. If the camera turns farther away from the face, should you check coordinates or motor direction?
3. Why might the tracked person change when several people appear?
4. Try making speed vary continuously with position error and compare it with stepped control.
