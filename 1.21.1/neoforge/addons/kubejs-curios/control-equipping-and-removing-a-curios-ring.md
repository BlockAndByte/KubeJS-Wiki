---
title: "Control equipping and removing a Curios ring"
topic_id: addon.kubejs-curios.control-equipping-and-removing-a-curios-ring
kind: guide
addon_id: kubejs-curios
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-curios.control-equipping-and-removing-a-curios-ring.example1
---

Requires [KubeJSCurios 2.0.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-curios_control-equipping-and-removing-a-curios-ring.js`. Restart Minecraft.

## Syntax

`event.setResult(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'true'` | Result passed back to the caller. |

`event.setResult(value)` overrides the decision in each event. `event.types` lists affected slot types. Use a disposable test item when blocking removal.

## Example

```javascript
// Limit the policy to emeralds in a player's ring slot.
function isEmeraldRing(event) {
	return event.stack.id == 'minecraft:emerald' && event.slotContext.identifier() == 'ring'
		&& event.player && event.entity == event.player
		&& event.level && event.server && event.registries
}

// Allow the player to put on the emerald.
CuriosJSEvents.canEquip(event => {
	if (isEmeraldRing(event)) event.setResult('true')
})

// Prevent normal removal of the emerald.
CuriosJSEvents.canUnequip(event => {
	if (isEmeraldRing(event)) event.setResult('false')
})

// Remember whether a ring slot was updated.
CuriosJSEvents.slotModifiersUpdated(event => {
	event.player.persistentData.updatedRing = event.types.contains('ring')
})
```

## What it does

On the server event bus the emerald returned `TRUE` for equipping and `FALSE` for removal. A stick kept its original unset result. The slot update included the ring. This checks event decisions separately from the inventory screen.
