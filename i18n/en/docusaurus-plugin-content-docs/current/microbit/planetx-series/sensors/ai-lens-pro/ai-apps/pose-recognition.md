---
title: "Pose Recognition"
sidebar_label: "Pose Recognition"
sidebar_position: 9
---

# Pose Recognition

## Using the Blocks

### 1. Detect a Person and a Raised Hand

Initialize the camera and switch to **Pose Recognition**. Capture a frame each loop. Check **Image Contains Human Pose** first, then **Human Pose in Image Is Hand Raised**.

### 2. Read Pose Information

Read the pose name, position, or keypoint coordinates to help observation. Queries select the central person by default when several people are present. A learned pose ID identifies a category, not a persistent personal identity.

<!-- Image placeholder: human detection, raised-hand condition, and pose data -->



[Related teaching project](../examples/pose-recognition.md)
