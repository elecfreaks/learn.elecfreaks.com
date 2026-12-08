---
title: "Line Tracking"
sidebar_label: "Line Tracking"
sidebar_position: 10
---

# Line Tracking

## Using the Blocks

### 1. Read the Line Offset and Angle

Use this block to read the detected line's **lateral offset** or **tilt angle**. Choose the value you want to read from the block's menu.

<!-- Image placeholder: line offset / tilt angle reading block -->

- **Offset D:** The horizontal distance between the detected line and the center of the image. For a 640-pixel-wide image, the range is **-320 to +320 px**. Negative values mean left, positive values mean right, and 0 means centered.
- **Angle A:** The line's tilt relative to the image reference direction. Negative values mean a left tilt; positive values mean a right tilt.

For example, **D = -80 px** means that the line is about 80 pixels left of the image center.

### 2. Check the Line Direction

This block compares the tilt angle with a threshold and reports whether the line is **left, centered, or right**. It can be used in an **if / else** condition.

<!-- Image placeholder: line direction checking block -->

Set the threshold to **5°** for this project:

| Tilt angle | Result |
| --- | --- |
| A < -5° | Left |
| -5° ≤ A ≤ 5° | Centered |
| A > 5° | Right |

A smaller threshold makes steering more responsive. A larger threshold can reduce frequent changes caused by small angle variations.



[Related teaching project](../examples/line-following.md)
