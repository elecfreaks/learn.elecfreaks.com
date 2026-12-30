---
title: Plant IoT Environment Dashboard
sidebar_label: "Case 04: Plant IoT Environment Dashboard"
sidebar_position: 5
---

# Case 04: Plant IoT Environment Dashboard

## Project Introduction

Build a plant IoT environment dashboard and place it near a plant. Display air temperature, humidity, and relative light readings on the controller, then configure Wi-Fi and SmartIoT to observe changes over time. The humidity reading describes the air, not soil moisture.

<!-- Image placeholder: finished Plant IoT Environment Dashboard model -->
<!-- Suggested filename: ./images/iot-urban-microenvironment-dashboard.png -->

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-case04-001.png" width="600"/>

## Learning Objectives

In this project, you will:

1. Distinguish the roles of sensors, the local controller, the wireless network, and the platform.
2. Configure clear field names and unit descriptions for different data types.

## Materials and Preparation

| Item | Image | Quantity | Purpose |
| --- | --- | ---: | --- |
| Nezha ESP32 controller | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-101.png" alt="Nezha ESP32 controller" width="100"/> | 1 | Run the program, read data and display results |
| Temperature and humidity sensor | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/microbit/sensor/planet-x-sensors/images/05004_01.png" alt="Temperature and humidity sensor" width="100"/> | 1 | Measure temperature and humidity |
| RJ11 cables | <img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/images/nezha-for-esp32-board-104.gif" alt="RJ11 cable connection" width="100"/> | As needed | Connect external modules (image shows connection) |
| Building blocks | — | As needed | Build the model |

Also prepare a computer and a USB data cable for programming and downloading.

**This project uses the MicroBlocks visual programming platform to create and run its program by dragging blocks. [Open the temporary platform](https://www.smartiot.space/microblocks).**

Data upload also requires a compatible wireless network and a configured SmartIoT project.

<!-- Image placeholder: preparation / kit and main modules -->
<!-- Suggested filename: ./images/iot-urban-microenvironment-dashboard-materials.png -->

## Build the Model

Follow the guide to build the plant observation scene, dashboard, and controller mount. Place a plant nearby if available and record its position relative to the sensors.

Check the following as you build:

- Build a stable base, leave the temperature/humidity sensor and onboard light sensor unobstructed, and protect electronics from watering.
- Choose a location with good network coverage that the teacher can manage easily.
- Label the device name and sampling location to avoid mixing up groups' data.

<!-- Image placeholder: building steps; insert images for Step 1, Step 2, and so on -->
<!-- Suggested filename: ./images/iot-urban-microenvironment-dashboard-build-01.png and so on -->

<embed src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/files/nezha-esp32-climate-action-kit-case04-iot-urban-microclimate-dashboard.pdf" type="application/pdf" width="100%" height="600px" />

## Hardware Connections

Turn off the power, then connect the modules as shown below:

| Module | Connection | Function |
| --- | --- | --- |
| Temperature and humidity sensor | Choose a compatible port | Temperature and humidity |
| Onboard light sensor | Onboard | Collect relative light readings |
| Wi-Fi | Network settings provided by the teacher | Communicate with the platform |
| SmartIoT data fields | Field mapping and authentication to be confirmed for the actual project | Store and display uploaded values |

Onboard functions require no external wiring. For external modules, confirm compatible ports against the final program; for IIC modules, also check the bus addresses. Align connectors correctly, and do not connect or disconnect modules while the device is powered on.

<img src="https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/images/nezha-esp32-climate-action-kit-hardware-connections-case04.png" width="600"/>

## Program Design

Plant IoT Environment Dashboard UBP file [Download](https://wiki-media-ef.oss-cn-hongkong.aliyuncs.com/docs/esp32/climate-action-kit/files/nezha-esp32-climate-action-kit-case04.ubp)

Configure Wi-Fi and platform fields, display temperature, humidity and light readings, and upload them at intervals. Continue local display when offline.

See [Case 04 programming blocks](./index.mdx#case-04-code); detailed steps follow below.

## Project Demonstration

When the program runs, the Plant IoT Environment Dashboard can demonstrate the following results:

- Changing the light produces a local reading followed by a corresponding record on the dashboard.
- Each dashboard field shows the correct sensor value and label.
- During a network interruption, the local display continues and shows an offline status. New uploads resume after reconnection.

<!-- Image placeholder: project in operation or animated demonstration -->
<!-- Suggested filename: ./images/iot-urban-microenvironment-dashboard-demo.gif -->

## Detailed Program Design

See [Case 04 programming blocks](./index.mdx#case-04-code) for the block functions used in this project.

Plan the program in two parts: setup steps that run once at startup, and a main loop that repeats while the model is running.

### 1. Set Up at Startup

<!-- Image placeholder: startup initialization program screenshot -->
<!-- Suggested filename: ./images/iot-urban-microenvironment-dashboard-program-init.png -->

Before starting the program, use the SmartIoT tutorial to create a project or device, set up data fields, and prepare the dashboard. Ask the teacher to provide the network and account settings.

At startup, the program performs the following actions:

1. Load the connection and field settings for the prepared SmartIoT project.
2. Set the initial values of variables and states, and prepare the screen for a new run.
3. Show each data label and the starting status in a fixed place on the screen.

Suggested controller screen layout:

| Screen row | Display content |
| ---: | --- |
| Row 1 | Environmental data |
| Row 2 | Sampled light value |
| Row 3 | Operating status |
| Row 4 | Online / Offline |

### 2. Read, Decide, and Respond

<!-- Image placeholder: main sensing and control loop screenshot -->
<!-- Suggested filename: ./images/iot-urban-microenvironment-dashboard-program-main.png -->

Repeat the following tasks in the `forever` loop:

#### Use the Prepared Data Fields

- Send each reading to its matching field in the project prepared before the loop starts. Keep the same field names and units throughout the test.

#### Connect to the Network

- Configure connection parameters in the program and display connection status; do not expose passwords or keys in public screenshots.

#### Collect and Upload

- Sample each data source and display values locally; send data when the upload interval has elapsed and the network is available.

#### Handle Exceptions

- Continue local sampling and display while offline, indicate the offline status, and resume uploads after reconnection.

### 3. Key Parameters

| Parameter | Example value | Meaning | Adjustment guidance |
| --- | ---: | --- | --- |
| Local sampling interval | Set for the activity | May differ from the upload interval | Set according to observation needs |
| Upload interval | Set for the activity | Start with a lower frequency in class | Follow the platform's rate limits |
| Fields and units | Set for the activity | Relative light readings are uncalibrated | Match each platform field and unit explicitly |

### Programming steps

1. Create platform fields and variables for temperature, humidity, and light, plus a last-upload time. Configure the network connection.
2. Repeatedly sample and display the three values. When connected and the upload interval has elapsed, send the readings to their matching fields and update the last-upload time. Continue local display while offline.

## Test and Troubleshoot

After completing the program, test it in the following order:

1. **Startup check**: Connect the device and run the program. Check that the initial state and screen labels are correct.
2. **Change the lighting after connecting successfully**: Local values change, followed by corresponding platform records.
3. **Compare the three fields**: Each field has the correct name, data type, and sensor reading.
4. **Temporarily disconnect and restore the network**: The local display continues, offline status is indicated, and uploads resume after reconnection.
5. **Retest and record**: Change one condition, repeat the test, and record the inputs, outputs, and results.

If local values are available but the platform has no records, check the network, authentication, selected device or project, and transmission interval.

If a graph looks unexpected or shows the wrong sensor, upload known test values to one field at a time. Check the field names, times, and data types.

## Teaching Notes

Use the following material for classroom discussion and extension activities.

## Detailed Learning Objectives

**IoT (Internet of Things):** devices exchanging data over a network. A dashboard displays those readings so you can explore changes over time.

After completing this project, students will be able to:

1. Distinguish the roles of sensors, the local controller, the wireless network, and the platform.
2. Configure clear field names and unit descriptions for different data types.
3. Read a graph over time and identify missing readings, unusual values, and environmental changes.
4. Use test results to improve the design through a cycle of designing, programming, testing, and improving.

## Lesson Starter

Present this task: how do air temperature, humidity, and light around a plant by the window change during the day, and can those readings be viewed on a computer? Ask students to draw the data path from sensor to dashboard and predict what happens if the network disconnects.

In this lesson, we will act as urban environment designers, build the Plant IoT Environment Dashboard, and test our design through real observations.

**Project connection:** Build on the relative-light observations in [Case 01](./nezha-climate-action-kit-case01.md) and reuse the upload workflow in [the weather logger](./nezha-climate-action-kit-case09.md).

## Explore and Discuss

Before building, discuss the following questions in groups:

1. How does each value on the dashboard match a reading on the controller screen?
2. Does losing the network connection mean the sensors stop working?
3. What problems can uploading too frequently cause?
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

### Challenge 1: Add Location IDs

Add a location ID to each uploaded record. Update it when changing locations and confirm that the platform can distinguish each group's data.

### Challenge 2: Record Offline Status

Display network status and record upload failures. Temporarily disconnect the network and check whether local sampling continues.

### Challenge 3: Compare Upload Intervals

Run experiments of equal duration with different upload intervals. Compare record counts, graph detail, and platform limits.

### Challenge 4: Add Trend Descriptions

Observe data over a period of time and describe rises, falls, or fluctuations in words. Relate these observations to real environmental changes.

### Challenge 5: Design a Shared Dashboard

Assign distinguishable devices or data fields to different groups. Show only classroom data on the shared dashboard and avoid exposing network credentials.

## Further Learning

### What Is the Internet of Things?

The Internet of Things lets devices exchange data over a network. Here, sensors take samples, Nezha ESP32 processes the data, and the platform displays it, extending local observation to remote viewing.

### Are Upload and Sampling Intervals the Same?

A device can sample frequently while uploading less often. Set the two intervals separately, respect platform limits, and avoid unnecessary repeated transmissions.

### Why Record Time and Data Status?

The same value may have different meanings at different times. Recording time and whether data is valid, missing, or offline helps interpret graphs correctly and avoids treating missing data as zero.

## FAQ

### What Should I Do If the Device Cannot Connect to Wi-Fi?

Check that the network name and password are correct and that a 2.4 GHz network is available. Move the device closer to the router and restart it. Do not expose network passwords or keys on public pages.

### What Should I Do If No Data Appears on the Platform?

First confirm that the device is connected to the network. Then check that the platform project, device identifier, and data fields match the program. Upload a fixed test value first to separate network issues from sensor-reading issues.
