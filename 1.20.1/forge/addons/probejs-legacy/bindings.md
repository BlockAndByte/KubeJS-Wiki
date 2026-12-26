---
title: "Export declarations without the full class scan"
topic_id: addon.probejs-legacy.bindings
kind: reference
addon_id: probejs-legacy
section: Addons
---

Requires [ProbeJS Legacy 6.3.4](https://modrinth.com/mod/probejs-legacy/version/SxXTcfMD).

## Keep event scanning enabled

Close Minecraft and open `.probe/probe-settings.json` in the game folder. Keep `"Class Scanner"` set to `"EVENTS"` and set `"Mods with forced Full Scanning"` to `[]`. Restart Minecraft, enter the world and run `/probejs dump`.

Two exports produced the same 2,173 declaration files across `.probe/startup`, `.probe/server`, `.probe/client` and `.probe/shared`. Setting the scanner to `"NONE"` with the forced list empty also worked, but produced 1,981 files. Counts depend on the loaded mods.

## Issues

> On Forge 47.4.28, forced scanning logged `UnsupportedOperationException: Path not associated with default file system.` The dump can finish while skipping classes. Changing only the scanner to `"NONE"` leaves the forced list active.

A direct check of the Legacy scanner found 354 classes in the EntityJS 0.7.7 JAR and 752 in the KubeJS build 26 JAR using ordinary file paths. Opening those same archives as virtual filesystems returned zero classes and logged an exception. Forge supplies the paths for an in-game export. Moving the instance to another directory has not been shown to fix this.
