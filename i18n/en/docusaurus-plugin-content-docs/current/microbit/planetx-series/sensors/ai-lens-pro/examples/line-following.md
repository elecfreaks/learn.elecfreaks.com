---
title: "Case Study: AI Vision Line-Following Robot"
sidebar_label: "Case Study: AI Vision Line-Following Robot"
sidebar_position: 15
slug: /microbit/planetx-series/sensors/ai-lens-pro/line-following
---

# Case Study: AI Vision Line-Following Robot

[App tutorial](../ai-apps/line-tracking.md)

A robot that follows a track without a remote control

## Introduction

Use AI Lens Pro to observe a black line and explore differential steering with Cutebot. Keep the car fixed or its wheels raised until line-loss stopping and emergency power-off have been verified.

<!-- Image placeholder: AI Lens Pro mounted on Cutebot on a line-following track -->
![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/ai-lens-pro-linefollowing-01.gif)

## Learning Objectives

1. Learn how AI Lens Pro detects a black line.
2. Read the line's lateral offset and tilt angle, and identify its direction.

## Materials

| Item | Quantity | Image |
| --- | --- | --- |
| AI Lens Pro | 1 | <!-- Image placeholder: AI Lens Pro --> |
| Cutebot robot car with micro:bit | 1 | <!-- Image placeholder: Cutebot --> |
| IIC cable | 1 | <!-- Image placeholder: IIC cable --> |
| Black-line track | 1 | <!-- Image placeholder: track --> |

## Build the Model

Mount AI Lens Pro at the front of Cutebot, aimed at a black line on a light-colored surface.

## Hardware Connection

1. Insert the **micro:bit** into Cutebot.
2. Mount AI Lens Pro at the front of the car. Point the camera toward the black line on the ground ahead.
3. Connect AI Lens Pro to Cutebot's **IIC port** with a suitable cable.
4. Power on the devices and select the line recognition function on AI Lens Pro (follow the interface on your device).

<!-- Image placeholder: IIC wiring diagram for AI Lens Pro and Cutebot -->

**Note:** Use a dark line on a light-colored surface. Adjust the camera position so that the line is clearly visible. Turn off the power before connecting the cable.

## Software Setup

This project uses **Microsoft MakeCode** for block-based programming.

1. Open [MakeCode](https://makecode.microbit.org/) and create a project named “AI Visual Line-Following Car.”
2. In **Extensions**, search for `planetX-AI` and add the AI Lens Pro extension.
3. Search for `cutebot` and add the Cutebot extension.
4. In the toolbox, find the **AI Lens Pro** Basic Settings and line recognition blocks, and the Cutebot left/right wheel speed blocks.

<!-- Image placeholder: New Project in MakeCode -->

<!-- Image placeholder: adding the cutebot extension -->

<!-- Image placeholder: adding the planetX-AI extension -->

## Program Overview

The beginner version steers from line direction; the advanced version also uses offset and angle. Line-loss stopping still requires device testing.

See the detailed steps below.

**Before testing:** The reference programs and line-loss stopping have not been verified. Keep the car fixed or the wheels raised until safe stopping and emergency power-off are tested.

## Demonstration

The intended result is for Cutebot to adjust its direction along the black line. The demonstration image does not verify line-loss stopping.

[See the demonstration image above](#introduction).
<!-- Video placeholder: beginner line-following demo -->
<!-- Video placeholder: advanced line-following demo -->

## Program 1: Beginner — Follow the Line by Direction

**Before testing:** The reference programs and line-loss stopping have not been verified. Keep the car fixed or the wheels raised until safe stopping and emergency power-off are tested.

### How It Works

AI Lens Pro checks the direction of the black line. Cutebot then adjusts its wheel speeds:

- **Left:** Slow down the left wheel and speed up the right wheel to turn left.
- **Centered:** Run both wheels at the same speed to move forward.
- **Right:** Speed up the left wheel and slow down the right wheel to turn right.

### Speed Settings

| Line direction | Left wheel | Right wheel | Action |
| --- | ---: | ---: | --- |
| Left (A < -5°) | 15% | 45% | Turn left |
| Centered (-5° ≤ A ≤ 5°) | 35% | 35% | Go straight |
| Right (A > 5°) | 45% | 15% | Turn right |

### Build the Program

![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/ai-lens-pro-linefollowing-en-02.png)

Sample Program
[https://makecode.microbit.org/_K1tb9p2dT5kA](https://makecode.microbit.org/_K1tb9p2dT5kA)

<!-- Image placeholder: complete beginner MakeCode blocks -->

<!-- Hidden program logic for editors:
On start:
    Initialize AI Lens Pro; select line recognition mode.
Forever:
    If line direction is Left (threshold 5°): left wheel 15%, right wheel 45%.
    Else if line direction is Right: left wheel 45%, right wheel 15%.
    Else: left wheel 35%, right wheel 35%.
    Pause 50 ms.
-->

**Program Explanation:** The program keeps checking the direction of the line. When the line tilts left, the faster right wheel turns the car left. When the line tilts right, the faster left wheel turns it right. When the line is nearly centered, Cutebot moves straight. Try changing the threshold from **5° to 8°**. Does the car turn more or less often?

**Note:** This beginner program only checks the line angle. If a straight line appears far from the image center, the car may not correct its position in time.

## Program 2: Advanced — Follow the Line with a Steering Value

**Before testing:** The reference programs and line-loss stopping have not been verified. Keep the car fixed or the wheels raised until safe stopping and emergency power-off are tested.

### How It Works

A direction-only program does not tell us how far the car has moved away from the line. The advanced program reads both **offset D** and **angle A**, calculates a steering value **S**, and chooses wheel speeds based on the result.

Use this starting formula:

\[
S=\frac{3D}{320}+\frac{A}{45}
\]

- **D:** Lateral offset, from -320 to +320 px.
- **A:** Line tilt angle (this example assumes a range of -90° to +90° for scaling).
- **S:** Steering value. A negative value means steer left; a positive value means steer right. A larger absolute value calls for a stronger correction.

For example, if **D = 80 px** and **A = 15°**:

\[
S=\frac{3\times80}{320}+\frac{15}{45}\approx1.08
\]

The value is positive, so Cutebot makes a small turn to the right.

### Speed Settings

The advanced program uses lower speeds to help prevent the car from leaving the track.

| Steering value S | Left wheel | Right wheel | Action |
| --- | ---: | ---: | --- |
| S ≤ -3 | 10% | 30% | Sharp left turn |
| -3 < S ≤ -1.5 | 12% | 32% | Medium left turn |
| -1.5 < S < -0.3 | 20% | 28% | Small left turn |
| -0.3 ≤ S ≤ 0.3 | 25% | 25% | Go straight |
| 0.3 < S < 1.5 | 28% | 20% | Small right turn |
| 1.5 ≤ S < 3 | 32% | 12% | Medium right turn |
| S ≥ 3 | 30% | 10% | Sharp right turn |

**Tip:** These speeds are starting values. Battery level, surface friction, and wheel condition may affect steering. Adjust them while testing.

### Build the Program

Create the variables **D**, **A**, and **S**. In a **forever** loop, read the distance and angle, calculate **S**, and select the wheel speeds using **if / else** blocks.

![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/microbit/sensor/planet-x-sensors/ai-lens-pro/ai-lens-pro-linefollowing-en-03.png)

Sample Program
[https://makecode.microbit.org/_d5pEcKJ407go](https://makecode.microbit.org/_d5pEcKJ407go)
<!-- Image placeholder: complete advanced MakeCode blocks -->

<!-- Hidden program logic for editors:
On start:
    Initialize AI Lens Pro; select line recognition mode.
Forever:
    D = read line offset.
    A = read line angle.
    S = D * 3 / 320 + A / 45.
    If S <= -3: left 10%, right 30%.
    Else if S <= -1.5: left 12%, right 32%.
    Else if S < -0.3: left 20%, right 28%.
    Else if S <= 0.3: left 25%, right 25%.
    Else if S < 1.5: left 28%, right 20%.
    Else if S < 3: left 32%, right 12%.
    Else: left 30%, right 10%.
    Pause 50 ms.
-->

**Program Explanation:** As the line moves farther from the image center or tilts more, the absolute value of **S** increases. The car makes a stronger steering correction. As it approaches the center, the wheel speeds become closer, helping Cutebot move more smoothly. This version uses both the line's **position** and **direction**.

**Note:** Check that the angle signs match the car's steering direction. If AI Lens Pro provides a line-detected status, add a check before the speed controls and stop both wheels when no line is detected.

## Download the Program

1. Prepare and verify the program, line-loss stopping and emergency power-off before downloading it to micro:bit.
2. Raise the wheels and check the response to line-position changes; disconnect power if anything is wrong.
3. Test slowly in a closed area only after the stopping measures have been verified.

<!-- Image placeholder: connecting the micro:bit and downloading the program -->
<!-- Program link placeholder: beginner MakeCode share link -->
<!-- Program link placeholder: advanced MakeCode share link -->

## Teaching Notes

Use the following sections for classroom activities, discussion and further exploration.

## Detailed Learning Objectives

1. Learn how AI Lens Pro detects a black line.
2. Read the line's lateral offset and tilt angle, and identify its direction.
3. Use conditions and different wheel speeds to steer Cutebot.
4. Adjust a steering value to improve line-following performance.

## Learning Connections

Complete the [Color Sorting Station](./color-recognition.md) first.

Apply the differential-steering idea from the Traffic Card Command Car and the position-error concept from the Target Position Indicator. Progress from direction conditions to a steering value, then plan a route to the search area for the integrated pickup mission. This lesson uses Cutebot's wheel-speed blocks. The Nezha2 motor-port setup and combined wheel blocks from the card lesson cannot be used directly on Cutebot.

Next lesson: [Ball Search and Pickup Car](./ball-recognition.md).

## Questions and Extensions

1. Why does the right wheel need to move faster when the car turns left?
2. What happens when you change the beginner program's threshold from 5° to 10°?
3. Why does the advanced program use both offset and tilt angle?
4. Change the straight-line speed or steering thresholds. Which settings work best on a curved track?
