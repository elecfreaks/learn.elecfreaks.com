---
title: Urban Rainwater Harvesting Station
sidebar_label: "Case 15: Urban Rainwater Harvesting Station"
sidebar_position: 16
---

# Case 15: Urban Rainwater Harvesting Station

## Introduction

Use water-level readings and RFID cards to simulate requests for non-drinking water, with a pointer showing the allocation. Suggested duration: 90–120 minutes.

## Learning Objectives

In this project, you will:

1. Evaluate water-use requests using water-level states and card types.
2. Manage a virtual budget and request count without duplicate deductions.

## Materials

| Item | Image | Quantity | Purpose |
| --- | --- | ---: | --- |
| Nezha ESP32 controller | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-101.png" alt="Nezha ESP32 controller" width="100"/> | 1 | Run the program, read data and display results |
| Water-level sensor | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/images/05023_01.png" alt="Water-level sensor" width="100"/> | 1 | Detect changes in water level |
| RFID sensor and different compatible cards | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/images/05047_01.png" alt="RFID sensor" width="100"/> | 1 set | Identify RFID cards |
| Planet X smart brick motor | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/building-blocks/microbit-space-science-kit/images/microbit-space-science-kit-introduction-05.png" alt="Planet X smart brick motor" width="100"/> | 1 | Drive the model mechanism |
| RJ11 cables | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-104.gif" alt="RJ11 cable connection" width="100"/> | As needed | Connect external modules (image shows connection) |
| Building blocks | — | As needed | Build the model |

Also prepare a computer and a USB data cable for programming and downloading.

**This project uses the MicroBlocks visual programming platform to create and run its program by dragging blocks. [Open the temporary platform](https://www.smartiot.space/microblocks).**

For the water-level test, also prepare a shallow container, a little clean water and a dry mat; keep the controller, power supply and connectors away from water.

## Build the Model

Build a symbolic roof catchment, reservoir, water-level area, card request area and motor-driven pointer that returns after pointing to gardening or road cleaning. If using water, immerse only the sensor area allowed to contact water and keep other electronics dry.

## Hardware Connections

| Module | Connection | Purpose |
| --- | --- | --- |
| Onboard sensors, screen and RGB where used | Onboard | Input and feedback |
| External sensors and actuators listed above | Choose compatible interfaces and check ports and bus addresses | Sensing and movement |

Disconnect power before wiring. Confirm the actual port, supply, library and safe motor range before testing.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-hardware-connections-case15.png" width="600"/>

## Software Setup

Follow the [Nezha For ESP32 Board setup](../nezha-for-esp32-board/index.md) for the current official MicroBlocks connection and library instructions.

## Programming

Urban Rainwater Harvesting Station UBP file [Download](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/files/nezha-esp32-climate-action-kit-case15.ubp)

Read water level and RFID requests, apply the water-level and virtual-budget rules, then show the result with the pointer.

See [Case 15 programming blocks](./index.mdx#case-15-code); detailed steps follow below.

## Project Demonstration

Demonstrate requests with different water-level states and cards, showing the approval decision, virtual budget, and pointer. Explain how the virtual budget changes with each approved request.

## Detailed Program Design

### Initialization and Program Logic

Initialize water-level state, virtual budget, request count, card state, and screen. Start the pointer at a verified safe position. Classify readings into low, normal, sufficient, and high states. Process a request only after a card is presented following removal. Check the virtual budget before approval; deny without decrementing if it is insufficient. After approval, update the budget and count, point to the selected task, and return to the safe position. Keep raw water-level readings separate from the budget.

Use blocks to read the water level, detect and read RFID cards, and control the motor angle. Check the port, reading range, and card behavior with the actual hardware. See [Case 15 programming blocks](./index.mdx#case-15-code).

| Parameter | Status | Guidance |
| --- | --- | --- |
| Water-level bands | To be measured | Calibrate for the sensor position and classroom container |
| Virtual budget | Teacher-defined | Store separately from the sensor reading |
| Request allowance | Teacher-defined | State the rule for each request type |
| Pointer angles | To be checked | Confirm travel, direction, and reset position |

### Programming steps

1. Initialize water-level state, virtual budget, request count, and card-ready; place the pointer at a safe starting position and set level boundaries from sensor readings.
2. Process a newly presented registered card once and unlock after removal. Low water rejects requests; normal allows greening; sufficient allows both greening and road cleaning; high water displays a warning.
3. Check the budget before approval. Only an approved request deducts its virtual allocation, increments the count, and moves the pointer to the selected task and back.

## Results and Tests

Check the following behavior: Check low rejection, normal gardening only, both tasks at sufficient level, excessive-level warning, no repeat deduction while held and rejection when budget is insufficient.

## Teaching Notes

Use the following material for classroom discussion and extension activities.

## Detailed Learning Objectives

1. Evaluate water-use requests using water-level states and card types.
2. Manage a virtual budget and request count without duplicate deductions.
3. Explain the difference between simulated allocation and actual water use.

## Lesson Starter

Discuss how collected rainwater could be allocated between uses such as watering plants and cleaning roads. Have students define request rules for each water-level state and explain why the sensor reading and virtual budget must be kept separate.

## Explore and Discuss

1. Does a sensor reading directly represent the volume in a tank?
2. Which requests should be allowed at low, normal, sufficient, and high levels?
3. How can the program distinguish one card presentation from a card held in place?
4. What should happen when the virtual budget is insufficient?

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
