---
title: UV Protection Station
sidebar_label: "Case 13: UV Protection Station"
sidebar_position: 14
---

# Case 13: UV Protection Station

## Introduction

Use a UV sensor, screen and motor-driven pointer to show classroom-defined relative UV levels. Suggested duration: 60–90 minutes.

## Learning Objectives

In this project, you will:

1. Collect and smooth relative UV readings.
2. Classify readings using classroom-defined thresholds and map levels to pointer positions.

## Materials

| Item | Image | Quantity | Purpose |
| --- | --- | ---: | --- |
| Nezha ESP32 controller | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-101.png" alt="Nezha ESP32 controller" width="100"/> | 1 | Run the program, read data and display results |
| UV sensor | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/images/05021_01.png" alt="UV sensor" width="100"/> | 1 | Read relative UV values |
| Planet X smart brick motor | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/building-blocks/microbit-space-science-kit/images/microbit-space-science-kit-introduction-05.png" alt="Planet X smart brick motor" width="100"/> | 1 | Drive the model mechanism |
| RJ11 cables | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-104.gif" alt="RJ11 cable connection" width="100"/> | As needed | Connect external modules (image shows connection) |
| Building blocks | — | As needed | Build the model |

Also prepare a computer and a USB data cable for programming and downloading.

**This project uses the MicroBlocks visual programming platform to create and run its program by dragging blocks. [Open the temporary platform](https://www.smartiot.space/microblocks).**

Confirm whether the UV sensor is included in the kit and whether its interface and blocks are compatible.

Prepare separate material for the pointer scale.

## Build the Model

Build a tower with a UV sensor on top, a dial and motor-driven pointer in the middle, and a controller display. Establish safe pointer travel first.

## Hardware Connections

| Module | Connection | Purpose |
| --- | --- | --- |
| Onboard sensors, screen and RGB where used | Onboard | Input and feedback |
| External sensors and actuators listed above | Choose compatible interfaces and check ports and bus addresses | Sensing and movement |

Disconnect power before wiring. Confirm the actual port, supply, library and safe motor range before testing.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-hardware-connections-case13.png" width="600"/>

## Software Setup

Follow the [Nezha For ESP32 Board setup](../nezha-for-esp32-board/index.md) for the current official MicroBlocks connection and library instructions.

## Programming

UV Protection Station UBP file [Download](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/files/nezha-esp32-climate-action-kit-case13.ubp)

Smooth relative UV readings and classify them using classroom thresholds; move the pointer safely when the level changes.

See [Case 13 programming blocks](./index.mdx#case-13-code); detailed steps follow below.

## Project Demonstration

Show three relative levels and their pointer positions, and share repeated readings from one location.

## Detailed Program Design

Smooth successive UV readings, classify them into adjustable low, medium and high teaching bands, and map each band to a motor angle within safe limits. Display the same level and prompt above the teaching threshold. Add hysteresis or a stability period to reduce pointer jitter. Use relative readings to define the levels.

Adjust thresholds and timing for the classroom.

### Initialization and Response

Initialize the display, level state, and reading history. Define a permitted motor range only after checking the mechanical stops. Smooth successive readings or require a stable period, then classify them into low, medium, and high relative levels using classroom-measured boundaries. Map each level to a verified safe motor target, and display the same level and reading.

Use the UV sensor reading block to observe relative levels. Check the motor angle and the model’s mechanical limits before use.

| Parameter | Status | Guidance |
| --- | --- | --- |
| Relative-level boundaries | To be measured | Set after recording readings in the intended environment |
| Smoothing / stability interval | Set for the activity | Balance pointer stability with response time |
| Pointer angle range | To be checked | Begin with small movements and confirm the stops |

See [Case 13 programming blocks](./index.mdx#case-13-code) for the block functions used in this project.

### Programming steps

1. Create UV reading, average, level, and current-level variables. Choose two relative level boundaries from observations and determine safe pointer positions.
2. Average several samples or require a stable reading, then classify low, medium, or high. Add hysteresis near the boundaries. Move the pointer only when the level changes and show the reading and relative level.

## Results and Tests

Check the following behavior: Try low, medium and high inputs and check pointer/display agreement, stability around boundaries and safe motor limits.

## Teaching Notes

Use the following material for classroom discussion and extension activities.

## Detailed Learning Objectives

1. Collect and smooth relative UV readings.
2. Classify readings using classroom-defined thresholds and map levels to pointer positions.
3. Compare readings at different locations and explain the model's limitations.

## Lesson Starter

Compare tree shade, building shade, and direct sunlight. Ask students to make a testable prediction and decide how a reading might map to a pointer level. Do not use the model to make personal health or safety decisions.

## Explore and Discuss

1. Why might the pointer move back and forth when readings change?
2. How can the three teaching bands remain stable near their boundaries?
3. Does the sensor return UV Index? What evidence would confirm this?
4. How can the structure and program jointly limit pointer travel?

## Reflection and Sharing

1. How did you select the relative-reading boundaries?
2. What problems do smoothing and hysteresis solve?
3. How did you verify that the motor stayed within a safe range?
4. How do UV readings differ between locations?

## Extension Challenge

Compare relative readings in tree shade, building shade and direct sunlight; record conditions.

## FAQ

### Why does the pointer jitter near a boundary?

Check the update interval, add smoothing or a stability check, and use different entry and exit thresholds. Retest response speed after each change.

### Why not display UV Index directly?

The UV sensor block reports values from 0 to 15. Compare the relative levels recorded at different locations.
