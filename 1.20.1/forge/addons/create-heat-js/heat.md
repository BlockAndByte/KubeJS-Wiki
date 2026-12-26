---
title: "Count heat registration callbacks"
topic_id: addon.create-heat-js.heat
kind: guide
addon_id: create-heat-js
section: Addons
folders:
  - startup_scripts
examples:
  - addon.create-heat-js.heat.example1
---

Requires [Create Heat JS 1.20.1-0.0.1](https://modrinth.com/mod/create-heat-js/version/70J59rVJ).

`kubejs/startup_scripts/create-heat-js_heat.js`

Use the compatible Create 0.5.1.j setup listed below. The test with Create 6.0.8 failed at startup.

## Syntax

`CreateHeatJS.registerHeatEvent(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Receives the heat registration event. |

`CreateHeatJS.registerHeatEvent(callback)` invokes the supplied function during registration. Increment `global.heatCalls` to count invocations.

## Example

```javascript
// Count the calls made while collecting heat definitions.
global.heatCalls = 0

// Record each heat registration.
CreateHeatJS.registerHeatEvent(event => {
	global.heatCalls++
})
```

## What it does

The counter reached 74 with this mod set. The number can change with the installed mods. The tested setup used Create 0.5.1.j, KubeJS Create 2001.2.5-build.2, Vintage Improvements 0.2.0.3 and JEI 15.75.0.244.
