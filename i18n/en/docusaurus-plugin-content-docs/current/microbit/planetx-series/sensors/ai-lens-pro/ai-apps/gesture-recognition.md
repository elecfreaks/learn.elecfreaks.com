---
title: "Gesture Recognition"
sidebar_label: "Gesture Recognition"
sidebar_position: 8
---

# Gesture Recognition

## Using the Blocks

### 1. Check for a Learned Gesture

Initialize the camera and switch to **Gesture Recognition**. Each loop, **Capture a Frame from AI Lens Pro**, then use **Image Contains Learned Gesture** to check for a valid result.

### 2. Match a Gesture Name

Use **Image Contains Gesture [Name]** to match a saved name. **Get Gesture Name in Image** can help diagnose mismatches. A gesture ID is the learned gesture's identifier, not a finger count.

<!-- Image placeholder: learned gesture, name matching, and wheel speed blocks -->



[Related teaching project](../examples/gesture-recognition.md)
