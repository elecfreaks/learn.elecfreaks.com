---
title: UV Protection Station
sidebar_label: "Case 13: UV Protection Station"
sidebar_position: 14
---

# Case 13: UV Protection Station

## Introduction

Relative UV levels and a pointer. Suggested duration: 60–90 minutes. This independent model explores an urban climate problem through sensing and control.

## Learning Objectives

1. Relate sensor input to a state and an output.
2. Design and test thresholds, events and safe actuator behavior.
3. Record observations and explain the limits of the model.

## Materials

Climate Action Kit, Nezha For ESP32 Board, compatible cables, computer and data cable; 1 UV sensor; 1 closed-loop motor; onboard screen and optional RGB.

## Build the Model

Build a tower with a UV sensor on top, a dial and motor-driven pointer in the middle, and a controller display. Establish safe pointer travel first.

## Hardware Connections

| Module | Connection | Purpose |
| --- | --- | --- |
| Onboard sensors, screen and RGB where used | Onboard | Input and feedback |
| External sensors and actuators listed above | Compatible interfaces, ports and bus addresses to be verified | Sensing and movement |

Disconnect power before wiring. Confirm the actual port, supply, library and safe motor range before testing.

## Software Setup

Follow the [Nezha For ESP32 Board setup](../nezha-for-esp32-board.md) for the current official MicroBlocks connection and library instructions. The exact blocks and project for this design still need verification.

## Programming

Smooth successive UV readings, classify them into adjustable low, medium and high teaching bands, and map each band to a motor angle within safe limits. Display the same level and prompt above the teaching threshold. Add hysteresis or a stability period to reduce pointer jitter. Use standard UVI categories only if the sensor is confirmed to provide calibrated UV Index; otherwise use relative readings. Guidance is for classroom learning, not professional health or safety assessment.

These are design steps, not verified MicroBlocks code. Adjust thresholds and timing for the classroom; they are not product specifications.

## Results and Tests

Expected behavior, pending physical verification: Try low, medium and high inputs and check pointer/display agreement, stability around boundaries and safe motor limits.

## Extension Challenge

Compare relative readings in tree shade, building shade and direct sunlight; record conditions.

:::note
Building instructions, wiring images, photos and a tested MicroBlocks project are pending. Verify interfaces, sensor values and motor travel on hardware before classroom use.
:::
