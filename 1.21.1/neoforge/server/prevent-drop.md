---
title: "Return a dropped tool"
topic_id: core.server.prevent-drop
kind: guide
folders:
  - server_scripts
examples:
  - core.server.prevent-drop.example1
---

Save this in `kubejs/server_scripts/prevent-drop.js`. Restart Minecraft and open a world.

## Syntax

`ItemEvents.dropped(item, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:diamond_hoe'` | Item that triggers the listener. |
| `callback` | `event => { … }` | Runs when a player drops a diamond hoe. |

## Example

```javascript
// Watch for a diamond hoe and run the callback when a player drops one.
ItemEvents.dropped('minecraft:diamond_hoe', event => {
	// Give back a copy of the hoe before cancelling the drop.
	event.player.give(event.item.copy())
	// Stop the original item from appearing on the ground.
	event.cancel()
})
```

## What it does

When a player drops the selected diamond hoe, the script gives them a copy before cancelling the original drop. The player kept one tool with the same damage. A stick dropped normally.

## Issues

> Calling `event.cancel()` alone left the player without the hoe. No hoe appeared on the ground either. This example covers a drop from the selected slot.
