---
title: "Add a player accessory slot"
topic_id: addon.kubejs-curios.add-a-player-accessory-slot
kind: guide
addon_id: kubejs-curios
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-curios.add-a-player-accessory-slot.example1
---

Requires [KubeJSCurios 2.0.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-curios_add-a-player-accessory-slot.js`. Restart Minecraft.

## Syntax

`addCurioSlot(name)` defines a slot. `addCurioEntity(name)` creates a separate assignment. `player()` selects players and `slots(name)` lists the slot to assign.

## Example

```javascript
// Define a slot after mod data has loaded.
ServerEvents.generateData('after_mods', event => {
	// Add two slots with a ring icon.
	event.addCurioSlot('trinket')
		.replace(true)
		.operation('set')
		.size(2)
		.order(31)
		.icon('curios:slot/empty_ring_slot')
		.validators('curios:tag')
		.dropRule('always_keep')
		.renderToggle(false)
		.addCosmetic(true)
		.useNativeGui(true)
	// Give players access to the new slot type.
	event.addCurioEntity('player_trinkets').replace(false).player().slots('trinket')
})
```

## What it does

The player had two trinket slots. The registry reported the ring icon and the keep-on-death rule. The test reads the rule and does not kill the player.
