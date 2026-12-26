---
title: "Detect Tetra data registration"
topic_id: addon.tetra-data-kubejs.register
kind: guide
addon_id: tetra-data-kubejs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.tetra-data-kubejs.register.example1
---

Requires [Tetra Data KubeJS 1.3.3](https://www.curseforge.com/minecraft/mc-mods/tetra-data-kubejs/files/9752675).

`kubejs/startup_scripts/tetra-data-kubejs_register.js`

## Syntax

`hp_TetraDataEvents.register(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `hp_TetraDataEvents.register` fires. |

## Example

```javascript
// Detect the Tetra registration phase.
hp_TetraDataEvents.register(event => {
	global.tetraRegistered = true
})
```

## What it does

The startup handler sets `global.tetraRegistered` to true.
