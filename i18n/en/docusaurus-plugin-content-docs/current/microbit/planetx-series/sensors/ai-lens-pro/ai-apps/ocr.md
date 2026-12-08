---
title: "Optical Character Recognition"
sidebar_label: "Optical Character Recognition"
sidebar_position: 13
---

# Optical Character Recognition

## Using the Blocks

### 1. Check Whether Text Was Recognized

Initialize the camera and switch to **OCR**. Each loop, **Capture a Frame from AI Lens Pro**, then use **Image Contains Text** to check for a valid result.

### 2. Read and Match Content

Use **Get Recognized Text** to store the result in **Text**, then compare it with `GO` and `STOP`. Alternatively, use **Recognized Text Equals [Text]**. Case, spaces, and line breaks can affect exact matching.

When no text is detected, do not treat a failure message as a command. Inspect the raw serial output before deciding whether to trim whitespace or normalize case.

<!-- Image placeholder: text detection, retrieval, and string comparison -->



[Related teaching project](../examples/optical-character-recognition.md)
