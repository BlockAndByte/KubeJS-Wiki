---
title: "Look up player ring slots"
topic_id: addon.kubejs-curios.look-up-player-ring-slots
kind: guide
addon_id: kubejs-curios
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-curios.look-up-player-ring-slots.example1
---

Requires [KubeJSCurios 2.0.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-curios_look-up-player-ring-slots.js`. Restart Minecraft.

## Syntax

`event.player.getEntityCuriosRegistrySlots().containsKey(name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'ring'` | Name used to identify the entry. |

`getEntityCuriosRegistrySlots()` returns slot definitions for the entity. `containsKey(name)` checks for a slot identifier.

## Example

```javascript
// Check whether the player has access to ring slots.
PlayerEvents.loggedIn(event => {
	// Look up the ring slot definition for this player.
	const rings = event.player.getEntityCuriosRegistrySlots().containsKey('ring')
	console.info('Ring slots registered: ' + rings)
})
```

## What it does

The player had the ring slot in this setup. The same lookup returned false without a ring slot assigned to players. Slot registration and the number of equipped rings are separate checks.
