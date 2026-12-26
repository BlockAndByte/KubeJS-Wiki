---
title: "Detect fan registration"
topic_id: addon.kubejs-create-automation.fans
kind: guide
addon_id: kubejs-create-automation
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-create-automation.fans.example1
---

Requires [KubeJS Create Automation 0.9.0-forge](https://modrinth.com/mod/kubejs-create-automation/version/2KKFuJ0d).

`kubejs/startup_scripts/kubejs-create-automation_fans.js`

## Syntax

`KJSCAutoEvents.customFanRegistry(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `KJSCAutoEvents.customFanRegistry` fires. |

`KJSCAutoEvents.customFanRegistry(callback)` runs during fan registration. The script sets a flag without adding a fan.

## Example

```javascript
// Report when custom fan types can be registered.
KJSCAutoEvents.customFanRegistry(event => {
	global.fanReady = true
})
```

## What it does

The startup callback sets `global.fanReady` to true when custom fan definitions are collected. The test used Create 6.0.8 without JEI.
