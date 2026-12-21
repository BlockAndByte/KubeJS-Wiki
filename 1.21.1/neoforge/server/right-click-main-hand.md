---
title: "Count stick clicks once when both hands hold sticks"
topic_id: core.server.right-click-main-hand
kind: guide
folders:
  - server_scripts
examples:
  - core.server.right-click-main-hand.example1
---

Save this in `kubejs/server_scripts/right-click-main-hand.js`. Restart Minecraft and open a world.

## Syntax

`ItemEvents.firstRightClicked(item, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:stick'` | The item that must be in the hand being checked. |
| `callback` | `event => { ... }` | Skip the offhand before changing the counter. |

## Example

```javascript
// Match a stick and run the callback when the player starts a right-click.
ItemEvents.firstRightClicked('minecraft:stick', event => {
	if (event.hand != 'main_hand') return

	// Read the player's saved data.
	const data = event.player.persistentData
	// Save the updated count under stickUses.
	data.putInt('stickUses', data.getInt('stickUses') + 1)
})
```

## What it does

The `stickUses` counter increases once for a right-click with a stick in the main hand, even if both hands hold sticks. A stick in the offhand alone leaves the counter unchanged. Left-clicking also leaves it unchanged.

The check passed click messages to the server handler. See [how the server checks each hand](first-click-hands.html).
