---
title: "Self-learning Classification"
sidebar_label: "Self-learning Classification"
sidebar_position: 5
---

# Self-learning Classification

## Using the Blocks

### 1. Learn the Object at the Image Center

Initialize the camera and switch to **Self-Learning (Feature Learning)**. Use **Learn Object at Image Center as ID [1/2]**. When viewing the same model from another angle, keep the same ID to add samples to that category.

### 2. Check Results and Read Confidence

Capture a frame, then use **Image Contains Learned Object [0]** to check for any learned object. Here, 0 means “any.” Only read the **ID** and **Confidence** after a valid result.

`planetX-AI` v1.1.1 returns confidence on a 0–1 scale; this example starts with a threshold of **0.8**. For other versions, inspect the actual output and verify its scale before choosing a threshold.

### 3. Forget a Category

Use **Forget Learned Object [1/2]** to retrain a specific category. In this block, 0 deletes all categories, unlike its meaning in the detection block. This example does not automatically clear learned data on start.

<!-- Image placeholder: learning, detection, ID/confidence, and forgetting blocks -->



[Related teaching project](../examples/self-learning-classification.md)
