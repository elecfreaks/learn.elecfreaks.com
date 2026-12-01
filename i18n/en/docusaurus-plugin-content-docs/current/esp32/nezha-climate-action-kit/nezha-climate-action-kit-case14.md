---
title: Smart Green Building
sidebar_label: "Case 14: Smart Green Building"
sidebar_position: 15
---

# Case 14: Smart Green Building

## Introduction

Staged window and fan control. Suggested duration: 90–120 minutes. This independent model explores an urban climate problem through sensing and control.

## Learning Objectives

1. Relate sensor input to a state and an output.
2. Design and test thresholds, events and safe actuator behavior.
3. Record observations and explain the limits of the model.

## Materials

Climate Action Kit, Nezha For ESP32 Board, compatible cables, computer and data cable; 1 temperature/humidity sensor; 1 closed-loop motor; 1 fan module; onboard light sensor and screen.

## Build the Model

Build a house frame, pitched roof, linked window, fan mount and sensing area. One motor drives the window; the fan runs independently. Establish safe travel first.

## Hardware Connections

| Module | Connection | Purpose |
| --- | --- | --- |
| Onboard sensors, screen and RGB where used | Onboard | Input and feedback |
| External sensors and actuators listed above | Compatible interfaces, ports and bus addresses to be verified | Sensing and movement |

Disconnect power before wiring. Confirm the actual port, supply, library and safe motor range before testing.

## Software Setup

Follow the [Nezha For ESP32 Board setup](../nezha-for-esp32-board.md) for the current official MicroBlocks connection and library instructions. The exact blocks and project for this design still need verification.

## Programming

Keep the fan off at normal temperature. Open the window after a mild rise persists; start the fan if temperature continues to rise or crosses a second threshold. On cooling, use lower reset thresholds and hold times to stop the fan and close the window in stages. Display temperature, humidity and day/night; do not suppress needed ventilation at night. One sensor cannot measure indoor and outdoor temperatures simultaneously. Opening the window is a classroom simulation and does not guarantee cooling; the fan mainly circulates air.

These are design steps, not verified MicroBlocks code. Adjust thresholds and timing for the classroom; they are not product specifications.

## Results and Tests

Expected behavior, pending physical verification: Check low, middle and high ranges and staged reset, stability near thresholds, safe window travel and fan stop after recovery.

## Extension Challenge

Under the same conditions compare fan runtime and environmental readings for different strategies; estimate relative savings from assumptions.

:::note
Building instructions, wiring images, photos and a tested MicroBlocks project are pending. Verify interfaces, sensor values and motor travel on hardware before classroom use.
:::
