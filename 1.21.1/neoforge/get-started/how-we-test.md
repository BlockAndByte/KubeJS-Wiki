---
title: How we test
topic_id: core.get-started.how-we-test
kind: getting-started
section: Get started with KubeJS
---

We run our examples in Minecraft and check what changes in the game. A script can load without errors and still leave the game exactly as it was.

Take a recipe that turns a block of clay into four clay balls. If we replace that recipe, we check that the old recipe ID is gone, the new one accepts clay, and the result is **four** clay balls. That tells us what the game registered. To check the machine itself, we also need to put clay in it, let it finish, and inspect the output.

## How we set up a test

We keep a separate Minecraft instance for each version and record the exact builds of the mod loader, KubeJS, and the other mods involved. We enable the addon we’re checking and the mods it needs. If two recipe viewers conflict, we test them separately.

We use disposable worlds so we can change game rules, clear inventories, and repeat a test without disturbing an existing save. Independent checks can run in separate instances at the same time.

## How we choose what to test

We start with the mod’s documentation, source code, and installed JAR. Community scripts give us examples of how people use a feature in a modpack.

Where supported, we regenerate **ProbeJS** and **KubeJS Offline Documentation** whenever the active mod list changes. These tools help us find events, properties, methods, and the different ways a method can be called. We still need to try each call in a script. A method listed in the Java source may be unavailable to JavaScript.

## How we run an example

Before we start Minecraft, we decide what result would count as a pass. We keep the script small and use vanilla items, blocks, and existing recipes wherever possible.

| Script folder | What we check there |
| --- | --- |
| `kubejs/startup_scripts` | Registrations and changes that happen when Minecraft starts |
| `kubejs/server_scripts` | Recipes, loot, player actions, and world events |
| `kubejs/client_scripts` | Controls, screens, models, and rendering |

We use GameTests, commands, logs, and direct checks of game data where they can answer the question. When timing matters, we wait for the action to finish. For example, a brewing stand needs time to turn its ingredients into potions.

We also check what should stay the same. When we changed a pig’s maximum health to 30, we created a cow alongside it. The pig had 30 health points and the cow still had 10. Checking both helped us confirm that the change applied to the intended mob.

Some questions need a different test. We open the game window to inspect a texture, connect a second player to check who receives a message, or restart the world to see whether saved data survives.

## What happens when a check fails

We read the logs, check the installed versions and dependencies, and reduce the script to the smallest example that still shows the problem. Then we try again. This helps us tell a mistake in the example from a limitation in that version of the mod.

We describe confirmed problems under **Issues**. If we find a workaround, we test it separately before recommending it.

## What a verified example means

We keep the script, expected result, actual result, logs, and file hashes so we can trace a check back to the files we used. Before publishing, we check the rendered examples against the tested scripts and validate the wiki’s links and navigation.

Read **What it does** to see what we observed. A working example covers the behavior and version described on that page. Other argument combinations, mod combinations, and Minecraft versions need their own checks.

When a mod updates, we compare the versions and focus on features that changed or were added.
