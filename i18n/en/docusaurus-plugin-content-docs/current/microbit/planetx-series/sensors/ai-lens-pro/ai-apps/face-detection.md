---
title: "Face Detection and Name Recognition"
sidebar_label: "Face Detection and Name Recognition"
sidebar_position: 6
---

# Face Detection and Name Recognition

## Using the Blocks

### 1. Check for a Face

Each loop, **Capture a Frame from AI Lens Pro**, then check **Image Contains Face**. Read coordinates only if a face exists; otherwise stop both motors.

### 2. Read Face Center Coordinates

Use **Get X Position/Y Position of Face in Image**. With multiple faces present, queries default to the face nearest the image center, so begin with one person.

Place a face in the image center and record the returned values as **Cx** and **Cy**. For 640 × 480 coordinates, start with **Cx = 320, Cy = 240**. If your firmware returns another scale, use the measured center and adjust all thresholds accordingly.

### 3. Control Both Axes

Positive and negative speeds control direction; use speed 0 or the stop block to stop. The following settings retain the reference program's direction convention: positive M1 turns the camera left, and negative M2 tilts it upward. Reverse an axis's speed signs if your mechanism is mounted differently.

<!-- Image placeholder: face condition, coordinate, and motor speed blocks -->



[Related teaching project](../examples/face-detection.md)
