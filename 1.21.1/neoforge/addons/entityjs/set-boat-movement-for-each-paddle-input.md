---
title: "Set boat movement for each paddle input"
topic_id: addon.entityjs.set-boat-movement-for-each-paddle-input
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.set-boat-movement-for-each-paddle-input.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_set-boat-movement-for-each-paddle-input.js`. Restart Minecraft.

## Syntax

`event.create(id, type).forwardBoatSpeed(callback).backwardsBoatSpeed(callback).turningBoatSpeed(callback).getDropItem(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:canal_boat'` | Registry name for the new entry. |
| `type` | `'minecraft:boat'` | Selects the builder type. |
| `forwardBoatSpeed.callback` | `boat => { … }` | Determines forward movement speed for the boat. |
| `backwardsBoatSpeed.callback` | `boat => { … }` | Determines reverse movement speed for the boat. |
| `turningBoatSpeed.callback` | `boat => { … }` | Determines how quickly the boat turns. |
| `getDropItem.callback` | `boat => { … }` | Selects the item the entity drops. |

`forwardBoatSpeed`, `backwardsBoatSpeed` and `turningBoatSpeed` each accept a function of the boat. Provide a positive magnitude for reverse movement.

## Example

```javascript
// Set separate movement amounts for an EntityJS boat.
StartupEvents.registry('entity_type', event => {
	// Choose the new ID and the boat builder.
	event.create('kubejs:canal_boat', 'minecraft:boat')
		.forwardBoatSpeed(boat => 0.125)
		.backwardsBoatSpeed(boat => 0.05)
		.turningBoatSpeed(boat => 0.025)
		.getDropItem(boat => Blocks.OAK_PLANKS.asItem())
})
```

## What it does

With a passenger, forward input added 0.125 along Z, reverse added −0.05 and a turn alone added about 0.025. Without a passenger the same forward input added zero. These are single control steps before drag. Supply assets before displaying the boat.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
