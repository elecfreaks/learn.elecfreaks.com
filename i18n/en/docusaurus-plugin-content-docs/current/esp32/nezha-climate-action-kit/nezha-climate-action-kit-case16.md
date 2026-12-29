---
slug: nezha-climate-action-kit-case12
title: Urban Climate Safety Station
sidebar_label: "Case 16: Urban Climate Safety Station"
sidebar_position: 17
---

# Case 16: Urban Climate Safety Station

## Project Introduction

Combine sensors, a fan and motors to model environmental monitoring, shading and flood warnings, with optional SmartIoT upload.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-case16-001.png" width="600"/>

## Learning Objectives

In this project, you will:

1. Map the relationships between multiple inputs, decision rules, and actuator outputs.
2. Set priorities for shared actuators to prevent conflicting commands.

## Materials and Preparation

| Item | Image | Quantity | Purpose |
| --- | --- | ---: | --- |
| Nezha ESP32 controller | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-101.png" alt="Nezha ESP32 controller" width="100"/> | 1 | Run the program, read data and display results |
| Temperature and humidity sensor | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/images/05004_01.png" alt="Temperature and humidity sensor" width="100"/> | 1 | Measure temperature and humidity |
| Water-level sensor | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/images/05023_01.png" alt="Water-level sensor" width="100"/> | 1 | Detect changes in water level |
| UV sensor | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/images/05021_01.png" alt="UV sensor" width="100"/> | 1 | Read relative UV values |
| Air pressure sensor | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/images/05022_01.png" alt="Air pressure sensor" width="100"/> | 1 | Measure air pressure |
| RFID sensor and compatible cards | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/images/05047_01.png" alt="RFID sensor" width="100"/> | 1 set | Identify RFID cards |
| Fan module | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/images/05014_01.png" alt="Fan module" width="100"/> | 1 | Simulate airflow |
| Planet X smart brick motor | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/building-blocks/microbit-space-science-kit/images/microbit-space-science-kit-introduction-05.png" alt="Planet X smart brick motor" width="100"/> | As required | Drive shade and warning mechanisms |
| RJ11 cables | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-104.gif" alt="RJ11 cable connection" width="100"/> | As needed | Connect external modules (image shows connection) |
| Building blocks | — | As needed | Build the model |

Also prepare a computer and a USB data cable for programming and downloading.

**This project uses the MicroBlocks visual programming platform to create and run its program by dragging blocks. [Open the temporary platform](https://www.smartiot.space/microblocks).**

For the water-level test, also prepare a shallow container, a little clean water and a dry mat; keep the controller, power supply and connectors away from water.

For optional data upload, prepare a compatible wireless network and a SmartIoT project.

Confirm whether the UV sensor is included in the kit and whether its interface and blocks are compatible.

Confirm motor count, available ports and power for the chosen design; demonstrate in stages if necessary.

<!-- Image placeholder: preparation / kit and main modules -->
<!-- Suggested filename: ./images/urban-climate-safety-station-materials.png -->

## Build the Model

Follow the building instructions to construct the base, controller mount, and functional structures of the Urban Climate Safety Station.

Check the following as you build:

- Build separate sensing, shading, and access / warning areas first, ensuring that mechanisms cannot collide.
- Isolate the water experiment container from the power supply, controller, and wiring.
- Create an actual port allocation table and check power requirements and bus addresses one by one.
- Test each submodule separately, then add them to the full model one at a time; retain a common way to stop the system.

<!-- Image placeholder: building steps; insert images for Step 1, Step 2, and so on -->
<!-- Suggested filename: ./images/urban-climate-safety-station-build-01.png and so on -->

**Note:** Due to missing components, only the core assembly is demonstrated for now. The full build instructions will be added soon.

<embed src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/files/nezha-esp32-climate-action-kit-case16-Urban-Climate-Safety-Station.pdf" type="application/pdf" width="100%" height="600px" />

## Hardware Connections

Turn off the power, then connect the modules as shown below:

| Module | Connection | Function |
| --- | --- | --- |
| UV sensor | Choose a compatible port | Relative UV monitoring |
| Onboard light and orientation sensors | Onboard; output fields to be confirmed | Light and tilt status |
| Temperature and humidity, water level, air pressure, and RFID | Assign compatible connections individually; verify bus addresses and power supply | Multiple input sources |
| Fan, shade, and warning mechanism | Connection count, loads, and motor control methods to be confirmed | Multiple outputs |
| Screen, speaker, and platform | Display layout, reminder timing, and upload fields to be configured | Local feedback and optional remote records |

Onboard functions require no external wiring. For external modules, confirm compatible ports against the final program; for IIC modules, also check the bus addresses. Align connectors correctly, and do not connect or disconnect modules while the device is powered on.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-hardware-connections-case16.png" width="600"/>

## Program Design

Urban Climate Safety Station UBP file [Download](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/files/nezha-esp32-climate-action-kit-case16.ubp)

Sample sensors and coordinate fan, shade and warning states. Give warnings priority when an actuator is shared; upload data when connected.

See [Case 16 programming blocks](./index.mdx#case-16-code); detailed steps follow below.

## Project Demonstration

When the program runs, the Urban Climate Safety Station can demonstrate the following results:

- Each tested subsystem responds to its own input with the expected screen status and action.
- The fan and shade respond together while the display keeps updating.
- During a warning, a shared gate follows the agreed priority instead of opening for an ordinary card request.
- Local decisions continue while offline, and new uploads resume after reconnection.
- After restart, counts and states follow the agreed design, without unintended continuous movement.

<!-- Image placeholder: project in operation or animated demonstration -->
<!-- Suggested filename: ./images/urban-climate-safety-station-demo.gif -->

## Detailed Program Design

See [Case 16 programming blocks](./index.mdx#case-16-code) for the block functions used in this project.

Plan the program in two parts: setup steps that run once at startup, and a main loop that repeats while the model is running.

### 1. Set Up at Startup

<!-- Image placeholder: startup initialization program screenshot -->
<!-- Suggested filename: ./images/urban-climate-safety-station-program-init.png -->

Before coding, make a table of each task's inputs, thresholds, states, outputs, and update interval. Agree on which task has priority if an output is shared.

At startup, the program performs the following actions:

1. Initialize the sensors, timers, counters, and starting states using the tested settings from earlier projects.
2. Set the initial values of variables and states, and prepare the screen for a new run.
3. Show each data label and the starting status in a fixed place on the screen.

Suggested controller screen layout:

| Screen row | Display content |
| ---: | --- |
| Row 1 | System status |
| Row 2 | Sensor readings and validity |
| Row 3 | Operating status |
| Row 4 | Warning / Access / Actuator status |

### 2. Read, Decide, and Respond

<!-- Image placeholder: main sensing and control loop screenshot -->
<!-- Suggested filename: ./images/urban-climate-safety-station-program-main.png -->

Repeat the following tasks in the `forever` loop:

#### Update Each State

- Track fan, shade, flooding, orientation, and card states separately, rather than letting tasks compete directly for the same actuator.

#### Apply the Priority Rules

- If warnings and card access share a gate, the suggested rule is to prioritize warnings and suspend access; if mechanisms are separate, define each one's meaning and movement range clearly.

#### Coordinate the Loop

- Use timing to update sampling, movement, and upload tasks; avoid long waits that block other decisions.

#### Handle Exceptions

- Check for failed readings and network disconnection. Apply the messages and output states agreed during design, and use the startup routine to restore the agreed states after a restart.

### 3. Key Parameters

| Parameter | Example value | Meaning | Adjustment guidance |
| --- | ---: | --- | --- |
| Temperature, illuminance, water-level, and orientation thresholds | Set for the activity | Use uncalibrated relative light readings; recalibrate after mechanical or mounting changes | Start from verified subprojects and measure again |
| Actuator priorities | Set for the activity | Define rules for the final model and program | Warnings take priority over ordinary interactions, as a suggested approach |
| Sampling, movement, and upload intervals | Set for the activity | Stay within module and platform support | Set separately |
| Motor targets and power configuration | Set for the activity | Do not specify fixed ports or angles before verification | Confirm using the actual complete system |

Verify available connections, bus addresses, and power capacity before adding modules gradually. Keep the water experiment area isolated from the controller and power supply, and check priorities for shared actuators.

### Programming steps

1. Initialize separate sensor, card, actuator-state, threshold, and timing variables. Stop the fan and set moving mechanisms to safe states at startup.
2. Sample each input on its own schedule and move actuators only when their targets change. Lock card processing until removal. If a warning and check-in share a gate, give the warning priority and suspend access. Continue local monitoring offline and stop the affected automatic action if its input fails.

## Test and Troubleshoot

After completing the program, test it in the following order:

1. **Startup check**: Connect the device and run the program. Check that the initial state and screen labels are correct.
2. **Trigger temperature, light, and card conditions individually**: Each subsystem runs independently, with states matching actions.
3. **Simulate intense light and high temperature together**: Both the shade and fan respond, and the screen continues updating.
4. **Scan a card during a warning**: Shared actuators follow the agreed priorities and are not overridden by ordinary events.
5. **Change the environment during uploads and briefly disconnect the network**: Local decisions continue, and the platform receives new data after recovery.
6. **Restart the model**: Counts and states behave as specified, with no unintended continuous mechanism movement.
7. **Retest and record**: Change one condition, repeat the test, and record inputs, outputs, and results; stop the actuators when finished.

If operation becomes unstable after adding modules, check bus addresses, library compatibility, port allocation, and power loads individually, then retest in batches.

If alarms cannot respond promptly during movement, reduce long blocking waits and divide actions into states and timed steps.

If one motor moves back and forth, check whether several subtasks control it simultaneously; coordinate the output and define priorities.

## Teaching Notes

Use the following material for classroom discussion and extension activities.

## Detailed Learning Objectives

**Priority:** a rule for deciding which task takes control when two tasks request different actions from the same device.

After completing this project, students will be able to:

1. Map the relationships between multiple inputs, decision rules, and actuator outputs.
2. Set priorities for shared actuators to prevent conflicting commands.
3. Coordinate multiple tasks using states and timing.
4. Create a combined test plan and explain system performance using records.
5. Use test results to improve the design through a cycle of designing, programming, testing, and improving.

## Lesson Starter

Ask each group to act as an urban facilities design team. One station may face high temperatures, intense light, flooding, and card requests simultaneously. List the required tasks, discuss their priorities, and draw an input–rule–output table for the design.

In this lesson, we will act as urban environment designers, build the Urban Climate Safety Station, and test our design through real observations.

**Project connection:** Build on [the Smart Low-Carbon Bus Stop](./nezha-climate-action-kit-case10.md), then add [flood warnings](./nezha-climate-action-kit-case08.md), [tilt warnings](./nezha-climate-action-kit-case03.md), and [weather records](./nezha-climate-action-kit-case09.md) in stages. Use only hardware combinations that you have checked.

## Explore and Discuss

Before building, discuss the following questions in groups:

1. If a flood warning and a card-triggered gate-opening request occur together, which has priority?
2. Can other sensors still update promptly while one action waits for several seconds?
3. Can all modules be connected simultaneously and powered reliably by the current supply?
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

### Challenge 1: Record State Change Times

Record when warning, fan, shade, and access states change. Use the log to explain the order in which the system responds to input changes.

### Challenge 2: Design a Combined Test Checklist

List tests for one input at a time, several inputs together, recovery, and faults. Write the expected output for each, then verify them one by one.

### Challenge 3: Add Error Recovery

Design separate responses for reading failures, network disconnection, and restart. Test whether recovery obtains valid readings again and restores the correct state.

### Challenge 4: Optimize Task Update Intervals

Adjust sampling, display, and upload intervals separately. Compare response speed and check whether any task blocks others.

### Challenge 5: Test Another Group's Design

Exchange projects and test checklists between groups and evaluate them using the same criteria. Record functional, connection, and power limitations, and suggest improvements.

## Further Learning

### Why Are Task Priorities Needed?

Several tasks may request control of the same mechanism simultaneously. Defining priorities before coordinating outputs prevents a card action from overriding a warning or a motor from repeatedly receiving opposing commands.

### What Are States and Timing?

A state records what the system is currently doing, while timing determines when to take the next step. Breaking long actions into state changes reduces the impact of waiting on other sampling and reminder tasks.

### Why Test System Integration Gradually?

As module count increases, there may be too few connections, bus address conflicts, unstable power, or blocking code. Testing individual modules first and combining them gradually helps locate problems.

## FAQ

### What Should I Do If a Module Stops Working After Integration?

Disconnect the other modules and use a separate test program to confirm that the module, wires, and connection work. Reconnect modules one at a time, checking for shared connections, bus address conflicts, and sufficient power.

### What Should I Do If Actions Conflict When Several Functions Trigger at Once?

Set one output point for each actuator in the program and define priorities. For example, a warning state should take priority over ordinary interaction. Test individual conditions, combined conditions, and recovery conditions in turn.
