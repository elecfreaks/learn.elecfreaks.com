---
title: Smart Green Building
sidebar_label: "Case 14: Smart Green Building"
sidebar_position: 15
---

# Case 14: Smart Green Building

## Introduction

Combine a temperature and humidity sensor, a movable window and a fan to explore staged ventilation. Suggested duration: 90–120 minutes.

## Learning Objectives

In this project, you will:

1. Coordinate window and fan actions using temperature ranges.
2. Use hysteresis and hold times to reduce rapid switching.

## Materials

| Item | Image | Quantity | Purpose |
| --- | --- | ---: | --- |
| Nezha ESP32 controller | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-101.png" alt="Nezha ESP32 controller" width="100"/> | 1 | Run the program, read data and display results |
| Temperature and humidity sensor | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/images/05004_01.png" alt="Temperature and humidity sensor" width="100"/> | 1 | Measure temperature and humidity |
| Fan module | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/images/05014_01.png" alt="Fan module" width="100"/> | 1 | Simulate airflow |
| Planet X smart brick motor | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/building-blocks/microbit-space-science-kit/images/microbit-space-science-kit-introduction-05.png" alt="Planet X smart brick motor" width="100"/> | 1 | Drive the model mechanism |
| RJ11 cables | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-104.gif" alt="RJ11 cable connection" width="100"/> | As needed | Connect external modules (image shows connection) |
| Building blocks | — | As needed | Build the model |

Also prepare a computer and a USB data cable for programming and downloading.

**This project uses the MicroBlocks visual programming platform to create and run its program by dragging blocks. [Open the temporary platform](https://www.smartiot.space/microblocks).**

## Build the Model

Build a house frame, pitched roof, linked window, fan mount and sensing area. One motor drives the window; the fan runs independently. Establish safe travel first.

## Hardware Connections

| Module | Connection | Purpose |
| --- | --- | --- |
| Onboard sensors, screen and RGB where used | Onboard | Input and feedback |
| External sensors and actuators listed above | Choose compatible interfaces and check ports and bus addresses | Sensing and movement |

Disconnect power before wiring. Confirm the actual port, supply, library and safe motor range before testing.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-hardware-connections-case14.png" width="600"/>

## Software Setup

Follow the [Nezha For ESP32 Board setup](../nezha-for-esp32-board/index.md) for the current official MicroBlocks connection and library instructions.

## Programming

Smart Green Building UBP file [Download](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/files/nezha-esp32-climate-action-kit-case14.ubp)

Open the window and start the fan in stages as temperature rises; use reset thresholds to reverse the actions as it falls.

See [Case 14 programming blocks](./index.mdx#case-14-code); detailed steps follow below.

## Project Demonstration

Use recorded readings or controlled input to demonstrate normal, moderately warm, and high-temperature states. Explain that the fan promotes airflow.

## Detailed Program Design

Keep the fan off at normal temperature. Open the window after a mild rise persists; start the fan if temperature continues to rise or crosses a second threshold. On cooling, use lower reset thresholds and hold times to stop the fan and close the window in stages. Display temperature, humidity and day/night; do not suppress needed ventilation at night. The fan promotes airflow.

### Initialization and Control

At startup, stop the fan and place the window at a verified starting position. Read temperature and humidity; use temperature as the control input and optionally display humidity. At a sustained first threshold, open the window; at a second threshold, start the fan. Use lower reset thresholds and hold times to close the window and stop the fan in stages. Light may indicate day/night but must not disable necessary ventilation. If a reading is invalid, stop automatic actions and show a diagnostic prompt.

The fan promotes airflow.

| Parameter | Status | Guidance |
| --- | --- | --- |
| Window and fan thresholds | To be measured | Use hysteresis between activation and reset |
| Hold time | Set for the activity | Avoid long blocking waits in the main loop |
| Window travel | To be checked | Test gradually and set safe mechanical stops |
| Fan control | To be confirmed | Use only the output range supported by the library |

See [Case 14 programming blocks](./index.mdx#case-14-code) for the block functions used in this project.

### Programming steps

1. Initialize temperature, humidity, window and fan states, and thresholds; stop the fan and set the window to a safe starting position.
2. Open the window after the first temperature threshold is sustained, and start the fan after the higher threshold is sustained. Use lower thresholds for stopping and closing. Track hold times without blocking the loop, and move actuators only when their states change.

## Results and Tests

Check the following behavior: Check low, middle and high ranges and staged reset, stability near thresholds, safe window travel and fan stop after recovery.

## Teaching Notes

Use the following material for classroom discussion and extension activities.

## Detailed Learning Objectives

1. Coordinate window and fan actions using temperature ranges.
2. Use hysteresis and hold times to reduce rapid switching.
3. Compare fan runtime and environmental readings under different strategies.

## Lesson Starter

Discuss how buildings respond to rising temperatures and distinguish natural ventilation from airflow produced by a fan. Propose staged behavior: keep the normal state at comfortable readings, open a window after a sustained rise, and use the fan only at a higher condition.

## Explore and Discuss

1. Why can one temperature/humidity sensor not provide both indoor and outdoor temperatures?
2. How can hysteresis reduce repeated switching near a threshold?
3. Do an open window and a fan guarantee that room temperature will fall?
4. How can light indicate day or night without disabling necessary ventilation?

## Reflection and Sharing

1. Why does the control use multiple thresholds?
2. How do hysteresis and hold time improve the model?
3. Which indoor/outdoor conditions are not measured by this setup?
4. How can two fan-control strategies be compared fairly?

## Extension Challenge

Under the same conditions compare fan runtime and environmental readings for different strategies; estimate relative savings from assumptions.

## FAQ

### Why do the actuators switch repeatedly?

Increase the separation between activation and reset thresholds or require the condition to persist before switching, then repeat the boundary tests.

### Why did the reading not fall after the window opened?

Record the conditions and compare temperature readings before and after opening the window.
