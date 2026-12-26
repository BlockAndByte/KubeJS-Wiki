---
title: "Detect crop registration"
topic_id: addon.kubejs-mystical-agriculture.crop
kind: guide
addon_id: kubejs-mystical-agriculture
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-mystical-agriculture.crop.example1
---

Requires [KubeJS Mystical Agriculture 0.1.0](https://modrinth.com/mod/kubejs-mystical-agriculture/version/i4KUrDi8).

`kubejs/startup_scripts/kubejs-mystical-agriculture_crop.js`

## Syntax

`MysticalAgricultureStartupEvents.crop(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `MysticalAgricultureStartupEvents.crop` fires. |

## Example

```javascript
// Record when crop registration runs.
MysticalAgricultureStartupEvents.crop(event => {
	global.cropEvent = true
})
```

## What it does

The crop callback sets `global.cropEvent` to true during startup.
