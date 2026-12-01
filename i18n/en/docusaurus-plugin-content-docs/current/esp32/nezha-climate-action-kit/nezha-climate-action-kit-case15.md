---
title: Urban Rainwater Harvesting Station
sidebar_label: "Case 15: Urban Rainwater Harvesting Station"
sidebar_position: 16
---

# Case 15: Urban Rainwater Harvesting Station

## Introduction

Water level and virtual allocation. Suggested duration: 90–120 minutes. This independent model explores an urban climate problem through sensing and control.

## Learning Objectives

1. Relate sensor input to a state and an output.
2. Design and test thresholds, events and safe actuator behavior.
3. Record observations and explain the limits of the model.

## Materials

Climate Action Kit, Nezha For ESP32 Board, compatible cables, computer and data cable; 1 water-level sensor; 1 RFID sensor and different cards; 1 closed-loop motor; onboard screen; classroom-supplied container and water.

## Build the Model

Build a symbolic roof catchment, reservoir, water-level area, card request area and motor-driven pointer that returns after pointing to gardening or road cleaning. If using water, immerse only the sensor area allowed to contact water and keep other electronics dry.

## Hardware Connections

| Module | Connection | Purpose |
| --- | --- | --- |
| Onboard sensors, screen and RGB where used | Onboard | Input and feedback |
| External sensors and actuators listed above | Compatible interfaces, ports and bus addresses to be verified | Sensing and movement |

Disconnect power before wiring. Confirm the actual port, supply, library and safe motor range before testing.

## Software Setup

Follow the [Nezha For ESP32 Board setup](../nezha-for-esp32-board.md) for the current official MicroBlocks connection and library instructions. The exact blocks and project for this design still need verification.

## Programming

Classify water level as low, normal, sufficient or excessive; warn of overflow at excessive level. Accept a new card only after removal: reject low-level requests, allow gardening only at normal level, and allow both tasks at sufficient level. Identify the task by card; reject insufficient virtual budget. On approval deduct the virtual budget, increment the count, point and return. Keep measured level separate from the virtual budget. Without a flow meter, pump or actual diverter, this model neither measures water volume nor pumps or switches real water.

These are design steps, not verified MicroBlocks code. Adjust thresholds and timing for the classroom; they are not product specifications.

## Results and Tests

Expected behavior, pending physical verification: Check low rejection, normal gardening only, both tasks at sufficient level, excessive-level warning, no repeat deduction while held and rejection when budget is insufficient.

## Extension Challenge

With a fixed virtual budget, compare allocations to gardening and road cleaning and explain priorities.

:::note
Building instructions, wiring images, photos and a tested MicroBlocks project are pending. Verify interfaces, sensor values and motor travel on hardware before classroom use.
:::
