---
title: Smart Green Building
sidebar_label: "Case 14: Smart Green Building"
sidebar_position: 15
---

# Case 14: Smart Green Building

## Introduction

How can a building model adjust ventilation as conditions change? This project combines a temperature/humidity sensor, an opening window, and a fan to explore staged control. Suggested duration: 90–120 minutes.

## Lesson Starter

Discuss how buildings respond to rising temperatures and distinguish natural ventilation from airflow produced by a fan. Propose staged behavior: keep the normal state at comfortable readings, open a window after a sustained rise, and use the fan only at a higher condition.

## Explore and Discuss

1. Why can one temperature/humidity sensor not provide both indoor and outdoor temperatures?
2. How can hysteresis reduce repeated switching near a threshold?
3. Do an open window and a fan guarantee that room temperature will fall?
4. How can light indicate day or night without disabling necessary ventilation?

## Learning Objectives

1. Coordinate window and fan actions using temperature ranges.
2. Use hysteresis and hold times to reduce rapid switching.
3. Compare fan runtime and environmental readings under different strategies.

## Materials

| Item | Quantity | Purpose |
| --- | ---: | --- |
| Climate Action Kit | 1 set | Build the green-building model |
| Nezha For ESP32 Board | 1 | Read sensors and coordinate outputs |
| Temperature/humidity sensor | 1 | Provide environmental readings |
| Fan module | 1 | Simulate airflow |
| Nezha ESP32 motor | 1; port to be checked | Drive the linked window |
| Building blocks, computer, and data cable | As needed | Build and program the model |

## Build the Model

Build a house frame, pitched roof, linked window, fan mount and sensing area. One motor drives the window; the fan runs independently. Establish safe travel first.

## Hardware Connections

| Module | Connection | Purpose |
| --- | --- | --- |
| Onboard sensors, screen and RGB where used | Onboard | Input and feedback |
| External sensors and actuators listed above | Compatible interfaces, ports and bus addresses to be verified | Sensing and movement |

Disconnect power before wiring. Confirm the actual port, supply, library and safe motor range before testing.

## Software Setup

Follow the [Nezha For ESP32 Board setup](../nezha-for-esp32-board/index.md) for the current official MicroBlocks connection and library instructions. The exact blocks and project for this design still need verification.

## Programming

Keep the fan off at normal temperature. Open the window after a mild rise persists; start the fan if temperature continues to rise or crosses a second threshold. On cooling, use lower reset thresholds and hold times to stop the fan and close the window in stages. Display temperature, humidity and day/night; do not suppress needed ventilation at night. One sensor cannot measure indoor and outdoor temperatures simultaneously. Opening the window is a classroom simulation and does not guarantee cooling; the fan mainly circulates air.

### Initialization and Control

At startup, stop the fan and place the window at a verified starting position. Read temperature and humidity; use temperature as the control input and optionally display humidity. At a sustained first threshold, open the window; at a second threshold, start the fan. Use lower reset thresholds and hold times to close the window and stop the fan in stages. Light may indicate day/night but must not disable necessary ventilation. If a reading is invalid, stop automatic actions and show a diagnostic prompt.

One sensor cannot measure indoor and outdoor temperature simultaneously. Opening a window is a classroom strategy, not a guarantee of cooling; a fan primarily promotes airflow.

| Parameter | Status | Guidance |
| --- | --- | --- |
| Window and fan thresholds | To be measured | Use hysteresis between activation and reset |
| Hold time | To be verified | Avoid long blocking waits in the main loop |
| Window travel | To be checked | Test gradually and set safe mechanical stops |
| Fan control | To be confirmed | Use only the output range supported by the library |

See [Case 14 programming blocks](./index.mdx#case-14-code) for the block functions used in this project.

### Programming steps

1. Initialize temperature, humidity, window and fan states, and thresholds; stop the fan and set the window to a safe starting position.
2. Open the window after the first temperature threshold is sustained, and start the fan after the higher threshold is sustained. Use lower thresholds for stopping and closing. Track hold times without blocking the loop, and move actuators only when their states change.


## Results and Tests

Check the following behavior: Check low, middle and high ranges and staged reset, stability near thresholds, safe window travel and fan stop after recovery.

## Project Demonstration

Use recorded readings or controlled input to demonstrate normal, moderately warm, and high-temperature states. Explain that the fan promotes airflow.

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

Record the conditions and explain the limits of a single sensor. The model explores control logic and does not guarantee real-building thermal performance.

:::note
Check interfaces, sensor values and motor travel before classroom use.
:::
