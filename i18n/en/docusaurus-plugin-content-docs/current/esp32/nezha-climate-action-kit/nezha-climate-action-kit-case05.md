---
title: Automatic Cooling Fan
sidebar_label: "Case 05: Automatic Cooling Fan"
sidebar_position: 6
---

# Case 05: Automatic Cooling Fan

## Project Introduction

Measure temperature with a temperature and humidity sensor and start a fan when the set condition is met.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-case05-001.png" width="600"/>

## Learning Objectives

In this project, you will:

1. Read temperature data and distinguish the roles of temperature and humidity.
2. Use conditional branches to switch the fan on and off.

## Materials and Preparation

| Item | Image | Quantity | Purpose |
| --- | --- | ---: | --- |
| Nezha ESP32 controller | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-101.png" alt="Nezha ESP32 controller" width="100"/> | 1 | Run the program, read data and display results |
| Temperature and humidity sensor | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/images/05004_01.png" alt="Temperature and humidity sensor" width="100"/> | 1 | Measure temperature and humidity |
| Fan module | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/images/05014_01.png" alt="Fan module" width="100"/> | 1 | Simulate airflow |
| RJ11 cables | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-104.gif" alt="RJ11 cable connection" width="100"/> | As needed | Connect external modules (image shows connection) |
| Building blocks | — | As needed | Build the model |

Also prepare a computer and a USB data cable for programming and downloading.

**This project uses the MicroBlocks visual programming platform to create and run its program by dragging blocks. [Open the temporary platform](https://www.smartiot.space/microblocks).**

<!-- Image placeholder: preparation / kit and main modules -->
<!-- Suggested filename: ./images/automatic-cooling-fan-materials.png -->

## Build the Model

Follow the building instructions to construct the base, controller mount, and functional structures of the Automatic Cooling Fan.

Check the following as you build:

- Secure the fan and keep blocks, cables, and fingers out of the blade rotation area.
- Place the temperature and humidity sensor in a ventilated position, away from local heat sources such as the controller and motors.
- Connect modules with the power off, organize the cables, then turn on the power.

<!-- Image placeholder: building steps; insert images for Step 1, Step 2, and so on -->
<!-- Suggested filename: ./images/automatic-cooling-fan-build-01.png and so on -->
<embed src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/files/nezha-esp32-climate-action-kit-case05-automatic-cooling-fan.pdf" type="application/pdf" width="100%" height="600px" />

## Hardware Connections

Turn off the power, then connect the modules as shown below:

| Module | Connection | Function |
| --- | --- | --- |
| Temperature and humidity sensor | Select a compatible connection for the module type; port to be confirmed | Read temperature and optionally humidity |
| Fan module | Connect to a compatible output according to the module specifications; port to be confirmed | Switch the fan on and off |

Onboard functions require no external wiring. For external modules, confirm compatible ports against the final program; for IIC modules, also check the bus addresses. Align connectors correctly, and do not connect or disconnect modules while the device is powered on.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-hardware-connections-case05.png" width="600"/>

## Program Design

Automatic Cooling Fan UBP file [Download](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/files/nezha-esp32-climate-action-kit-case05.ubp)

Read temperature and use separate start and stop thresholds to control the fan. Stop the fan and show a message if reading fails.

See [Case 05 programming blocks](./index.mdx#case-05-code); detailed steps follow below.

![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-en-case05-003.png)

## Project Demonstration

When the program runs, the Automatic Cooling Fan can demonstrate the following results:

- The fan stays off when the temperature is at or below the threshold.
- The fan starts when the temperature rises above the threshold, and the screen shows the matching status.
- Students can compare switching behavior with different thresholds and stop the fan after the demonstration.

![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-case05-004.gif)

<!-- Image placeholder: project in operation or animated demonstration -->
<!-- Suggested filename: ./images/automatic-cooling-fan-demo.gif -->

## Detailed Program Design

See [Case 05 programming blocks](./index.mdx#case-05-code) for the block functions used in this project.

Plan the program in two parts: setup steps that run once at startup, and a main loop that repeats while the model is running.

### 1. Set Up at Startup

<!-- Image placeholder: startup initialization program screenshot -->
<!-- Suggested filename: ./images/automatic-cooling-fan-program-init.png -->

At startup, the program performs the following actions:

1. Initialize the sensor, set the fan to stopped, and set the temperature threshold.
2. Set the initial values of variables and states, and prepare the screen for a new run.
3. Show each data label and the starting status in a fixed place on the screen.

Suggested controller screen layout:

| Screen row | Display content |
| ---: | --- |
| Row 1 | Temperature |
| Row 2 | Ambient temperature |
| Row 3 | Operating status |
| Row 4 | Fan on / off |

### 2. Read, Decide, and Respond

<!-- Image placeholder: main sensing and control loop screenshot -->
<!-- Suggested filename: ./images/automatic-cooling-fan-program-main.png -->

Repeat the following tasks in the `forever` loop:

#### Read and Decide

- Read temperature; start at the upper threshold, stop at the lower threshold and retain the previous state between them.

#### Display Status

- Display temperature and fan status; if reading fails, stop the fan and show a check prompt.

### 3. Key Parameters

| Parameter | Example value | Meaning | Adjustment guidance |
| --- | ---: | --- | --- |
| Temperature threshold | Set for the activity | Temporarily change the threshold to test branches without heating the device | Choose a value that is easy to test at room temperature |
| Sampling interval | Set for the activity | Confirm using the module documentation | Do not sample faster than the sensor's supported update rate |
| Fan output value | Set for the activity | Direction, speed range, and connection depend on the actual program | Set according to module support |

Leave clearance around the fan blades and keep fingers, hair, and cables away from the rotation area. Test on/off behavior by changing the threshold; there is no need to heat the device.

### Programming steps

1. Create temperature, fan state, start threshold, and lower stop threshold variables; stop the fan at startup.
2. Start the fan at the upper threshold, stop it at the lower threshold, and retain its previous state between them. Display the reading and state; stop the fan and show a connection prompt if reading fails.

## Test and Troubleshoot

After completing the program, test it in the following order:

1. **Startup check**: Connect the device and run the program. Check that the initial state and screen labels are correct.
2. **Set the threshold above the current room temperature**: The fan stops.
3. **Set the threshold below the current room temperature**: The fan starts, and the displayed status matches the output.
4. **Restore the intended threshold and observe**: Record switching behavior and stop the fan when testing ends.
5. **Retest and record**: Change one condition, repeat the test, and record inputs, outputs, and results; stop the actuators when finished.

If the fan does not rotate, check the power supply, connection, and module type, and confirm that the output block matches the hardware.

If the fan repeatedly switches on and off, increase the decision interval or use separate on and off thresholds.

## Teaching Notes

Use the following material for classroom discussion and extension activities.

## Detailed Learning Objectives

**Automatic control:** a sensor measures a condition, the program checks a rule, and an output device such as a fan takes action.

After completing this project, students will be able to:

1. Read temperature data and distinguish the roles of temperature and humidity.
2. Use conditional branches to switch the fan on and off.
3. Adjust thresholds through testing and recognize the problem of frequent switching.
4. Use test results to improve the design through a cycle of designing, programming, testing, and improving.

## Lesson Starter

Begin with the example of forgetting to turn off a fan when leaving a room, and discuss how a device could operate according to environmental conditions. Ask students to describe the rules before converting them into a program. Fans usually improve thermal comfort by moving air; this does not necessarily mean they lower ambient temperature.

In this lesson, we will act as urban environment designers, build the Automatic Cooling Fan, and test our design through real observations.

**Project connection:** Use the threshold decisions practiced in [Case 02](./nezha-climate-action-kit-case02.md) to control a fan. Combine this fan with shading and card check-ins in [the Smart Low-Carbon Bus Stop](./nezha-climate-action-kit-case10.md).

## Explore and Discuss

Before building, discuss the following questions in groups:

1. What should the fan do when the temperature equals the threshold?
2. Why should the sensor not be placed directly against the controller or motor?
3. What happens when the temperature fluctuates around the threshold?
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

### Challenge 1: Add Hysteresis Control

Set a temperature for switching on and a lower temperature for switching off. Between these two values, keep the current fan state. Compare this with using one threshold: does the fan switch less often near the boundary?

### Challenge 2: Display Humidity

Read humidity and add it to the screen. Keep the existing fan control rules and first verify that the new data display is correct.

### Challenge 3: Track Running Time

Record when the fan starts and stops, and accumulate its running time. Compare operation under different thresholds.

### Challenge 4: Compare Sensor Positions

Keep environmental conditions similar and change the sensor's position relative to the controller and fan. Discuss how local heat sources and airflow affect readings.

### Challenge 5: Add a Manual Stop

Add an available button or other input to stop the fan. Define the priority of manual stopping relative to automatic control and verify how operation resumes.

## Further Learning

### Does a Fan Always Lower Room Temperature?

A fan mainly promotes air movement. It usually makes people feel cooler by improving heat loss from the body, but does not necessarily lower indoor air temperature.

### What Is a Conditional Decision?

A conditional decision selects an action based on input. For example, start the fan when temperature exceeds a threshold and stop it otherwise. Also test what happens when the temperature equals the threshold.

### What Is Hysteresis Control?

Using different on and off thresholds reduces repeated switching near a boundary. For example, start at a higher temperature and stop at a lower one; verify the specific thresholds in the classroom environment.

## FAQ

### What Should I Do If the Fan Does Not Turn?

Disconnect power first, then check that the fan module, wires, and output connection are secure. Confirm that the output connection in the program matches the physical connection. Reconnect power and test the fan separately with a simple start-and-stop program.

### What Should I Do If the Fan Switches On and Off Repeatedly Near the Threshold?

Set different temperatures for starting and stopping the fan, such as a higher temperature for starting and a lower one for stopping. You can also increase the sampling interval to reduce repeated triggering from short-term variations.
