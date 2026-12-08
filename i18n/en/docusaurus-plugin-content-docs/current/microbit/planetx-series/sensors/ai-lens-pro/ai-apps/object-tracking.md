---
title: "Object Tracking"
sidebar_label: "Object Tracking"
sidebar_position: 11
---

# Object Tracking

## Using the Blocks

### 1. Select an Object and Start Tracking

Use **Start Tracking Object in Selection Box**. Explicitly set the top-left corner to **(220, 140)** and bottom-right to **(420, 340)**, creating a central 200 × 200-pixel region. This avoids depending on default box sizes that may differ between versions.

Place only the intended target in the box, then press A. Do not repeatedly start tracking in the loop, because that would keep selecting targets again.

### 2. Check Status Before Reading Position

Check **Is Object Tracking Active?**, then **Is Tracked Object Lost?**. Only read **Get X Position of Tracked Object** when the target is valid.

This example uses 640 × 480 coordinates and a center range of X = 280–360. If the actual coordinate scale differs, adjust both the box and display thresholds.

<!-- Image placeholder: tracking start, active, lost, and coordinate blocks -->



[Related teaching project](../examples/object-tracking.md)
