---
title: "Detect peripheral registration"
topic_id: addon.kubejs-pluscc-tweaked.peripheral
kind: guide
addon_id: kubejs-pluscc-tweaked
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-pluscc-tweaked.peripheral.example1
---

Requires [KubeJS + CC Tweaked 1.0.1-beta](https://modrinth.com/mod/kubejs-pluscc-tweaked/version/lgxMlIXC).

`kubejs/startup_scripts/kubejs-pluscc-tweaked_peripheral.js`

## Syntax

`ComputerCraftEvents.peripheral(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ComputerCraftEvents.peripheral` fires. |

## Example

```javascript
// Record when ComputerCraft registers peripherals.
ComputerCraftEvents.peripheral(event => {
	global.peripheralReady = true
})
```

## What it does

The startup callback sets `global.peripheralReady` to true.
