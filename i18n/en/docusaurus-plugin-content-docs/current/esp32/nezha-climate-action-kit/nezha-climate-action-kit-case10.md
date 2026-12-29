---
title: Smart Low-Carbon Bus Stop
sidebar_label: "Case 10: Smart Low-Carbon Bus Stop"
sidebar_position: 11
---

# Case 10: Smart Low-Carbon Bus Stop

## Project Introduction

Build a smart bus stop that controls a fan and shade using temperature and light, and records simulated RFID check-ins. Check-ins do not measure actual carbon savings.

<!-- Image placeholder: finished Smart Low-Carbon Bus Stop model -->
<!-- Suggested filename: ./images/smart-low-carbon-bus-stop.png -->

## Learning Objectives

In this project, you will:

1. Understand how heat and intense sunlight affect bus stop waiting conditions and how public transport relates to low-carbon travel.
2. Read temperature, light, and RFID detection results and display the data on screen.

## Materials and Preparation

| Item | Image | Quantity | Purpose |
| --- | --- | ---: | --- |
| Nezha ESP32 controller | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-101.png" alt="Nezha ESP32 controller" width="100"/> | 1 | Run the program, read data and display results |
| Temperature and humidity sensor | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/images/05004_01.png" alt="Temperature and humidity sensor" width="100"/> | 1 | Measure temperature and humidity |
| Fan module | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/images/05014_01.png" alt="Fan module" width="100"/> | 1 | Simulate airflow |
| Planet X smart brick motor | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/building-blocks/microbit-space-science-kit/images/microbit-space-science-kit-introduction-05.png" alt="Planet X smart brick motor" width="100"/> | 1 | Drive the model mechanism |
| RFID sensor and compatible cards | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/images/05047_01.png" alt="RFID sensor" width="100"/> | 1 set | Identify RFID cards |
| RJ11 cables | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-104.gif" alt="RJ11 cable connection" width="100"/> | As needed | Connect external modules (image shows connection) |
| Building blocks | — | As needed | Build the model |

Also prepare a computer and a USB data cable for programming and downloading.

**This project uses the MicroBlocks visual programming platform to create and run its program by dragging blocks. [Open the temporary platform](https://www.smartiot.space/microblocks).**

<!-- Image placeholder: preparation / kit and main modules -->
<!-- Suggested filename: ./images/smart-low-carbon-bus-stop-materials.png -->

## Build the Model

Follow the building instructions to build the bus stop base, sign, movable shade, fan, controller mount, and RFID scanning area.

Check the following as you build:

- The shade moves smoothly within the hardware-verified safe range without interfering with other blocks;
- There is enough clearance around the fan blades for safe rotation;
- The temperature and humidity sensor is ventilated and not completely covered by the controller or blocks;
- The RFID sensing surface faces upward so cards can be presented and removed easily;
- All cables are kept away from gears, shafts, and fan blades.

<!-- Image placeholder: building steps; insert images for Step 1, Step 2, and so on -->
<!-- Suggested filename: ./images/smart-low-carbon-bus-stop-build-01.png and so on -->

## Hardware Connections

Turn off the power, then connect the modules as shown below:

| Module | Connection | Function |
| --- | --- | --- |
| Temperature and humidity sensor | Choose a compatible port | Read ambient temperature |
| Fan module | Choose a compatible output | Provide airflow when the temperature reaches the threshold |
| Smart motor | Choose a compatible motor port | Extend or retract the shade |
| RFID sensor | Choose a compatible port and check the bus | Detect RFID cards |

The RFID sensor uses the IIC interface. Align connectors correctly, and do not connect or disconnect modules while the device is powered on.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-hardware-connections-case10.png" width="600"/>

## Program Design

Smart Low-Carbon Bus Stop UBP file [Download](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/files/nezha-esp32-climate-action-kit-case10.ubp)

Control the fan from temperature and the shade from light, while counting new RFID card events.

See [Case 10 programming blocks](./index.mdx#case-10-code); detailed steps follow below.

## Project Demonstration

When running, the Smart Low-Carbon Bus Stop responds automatically to environmental changes:

- At or above 26°C, the fan starts to demonstrate ventilation in the waiting area.
- At or above a relative light reading of 5000, the motor extends the shade.
- Below the respective thresholds, the fan stops and the shade retracts.
- A brief RFID scan increases the check-in count; a held card must not be counted again until it is removed.
- The screen displays temperature, relative light reading, and the check-in count.

<!-- Image placeholder: project in operation or animated demonstration -->
<!-- Suggested filename: ./images/smart-low-carbon-bus-stop-demo.gif -->

## Detailed Program Design

See [Case 10 programming blocks](./index.mdx#case-10-code) for the block functions used in this project.

Plan the program in two parts: setup steps that run once at startup, and a main loop that repeats while the model is running.

### 1. Set Up at Startup

<!-- Image placeholder: startup initialization program screenshot -->
<!-- Suggested filename: ./images/smart-low-carbon-bus-stop-program-init.png -->

At startup, the program performs the following actions:

1. Hide the screen's title bar to leave more space for data.
2. Set the variable `Low-Carbon Trip Count` to `0`.
3. Display `Temp:`, `Light:`, and `Low-Carbon Count` on rows 1, 3, and 5.

Suggested controller screen layout:

| Screen row | Display content |
| ---: | --- |
| Row 1 | `Temp:` |
| Row 2 | Current temperature |
| Row 3 | `Light:` |
| Row 4 | Current relative light reading |
| Row 5 | `Low-Carbon Count` |
| Row 6 | Total simulated travel check-ins |

### 2. Read, Decide, and Respond

<!-- Image placeholder: main sensing and control loop screenshot -->
<!-- Suggested filename: ./images/smart-low-carbon-bus-stop-program-main.png -->

The system continuously performs three tasks in the `forever` loop.

#### Temperature-Controlled Fan

- Read temperature from the temperature and humidity sensor;
- When temperature is **greater than or equal to 26°C**, turn on the fan;
- When temperature is below 26°C, turn off the fan;
- Display the current temperature on screen row 2.

#### Light-Controlled Shade

- Read relative onboard light and compare it with a classroom threshold.
- Move the shade motor only when the target state changes. Determine safe extended and retracted positions on the actual mechanism before enabling it.
- Display the reading and shade state.

#### Record Low-Carbon Trips with RFID

- When the RFID sensor detects a card, increment `Low-Carbon Trip Count` by `1`;
- Accept another scan only after the card has been removed;
- Display the total count on screen row 6.

### 3. Key Parameters

| Parameter | Example value | Meaning | Adjustment guidance |
| --- | ---: | --- | --- |
| Temperature threshold | 26°C | Start the fan when this temperature is reached | Adjust within 25–30°C according to classroom temperature |
| Relative light threshold | 5000 | Extend the shade when this relative reading is reached | Observe local readings before choosing a suitable threshold |
| Motor speed | 30% | Shade movement speed | Excessive speed may shake the structure |
| Extension angle | Set for the activity | Shade's extended position | Calibrate according to the actual structure |
| Retraction angle | Set for the activity | Shade's initial position | Confirm the mechanical zero position before powering on |
| Card event reset | After removal | Prevent repeated counts | Verify card-state detection |

A card held in place must not be counted again. Verify card-removal detection on hardware.

### Programming steps

1. Initialize fan state, shade state, trip count, and card-ready; stop the fan and record the shade's starting position.
2. In each loop, read temperature and light. Start the fan at 26°C and stop below it; select the shade target using the classroom light threshold and move only when the target changes.
3. Count a new RFID card once, lock card-ready, and unlock on removal. Refresh the display without blocking the fan and shade checks.

## Test and Troubleshoot

After completing the program, test it in the following order:

1. **Screen test**: Start the device and confirm that temperature, light, and low-carbon trip count are displayed.
2. **Temperature test**: Briefly cup your hand around the temperature and humidity sensor, or change its surrounding temperature under teacher supervision. Observe whether the fan starts when temperature reaches 26°C.
3. **Light test**: Cover the light sensor with your hand, then use a desk lamp to increase the light. Observe whether the shade retracts and extends on opposite sides of the threshold.
4. **Card scan test**: Bring an RFID card near the scanning area, then remove it immediately. Check whether the total increases by 1.
5. **Integrated test**: Change temperature and light while scanning a card, and confirm that all three functions operate independently and continuously.

If extension and retraction directions are reversed, swap the motor directions in the program or adjust the verified endpoints according to the model's actual zero position.

## Teaching Notes

Use the following material for classroom discussion and extension activities.

## Detailed Learning Objectives

**Coordinated control:** several functions work in one model. Check that the fan, shade, card reader, and display can all respond while the program runs.

After completing this project, students will be able to:

1. Understand how heat and intense sunlight affect bus stop waiting conditions and how public transport relates to low-carbon travel.
2. Read temperature, light, and RFID detection results and display the data on screen.
3. Use “if…else…” conditions to control the fan and shade.
4. Record RFID check-ins with a variable and understand initialization and incrementing.
5. Adjust temperature and light thresholds based on test results and follow the engineering process of design, programming, testing, and improvement.

## Lesson Starter

On hot summer days, people waiting at bus stops may experience direct sunlight and high temperatures. Would waiting be more comfortable if a bus stop could sense its surroundings and automatically start a fan or extend a shade? Could recording low-carbon trips with card check-ins also encourage more people to choose public transport?

In this lesson, we will act as urban environment designers, build the Smart Low-Carbon Bus Stop, and test our design through real observations.

**Project connection:** Combine the fan from [Case 05](./nezha-climate-action-kit-case05.md), the shade from [Case 06](./nezha-climate-action-kit-case06.md), and the card-counting ideas from [Case 07](./nezha-climate-action-kit-case07.md). Test each function before combining them.

## Explore and Discuss

Before building, discuss the following questions in groups:

1. Under what conditions should the bus stop start its fan?
2. Should the shade extend based on temperature or light intensity? Why?
3. Are light readings the same in different classrooms or at different times? How can a suitable threshold be chosen?
4. How can repeated counting be prevented when the same RFID card remains in the scanning area?
5. What data besides temperature and light could improve the waiting experience?

## Reflection and Sharing

Ask each group to present its work and discuss the following questions:

1. What temperature and light thresholds did you choose, and what was the basis for them?
2. What structural or programming problems occurred during testing? How did you solve them?
3. Do the fan and shade switch frequently near their thresholds? How could this be improved?
4. What other ways could the low-carbon trip count be communicated to passengers?
5. What other factors would need consideration if the model were used at a real bus stop?

## Extension Challenges

### Challenge 1: Display Humidity

Read humidity from the temperature and humidity sensor and add it to the screen.

### Challenge 2: Prevent Duplicate Card Counts

Add an “allow counting” variable. A new presentation can count only after the card has left the scanning area.

### Challenge 3: Reduce Frequent Switching

Set two fan thresholds: for example, start at 27°C and stop at 25°C. Between those values, keep the current fan state. This is called hysteresis control. Compare how often the fan switches with one threshold and with two.

### Challenge 4: Design Low-Carbon Points

Award classroom points for each simulated bus check-in. When a goal is reached, show a message or use supported RGB LEDs or the speaker. Explain that points encourage participation and do not represent measured emissions reductions.

### Challenge 5: Connect to an IoT Dashboard

Upload temperature, light, and low-carbon trip count to an IoT platform. Compare data across time periods and use charts to describe the model's recorded activity.

## Further Learning

### Why Does Public Transport Support Low-Carbon Travel?

A bus can carry many passengers on one journey. When more people choose public transport, walking, or cycling, energy consumption and emissions per person can usually be reduced. A smart bus stop not only supports travel but can also improve passenger experience through environmental monitoring, energy-saving control, and information prompts.

### What Is an Environmental Threshold?

A threshold is the boundary value that triggers a system action. Here, 26°C is the fan activation threshold and 5000 is the shade's light trigger value. Thresholds are not fixed for every setting; students should observe, measure, and test to choose suitable values for different environments.

### From Sensing to Action

Smart systems usually contain three basic stages:

1. **Sense**: Sensors obtain temperature, light, or card status;
2. **Decide**: The program compares data with thresholds;
3. **Act**: The fan, motor, and screen respond to the decision.

The Smart Low-Carbon Bus Stop combines these stages in one model so students can see directly how data drives physical actions.

## FAQ

### What Should I Do If a Fan, Shade, or RFID Module Stops Responding When Used Together?

Test each module with a separate program first to confirm its connection and power. Then combine functions one at a time. Check whether modules share a connection or whether insufficient power causes the controller to restart.

### What Should I Do If the Shade or Fan Acts Repeatedly?

Check sensor readings near the threshold. Use separate start and stop thresholds, and run the actuator only when the state changes, to reduce frequent switching.
