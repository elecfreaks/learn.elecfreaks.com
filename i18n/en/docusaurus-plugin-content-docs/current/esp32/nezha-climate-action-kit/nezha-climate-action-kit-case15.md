---
title: Urban Rainwater Harvesting Station
sidebar_label: "Case 15: Urban Rainwater Harvesting Station"
sidebar_position: 16
---

# Case 15: Urban Rainwater Harvesting Station

## Introduction

How can collected rainwater be allocated between non-drinking uses? This project uses water-level readings and RFID cards to simulate requests, then shows the allocation with a mechanical pointer. Suggested duration: 90–120 minutes.

:::note
The water-level reading and the program's virtual water budget are separate values. This project does not include a flow meter, pump, or real distribution mechanism, so it does not measure real volume or pump water.
:::

## Lesson Starter

Discuss how collected rainwater could be allocated between uses such as watering plants and cleaning roads. Have students define request rules for each water-level state and explain why the sensor reading and virtual budget must be kept separate.

## Explore and Discuss

1. Does a sensor reading directly represent the volume in a tank?
2. Which requests should be allowed at low, normal, sufficient, and high levels?
3. How can the program distinguish one card presentation from a card held in place?
4. What should happen when the virtual budget is insufficient?

## Learning Objectives

1. Evaluate water-use requests using water-level states and card types.
2. Manage a virtual budget and request count without duplicate deductions.
3. Explain the difference between simulated allocation and actual water use.

## Materials

| Item | Quantity | Purpose |
| --- | ---: | --- |
| Climate Action Kit | 1 set | Build the rainwater station model |
| Nezha For ESP32 Board | 1 | Read water level and cards, run logic, and display results |
| Water-level sensor | 1 | Read relative water-level changes |
| RFID sensor and different cards | 1 set | Simulate water-use requests |
| Nezha ESP32 motor | 1; port to be checked | Drive the allocation pointer |
| Container and water | Supplied by teacher | Use only if the sensor is rated for contact with water; isolate other electronics |
| Building blocks, computer, and data cable | As needed | Build and program the model |

## Build the Model

Build a symbolic roof catchment, reservoir, water-level area, card request area and motor-driven pointer that returns after pointing to gardening or road cleaning. If using water, immerse only the sensor area allowed to contact water and keep other electronics dry.

## Hardware Connections

| Module | Connection | Purpose |
| --- | --- | --- |
| Onboard sensors, screen and RGB where used | Onboard | Input and feedback |
| External sensors and actuators listed above | Compatible interfaces, ports and bus addresses to be verified | Sensing and movement |

Disconnect power before wiring. Confirm the actual port, supply, library and safe motor range before testing.

## Software Setup

Follow the [Nezha For ESP32 Board setup](../nezha-for-esp32-board/index.md) for the current official MicroBlocks connection and library instructions. The exact blocks and project for this design still need verification.

## Programming

### Initialization and Program Logic

Initialize water-level state, virtual budget, request count, card state, and screen. Start the pointer at a verified safe position. Classify readings into low, normal, sufficient, and high states. Process a request only after a card is presented following removal. Check the virtual budget before approval; deny without decrementing if it is insufficient. After approval, update the budget and count, point to the selected task, and return to the safe position. Keep raw water-level readings separate from the budget.

The local library defines `water level sensor _ speed _ value (0-100)`, RFID detect/read blocks, and motor-angle control. Ports, valid ranges, and card behavior still require verification on the actual hardware. The `.ubl` files define blocks; they are not runnable case projects. See [Case 15 block and library references](./index.mdx#case-15-code).

| Parameter | Status | Guidance |
| --- | --- | --- |
| Water-level bands | To be measured | Calibrate for the sensor position and classroom container |
| Virtual budget | Teacher-defined | Store separately from the sensor reading |
| Request allowance | Teacher-defined | State the rule for each request type |
| Pointer angles | To be checked | Confirm travel, direction, and reset position |

## Results and Tests

Expected behavior, pending physical verification: Check low rejection, normal gardening only, both tasks at sufficient level, excessive-level warning, no repeat deduction while held and rejection when budget is insufficient.

## Project Demonstration

Demonstrate requests with different water-level states and cards, showing the approval decision, virtual budget, and pointer. Explain that the sensor value is not actual tank volume and the budget is a classroom simulation.

## Reflection and Sharing

1. Which conditions approve or deny a request?
2. How are the water-level reading and virtual budget different?
3. How did you prevent a held card from being counted more than once?
4. Which safety checks are required before using real water?

## Extension Challenge

With a fixed virtual budget, compare allocations to gardening and road cleaning and explain priorities.

## FAQ

### Why does the water-level reading differ from expectations?

Check sensor position, orientation, selected port, and its module instructions. Do not convert the reading to volume until that conversion is established.

### Why is the budget decremented repeatedly while a card is held?

Track card removal: process a presented card once, then allow another request only after the card is no longer detected.

:::note
Building instructions, wiring images, photos and a tested MicroBlocks project are pending. Verify interfaces, sensor values and motor travel on hardware before classroom use.
:::
