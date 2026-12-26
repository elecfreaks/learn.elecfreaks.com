---
title: "Case Study: AI Rhythm Flasher"
sidebar_label: "Case Study: AI Rhythm Flasher"
sidebar_position: 10
slug: /microbit/planetx-series/sensors/ai-lens-pro/rhythm-detection
---

# Case Study: AI Rhythm Flasher

[App tutorial](../ai-apps/rhythm-detection.md)

Analyze a recording's tempo and represent it with LED flashes

## Introduction

Record a rhythm, read its BPM and flash the micro:bit LEDs at the calculated average beat interval. This follows the analyzed average tempo, not live synchronization.

<!-- Image placeholder: completed rhythm flasher -->
![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/ai-lens-pro/ai-lens-pro-rhythmdetection-01.gif)

## Learning Objectives

1. Understand BPM as beats per minute.
2. Start recording and recognition, then check the result status.

## Materials

| Item | Quantity | Image |
| --- | --- | --- |
| AI Lens Pro | 1 | <!-- Image placeholder: AI Lens Pro --> |
| micro:bit and compatible breakout board with IIC port | 1 set | <!-- Image placeholder: controller and board --> |
| IIC cable and USB data cable | 1 each | <!-- Image placeholder: cables --> |
| Metronome or device playing rhythmic audio | 1 | <!-- Image placeholder: sound source --> |

## Build the Model

Place the camera and micro:bit securely, leave the microphone unobstructed and position the sound source nearby.

## Hardware Connection

1. Turn off the power, install micro:bit, and connect AI Lens Pro to the board's **IIC port**.
2. Place the camera steadily and leave its built-in microphone unobstructed.
3. Put the sound source nearby at a clear, undistorted volume.
4. Power on AI Lens Pro before running the controller.

<!-- Image placeholder: wiring and sound source placement -->

## Software Setup

This project uses **Microsoft MakeCode** for block-based programming.

1. Open [MakeCode](https://makecode.microbit.org/) and create a project named “AI Rhythm Flasher.”
2. In **Extensions**, search for `planetX-AI` and add the AI Lens Pro extension.
3. In the toolbox, find the **AI Lens Pro** Basic Settings and rhythm recognition blocks, and the micro:bit button event, running time, math, and LED display blocks.

## Program Overview

Use **Task State** to distinguish Idle, Waiting, and Flashing. A starts one recording and valid results enable flashing. B stops the LED demonstration and returns to Idle; it does not cancel recording inside the camera.

[Open the example program](https://makecode.microbit.org/_fL20FPTYJijm).

See the detailed steps below.

## Demonstration

With the same setup, a slower recording produces a longer flash period and a faster recording produces a shorter one. Invalid results or waiting timeouts produce a cross.

[See the demonstration image above](#introduction).

<!-- Video placeholder: recordings at different BPM values and flash comparisons -->

## Example Program: Flash at the Recording's Average Tempo

### How It Works

Use **Task State** to distinguish Idle, Waiting, and Flashing. A starts one recording and valid results enable flashing. B stops the LED demonstration and returns to Idle; it does not cancel recording inside the camera.

### Parameter Settings

| Parameter | Initial value | Purpose |
| --- | --- | --- |
| Recording duration | 10 seconds | Capture a rhythm segment |
| Result wait limit | 30 seconds | Maximum wait after task submission returns |
| Demonstration BPM range | 30–240 | Limit this example's flash period; not the device's recognition range |

### Build the Program

The following text describes the block logic. The recording block in the A event may wait for a device response; the time depends on the library and firmware.

```text
On start
    Initialize AI Lens Pro
    Switch to Rhythm Recognition
    Set Task State = Idle
On button A pressed
    If Task State = Idle
        Set Task State = Submitting
        Clear screen
        Record for 10 seconds and recognize rhythm
        If Task State = Submitting
            Set Wait Start = current running time
            Set Task State = Waiting
On button B pressed
    Set Task State = Idle
    Clear screen

Forever
    If Task State = Waiting
        Capture a frame from AI Lens Pro (refresh results)
        If rhythm recognition succeeded
            Set BPM = current rhythm BPM
            If 30 ≤ BPM and BPM ≤ 240
                Set P = 60000 ÷ BPM
                Set Task State = Flashing
            Else
                Show cross; set Task State = Idle
        Else if current running time - Wait Start > 30000
            Show cross; set Task State = Idle
    If Task State = Flashing
        Show small square
        Pause P ÷ 2 ms
        Clear screen
        Pause P ÷ 2 ms
    Else
        Pause 100 ms
```

<!-- Image placeholder: complete rhythm flasher MakeCode blocks -->
### Example Program

<div
    style={{
        position: 'relative',
        paddingBottom: '60%',
        overflow: 'hidden',
    }}
>
    <iframe
        src="https://makecode.microbit.org/_fL20FPTYJijm"
        frameborder="0"
        sandbox="allow-popups allow-forms allow-scripts allow-same-origin"
        style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
        }}
    />
</div>

[Open the Rhythm Flasher MakeCode blocks](https://makecode.microbit.org/_fL20FPTYJijm)

**Program Notes:** Because the flash loop includes pauses, the current iteration may take up to one period to finish after B is pressed. Inspect status through serial while waiting to confirm that the result belongs to the current task. After a timeout, wait for the device's task to finish before recording again. Flashes represent average tempo and are not guaranteed to align with every beat of the original audio.

## Download the Program

1. Connect micro:bit with a USB data cable and download. Power on the camera before the controller.
2. Play a continuous, clear beat and press A. Keep the source steady during recording.
3. Wait for analysis and observe the flashes. Press B to stop; change the tempo and repeat.

## Teaching Notes

Use the following sections for classroom activities, discussion and further exploration.

## Detailed Learning Objectives

1. Understand BPM as beats per minute.
2. Start recording and recognition, then check the result status.
3. Convert BPM into a period in milliseconds.
4. Handle recognition failure, timeout, and invalid values.

## Learning Connections

Complete the [Raised-Hand Counter](./pose-recognition.md) first.

Reuse state variables to distinguish recording, waiting, and flashing. Compare consecutive confirmation with timed waiting to prepare for motor-action timeout handling.

Next lesson: [Traffic Card Command Car](./card-recognition.md).

## Questions and Extensions

1. How many milliseconds is one beat at 60, 90, and 120 BPM?
2. Why might speech or irregular tapping fail to produce a stable BPM?
3. How could you display a different pattern every four beats?
4. Can you analyze an audio file already stored on the device and compare results for the same recording?
