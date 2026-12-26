---
title: "Count slots of one accessory type"
topic_id: addon.kubejs-curios.count-slots-of-one-accessory-type
kind: guide
addon_id: kubejs-curios
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-curios.count-slots-of-one-accessory-type.example1
---

Requires [KubeJSCurios 2.0.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-curios_count-slots-of-one-accessory-type.js`. Restart Minecraft.

## Syntax

`event.player.getCuriosSlotCount(slot)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `slot` | `'ring'` | Slot type whose available positions should be counted. |

`getCuriosSlotCount(slot)` accepts a slot name such as `ring`. Use `curiosSlotCount` for the total across slot types.

## Example

```javascript
// Check the ring slots available to a player at login.
PlayerEvents.loggedIn(event => {
	// Count only slots registered as rings.
	const rings = event.player.getCuriosSlotCount('ring')
	console.info('Ring slots: ' + rings)
})
```

## What it does

With two ring slots configured, the player logged a count of 2. The count stayed at 2 after we filled the first slot. Your pack determines which slots exist.
