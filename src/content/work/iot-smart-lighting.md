---
area: "IoT project"
title: "IoT Smart Lighting"
order: 5
summary: "A web and IoT lighting control system built with PHP, JavaScript and MySQL, with manual control, automatic scheduling and real-time lamp status. An ESP32 programmed in Arduino C++ drives the lamps from an LDR sensor, an RTC module and a relay, talking to the backend over HTTP."
status: released
role: "Built it"
years: "2025"
stack:
  [
    "PHP",
    "JavaScript",
    "MySQL",
    "ESP32",
    "Arduino C++",
    "LDR",
    "RTC",
    "Relay",
    "HTTP",
  ]
stats:
  - value: "PHP · MySQL"
    label: "web app and database"
  - value: "ESP32"
    label: "Arduino C++ firmware"
  - value: "LDR · RTC"
    label: "ambient light and schedule"
---

## Why it exists

Switching the lights by hand is easy to forget, and a fixed schedule alone does not help on a cloudy day. I wanted a system where the lights could be controlled from a web page, run on a schedule, and still react to how bright the room actually was.

## What I built

- **A web control panel** in PHP, JavaScript and MySQL, with manual control, automatic scheduling and real-time lamp status.
- **ESP32 firmware** in Arduino C++ that reads an LDR sensor and an RTC module, and switches the lamps through a relay.
- **An HTTP link** between the ESP32 and the backend, carrying sensor readings, lamp status and control commands.

## The hard parts

### 1. Three rules, one lamp

Manual control, the time schedule and the light sensor all want to decide whether the lamp is on. I kept one state on the server so the last rule that ran did not fight the others, and the panel showed the same state the ESP32 was acting on.

### 2. Keeping the status real-time

The ESP32 reports its sensor readings and lamp status over HTTP, and the panel reads that state back. Keeping the two in sync means the page reflects what the hardware is doing, not just the last button that was pressed.

### 3. Making the hardware behave

The LDR has to be read and compared against a threshold, the RTC supplies the schedule, and the relay does the switching. Getting the thresholds and the timing right was most of the work on the firmware side.

## What changed

The result is a working system: lights that can be switched from a browser, run on a schedule, and turn on by themselves when the room gets dark.
