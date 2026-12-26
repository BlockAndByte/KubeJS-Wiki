---
title: "Count ring slots through Curios access"
topic_id: addon.kubejs-curios.count-ring-slots-through-curios-access
kind: guide
addon_id: kubejs-curios
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-curios.count-ring-slots-through-curios-access.example1
---

Requires [KubeJSCurios 2.0.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-curios_count-ring-slots-through-curios-access.js`. Restart Minecraft.

## Syntax

`event.player.curios()`

`slots.hasInventory()`

`slots.getSlotCount(name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'ring'` | Identifies the slot type to count. |

`curios()` exposes the player’s Curios inventory helpers. Check `hasInventory()` before reading `getSlotCount(name)`.

## Example

```javascript
// Count ring slots on login.
PlayerEvents.loggedIn(event => {
	// Get the player's Curios access object.
	const slots = event.player.curios()
	if (slots.hasInventory()) {
		console.info('Ring count: ' + slots.getSlotCount('ring'))
	}
})
```

## What it does

The test player had two ring slots. The count depends on the slot definitions installed in the pack. An empty slot still counts.
