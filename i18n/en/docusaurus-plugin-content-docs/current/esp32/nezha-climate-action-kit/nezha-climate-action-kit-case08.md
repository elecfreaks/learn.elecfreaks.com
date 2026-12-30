---
title: Flood Warning Gate
sidebar_label: "Case 08: Flood Warning Gate"
sidebar_position: 9
---

# Case 08: Flood Warning Gate

## Project Introduction

Use a water-level sensor to simulate road flooding; move a barrier and display a warning when the alert condition is met.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-case08-001.png" width="600"/>

## Learning Objectives

In this project, you will:

1. Observe how water level sensor readings relate to water contact.
2. Define normal and warning states and control the gate model.

## Materials and Preparation

| Item | Image | Quantity | Purpose |
| --- | --- | ---: | --- |
| Nezha ESP32 controller | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-101.png" alt="Nezha ESP32 controller" width="100"/> | 1 | Run the program, read data and display results |
| Water-level sensor | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/images/05023_01.png" alt="Water-level sensor" width="100"/> | 1 | Detect changes in water level |
| Planet X smart brick motor | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/building-blocks/microbit-space-science-kit/images/microbit-space-science-kit-introduction-05.png" alt="Planet X smart brick motor" width="100"/> | 1 | Drive the model mechanism |
| RJ11 cables | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-104.gif" alt="RJ11 cable connection" width="100"/> | As needed | Connect external modules (image shows connection) |
| Building blocks | — | As needed | Build the model |

Also prepare a computer and a USB data cable for programming and downloading.

**This project uses the MicroBlocks visual programming platform to create and run its program by dragging blocks. [Open the temporary platform](https://www.smartiot.space/microblocks).**

For the water-level test, also prepare a shallow container, a little clean water and a dry mat; keep the controller, power supply and connectors away from water.

<!-- Image placeholder: preparation / kit and main modules -->
<!-- Suggested filename: ./images/flood-warning-gate-materials.png -->

## Build the Model

Follow the building instructions to construct the base, controller mount, and functional structures of the Flood Warning Gate.

Check the following as you build:

- Secure the controller, power supply, and motor above the container or in a dry area away from it.
- Only let the sensing section approved for water contact touch water; do not immerse connectors or electronic components.
- Mark the normal and warning positions and check movement at low speed.

<!-- Image placeholder: building steps; insert images for Step 1, Step 2, and so on -->
<!-- Suggested filename: ./images/flood-warning-gate-build-01.png and so on -->

**Note:** Due to missing components, only the core assembly is demonstrated for now. The full build instructions will be added soon.

<embed src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/files/nezha-esp32-climate-action-kit-case08-flood-warning-gate.pdf" type="application/pdf" width="100%" height="600px" />

## Hardware Connections

Turn off the power, then connect the modules as shown below:

| Module | Connection | Function |
| --- | --- | --- |
| Water level sensor | Compatible sensor connection to be confirmed | Detect water contact conditions |
| Warning barrier motor | Motor connection and angle or limit method to be confirmed | Perform the warning movement |
| Onboard screen / optional speaker | Onboard | Indicate warning status |

Onboard functions require no external wiring. For external modules, confirm compatible ports against the final program; for IIC modules, also check the bus addresses. Align connectors correctly, and do not connect or disconnect modules while the device is powered on.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-hardware-connections-case08.png" width="600"/>

## Program Design

Flood Warning Gate UBP file [Download](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/files/nezha-esp32-climate-action-kit-case08.ubp)

Read water level and determine the warning state. Move the barrier when the state changes and show the result.

See [Case 08 programming blocks](./index.mdx#case-08-code); detailed steps follow below.

![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-en-case08-003.png)

## Project Demonstration

When the program runs, the Flood Warning Gate can demonstrate the following results:

- With the sensing section dry, the display shows normal status and the barrier stays in its reset position.
- When water contact produces a reading above the threshold, the barrier moves to its warning position and the model displays a warning.
- After the sensor is dried, students can check the agreed reset behavior, then switch off and clean up.

![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-case08-004.gif)

<!-- Image placeholder: project in operation or animated demonstration -->
<!-- Suggested filename: ./images/flood-warning-gate-demo.gif -->

## Detailed Program Design

See [Case 08 programming blocks](./index.mdx#case-08-code) for the block functions used in this project.

Plan the program in two parts: setup steps that run once at startup, and a main loop that repeats while the model is running.

### 1. Set Up at Startup

<!-- Image placeholder: startup initialization program screenshot -->
<!-- Suggested filename: ./images/flood-warning-gate-program-init.png -->

Before programming, record readings with the sensing section dry and with different amounts of permitted water contact. Use these results to choose the warning threshold.

At startup, the program performs the following actions:

1. Set the warning threshold and the calibrated normal and warning positions.
2. Set the initial values of variables and states, and prepare the screen for a new run.
3. Show each data label and the starting status in a fixed place on the screen.

Suggested controller screen layout:

| Screen row | Display content |
| ---: | --- |
| Row 1 | Water level value |
| Row 2 | Water level sensor reading |
| Row 3 | Operating status |
| Row 4 | Normal / Flood warning |

### 2. Read, Decide, and Respond

<!-- Image placeholder: main sensing and control loop screenshot -->
<!-- Suggested filename: ./images/flood-warning-gate-program-main.png -->

Repeat the following tasks in the `forever` loop:

#### Use the Test Threshold

- Use the threshold selected from the dry and wet tests. Keep it unchanged while checking the model's response.

#### Decide

- Read the water level value and enter the warning state when it exceeds the threshold.

#### Coordinate Responses

- Raise the warning barrier and show a reminder during a warning; reset according to classroom rules when conditions recover.

### 3. Key Parameters

| Parameter | Example value | Meaning | Adjustment guidance |
| --- | ---: | --- | --- |
| Water level threshold | Set for the activity | Do not assume a direct correspondence to centimeters | Determine from measured dry and wet readings |
| Warning / reset position | Set for the activity | Clearly distinguish its meaning from an access gate's states | Calibrate using the model |
| Audible reminder frequency | Set for the activity | Avoid continuous high-frequency reminders | Set according to classroom needs |

Only let the approved water-contact part of the sensor touch the water. Keep the controller, power supply, and wiring dry. The warning state should clearly mean no passage.

### Programming steps

1. Record dry and wet readings to choose the warning threshold and comparison direction. Initialize the warning state and the barrier's safe starting position.
2. Repeatedly read the sensor and choose normal or warning. Move the barrier only when the state changes, then stop the motor. Display the reading and state; separate entry and recovery thresholds can reduce repeated movement.

## Test and Troubleshoot

After completing the program, test it in the following order:

1. **Startup check**: Connect the device and run the program. Check that the initial state and screen labels are correct.
2. **Keep the sensing section dry**: The display shows normal status and the warning barrier stays in its reset position.
3. **Gradually increase the approved section's water contact area**: The barrier moves and a reminder appears when warning conditions are met.
4. **Dry and reposition the sensor**: Record reset behavior; switch off and clean up after testing.
5. **Retest and record**: Change one condition, repeat the test, and record inputs, outputs, and results; stop the actuators when finished.

If the warning remains with no water present, check for residual moisture, wiring issues, and threshold settings, then record a new dry reading.

If water conditions change without a response, check the sensing area, compatible connection, and reading method.

## Teaching Notes

Use the following material for classroom discussion and extension activities.

## Detailed Learning Objectives

**Warning state:** a condition in which the model signals that people should not pass. Make this meaning clear with labels and a screen message.

After completing this project, students will be able to:

1. Observe how water level sensor readings relate to water contact.
2. Define normal and warning states and control the gate model.
3. Design a safe testing process and recognize the model's limitations.
4. Use test results to improve the design through a cycle of designing, programming, testing, and improving.

## Lesson Starter

Present this scenario: a low-lying road in a school model has flooded. How can passersby be warned? Ask students to describe the warning device and what its states mean. Specify that in this project, a raised warning barrier means a warning, not that an access gate is open for passage.

In this lesson, we will act as urban environment designers, build the Flood Warning Gate, and test our design through real observations.

**Project connection:** Reuse the motor-state ideas from [Case 06](./nezha-climate-action-kit-case06.md). Compare this warning barrier with the access gate in [Case 07](./nezha-climate-action-kit-case07.md): label clearly what each position means.

## Explore and Discuss

Before building, discuss the following questions in groups:

1. Could different types of water give different readings at the same depth?
2. Does a raised barrier mean warning or permission to pass in this model?
3. Why should environmental safety still be checked after the water level drops?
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

### Challenge 1: Show Three Water Level States

Use measured readings to define normal, attention, and warning levels. Provide clear on-screen or light feedback for each level.

### Challenge 2: Decide When to Clear the Warning

Set a separate condition for clearing a warning, or require the water level to remain lower for a period. Test whether frequent switching still occurs near the boundary.

### Challenge 3: Track Warning Duration

Record when warnings begin and end, and accumulate warning duration. Compare different patterns of water level change.

### Challenge 4: Show Sensor Errors

Detect abnormal or invalid readings if the module supports this. Show a check prompt rather than interpreting a failed reading directly as no flooding.

### Challenge 5: Coordinate Sound and Light

Make warning icons, lights, and sounds represent the same state. Adjust reminder intervals so continuous prompts do not disrupt classroom observation.

## Further Learning

### What Does a Water Level Reading Represent?

A water level sensor returns data related to water contact. Readings vary with mounting position, water quality, and sensor construction.

### How Should a Warning Gate Convey Its State?

The model should clearly indicate no passage when flooding is detected. Whether the gate rises, lowers, opens, closes, or rotates depends on its structure; the word “raised” alone does not determine access status.

### Why Is This Unsuitable for Real Disaster Prevention?

The classroom model teaches sensing and response and has not undergone the reliability, waterproofing, and safety validation required for real use. Actual flooding risks should be managed by professional systems and personnel.

## FAQ

### What Should I Do If the Water-Level Reading Is Unstable?

Check that the sensor is firmly mounted and that the sensing area is free of water droplets, dirt, and poor connections. Keep the water surface relatively still before reading again, then recalibrate the warning threshold for the actual mounting position.

### What Should I Do If the Gate Does Not Reset After the Warning Is Cleared?

Check that the program includes a separate condition for clearing the warning, and confirm that the motor or servo reset command uses the same connection as the warning command. Test the motion without water first, then test it with the sensor.
