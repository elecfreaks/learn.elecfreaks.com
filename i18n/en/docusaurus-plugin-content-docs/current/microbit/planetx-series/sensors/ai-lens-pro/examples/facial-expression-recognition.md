---
title: "Case Study: AI Expression Mirror"
sidebar_label: "Case Study: AI Expression Mirror"
sidebar_position: 4
slug: /microbit/planetx-series/sensors/ai-lens-pro/facial-expression-recognition
---

# Case Study: AI Expression Mirror

[App tutorial](../ai-apps/expression-recognition.md)

Let micro:bit respond to your expression with a pattern

## Introduction

Recognize facial expressions and display corresponding patterns on the micro:bit LEDs; clear the display when no expression is detected.

<!-- Image placeholder: completed expression mirror -->
![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/ai-lens-pro-facialexpressionrecognition-01.gif)

## Learning Objectives

1. Check whether a recognizable expression is present.
2. Use conditional branches to match expressions to LED patterns.

## Materials

| Item | Quantity | Image |
| --- | --- | --- |
| AI Lens Pro | 1 | <!-- Image placeholder: AI Lens Pro --> |
| micro:bit and compatible breakout board with IIC port | 1 set | <!-- Image placeholder: controller and board --> |
| IIC cable and USB data cable | 1 each | <!-- Image placeholder: cables --> |
| Camera stand | 1 | <!-- Image placeholder: stand --> |

## Build the Model

Mount the camera and micro:bit with the lens and LED display facing the participant.

## Hardware Connection

1. Turn off the power and insert micro:bit into the breakout board.
2. Connect AI Lens Pro to the board's **IIC port** and mount it near face height.
3. Face the micro:bit LED matrix toward the participant and use even lighting in front of the camera.
4. Power on AI Lens Pro and wait for its main menu before starting the controller program.

<!-- Image placeholder: wiring and mounting -->

## Software Setup

This project uses **Microsoft MakeCode** for block-based programming.

1. Open [MakeCode](https://makecode.microbit.org/) and create a project named “AI Expression Mirror.”
2. In **Extensions**, search for `planetX-AI` and add the AI Lens Pro extension.
3. In the toolbox, find the **AI Lens Pro** Basic Settings and expression recognition blocks, and the micro:bit show icon and clear screen blocks.

## Program Overview

Check for any recognizable expression first, then distinguish happy, sad, and other results. Clear the display when none is detected so a previous face's result does not remain on screen.

[Open the example program](https://makecode.microbit.org/_3MthYsgvR03T).

See the detailed steps below.

## Demonstration

When the participant smiles, the LED matrix shows a happy face. A sad classification shows a sad face, and other results show a diamond. The screen clears when no one is in view.

[See the demonstration image above](#introduction).
<!-- Video placeholder: expressions and LED responses -->

## Example Program: Match Expressions to Patterns

### How It Works

Check for any recognizable expression first, then distinguish happy, sad, and other results. Clear the display when none is detected so a previous face's result does not remain on screen.

### Display Settings

| Result | micro:bit display |
| --- | --- |
| Happy | Happy face |
| Sad | Sad face |
| Other recognizable expression | Diamond |
| No recognizable expression | Clear screen |

### Build the Program

The following text describes the block logic:

```text
On start
    Initialize AI Lens Pro
    Switch to Expression Recognition
    Clear screen

Forever
    Capture a frame from AI Lens Pro
    If image contains any expression
        If image contains happy expression
            Show happy face
        Else if image contains sad expression
            Show sad face
        Else
            Show diamond
    Else
        Clear screen
    Pause 100 ms
```

<!-- Image placeholder: complete expression mirror MakeCode blocks -->
### Example Program

<div
    style={{
        position: 'relative',
        paddingBottom: '60%',
        overflow: 'hidden',
    }}
>
    <iframe
        src="https://makecode.microbit.org/_3MthYsgvR03T"
        frameborder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
        }}
    />
</div>

[Open the Expression Mirror MakeCode blocks](https://makecode.microbit.org/_3MthYsgvR03T)

**Program Notes:** Expression recognition classifies an image; it does not establish the participant's actual feelings. If results change too frequently, add Candidate, Consecutive Count, and Displayed Result variables. Update the display after the same candidate appears three times in a row. Reset the count when the candidate changes, and clear the state when no one is present.

## Download the Program

1. Connect micro:bit to the computer with a USB data cable and download from MakeCode.
2. Power on AI Lens Pro, start the controller program, and have one person face the camera.
3. Try different expressions, then leave the frame to check both the patterns and screen clearing.

## Teaching Notes

Use the following sections for classroom activities, discussion and further exploration.

## Detailed Learning Objectives

1. Check whether a recognizable expression is present.
2. Use conditional branches to match expressions to LED patterns.
3. Compare immediate updates with updates after repeated confirmation.
4. Observe the effects of lighting, occlusion, and face angle.

## Learning Connections

Complete the [Image Observation Exhibition](./photo-album.md) first.

Use “recognition result → display pattern” as your first vision program. In the next lesson, keep the frame refresh and branching structure but change the input from expressions to desktop objects.

Next lesson: [Desktop Object Inspector](./object-recognition.md).

## Questions and Extensions

1. Why might the result change when the same person changes their angle?
2. How does confirming three times versus five times affect response speed?
3. Can you add custom patterns for more expressions?
4. How would you record recognition results under different lighting conditions?
