---
slug: nezha-climate-action-kit-case12-streetlight
title: Smart Energy-Saving Streetlight
sidebar_label: "Case 12: Smart Energy-Saving Streetlight"
sidebar_position: 13
---

# Case 12: Smart Energy-Saving Streetlight

## Introduction

How can street lighting meet changing needs while avoiding unnecessary high-brightness operation? This project uses the onboard light sensor and RFID cards to control simulated streetlight states. Suggested duration: 45–60 minutes.

## Lesson Starter

Discuss why streetlights do not need to remain in the same state throughout the day. Have students describe a rule—off in daylight, basic lighting at night, and temporary brighter lighting after a card event—before building the model. The brick lamp post itself has no electronic light.

## Explore and Discuss

1. Could changing light readings near a threshold make the state switch repeatedly?
2. How can the program detect one card presentation rather than a card held in place?
3. If RGB brightness adjustment is unavailable, how can the model show two lighting states?
4. Which tests demonstrate that the temporary state ends on time?

## Learning Objectives

1. Use relative light readings to distinguish bright and dark conditions.
2. Define relationships between day/night state, card events, and lighting.
3. Use a timer and state variables to prevent repeated triggers while a card is held.
4. Compare lighting strategies and state the assumptions behind an energy estimate.

## Materials

| Item | Quantity | Purpose |
| --- | ---: | --- |
| Climate Action Kit | 1 set | Build the streetlight model |
| Nezha For ESP32 Board | 1 | Read onboard light, run logic, and display status |
| RFID sensor and compatible cards | 1 set | Trigger temporary nighttime lighting |
| Building blocks | As needed | Build the road, lamp post, card area, and controller |
| Computer and data cable | 1 set | Write, download, and debug the program |

## Build the Model

Build a road base, sidewalk, lamp frame, card area and controller station. The onboard RGB simulates the lamp; the brick lamp post has no electronic light.

## Hardware Connections

| Module | Connection | Purpose |
| --- | --- | --- |
| Onboard sensors, screen and RGB where used | Onboard | Input and feedback |
| External sensors and actuators listed above | Choose compatible interfaces and check ports and bus addresses | Sensing and movement |

Disconnect power before wiring. Confirm the actual port, supply, library and safe motor range before testing.

![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-hardware-connections-case12.png)
## Software Setup

Follow the [Nezha For ESP32 Board setup](../nezha-for-esp32-board/index.md) for the current official MicroBlocks connection and library instructions.

## Programming

Read relative light and use two adjustable thresholds with hysteresis for day/night. Day takes priority: turn lighting off and clear the timer. At night use a low state; a new card event after removal starts high state and a deadline. Use non-blocking timing to return to low; a card left in place must not refresh the timer. If RGB brightness control is unavailable, distinguish low and high with colors or the screen. Display state and remaining time.

The RFID library provides card-detection and data-reading blocks; the remove-before-retrigger behavior must be implemented and tested in the project.

### Initialization and State Logic

At startup, set lighting to off, clear the temporary-light timer, and initialize the display. Determine light thresholds from classroom readings rather than assuming a calibrated lux value. In the repeating loop, use upper and lower thresholds with hysteresis for day/night state. Daylight takes priority and clears the timer. At night, a new card event after removal starts a timed brighter state; holding the card must not refresh the deadline. When time expires, return to the basic state. Show the current state and timer status.

If onboard RGB does not support brightness control, use different colors or screen text to represent the two simulated states.

| Parameter | Status | Guidance |
| --- | --- | --- |
| Day/night thresholds | To be measured | Use two thresholds to reduce switching near the boundary |
| Temporary state duration | Classroom-set | Use a timer state rather than a long blocking wait |
| RGB state mapping | To be confirmed | Use color or screen labels if dimming is unavailable |

See [Case 12 programming blocks](./index.mdx#case-12-code) for the block functions used in this project.

### Programming steps

1. Initialize day/night, lighting, card-ready, and boost-deadline variables. Choose separate day and night thresholds from local light readings.
2. In daylight turn lighting off and clear the timer; at night use base lighting. On a new card, set the deadline to current time plus boost duration and lock card-ready until removal. Restore base lighting when the deadline expires.

## Results and Tests

Check the following behavior: Check off in bright light, low in darkness, high on a new card, no refresh while held, timeout to low, and immediate off when bright again.

## Project Demonstration

Demonstrate daylight off, nighttime basic lighting, card-triggered brighter lighting, and timeout recovery. Explain that RGB colors or screen labels simulate lighting levels; they do not measure energy use.

## Reflection and Sharing

1. How did you choose the day/night threshold and handle readings near it?
2. How does the program distinguish a new card event from a card held in place?
3. What confirms that the timer and lighting state reset correctly?
4. What assumptions are required for an energy comparison?

## Extension Challenge

Compare high-state runtime against constant high lighting and estimate energy savings using assumed power, not measured consumption.

## FAQ

### Why does scanning a card not change the state?

Test the RFID sensor and card independently, then check whether the program reads the card event. Confirm removal and re-presentation behavior with the actual module.

### Why does the state switch repeatedly as light changes?

Increase the gap between the day and night thresholds or add a stability interval, then repeat the boundary test.
