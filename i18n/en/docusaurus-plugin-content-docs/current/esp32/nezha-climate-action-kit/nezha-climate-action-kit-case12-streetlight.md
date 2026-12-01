---
title: Smart Energy-Saving Streetlight
sidebar_label: "Case 12: Smart Energy-Saving Streetlight"
sidebar_position: 13
---

# Case 12: Smart Energy-Saving Streetlight

## Introduction

Light and card events control simulated lighting. Suggested duration: 45–60 minutes. This independent model explores an urban climate problem through sensing and control.

## Learning Objectives

1. Relate sensor input to a state and an output.
2. Design and test thresholds, events and safe actuator behavior.
3. Record observations and explain the limits of the model.

## Materials

Climate Action Kit, Nezha For ESP32 Board, compatible cables, computer and data cable; 1 RFID sensor and compatible cards; onboard light sensor, RGB and screen.

## Build the Model

Build a road base, sidewalk, lamp frame, card area and controller station. The onboard RGB simulates the lamp; the brick lamp post has no electronic light.

## Hardware Connections

| Module | Connection | Purpose |
| --- | --- | --- |
| Onboard sensors, screen and RGB where used | Onboard | Input and feedback |
| External sensors and actuators listed above | Compatible interfaces, ports and bus addresses to be verified | Sensing and movement |

Disconnect power before wiring. Confirm the actual port, supply, library and safe motor range before testing.

## Software Setup

Follow the [Nezha For ESP32 Board setup](../nezha-for-esp32-board.md) for the current official MicroBlocks connection and library instructions. The exact blocks and project for this design still need verification.

## Programming

Read relative light and use two adjustable thresholds with hysteresis for day/night. Day takes priority: turn lighting off and clear the timer. At night use a low state; a new card event after removal starts high state and a deadline. Use non-blocking timing to return to low; a card left in place must not refresh the timer. If RGB brightness control is unavailable, distinguish low and high with colors or the screen. Display state and remaining time.

These are design steps, not verified MicroBlocks code. Adjust thresholds and timing for the classroom; they are not product specifications.

## Results and Tests

Expected behavior, pending physical verification: Check off in bright light, low in darkness, high on a new card, no refresh while held, timeout to low, and immediate off when bright again.

## Extension Challenge

Compare high-state runtime against constant high lighting and estimate energy savings using assumed power, not measured consumption.

:::note
Building instructions, wiring images, photos and a tested MicroBlocks project are pending. Verify interfaces, sensor values and motor travel on hardware before classroom use.
:::
