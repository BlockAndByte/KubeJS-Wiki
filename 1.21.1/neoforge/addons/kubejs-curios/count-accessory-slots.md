---
title: "Count accessory slots at login"
topic_id: addon.kubejs-curios.count-accessory-slots
kind: guide
addon_id: kubejs-curios
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-curios.count-accessory-slots.example1
---

Requires [KubeJSCurios 2.0.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-curios_count-accessory-slots.js`. Restart Minecraft.

## Syntax

`player.curiosSlotCount` reads the total number of available Curios slots. The count depends on the slot definitions in your pack.

## Example

```javascript
// Read the player's Curios inventory when they join.
PlayerEvents.loggedIn(event => {
	// Count all available accessory slots, including empty ones.
	const slots = event.player.curiosSlotCount
	console.info('Accessory slots: ' + slots)
})
```

## What it does

The player had two empty ring slots and the log showed 2. An unknown slot type returned 0. Without configured slots the login message showed 0.
