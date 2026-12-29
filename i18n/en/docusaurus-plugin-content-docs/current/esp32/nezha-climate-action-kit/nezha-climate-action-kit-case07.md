---
title: Low-Carbon Travel Check-In Station
sidebar_label: "Case 07: Low-Carbon Travel Check-In Station"
sidebar_position: 8
---

# Case 07: Low-Carbon Travel Check-In Station

## Project Introduction

Use RFID cards to simulate green-travel check-ins and display the travel type, count and simulated points.

<!-- Image placeholder: finished Low-Carbon Travel Check-In Station model -->
<!-- Suggested filename: ./images/low-carbon-travel-check-in.png -->

## Learning Objectives

In this project, you will:

1. Distinguish a card identifier from data written to the card.
2. Use conditional logic to identify valid cards and update a counter.

## Materials and Preparation

| Item | Image | Quantity | Purpose |
| --- | --- | ---: | --- |
| Nezha ESP32 controller | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-101.png" alt="Nezha ESP32 controller" width="100"/> | 1 | Run the program, read data and display results |
| RFID sensor and compatible cards | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/images/05047_01.png" alt="RFID sensor" width="100"/> | 1 set | Identify RFID cards |
| Planet X smart brick motor (optional) | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/building-blocks/microbit-space-science-kit/images/microbit-space-science-kit-introduction-05.png" alt="Planet X smart brick motor (optional)" width="100"/> | 1 | Optionally drive the gate |
| RJ11 cables | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-104.gif" alt="RJ11 cable connection" width="100"/> | As needed | Connect external modules (image shows connection) |
| Building blocks | — | As needed | Build the model |

Also prepare a computer and a USB data cable for programming and downloading.

**This project uses the MicroBlocks visual programming platform to create and run its program by dragging blocks. [Open the temporary platform](https://www.smartiot.space/microblocks).**

<!-- Image placeholder: preparation / kit and main modules -->
<!-- Suggested filename: ./images/low-carbon-travel-check-in-materials.png -->

## Build the Model

Follow the building instructions to construct the base, controller mount, and functional structures of the Low-Carbon Travel Check-In Station.

Check the following as you build:

- Secure the reader, mark the scanning area, and leave room to bring cards close to it.
- Build a lightweight gate arm and manually check its opening and closing travel.
- Prepare test cards and record the travel mode for each; do not use real school access cards for writing experiments.

<!-- Image placeholder: building steps; insert images for Step 1, Step 2, and so on -->
<!-- Suggested filename: ./images/low-carbon-travel-check-in-build-01.png and so on -->

## Hardware Connections

Turn off the power, then connect the modules as shown below:

| Module | Connection | Function |
| --- | --- | --- |
| RFID module | Connect as required by the module; bus and port to be confirmed | Read cards and optionally write data |
| Gate motor | Compatible motor connection to be confirmed; safe travel to be calibrated | Operate the access gate model |

Onboard functions require no external wiring. For external modules, confirm compatible ports against the final program; for IIC modules, also check the bus addresses. Align connectors correctly, and do not connect or disconnect modules while the device is powered on.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-hardware-connections-case07.png" width="600"/>

## Program Design

Low-Carbon Travel Check-In Station UBP file [Download](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/files/nezha-esp32-climate-action-kit-case07.ubp)

Read an RFID card and update the check-in count; require card removal before counting again. An optional gate moves within safe limits.

See [Case 07 programming blocks](./index.mdx#case-07-code); detailed steps follow below.

## Project Demonstration

When the program runs, the Low-Carbon Travel Check-In Station can demonstrate the following results:

- A recognized card increases the counter once and triggers one gate-opening sequence.
- Removing the card allows the next presentation to be counted.
- An unknown card produces a message, leaves the count unchanged, and keeps the gate closed.

<!-- Image placeholder: project in operation or animated demonstration -->
<!-- Suggested filename: ./images/low-carbon-travel-check-in-demo.gif -->

## Detailed Program Design

See [Case 07 programming blocks](./index.mdx#case-07-code) for the block functions used in this project.

Plan the program in two parts: setup steps that run once at startup, and a main loop that repeats while the model is running.

### 1. Set Up at Startup

<!-- Image placeholder: startup initialization program screenshot -->
<!-- Suggested filename: ./images/low-carbon-travel-check-in-program-init.png -->

Before running the main program, prepare the classroom cards. If the cards and library support writing, use an allowed data area. Otherwise, list each card's unique identifier (UID) and its travel mode in the program.

At startup, the program performs the following actions:

1. Load the allowed card information and set the check-in count to zero.
2. Set the initial values of variables and states, and prepare the screen for a new run.
3. Show each data label and the starting status in a fixed place on the screen.

Suggested controller screen layout:

| Screen row | Display content |
| ---: | --- |
| Row 1 | Check-in count |
| Row 2 | Total valid check-ins |
| Row 3 | Operating status |
| Row 4 | Waiting for card / Access granted |

### 2. Read, Decide, and Respond

<!-- Image placeholder: main sensing and control loop screenshot -->
<!-- Suggested filename: ./images/low-carbon-travel-check-in-program-main.png -->

Repeat the following tasks in the `forever` loop:

#### Use the Prepared Card Information

- Use the card information prepared before the loop starts. Do not rewrite a card on every pass through the sensing loop.

#### Validate Identification

- Read the card and compare it with the list of allowed cards. Show a message for unknown cards without counting them.

#### Count and Open the Gate

- If the card is valid and processing is not locked, increment the count, display the travel mode, and run one gate-opening sequence.

#### Wait for the Card to Leave

- Unlock processing only after confirming the card has been removed; close the gate as required by the physical mechanism.

### 3. Key Parameters

| Parameter | Example value | Meaning | Adjustment guidance |
| --- | ---: | --- | --- |
| Card data method | Set for the activity | Choose according to the actual module, card type, and program | UID mapping or a writable data area |
| Gate positions and hold time | Set for the activity | Keep hands away from the movement area | Determine from the mechanism and classroom needs |
| Keeping the count after restart | Set for the activity | Retaining counts after restart requires a separate design | Use a runtime variable in the basic version |

Keep clear of pinch points when testing the gate. A card left in place may be counted repeatedly, so verify that the logic waits for card removal before allowing another trigger.

### Programming steps

1. Initialize check-in count and points to zero and set card-ready to true. Map registered card identifiers to travel modes.
2. On a new card, match its identifier: increment count and classroom points only for a registered card, then lock card-ready. Unlock only after removal. An optional gate moves once per valid check-in and returns after a safe interval.

## Test and Troubleshoot

After completing the program, test it in the following order:

1. **Startup check**: Connect the device and run the program. Check that the initial state and screen labels are correct.
2. **Present a valid card and leave it in place**: The count increases only once, and one access sequence completes.
3. **Remove the card and present it again**: A new count is allowed.
4. **Use an unknown card**: An unrecognized-card prompt appears; the count does not increase and the gate stays closed.
5. **Retest and record**: Change one condition, repeat the test, and record inputs, outputs, and results; stop the actuators when finished.

If one card is counted many times, use a variable to remember that the card has already been counted. Reset this variable only after confirming that the card has been removed.

If a card is detected but its travel mode is wrong, check the UID mapping, data area, encoding, and stored contents.

## Teaching Notes

Use the following material for classroom discussion and extension activities.

## Detailed Learning Objectives

**RFID (radio-frequency identification):** a reader uses radio signals to identify a compatible card. A variable stores the number of accepted check-ins.

After completing this project, students will be able to:

1. Distinguish a card identifier from data written to the card.
2. Use conditional logic to identify valid cards and update a counter.
3. Design a process in which each card presentation triggers only once.
4. Use test results to improve the design through a cycle of designing, programming, testing, and improving.

## Lesson Starter

Use a class green travel activity as the setting and ask students to design bus, bicycle, and walking check-in cards. Discuss what the records mean: presenting a card may represent participation, but it does not prove actual travel distance or emissions reductions.

In this lesson, we will act as urban environment designers, build the Low-Carbon Travel Check-In Station, and test our design through real observations.

**Project connection:** This project adds event counting to the motor control explored in [Case 06](./nezha-climate-action-kit-case06.md). Reuse the card-removal check in [the bus stop project](./nezha-climate-action-kit-case10.md).

## Explore and Discuss

Before building, discuss the following questions in groups:

1. Are a card number and a travel mode the same information?
2. How many times should a card count if left on the reader?
3. How should an unknown card be handled?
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

### Challenge 1: Prevent Duplicate Counts

Allow the next count only after the card has been removed. Test a quick presentation, a card held in place, and repeated presentations separately.

### Challenge 2: Record Travel Modes Separately

Identify preset travel categories if the compatible cards and extension library support them. Use separate variables for simulated walking, cycling, and bus trips.

### Challenge 3: Design Low-Carbon Points

Set points for the classroom travel activity and show encouragement when a goal is reached. Explain how the activity points are awarded.

### Challenge 4: Add a Counter Reset

Add a teacher-controlled reset function. Check that the display and variables agree after reset, and discuss whether records should be retained.

### Challenge 5: Compare Total Check-Ins and Participant Counts

Compare total check-ins with the number of distinct participants. Discuss how participants would need to be recorded, using only simulated classroom identities.

## Further Learning

### How Does RFID Identify Cards?

A reader communicates wirelessly with compatible cards. Whether specific data can be read or written depends on card type, storage area, and extension library support; do not assume all cards allow unrestricted reading and writing.

### Why Can One Card Presentation Be Counted Several Times?

A looping program repeatedly reads card status. If a card stays in place, each reading may trigger another increment. Detecting the change from no card to card present, and waiting for removal before counting again, can address this problem.

### Does the Count Equal Carbon Reduction?

Check-in counts are classroom activity records only. Calculating actual emissions reductions also requires travel distance, transport mode, and reasonable emissions factors; each scan cannot be treated as a fixed reduction.

## FAQ

### What Should I Do If a Card Does Not Respond?

Confirm that the RFID module is connected and powered correctly. Hold a compatible card close to the reader area briefly. If it is still not recognized, use an example program to read the card separately and verify that its type is supported.

### What Should I Do If One Card Is Counted More Than Once?

Count only when card detection changes from absent to present. After counting, wait for the card to be removed before allowing another count. Do not leave the card on the reader.
