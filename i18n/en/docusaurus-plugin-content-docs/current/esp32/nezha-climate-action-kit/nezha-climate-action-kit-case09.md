---
title: Portable Weather Toolbox
sidebar_label: "Case 09: Portable Weather Toolbox"
sidebar_position: 10
---

# Case 09: Portable Weather Toolbox

## Project Introduction

Build a portable weather toolbox to observe pressure, temperature, humidity, and relative UV at different locations. Record time, location, and weather conditions; observe trends at a fixed location or optionally configure uploads to SmartIoT. For mobile use, provide a compatible power supply and confirm that the UV sensor and its blocks are available.

<!-- Image placeholder: finished Portable Weather Toolbox model -->
<!-- Suggested filename: ./images/weather-trend-recorder.png -->

## Learning Objectives

In this project, you will:

1. Read air pressure data and confirm its units.
2. Build a continuous record using fixed intervals.

## Materials and Preparation

| Item | Image | Quantity | Purpose |
| --- | --- | ---: | --- |
| Nezha ESP32 controller | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-101.png" alt="Nezha ESP32 controller" width="100"/> | 1 | Run the program, read data and display results |
| Temperature and humidity sensor | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/images/05004_01.png" alt="Temperature and humidity sensor" width="100"/> | 1 | Measure temperature and humidity |
| UV sensor | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/images/05021_01.png" alt="UV sensor" width="100"/> | 1 | Read relative UV values |
| Air pressure sensor | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/images/05022_01.png" alt="Air pressure sensor" width="100"/> | 1 | Measure air pressure |
| RJ11 cables | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-104.gif" alt="RJ11 cable connection" width="100"/> | As needed | Connect external modules (image shows connection) |
| Building blocks | — | As needed | Build the model |

Also prepare a computer and a USB data cable for programming and downloading.

**This project uses the MicroBlocks visual programming platform to create and run its program by dragging blocks. [Open the temporary platform](https://www.smartiot.space/microblocks).**

Data upload also requires a compatible wireless network and a configured SmartIoT project.

Confirm whether the UV sensor is included in the kit and whether its interface and blocks are compatible.

<!-- Image placeholder: preparation / kit and main modules -->
<!-- Suggested filename: ./images/weather-trend-recorder-materials.png -->

## Build the Model

Follow the guide to build the toolbox, controller mount, and sensor supports. Secure the controller, sensors, and cables before moving it, and check that the power supply is compatible.

Check the following as you build:

- Mount the sensor in a fixed position and keep its sensing opening unobstructed.
- Keep temperature, humidity, and pressure measurements away from local heat sources and vents. Leave the UV sensor exposed to light and record shade and weather conditions.
- Let the device settle at each location and record the time, location, and height. Keep location and height consistent when comparing a trend over time.

<!-- Image placeholder: building steps; insert images for Step 1, Step 2, and so on -->
<!-- Suggested filename: ./images/weather-trend-recorder-build-01.png and so on -->

<embed src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/files/nezha-esp32-climate-action-kit-case09-urban-weather-trend-logger.pdf" type="application/pdf" width="100%" height="600px" />

## Hardware Connections

Turn off the power, then connect the modules as shown below:

| Module | Connection | Function |
| --- | --- | --- |
| Temperature/humidity and UV sensors | Choose compatible ports and check bus addresses | Additional time-series readings |
| Air pressure sensor | Connect according to module requirements; connection to be confirmed | Read atmospheric pressure |
| Wi-Fi / SmartIoT | Fields, authentication, and upload frequency to be configured | Upload and display a time series |

Onboard functions require no external wiring. For external modules, confirm compatible ports against the final program; for IIC modules, also check the bus addresses. Align connectors correctly, and do not connect or disconnect modules while the device is powered on.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-hardware-connections-case09.png" width="600"/>

## Program Design

Portable Weather Toolbox UBP file [Download](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/files/nezha-esp32-climate-action-kit-case09.ubp)

Read pressure, temperature, humidity, and relative UV at intervals and record time and location. Record manually or configure the program to upload the same readings when connected. Verify storage, offline feedback, and upload behavior against the actual program and platform configuration.

See [Case 09 programming blocks](./index.mdx#case-09-code); detailed steps follow below.

## Project Demonstration

When the program runs, the Portable Weather Toolbox can demonstrate the following results:

- The controller and dashboard show air pressure in the same units.
- Time-labeled records show changes over time, with missing readings identified rather than replaced by zero.
- Students describe rising, falling, or steady pressure and compare it with their weather notes.

<!-- Image placeholder: project in operation or animated demonstration -->
<!-- Suggested filename: ./images/weather-trend-recorder-demo.gif -->

## Detailed Program Design

See [Case 09 programming blocks](./index.mdx#case-09-code) for the block functions used in this project.

Plan the program in two parts: setup steps that run once at startup, and a main loop that repeats while the model is running.

### 1. Set Up at Startup

<!-- Image placeholder: startup initialization program screenshot -->
<!-- Suggested filename: ./images/weather-trend-recorder-program-init.png -->

Before starting the program, check the sensor's output unit and configure a matching pressure field on SmartIoT.

At startup, the program performs the following actions:

1. Initialize the sensor and load the recording and upload settings.
2. Set the initial values of variables and states, and prepare the screen for a new run.
3. Show each data label and the starting status in a fixed place on the screen.

Suggested controller screen layout:

| Screen row | Display content |
| ---: | --- |
| Row 1 | Air pressure |
| Row 2 | Pressure reading with units |
| Row 3 | Operating status |
| Row 4 | Recording / Data error |

### 2. Read, Decide, and Respond

<!-- Image placeholder: main sensing and control loop screenshot -->
<!-- Suggested filename: ./images/weather-trend-recorder-program-main.png -->

Repeat the following tasks in the `forever` loop:

#### Record at Regular Intervals

- Read and display pressure, temperature, humidity, and relative UV at fixed intervals; record manually or upload after configuring the network.

#### Compare Changes

- View the graph using consistent units and keep records alongside time and weather observations.

### 3. Key Parameters

| Parameter | Example value | Meaning | Adjustment guidance |
| --- | ---: | --- | --- |
| Pressure unit | Set for the activity | Confirm the original unit before any conversion | Pa or hPa, depending on the actual output |
| Recording interval | Set for the activity | Short classroom tests and long-term observations may use different intervals | Set according to platform limits and observation duration |
| Observation location | Set for the activity | Record location and height after moving | Keep them fixed when observing a time trend |

### Programming steps

1. Create variables for pressure, temperature, humidity, UV, and the last recording time. Check the pressure unit and configure platform fields if uploading.
2. At each recording interval, record time, location, and readings manually, or configure the program and platform to upload them. Compare measurements at the same location and in the same units; divide Pa by 100 to obtain hPa.

## Test and Troubleshoot

After completing the program, test it in the following order:

1. **Startup check**: Connect the device and run the program. Check that the initial state and screen labels are correct.
2. **Read and verify units**: The local display and platform fields use consistent units.
3. **Record several consecutive time points**: The graph contains continuous time information, and missing readings are marked as missing rather than replaced with zero.
4. **Move to another observation point**: Secure the toolbox, let readings settle, and record the new location, height, and time. Note the conditions when comparing a trend at the same location.
5. **Analyze alongside the day's observations**: Compare readings at the same location and in the same units; describe rising, falling, or stable pressure without making definite weather predictions.

If values differ by approximately a factor of 100, check whether Pa and hPa have been mixed.

If a sudden step change appears, check for changes in location, height, power supply, or data processing.

## Teaching Notes

Use the following material for classroom discussion and extension activities.

## Detailed Learning Objectives

**Time series:** readings recorded in time order. A trend describes how the readings change over time.

After completing this project, students will be able to:

1. Read air pressure data and confirm its units.
2. Build a continuous record using fixed intervals.
3. Compare pressure trends with weather notes and explain why a pattern is not a certain forecast.
4. Use test results to improve the design through a cycle of designing, programming, testing, and improving.

## Lesson Starter

Take the toolbox to different observation points and record cloud cover, wind, time, and location. Ask whether a single pressure reading can tell us if it will rain tomorrow. Compare continuous readings at one location alongside other observations; they cannot replace professional forecasts.

In this lesson, we will act as urban environment designers, build the Portable Weather Toolbox, and test our design through real observations.

**Project connection:** Reuse the upload process from [Case 04](./nezha-climate-action-kit-case04.md), then study how readings change over time. You can add these records to [the final safety station](./nezha-climate-action-kit-case16.md).

## Explore and Discuss

Before building, discuss the following questions in groups:

1. Why should data from different floors or elevations not be compared directly?
2. Does rising pressure always mean sunny weather?
3. Which conclusions might be affected by a gap in the data?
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

### Challenge 1: Keep a Multi-Day Weather Log

Record pressure and actual weather over several days. Compare graph changes and describe associations without making definite forecasts.

### Challenge 2: Add Temperature and Humidity Graphs

Add temperature and humidity fields and observe them on the same time axis. Check field units and sampling times.

### Challenge 3: Calculate Differences Between Consecutive Records

Calculate the difference between the current pressure and the previous valid record. Indicate rising, falling, or little change, and specify the comparison interval.

### Challenge 4: Mark Missing Data Periods

Mark data as missing when the network disconnects or readings fail; do not substitute zero. After recovery, check that the graph still conveys the missing-data periods.

### Challenge 5: Compare Recording Intervals

Use different recording intervals and compare graph detail and data volume. Explain why the interval affects trend observation.

## Further Learning

### What Is Air Pressure?

Air pressure is the force exerted by air per unit area. It is affected by elevation and weather, among other factors, so record measurement location and time when comparing data.

### How Are Pa and hPa Converted?

1 hPa equals 100 Pa. Keep units consistent in program displays, uploaded fields, and graphs. If values differ by about a factor of 100, check unit conversions first.

### Can Air Pressure Directly Predict the Weather?

Continuous pressure changes can help observe weather trends, but should be considered alongside temperature, humidity, wind, and actual weather. A single reading cannot guarantee an accurate prediction.

## FAQ

### What Should I Do If Air-Pressure Values Differ by About a Factor of 100?

Check that the program, platform field, and graph use the same unit. One hPa equals 100 Pa; confirm the unit first and then apply the same conversion everywhere.

### What Should I Do If Records Are Missing or the Time Is Discontinuous?

Check whether the device has stayed powered and whether the network or storage was interrupted. Mark failed readings or offline periods as missing data rather than replacing them with zero; continue recording after recovery.
