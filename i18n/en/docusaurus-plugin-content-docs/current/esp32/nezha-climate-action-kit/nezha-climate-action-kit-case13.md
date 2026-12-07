---
title: UV Protection Station
sidebar_label: "Case 13: UV Protection Station"
sidebar_position: 14
---

# Case 13: UV Protection Station

## Introduction

How does UV exposure vary between locations such as a schoolyard and a park? This project reads relative values from a UV sensor and displays classroom-defined levels with a screen and mechanical pointer. Suggested duration: 60–90 minutes.

## Lesson Starter

Compare tree shade, building shade, and direct sunlight. Ask students to make a testable prediction and decide how a reading might map to a pointer level. Do not use the model to make personal health or safety decisions.

## Explore and Discuss

1. Why might the pointer move back and forth when readings change?
2. How can the three teaching bands remain stable near their boundaries?
3. Does the sensor return UV Index? What evidence would confirm this?
4. How can the structure and program jointly limit pointer travel?

## Learning Objectives

1. Collect and smooth relative UV readings.
2. Classify readings using classroom-defined thresholds and map levels to pointer positions.
3. Compare readings at different locations and explain the model's limitations.

## Materials

| Item | Quantity | Purpose |
| --- | ---: | --- |
| Climate Action Kit | 1 set | Build the UV monitoring model |
| Nezha For ESP32 Board | 1 | Run the program and display readings and levels |
| Planet X UV sensor | 1; kit inclusion to be confirmed | Read relative UV values |
| Nezha ESP32 motor | 1; port to be checked | Drive the pointer |
| Building blocks and dial materials | As needed | Build the tower and pointer |
| Computer and data cable | 1 set | Write, download, and debug the program |

:::note
The local block library defines a UV reading from 0 to 15; this does not establish a calibrated UV Index. Safety guidance is for classroom discussion only.
:::

## Build the Model

Build a tower with a UV sensor on top, a dial and motor-driven pointer in the middle, and a controller display. Establish safe pointer travel first.

## Hardware Connections

| Module | Connection | Purpose |
| --- | --- | --- |
| Onboard sensors, screen and RGB where used | Onboard | Input and feedback |
| External sensors and actuators listed above | Compatible interfaces, ports and bus addresses to be verified | Sensing and movement |

Disconnect power before wiring. Confirm the actual port, supply, library and safe motor range before testing.

## Software Setup

Follow the [Nezha For ESP32 Board setup](../nezha-for-esp32-board/index.md) for the current official MicroBlocks connection and library instructions. The exact blocks and project for this design still need verification.

## Programming

Smooth successive UV readings, classify them into adjustable low, medium and high teaching bands, and map each band to a motor angle within safe limits. Display the same level and prompt above the teaching threshold. Add hysteresis or a stability period to reduce pointer jitter. Use standard UVI categories only if the sensor is confirmed to provide calibrated UV Index; otherwise use relative readings. Guidance is for classroom learning, not professional health or safety assessment.

These are design steps, not verified MicroBlocks code. Adjust thresholds and timing for the classroom; they are not product specifications.

### Initialization and Response

Initialize the display, level state, and reading history. Define a permitted motor range only after checking the mechanical stops. Smooth successive readings or require a stable period, then classify them into low, medium, and high relative levels using classroom-measured boundaries. Map each level to a verified safe motor target, and display the same level and reading.

The local `Planet X Input.ubl` defines `UV sensor _ level (0-15)`. This value is not evidence of a calibrated UV Index. Verify the motor-angle behavior and structure using the actual firmware and model.

| Parameter | Status | Guidance |
| --- | --- | --- |
| Relative-level boundaries | To be measured | Set after recording readings in the intended environment |
| Smoothing / stability interval | To be verified | Balance pointer stability with response time |
| Pointer angle range | To be checked | Begin with small movements and confirm the stops |

See [Case 13 block and library references](./index.mdx#case-13-code). The `.ubl` files define blocks; they are not runnable case projects.

## Results and Tests

Expected behavior, pending physical verification: Try low, medium and high inputs and check pointer/display agreement, stability around boundaries and safe motor limits.

## Project Demonstration

Show three relative levels and their pointer positions, and share repeated readings from one location. Do not describe the classroom bands as medical UV protection levels.

## Reflection and Sharing

1. How did you select the relative-reading boundaries?
2. What problems do smoothing and hysteresis solve?
3. How did you verify that the motor stayed within a safe range?
4. Why is this model not a professional UV Index instrument?

## Extension Challenge

Compare relative readings in tree shade, building shade and direct sunlight; record conditions.

## FAQ

### Why does the pointer jitter near a boundary?

Check the update interval, add smoothing or a stability check, and use different entry and exit thresholds. Retest response speed after each change.

### Why not display UV Index directly?

The local block definition reports a UV sensor value from 0 to 15 but does not establish calibration to UVI. Report relative levels unless verified calibration documentation is available.

:::note
Building instructions, wiring images, photos and a tested MicroBlocks project are pending. Verify interfaces, sensor values and motor travel on hardware before classroom use.
:::
