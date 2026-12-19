---
title: Run headless GameTests
topic_id: core.verification.gametest
kind: troubleshooting
section: Verification tools
related:
  - core.verification.read-errors
  - core.verification.reload-server
  - core.verification.local-web-server
---

Use a headless GameTest to check a server-side result without opening the Minecraft client. For example, a crafting test can put ingredients into a grid and check which item the recipe produces. A successful script reload alone cannot tell you whether that recipe works.

## What you need

The command below assumes an existing NeoForge development project with a `gameTestServer` run configuration and a registered test for the behavior you want to check. A normal Minecraft instance with KubeJS installed does not provide this Gradle task.

The Minecraft 26.1.2 checks used NeoForge ModDevGradle, Java 25 for Minecraft and a separate test world. For project setup, test registration and structure templates, see [NeoForge’s Game Tests documentation](https://docs.neoforged.net/docs/misc/gametest/).

## Run an existing test

1. Check which game directory the project uses for `gameTestServer`. Make sure the test run loads KubeJS, Rhino and any mods the script needs.
2. Put the script in the appropriate folder under that directory. For example, if the game directory is `run`, recipe scripts go in `run/kubejs/server_scripts/`. If the build copies scripts into place, edit the source files it copies.
3. Open a terminal in the project folder containing `build.gradle` or `build.gradle.kts`. Run the command for your setup.

| Setup | Command |
| --- | --- |
| Windows PowerShell with the Gradle wrapper | `.\gradlew.bat runGameTestServer` |
| macOS or Linux with the Gradle wrapper | `./gradlew runGameTestServer` |
| Windows with Gradle installed and on the path | `gradle.bat runGameTestServer` |

## What it does

Gradle starts the test server, runs the selected tests and exits. The server checks only what the registered tests ask it to check. The verified suite covered startup registration, shaped and shapeless crafting, block entity callbacks and Minecraft’s built-in sanity test.

## Read the result

Check that the intended test ran, then look for the required-test summary. For example, one run reported `All 42 required tests passed :)`. Your count depends on the tests selected. Optional failures can still appear in the log even when Gradle reports `BUILD SUCCESSFUL`.

- **No tests matched.** Compare the selected test ID and enabled namespace with the registered test. An empty selection leaves the behavior unchecked.
- **The script failed to load.** [Read the first KubeJS error](read-errors.md) and check the script folder and dependencies.
- **The test ran but failed.** Compare the expected result with the actual item, count or world state at the tick the test checked.

Timing matters for brewing. In the verified Swiftness test, the stand still held the water bottle and ingredient at tick 399. At tick 405, the bottle contained Swiftness and the ingredient was gone. These are observation points for that test, not a fixed delay for every recipe.

Use a running client for checks that depend on what a player sees or does, such as a tooltip appearing or a key binding responding to input.
