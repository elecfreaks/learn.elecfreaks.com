---
title: "Color Recognition"
sidebar_label: "Color Recognition"
sidebar_position: 2
---

# Color Recognition

## Using the Blocks

### 1. Select a Color Recognition Mode

Use **Initialize AI Lens Pro**, then **Switch to Color Recognition**. Select **Standard Color Recognition** for this project; red and blue do not need learning first. For custom colors, switch to learned color recognition and learn them in advance.

### 2. Refresh and Check Color

Each detection cycle, **Capture a Frame from AI Lens Pro**, then check red or blue with **Image Contains Color**. In standard mode, the ball should cover the central sampling region.

### 3. Move Motors by Angle

Nezha Pro motor blocks specify a port, speed, direction, and angle. M2 selects the sorting direction, M1 releases the ball, then reverse movements return the mechanism to its starting position.

<!-- Image placeholder: color conditions and fixed-angle motor blocks -->



[Related teaching project](../examples/color-recognition.md)
