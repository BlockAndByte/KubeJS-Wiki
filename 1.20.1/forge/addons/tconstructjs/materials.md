---
title: "Detect material definitions"
topic_id: addon.tconstructjs.materials
kind: guide
addon_id: tconstructjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.tconstructjs.materials.example1
---

Requires [TConstructJS 1.0.6](https://www.curseforge.com/minecraft/mc-mods/tconstructjs/files/8352452).

`kubejs/server_scripts/tconstructjs_materials.js`

## Syntax

`TConJSEvents.materialDefinition(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `TConJSEvents.materialDefinition` fires. |

## Example

```javascript
// Record when material definitions are collected.
TConJSEvents.materialDefinition(event => {
	global.materialsReady = true
})
```

## What it does

The server callback sets `global.materialsReady` to true when material definitions are collected.
