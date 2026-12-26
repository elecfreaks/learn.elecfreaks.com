---
title: "Case Study: AI Model Classification Assistant"
sidebar_label: "Case Study: AI Model Classification Assistant"
sidebar_position: 8
slug: /microbit/planetx-series/sensors/ai-lens-pro/self-learning-classification
---

# Case Study: AI Model Classification Assistant

[App tutorial](../ai-apps/self-learning.md)

Teach the camera two models, then test whether it can tell them apart

## Introduction

Teach AI Lens Pro two visually different objects and show the recognized category on micro:bit. Verify the program and device behavior for the installed version.

<!-- Image placeholder: classification assistant with two models -->
![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/ai-lens-pro-selflearningclassification-01.gif)

## Learning Objectives

1. Map custom categories to IDs.
2. Use buttons to learn the object at the image center.

## Materials

| Item | Quantity | Image |
| --- | --- | --- |
| AI Lens Pro | 1 | <!-- Image placeholder: AI Lens Pro --> |
| micro:bit and compatible breakout board with IIC port | 1 set | <!-- Image placeholder: controller and board --> |
| IIC cable and USB data cable | 1 each | <!-- Image placeholder: cables --> |
| Visually distinct models | 2 types | <!-- Image placeholder: models A and B --> |
| Stand, background paper, and test sheet | 1 set | <!-- Image placeholder: learning area --> |

## Build the Model

Mount the camera and micro:bit, and prepare a display area with two different models.

## Hardware Connection

1. Turn off the power, install micro:bit, and connect the camera to the board's **IIC port**.
2. Fix the camera and display platform so the object to learn is at the image center.
3. Power on AI Lens Pro before starting the controller program.
4. Present only one model at a time during learning and testing. Keep hands and other objects from hiding it.

<!-- Image placeholder: wiring and central learning region -->

## Software Setup

This project uses **Microsoft MakeCode** for block-based programming.

1. Open [MakeCode](https://makecode.microbit.org/) and create a project named “AI Model Classification Assistant.”
2. In **Extensions**, search for `planetX-AI` and add the AI Lens Pro extension.
3. In the toolbox, find the **AI Lens Pro** Basic Settings and self-learning blocks, and the micro:bit button event blocks.
4. Define **ID 1 = Model A, ID 2 = Model B**.

## Program Overview

A learns the current model as ID 1; B learns it as ID 2. Pause recognition during learning. In the loop, display a number only when the ID is 1 or 2 and confidence reaches the threshold. Otherwise show a question mark or clear the screen.

See the detailed steps below.

**Before testing:** The reference program and learning behavior require verification for the installed firmware and library.

## Demonstration

After learning two models, the device displays 1 or 2 for results meeting the threshold. Lower-confidence results show a question mark; no valid result clears the screen.

[See the demonstration image above](#introduction).

<!-- Video placeholder: learning two categories, testing angles, and adding samples -->

## Example Program: Learn with Buttons and Display Categories

**Before testing:** The reference program and learning behavior require verification for the installed firmware and library.

### How It Works

A learns the current model as ID 1; B learns it as ID 2. Pause recognition during learning. In the loop, display a number only when the ID is 1 or 2 and confidence reaches the threshold. Otherwise show a question mark or clear the screen.

### Operation Settings

| Action or result | Program behavior |
| --- | --- |
| Press A | Learn central object as ID 1 |
| Press B | Learn central object as ID 2 |
| ID 1 or 2 with sufficient confidence | Display the ID |
| Insufficient confidence or another ID | Show question mark |
| No learned object detected | Clear screen |

### Build the Program

The following text describes the block logic:

```text
On start
    Initialize AI Lens Pro
    Switch to Self-Learning
    Set Learning = 0, Threshold = 0.8

On button A pressed
    If Learning = 0
        Set Learning = 1
        Learn central object as ID 1
        Pause 1000 ms
        Set Learning = 0
On button B pressed
    If Learning = 0
        Set Learning = 1
        Learn central object as ID 2
        Pause 1000 ms
        Set Learning = 0

Forever
    If Learning = 0
        Capture a frame from AI Lens Pro
        If image contains any learned object (parameter 0)
            Set ID = learned object's ID
            Set Confidence = learned object's confidence
            If (ID = 1 or ID = 2) and Confidence ≥ Threshold
                Show number ID
            Else
                Show custom question mark
        Else
            Clear screen
    Pause 200 ms
```

<!-- Image placeholder: complete model classification assistant MakeCode blocks -->
### Example Program

<div
    style={{
        position: 'relative',
        paddingBottom: '60%',
        overflow: 'hidden',
    }}
>
    <iframe
        src="https://makecode.microbit.org/_CAJd9JhTE5HK"
        frameborder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
        }}
    />
</div>

[Open the Model Classification Assistant MakeCode blocks](https://makecode.microbit.org/_CAJd9JhTE5HK)

**Program Notes:** The 1000 ms pause is a starting point for testing, not a guaranteed learning duration. Confirm completion on the device before continuing. If necessary, increase the pause based on measurements or use a completion-status block available in your version. Confidence indicates model similarity and does not guarantee a correct category.

## Download the Program

1. Connect micro:bit with a USB data cable and download. Power on the camera before starting the controller.
2. Present model A and press A; change its angle and press A again. Repeat for model B using button B.
3. Test angles, distances, and backgrounds not used for learning. Record correct, incorrect, and unrecognized results.

## Teaching Notes

Use the following sections for classroom activities, discussion and further exploration.

## Detailed Learning Objectives

1. Map custom categories to IDs.
2. Use buttons to learn the object at the image center.
3. Read the learned object's ID and confidence.
4. Test with samples that were not used during learning.

## Learning Connections

Complete the [Target Position Indicator](./object-tracking.md) first.

Choose two models the Desktop Object Inspector could not recognize. Add samples using the distances, angles, and lighting from the observation diary, then test previously unseen arrangements.

Next lesson: [Raised-Hand Counter](./pose-recognition.md).

## Questions and Extensions

1. Why might a side-view test fail after learning only the front view?
2. What might the camera learn if each category always has a different background?
3. How do incorrect and unrecognized results change when the threshold rises from 0.8 to 0.9?
4. What learning and display changes are needed for a third category?
