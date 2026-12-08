---
title: "Rhythm Detection"
sidebar_label: "Rhythm Detection"
sidebar_position: 15
---

# Rhythm Detection

## Using the Blocks

### 1. Record and Recognize Rhythm

Initialize the camera and switch to **Rhythm Recognition**. Use **Record for [10] Seconds and Recognize Rhythm**. Duration can be 1–25 seconds; use 10 seconds here. Do not repeatedly start recording tasks in the loop.

### 2. Read the Analysis Result

Refresh results after submitting a task and check **Is Rhythm Recognition Successful?**. Only then read **Get BPM of Current Rhythm**. Beat count and duration can support observation. Do not drive the LEDs with a previous task's BPM while the new task has not succeeded.

### 3. Convert BPM to a Period

Each beat lasts **P = 60000 ÷ BPM** milliseconds. At BPM = 120, P = 500 ms. Keep the LEDs on for half a beat and off for half a beat by waiting P ÷ 2 in each phase.

<!-- Image placeholder: recording, success check, and BPM blocks -->



[Related teaching project](../examples/rhythm-detection.md)
