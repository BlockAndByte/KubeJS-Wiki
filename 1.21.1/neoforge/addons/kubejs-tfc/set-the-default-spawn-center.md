---
title: "Set the default spawn center"
topic_id: addon.kubejs-tfc.set-the-default-spawn-center
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.set-the-default-spawn-center.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_set-the-default-spawn-center.js`. Restart Minecraft.

## Syntax

`event.setSpawnCenter(x, z)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `48` | X coordinate. |
| `z` | `-80` | Z coordinate. |

`setSpawnCenter(x, z)` sets both coordinates together. `spawnDistance` controls the spawn distance.

## Example

```javascript
// Change the default TerraFirmaCraft spawn center.
TFCEvents.defaultWorldSettings(event => {
	// Set the X and Z coordinates of the center.
	event.setSpawnCenter(48, -80)
	// Set the allowed spawn distance.
	event.spawnDistance = 640
	console.info('Center: ' + event.spawnCenterX + '/' + event.spawnCenterZ)
})
```

## What it does

The default settings callback reported X 48 and Z −80. The check reads the defaults and does not move an existing player.
