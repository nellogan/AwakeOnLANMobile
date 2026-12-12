<h1 align="center">AwakeOnLANMobile</h1>

<p align="center">
  <a href="https://github.com/nellogan/AwakeOnLANMobile/actions/workflows/CI.yml"><img src="https://github.com/nellogan/AwakeOnLANMobile/actions/workflows/CI.yml/badge.svg" alt="CI" /></a>
  <a href="https://github.com/nellogan/AwakeOnLANMobile/actions/workflows/CD.yml"><img src="https://github.com/nellogan/AwakeOnLANMobile/actions/workflows/CD.yml/badge.svg" alt="CD" /></a>
  <a href="https://github.com/nellogan/AwakeOnLANMobile/releases"><img src="https://img.shields.io/github/v/release/nellogan/AwakeOnLANMobile?sort=semver" alt="Release Version" /></a>
  <br />
  <img src="https://img.shields.io/badge/Android-3DDC84?logo=android&logoColor=white" alt="Android" />
  <img src="https://img.shields.io/badge/React_Native-%2320232a.svg?logo=react&logoColor=%2361DAFB" alt="React Native" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff" alt="TypeScript" />
  <img src="https://img.shields.io/badge/C++-%2300599C.svg?logo=c%2B%2B&logoColor=white" alt="C++" />
</p>

<p align="center">
  <a href="https://f-droid.org/packages/com.awakeonlanmobile/">
    <img src="https://fdroid.gitlab.io/artwork/badge/get-it-on.png" alt="Get it on F-Droid" height="80" />
  </a>
</p>

## Overview

AwakeOnLANMobile enables you to send Wake On LAN ([WOL](https://en.wikipedia.org/wiki/Wake-on-LAN)) packets, allowing you to remotely wake up your devices over either a local area network (LAN) or over the internet. It supports IPv4 and IPv6 addresses. The application offers several features:

### Features

- **Open Source**: Licensed under GPLv3 License with zero advertisements and no account creation necessary.
- **Local Storage**: Add, edit, or delete device information for easy access.
- **Network Scanning**: Discover devices on your LAN or over the internet using either an IPv4 address or CIDR notation for subnets (e.g., 192.168.1.1 or 192.168.1.1/24). Choose between PING and TCP connect (sent to Port 443) packets for scanning. PING will require 1 second per IP address, while TCP connect will be faster. TCP Connect is similar to nmap's stealth scan but not as stealthy. This tool is useful for checking if the Wake On LAN packet was successful. Scanning only supports IPv4 addresses. NOTE: Some network cards may take up to a few minutes to respond after system boot.
- **Theme Toggle**: Switch between a light and dark mode theme to customize the appearance based on your preferences. The selected theme will be persisted even after shutting down the application.

Developed with React Native (Typescript) and utilizes C++ turbo modules for native level socket access when sending and receiving packets. The ./cpp directory contains lightly modified code from:

- [AwakeOnLAN](https://github.com/nellogan/awakeonlan)
- [NetScan](https://github.com/nellogan/netscan)

These are Linux commandline utilities that can be used in lieu of this application if your device supports a terminal, such as Termux or the new Android AVF Linux terminal. The file naming scheme differs for NativeModule.cpp and NativeModule.h as this scheme is needed to support React Native's turbo C++ bridging. The other C++ code kept its original file naming scheme since they are from pre-existing repositories.

## Demo Video

<div align="center">

[demo.webm](https://github.com/user-attachments/assets/04d7949e-2e7e-445c-bb2a-33e31e8d2d00)

</div>

## Prerequisites

NOTE: You can directly install the release .apk file if downloaded and opened with an android device. You can skip the prerequisites below.

- Properly installed Android Studio: Ensure that you have Android Studio set up correctly on your development machine. This is required for building, testing, and deploying AwakeOnLANMobile to an Android device.
- Device capable of installing packages from Android Studio: Make sure your Android device supports installing applications directly from Android Studio. If your device has developer options enabled, you can enable USB debugging to allow your computer to install apps on it through a USB connection.

## Installation

### F-Droid
Install from [F-Droid](https://f-droid.org/packages/com.awakeonlanmobile/) for automatic updates.

### Direct APK (Android Device)
1. Download the appropriate architecture `.apk` file (such as `arm64-v8a`) from the latest [Releases](https://github.com/nellogan/awakeonlanmobile/releases).
2. Tap the `.apk` file and follow the prompts.

### ADB (From Computer)
1. Download the appropriate architecture `.apk` file from [Releases](https://github.com/nellogan/awakeonlanmobile/releases).
2. Substitute for the appropriate ABI and version:
   ```bash
   adb install awakeonlanmobile-${abi}-${variant.versionName}.apk
   ```

### Build from Source
1. Clone this repository:
   ```bash
   git clone https://github.com/nellogan/awakeonlanmobile.git
   ```
2. Navigate into the project directory:
   ```bash
   cd awakeonlanmobile
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

#### For a development build
1. Start the Metro Bundler:
   ```bash
   npx react-native start
   ```
2. Open another terminal and run:
   ```bash
   npx react-native run-android
   ```

#### For a release build
> **Note:** `.apk` files must be signed even if directly installed with `adb install`. For reproducible builds matching the CD pipeline, see [`.github/workflows/CD.yml`](.github/workflows/CD.yml) for running codegen and `repro_build_patch.sh` before `assembleRelease`.

1. Create a keystore:
   ```bash
   keytool -genkey -v -keystore /full/path/to/keystorename.keystore -alias alias -keyalg RSA -keysize 4096 -validity 10000
   ```
2. Source the environment variables:
   ```bash
   source <(echo "export RELEASE_STORE_FILE=/full/path/to/keystorename.keystore"; echo "export RELEASE_STORE_PASSWORD=password"; echo "export RELEASE_KEY_ALIAS=alias"; echo "export RELEASE_KEY_PASSWORD=password")
   ```
3. Assemble `.apk` files:
   ```bash
   cd android && ./gradlew assembleRelease
   ```
4. Install the appropriate `.apk` file:
   ```bash
   adb install app/build/outputs/apk/release/awakeonlanmobile-${abi}-${variant.versionName}.apk
   ```

## License

This project is licensed under the [GPLv3 License](./LICENSE).
