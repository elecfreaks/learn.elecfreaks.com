---
title: "Ball Recognition"
sidebar_label: "Ball Recognition"
sidebar_position: 3
---

# Ball Recognition

## Using the Blocks

### 1. Check Whether a Ball Is Present

Initialize the camera and switch to **Ball Recognition**. Refresh a frame before checking for any ball. If none is detected, do not use target coordinates to move forward or trigger pickup.

### 2. Read Ball Position and Size

Use **Get X Position/Size of Largest Ball in Image**. The “Largest” option selects the ball with the greatest horizontal width in pixels. The “Size” value reports that selected ball's vertical height in pixels. Keep these two measurements distinct when choosing and reading a target.

For 640 × 480 coordinates, start with a horizontal center of X = 320 and an alignment range of 280–360. Check the actual scale returned by your library. If the gripper center does not match the image center, adjust the range around the measured pickup center **Cx**.

Place a ball inside the open gripper where it can be held, then record its X position and image size. This establishes the pickup position, a process called calibration. The example uses **Cx = 320, T = 120 px**: Cx is the horizontal pickup center, and T is the lower image-size threshold for stopping. The pickup size range is **T to T + 20 px**, including both endpoints. Adjust these values to match the actual camera and gripper arrangement.

**Note:** Detecting any ball and then reading the largest target keeps detection and selection consistent. When several colors appear together, detecting a red ball does not guarantee that the largest target you read is red.

<!-- Image placeholder: ball detection, largest target X, and size blocks -->

### 3. Control Wheels and Gripper

Use M1 for the left wheel and M2 for the right, with speed control for movement and turning. Motors may be mounted as mirror images. Define positive speed as forward wheel movement, then correct each direction inside custom blocks.

Use angle control for M3. Position the gripper open and record **Open Angle** using the library's angle reference. Tune slowly and record **Closed Angle**. Both must use the same reference; do not mix relative rotation and absolute position. Check the actual position before restarting.

### 4. Display Status and Read Buttons

Update the controller screen with state, X, size, and M3 angle. Assign **A to start, B to stop, and C to open the gripper and reset**. These are project inputs and should be distinguished from system-menu controls.

<!-- Image placeholder: speed, angle feedback, screen, and button blocks -->



[Related teaching project](../examples/ball-recognition.md)
