---
title: "Object Recognition"
sidebar_label: "Object Recognition"
sidebar_position: 4
---

# Object Recognition

## Using the Blocks

### 1. Check Supported Objects

Initialize the camera and switch to **Object Recognition**. Capture a frame each loop, then use **Image Contains Mouse/Keyboard/Recognizable Object**. Supported categories come from the current block menu; entering an arbitrary name does not add a category to the model.

### 2. Read the Name and Count

**Get Total Number of Recognized Objects** returns the count in the current frame. **Get Object Name in Image** returns the central target's name. A mouse being present does not mean that the central target must be the mouse.

<!-- Image placeholder: category, count, and name blocks -->



[Related teaching project](../examples/object-recognition.md)
