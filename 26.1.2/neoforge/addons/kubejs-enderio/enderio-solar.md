---
title: Limit a solar soul to nighttime
topic_id: addon.kubejs-enderio.enderio-solar
kind: guide
addon_id: kubejs-enderio
folders:
  - server_scripts
examples:
  - addon.kubejs-enderio.enderio-solar.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Change the soul data that Ender IO loads for this entity.

## Syntax

`event.solar(entity, day, night, dimension)` Disable daytime and allow nighttime in the specified dimension.

## Example

```javascript
// Change one Ender IO soul entry when server data loads.
EnderIOEvents.soulData(event => {
	// Limit a solar soul to nighttime for the selected entity.
	// Entity, daytime, nighttime, dimension.
	event.solar('minecraft:cow', false, true, 'minecraft:overworld')
	console.info('Updated solar soul data')
})
```

## What it does

The cow solar entry allowed nighttime, disabled daytime and specified the Overworld.
