---
title: Urban Light Monitor
sidebar_label: "Case 01: Urban Light Monitor"
sidebar_position: 2
---

# Case 01: Urban Light Monitor

## Project Introduction

Use the onboard light sensor to compare light at different locations and display relative readings.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-case01-001.png" width="600"/>

## Learning Objectives

In this project, you will:

1. Read light data and understand how readings change with environmental brightness.
2. Store data in variables and display labeled measurement results on screen.

## Materials and Preparation

| Item | Image | Quantity | Purpose |
| --- | --- | ---: | --- |
| Nezha ESP32 controller | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-101.png" alt="Nezha ESP32 controller" width="100"/> | 1 | Run the program, read data and display results |
| Building blocks | — | As needed | Build the model |

Also prepare a computer and a USB data cable for programming and downloading.

**This project uses the MicroBlocks visual programming platform to create and run its program by dragging blocks. [Open the temporary platform](https://www.smartiot.space/microblocks).**

<!-- Image placeholder: preparation / kit and main modules -->
<!-- Suggested filename: ./images/urban-light-observer-materials.png -->

## Build the Model

Follow the building instructions to construct the base, controller mount, and functional structures of the Urban Light Monitor.

Check the following as you build:

- Build a stable observation platform with the light sensor facing the environment being measured.
- Leave space around the sensor so that blocks and cables do not obstruct it.
- Use the same height and orientation for every measurement.

<embed src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/files/nezha-esp32-climate-action-kit-case01-Urban-Light-Monitor.pdf" type="application/pdf" width="100%" height="600px" />


## Hardware Connections

Turn off the power, then connect the modules as shown below:

| Module | Connection | Function |
| --- | --- | --- |
| Onboard light sensor | Onboard; no external connection required | Ambient light input |
| Onboard screen | Onboard; no external connection required | Display light readings |

Onboard functions require no external wiring. For external modules, confirm compatible ports against the final program; for IIC modules, also check the bus addresses. Align connectors correctly, and do not connect or disconnect modules while the device is powered on.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-hardware-connections-case01.png" width="600"/>

## Program Design

Initialize the display, then repeatedly read and show the onboard light value.

See [Case 01 programming blocks](./index.mdx#case-01-code); detailed steps follow below.

![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-en-case01-003.png)

Urban Light Monitor UBP File[DOWNLOAD](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/files/nezha-esp32-climate-action-kit-case01.ubp)

Drag the UBP file into MicroBlocks to load it.

## Project Demonstration

When the program runs, the Urban Light Monitor can demonstrate the following results:

- The screen updates as the light sensor is covered and uncovered.
- Measurements from the window, classroom center, and corridor can be compared using the recorded times and repeated readings.
- A return visit to the first location helps the group check whether conditions have changed.

<!-- Image placeholder: project in operation or animated demonstration -->
<!-- Suggested filename: ./images/urban-light-observer-demo.gif -->

![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-case01-001.gif)

## Detailed Program Design

See [Case 01 programming blocks](./index.mdx#case-01-code) for the block functions used in this project.



Plan the program in two parts: setup steps that run once at startup, and a main loop that repeats while the model is running.

### 1. Set Up at Startup

<!-- Image placeholder: startup initialization program screenshot -->
<!-- Suggested filename: ./images/urban-light-observer-program-init.png -->

At startup, the program performs the following actions:

1. Create a “light value” variable; display the project title and data labels.
2. Set the initial values of variables and states, and prepare the screen for a new run.
3. Show each data label and the starting status in a fixed place on the screen.

Suggested controller screen layout:

| Screen row | Display content |
| ---: | --- |
| Row 1 | Light reading |
| Row 2 | relative light reading |
| Row 3 | Operating status |
| Row 4 | Brightness level |

### 2. Read, Decide, and Respond

<!-- Image placeholder: main sensing and control loop screenshot -->
<!-- Suggested filename: ./images/urban-light-observer-program-main.png -->

Repeat the following tasks in the `forever` loop:

#### Repeated Sampling

- Read the onboard light sensor and store the result in the “light value” variable.

#### Display and Wait

- Update the value at a fixed position, wait an appropriate interval, and sample again; avoid repeatedly clearing the entire screen.

### 3. Key Parameters

| Parameter | Example value | Meaning | Adjustment guidance |
| --- | ---: | --- | --- |
| Sampling interval | Set for the activity | Used to observe changes; adjust to the available blocks | Start with 0.5–1 second in class |
| Number of measurements | Set for the activity | Keep height and orientation consistent | At least 3 measurements per location |

### Programming steps

1. Create a light-reading variable and initialize the display labels. In a loop, read the onboard light sensor once, save the value, and display it.
2. Wait 0.5–1 second between samples. Record at least three readings at each location; set any brightness categories from measurements taken in the actual environment.

## Test and Troubleshoot

After completing the program, test it in the following order:

1. **Startup check**: Connect the device and run the program. Check that the initial state and screen labels are correct.
2. **Gently cover the sensor, then uncover it**: Readings change with brightness, and the screen updates continuously.
3. **Measure near the window, in the classroom center, and in the corridor**: Record the location, time, and multiple readings, then compare differences.
4. **Return to the first location and measure again**: Check whether changes relate to environmental conditions.
5. **Retest and record**: Change one condition, repeat the test, and record the inputs, outputs, and results.

If readings change very little, check that blocks are not covering the sensor and try environments with a greater difference in brightness.

If the screen flickers or old digits remain, reduce the refresh rate; use a fixed display area or erase the previous value.

## Teaching Notes

Use the following material for classroom discussion and extension activities.

## Detailed Learning Objectives

Use relative light readings for comparison; calibration is required before reporting physical illuminance.

After completing this project, students will be able to:

1. Read light data and understand how readings change with environmental brightness.
2. Store data in variables and display labeled measurement results on screen.
3. Control measurement conditions, compare readings from multiple locations, and explain differences.
4. Use test results to improve the design through a cycle of designing, programming, testing, and improving.

## Lesson Starter

Light affects reading, activities, and plant growth. Ask students to observe the classroom, predict its brightest and darkest locations, and verify their predictions with the sensor. Remind them that perception and measurement may differ, and conclusions should be supported by repeated observations.

In this lesson, we will act as urban environment designers, build the Urban Light Monitor, and test our design through real observations.

**Project connection:** Use your light readings again in [Case 06: Smart Shade Station](./nezha-climate-action-kit-case06.md), where a sensor reading will control a moving shade.

## Explore and Discuss

Before building, discuss the following questions in groups:

1. Why should you avoid covering the sensor with your hand during measurement?
2. Will readings at the same location be identical in the morning and afternoon?
3. Can a single reading represent the light conditions of an entire location?
4. What conditions and results will you record to check whether your design works as expected?
5. What else would need to be tested before a design like this could be used outside the classroom?

## Reflection and Sharing

Ask each group to present its work and discuss the following questions:

1. What data did you record? Were the test conditions kept consistent?
2. What decision rules or data processing methods did this project use?
3. What structural or programming problems occurred during testing? How did you solve them?
4. Which test best demonstrates that the project performs its intended function?
5. What would you most like to improve next, and why?

## Extension Challenges

### Challenge 1: Compare Readings at Different Distances

Keep the light source brightness constant and change its distance from the sensor. Repeat measurements at each distance, record readings, and compare changes.

### Challenge 2: Add Brightness Levels

Define high, medium, and low light levels and display the corresponding status. Record data at the site before choosing classification thresholds.

### Challenge 3: Record Changes Throughout a Day

Record light readings at the same location at equal time intervals. Explain changes throughout the day in relation to weather and obstructions.

### Challenge 4: Compare Shading Materials

Use different materials to cover the same light source while keeping distance and orientation consistent. Compare how the materials affect light readings.

### Challenge 5: Create a School Light Map

Choose several locations around the school and record their positions, times, and light readings. Mark the results on a map and describe the measurement conditions.

## Further Learning

### Why Do Readings Differ Between Locations?

Light source position, obstructions, and sensor orientation all affect readings. When comparing locations, keep measurement height, orientation, and time as consistent as possible.

### How Does Estimated Illuminance Differ from Standard Illuminance?

Use relative light readings for comparison; calibration is required before reporting physical illuminance.

### Why Repeat Measurements?

A single measurement may be affected by people moving around or temporary obstructions. Repeating measurements and recording the range of variation provides a stronger basis for comparison.

## FAQ

### What Should I Do If the Light Reading Does Not Change?

Check that the controller is powered correctly. Test by covering the sensor with your hand or placing it near a steady light source. If the reading still does not change, confirm that the program reads the light-sensor data and download the program again.

### Why Do Readings Vary So Much Between Locations?

Sensor orientation, distance from the light source, and surrounding obstructions all affect readings. Keep measurement height, orientation, and time as consistent as possible when comparing locations.
