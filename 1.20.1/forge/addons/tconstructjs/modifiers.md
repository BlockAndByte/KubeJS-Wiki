---
title: "Detect modifier registration"
topic_id: addon.tconstructjs.modifiers
kind: guide
addon_id: tconstructjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.tconstructjs.modifiers.example1
---

Requires [TConstructJS 1.0.6](https://www.curseforge.com/minecraft/mc-mods/tconstructjs/files/8352452).

`kubejs/startup_scripts/tconstructjs_modifiers.js`

## What it does

The startup event sets `global.modifiersReady` to true.

```javascript
// Record when Tinkers’ Construct collects modifiers.
TConJSEvents.modifierRegistry(event => {
	global.modifiersReady = true
})
```
