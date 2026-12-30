---
title: Quiet Headphone Station
sidebar_label: "Case 02: Quiet Headphone Station"
sidebar_position: 3
---

# Case 02: Quiet Headphone Station

## Project Introduction

Build a headphone-shaped quiet station. Its onboard microphone observes relative sound levels, and the screen shows a reminder to speak softly or choose a quieter activity when the reading exceeds a threshold. The brick headphones are a model; they do not play audio or actively cancel noise.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-case02-001.png" width="600"/>



## Learning Objectives

In this project, you will:

1. Read relative sound levels and compare different environments.
2. Use conditional logic to classify readings into different states.

## Materials and Preparation

| Item | Image | Quantity | Purpose |
| --- | --- | ---: | --- |
| Nezha ESP32 controller | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-101.png" alt="Nezha ESP32 controller" width="100"/> | 1 | Run the program, read data and display results |
| Building blocks | — | As needed | Build the model |

Also prepare a computer and a USB data cable for programming and downloading.

**This project uses the MicroBlocks visual programming platform to create and run its program by dragging blocks. [Open the temporary platform](https://www.smartiot.space/microblocks).**

<!-- Image placeholder: preparation / kit and main modules -->
<!-- Suggested filename: ./images/urban-sound-observer-materials.png -->

## Build the Model

Follow the building instructions to construct the headphone-shaped station and controller mount.

Check the following as you build:

- Secure the headphone-shaped structure and controller; leave the microphone openings and screen unobstructed.
- Place the model on a stable surface to avoid interference from rubbing against the table.
- If using audible reminders, start at a low volume and keep the speaker away from the microphone.

<!-- Image placeholder: building steps; insert images for Step 1, Step 2, and so on -->
<!-- Suggested filename: ./images/urban-sound-observer-build-01.png and so on -->

<embed src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/files/nezha-esp32-climate-action-kit-case02-urban-noise-monitor.pdf" type="application/pdf" width="100%" height="600px" />



## Hardware Connections

Turn off the power, then connect the modules as shown below:

| Module | Connection | Function |
| --- | --- | --- |
| Onboard microphone | Onboard; no external connection required | Sound level input |
| Onboard screen | Onboard; no external connection required | Display readings and status |
| Onboard RGB LEDs or speaker | Onboard; block support to be confirmed | Optional status feedback |

Onboard functions require no external wiring. For external modules, confirm compatible ports against the final program; for IIC modules, also check the bus addresses. Align connectors correctly, and do not connect or disconnect modules while the device is powered on.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-hardware-connections-case02.png" width="600"/>

## Program Design

Quiet Headphone Station UBP file [Download](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/files/nezha-esp32-climate-action-kit-case02.ubp)

Read and display relative sound strength; show a reminder when it exceeds the threshold.

See [Case 02 programming blocks](./index.mdx#case-02-code); detailed steps follow below.

![](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/i18n/en/docusaurus-plugin-content-docs/current/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-en-case02-003.png)

## Project Demonstration

When the program runs, the Quiet Headphone Station can demonstrate the following results:

- The screen shows a relative sound reading and a normal or reminder status.
- Changing the distance to the same sound source produces readings that students can compare.
- When the room becomes quiet again, the reminder clears without the device triggering itself.

<!-- Image placeholder: project in operation or animated demonstration -->
<!-- Suggested filename: ./images/urban-sound-observer-demo.gif -->

## Detailed Program Design

See [Case 02 programming blocks](./index.mdx#case-02-code) for the block functions used in this project.

Plan the program in two parts: setup steps that run once at startup, and a main loop that repeats while the model is running.

### 1. Set Up at Startup

<!-- Image placeholder: startup initialization program screenshot -->
<!-- Suggested filename: ./images/urban-sound-observer-program-init.png -->

Before writing the program, take readings in quiet and normal-conversation conditions. Choose a threshold that separates the two sets of readings.

At startup, the program performs the following actions:

1. Set the sound threshold using your test results.
2. Set the initial values of variables and states, and prepare the screen for a new run.
3. Show each data label and the starting status in a fixed place on the screen.

Suggested controller screen layout:

| Screen row | Display content |
| ---: | --- |
| Row 1 | Sound value |
| Row 2 | relative sound reading |
| Row 3 | Operating status |
| Row 4 | Normal / Please speak softly |

### 2. Read, Decide, and Respond

<!-- Image placeholder: main sensing and control loop screenshot -->
<!-- Suggested filename: ./images/urban-sound-observer-program-main.png -->

Repeat the following tasks in the `forever` loop:

#### Repeated Decisions

- Read the sound value; enter the reminder state if it exceeds the threshold, otherwise enter the normal state.

#### Status Feedback

- Display the reading and status; prioritize icons or lights for feedback.

### 3. Key Parameters

| Parameter | Example value | Meaning | Adjustment guidance |
| --- | ---: | --- | --- |
| Sound threshold | Set for the activity | Relative sound readings vary with the environment, distance, and installation | Measure before choosing a threshold |
| Reminder interval | Set for the activity | Add a cooldown for audible reminders to reduce self-triggering | Adjust based on classroom results |

### Programming steps

1. Create sound-reading and threshold variables. Observe readings in a quiet room and during conversation to choose a threshold.
2. Repeatedly read and display the relative sound value; show a quiet reminder above the threshold and normal status otherwise. If using a sound alert, limit its frequency to avoid triggering the microphone again.

## Test and Troubleshoot

After completing the program, test it in the following order:

1. **Startup check**: Connect the device and run the program. Check that the initial state and screen labels are correct.
2. **Stay quiet, then talk normally**: Readings change, and the status changes accordingly when the threshold is appropriate.
3. **Change the distance to the sound source**: Record how distance affects readings.
4. **Make a continuous sound, then return to quiet**: The reminder clears without repeatedly triggering itself.
5. **Retest and record**: Change one condition, repeat the test, and record the inputs, outputs, and results.

If the device stays in the reminder state, measure background sound again and adjust the threshold; check whether the reminder sound is causing feedback.

If tapping the table produces abnormal readings, isolate the model from the vibration source and test with normal conversation instead.

## Teaching Notes

Use the following material for classroom discussion and extension activities.

## Detailed Learning Objectives

**Threshold:** a chosen value that separates two states, such as normal sound and a reminder to speak softly.

After completing this project, students will be able to:

1. Read relative sound levels and compare different environments.
2. Use conditional logic to classify readings into different states.
3. Select an appropriate reminder method and assess its impact on the surroundings.
4. Use test results to improve the design through a cycle of designing, programming, testing, and improving.

## Lesson Starter

Ask students to recall how sounds differ between a library and a playground. Which settings need quiet? Could a headphone-shaped station help people notice when it is time to speak softly? Discuss reminder methods first, then use measurements to determine a threshold.

In this lesson, we will act as urban environment designers, build the Quiet Headphone Station, and test our design through real observations.

**Project connection:** Use the same read–compare–display pattern from [Case 01](./nezha-climate-action-kit-case01.md). As an extension, adapt the upload pattern in the [plant IoT dashboard](./nezha-climate-action-kit-case04.md) to send sound readings.

## Explore and Discuss

Before building, discuss the following questions in groups:

1. Will the same sound produce identical readings at near and far distances?
2. Which factors affect the relative sound reading?
3. Could the microphone detect the speaker's own reminder sound?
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

### Challenge 1: Wait for Sound to Stay Above the Threshold

Display a reminder only after sound remains above the threshold for a period of time. Compare the number of false triggers caused by short sounds before and after this change.

### Challenge 2: Count Reminders

Create a reminder counter and increment it once each time the device changes from normal to reminder status. Discuss what the count can and cannot indicate.

### Challenge 3: Show Sound Levels with Colors

Define several sound levels and indicate them with different colors or icons. Specify each level's range and test the boundaries.

### Challenge 4: Compare Sound Source Distances

Keep the way sound is produced similar while changing the distance to the microphone. Compare readings and discuss how background sound affects results.

### Challenge 5: Improve the Reminder Method

Compare icons, lights, and audible reminders. Observe how effectively each method reminds users and how the device's own sound causes interference.

## Further Learning

### Where Does Sound Come From?

Vibrating objects can produce sound. The microphone converts sound changes into electrical signals, and the program reads sound level data provided by the extension library.

### Why Can the Sound Reading Change?

The onboard microphone provides relative sound readings for comparison and threshold prompts.

### What Is Feedback Interference?

The microphone may detect the device's own reminder sound. Using icons or lights, or adding intervals between audible reminders, can reduce continuous triggering.

## FAQ

### What Should I Do If the Sound Reading Is Always High or the Reminder Keeps Triggering?

Move the device away from continuous sound sources such as speakers or fans, then check the reading again. If an audible reminder is used, switch to a screen or light indicator, or add an interval between reminder sounds.

### Is It Normal for a Reading to Be Above Zero in a Quiet Place?

Yes. Ambient background noise and the sensor itself both produce readings. Record the value in a quiet environment first, then use it to set the reminder threshold.
