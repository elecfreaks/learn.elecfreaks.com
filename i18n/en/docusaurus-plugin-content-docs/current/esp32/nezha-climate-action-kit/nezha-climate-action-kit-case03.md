---
title: Offshore Wind Platform Tilt Monitor
sidebar_label: "Case 03: Offshore Wind Platform Tilt Monitor"
sidebar_position: 4
---

# Case 03: Offshore Wind Platform Tilt Monitor

## Project Introduction

Build an offshore wind power platform and simulate how waves might tilt it. Compare supported orientation data with a level reference and display a warning when the deviation exceeds a threshold. The turbine is a model: this project does not generate electricity or measure wind speed.

<!-- Image placeholder: finished Offshore Wind Platform Tilt Monitor model -->
<!-- Suggested filename: ./images/tilt-safety-weather-tower.png -->

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-case03-001.png" width="600"/>

## Learning Objectives

In this project, you will:

1. Observe the relationship between orientation readings and the controller's mounting direction.
2. Set a reference orientation and use angles or deviations for conditional decisions.

## Materials and Preparation

| Item | Image | Quantity | Purpose |
| --- | --- | ---: | --- |
| Nezha ESP32 controller | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-101.png" alt="Nezha ESP32 controller" width="100"/> | 1 | Run the program, read data and display results |
| Building blocks | — | As needed | Build the model |

Also prepare a computer and a USB data cable for programming and downloading.

**This project uses the MicroBlocks visual programming platform to create and run its program by dragging blocks. [Open the temporary platform](https://www.smartiot.space/microblocks).**

<!-- Image placeholder: preparation / kit and main modules -->
<!-- Suggested filename: ./images/tilt-safety-weather-tower-materials.png -->

## Build the Model

Follow the building instructions to construct the offshore wind power platform and controller mount.

Check the following as you build:

- Assemble and secure the platform, turbine model, and controller according to the guide.
- Mark the controller's front and axis directions so its mounting direction is not repeatedly changed during debugging.
- Support the model by hand during small-angle tests and leave space to prevent falls.

<!-- Image placeholder: building steps; insert images for Step 1, Step 2, and so on -->
<!-- Suggested filename: ./images/tilt-safety-weather-tower-build-01.png and so on -->

<embed src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/files/nezha-esp32-climate-action-kit-case03-tilt-alert-weather-tower.pdf" type="application/pdf" width="100%" height="600px" />


## Hardware Connections

Turn off the power, then connect the modules as shown below:

| Module | Connection | Function |
| --- | --- | --- |
| Onboard orientation sensor | Onboard; output fields depend on the extension library | Read orientation or tilt-related data |
| Onboard screen / optional speaker | Onboard; no external connection required | Display safety status / reminders |

Onboard functions require no external wiring. For external modules, confirm compatible ports against the final program; for IIC modules, also check the bus addresses. Align connectors correctly, and do not connect or disconnect modules while the device is powered on.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-hardware-connections-case03.png" width="600"/>

## Program Design

Offshore Wind Platform Tilt Monitor UBP file [Download](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/files/nezha-esp32-climate-action-kit-case03.ubp)

Record a stable upright reference, then warn when the current reading differs by more than the threshold. Available motion data depends on the firmware and blocks.

See [Case 03 programming blocks](./index.mdx#case-03-code); detailed steps follow below.

## Project Demonstration

When the program runs, the Offshore Wind Platform Tilt Monitor can demonstrate the following results:

- The platform shows a normal status at its reference position, with readings close to the saved reference.
- Tilting in the selected direction beyond the threshold produces a warning; returning upright clears it.
- Tests in another direction reveal which tilts the current program can detect.

<!-- Image placeholder: project in operation or animated demonstration -->
<!-- Suggested filename: ./images/tilt-safety-weather-tower-demo.gif -->

## Detailed Program Design

See [Case 03 programming blocks](./index.mdx#case-03-code) for the block functions used in this project.

Plan the program in two parts: setup steps that run once at startup, and a main loop that repeats while the model is running.

### 1. Set Up at Startup

<!-- Image placeholder: startup initialization program screenshot -->
<!-- Suggested filename: ./images/tilt-safety-weather-tower-program-init.png -->

At startup, the program performs the following actions:

1. Record the selected axis angle or reference value while the model is upright and still.
2. Set the initial values of variables and states, and prepare the screen for a new run.
3. Show each data label and the starting status in a fixed place on the screen.

Suggested controller screen layout:

| Screen row | Display content |
| ---: | --- |
| Row 1 | Tilt deviation |
| Row 2 | Deviation from the upright reference |
| Row 3 | Operating status |
| Row 4 | Stable / Tilt warning |

### 2. Read, Decide, and Respond

<!-- Image placeholder: main sensing and control loop screenshot -->
<!-- Suggested filename: ./images/tilt-safety-weather-tower-program-main.png -->

Repeat the following tasks in the `forever` loop:

#### Use the Saved Reference

- Keep the upright reference saved during startup. Do not replace it with the current tilted reading on each pass through the loop.

#### Calculate Deviation

- Read the current value and calculate the absolute difference from the reference.

#### Alarm Decision

- Issue a reminder when deviation exceeds the threshold and clear it upon returning to the safe range.

### 3. Key Parameters

| Parameter | Example value | Meaning | Adjustment guidance |
| --- | ---: | --- | --- |
| Detection axis | Set for the activity | First verify by tilting in each direction | Determined by the controller's mounting direction |
| Tilt threshold | Set for the activity | An angle-based method requires confirming that the block outputs an angle | Set through model and classroom testing |
| Reference orientation | Set for the activity | Reset after changing the controller's mounting position | Record while upright and still |

Support the model by hand during testing and tilt it slowly through small angles to prevent falls. Do not use the classroom model to assess the safety of real offshore installations.

### Programming steps

1. With the platform level and still, save a baseline from an available orientation output. Create variables for the current reading, deviation, and threshold.
2. Repeatedly calculate the absolute difference between the current reading and baseline. Display a tilt warning above the threshold and stable otherwise; reset the baseline if the controller is remounted.

## Test and Troubleshoot

After completing the program, test it in the following order:

1. **Startup check**: Connect the device and run the program. Check that the initial state and screen labels are correct.
2. **Place the model upright**: The display shows normal status, and readings remain close to the reference.
3. **Slowly tilt in the selected direction, then return upright**: A reminder appears above the threshold and clears when upright.
4. **Tilt in another direction**: Verify which directions the current method covers and record blind spots.
5. **Retest and record**: Change one condition, repeat the test, and record the inputs, outputs, and results.

If the alarm sounds while upright, record the reference again and check the controller mounting and axis selection.

If tilt in one direction does not trigger an alarm, check the detection axis; add a second-axis condition if all-direction detection is required.

## Teaching Notes

Use the following material for classroom discussion and extension activities.

## Detailed Learning Objectives

**Reference value:** a reading saved while the platform is level. Compare new readings with this starting value to detect a change.

After completing this project, students will be able to:

1. Observe the relationship between orientation readings and the controller's mounting direction.
2. Set a reference orientation and use angles or deviations for conditional decisions.
3. Evaluate structural stability and alarm sensitivity through testing.
4. Use test results to improve the design through a cycle of designing, programming, testing, and improving.

## Lesson Starter

Show the offshore wind platform and discuss how waves might affect its orientation. Can a sensor detect a departure from its reference position and display a warning?

In this lesson, we will act as urban environment designers, build the Offshore Wind Platform Tilt Monitor, and test our design through real observations.

**Project connection:** Extend the threshold decisions from [Case 02](./nezha-climate-action-kit-case02.md) by comparing a reading with an upright reference. Reuse the tilt warning in [the final safety station](./nezha-climate-action-kit-case16.md).

## Explore and Discuss

Before building, discuss the following questions in groups:

1. If the controller's mounting direction changes, which axis will correspond to the same tilt?
2. Why should the upright model's readings be recorded first?
3. Should slight shaking and sustained tilt use the same alarm response?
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

### Challenge 1: Require Sustained Tilt

Add a duration condition so that a reminder appears only after tilt persists for a period of time. Compare results for slight shaking and sustained tilt.

### Challenge 2: Compare Different Bases

Keep the turbine structure the same and change the width of the platform base. Support the model by hand during small-angle tests and compare structural stability.

### Challenge 3: Record Maximum Deviation

Use a variable to record the largest orientation deviation during a test. Reset and repeat measurements, then explain differences.

### Challenge 4: Compare Tilt in Two Directions

Slowly tilt in each of two directions and identify the corresponding orientation fields. Design reminder logic that recognizes both directions.

### Challenge 5: Design Graded Reminders

Use different reminders for slight and pronounced tilt. First establish the relationship between thresholds and model stability, then test.

## Further Learning

### How Do Angle and Angular Velocity Differ?

Angle describes orientation or the amount of tilt, while angular velocity describes how quickly an object rotates. An object held still at a tilt may have angular velocity close to zero, so angular velocity alone cannot identify static tilt.

### Why Is an Upright Reference Needed?

The controller's mounting direction affects orientation readings. Recording the upright value first and then comparing deviations helps distinguish mounting differences from actual tilt.

### What Affects Platform Stability?

Base width, center of gravity, and connection strength all affect stability. Change one structural condition at a time and use small-angle tests to compare improvements.

## FAQ

### What Should I Do If the Platform Reports a Tilt While Level?

Place the model on a level surface, keep it still, and record the upright reference value again. Also check that the controller is firmly mounted and that the program uses the orientation axis that matches its mounting direction.

### What Should I Do If Tilting Does Not Trigger an Alarm?

First display the orientation reading on screen to confirm that it changes as the model tilts. Then lower the threshold and test with a small tilt. Hold the model during testing to prevent it from falling.
