---
title: "Export declarations without the full class scan"
topic_id: addon.probejs-legacy.bindings
kind: reference
addon_id: probejs-legacy
section: Addons
---

Requires [ProbeJS Legacy 6.3.4](https://modrinth.com/mod/probejs-legacy/version/SxXTcfMD).

## What it does

Use ProbeJS Legacy on its own. Close Minecraft and open `.probe/probe-settings.json` in the game folder. Set `"Class Scanner"` to `"NONE"` and `"Mods with forced Full Scanning"` to `[]`. Keep the remaining settings intact. Restart, open a world and run `/probejs dump`.

The export wrote declarations under `.probe/startup`, `.probe/server`, `.probe/client` and `.probe/shared`. Classes discovered only by scanning may be absent.

## Issues

> On this Forge installation, the default forced Minecraft scan raised a filesystem error. Changing the class scanner alone left the forced scan enabled.
