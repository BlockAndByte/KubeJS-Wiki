---
title: "Prevent diamond pickup"
topic_id: core.server.prevent-pickup
kind: guide
folders:
  - server_scripts
examples:
  - core.server.prevent-pickup.example1
---

Save this in `kubejs/server_scripts/prevent-pickup.js`. Restart Minecraft and open a world.

## Syntax

`ItemEvents.canPickUp(item, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `minecraft:diamond` | Item that triggers the listener. |
| `callback` | `event => { ... }` | Runs before a player picks up a diamond. |

## Example

```javascript
// Listen for diamond interactions and run the callback for that item.
ItemEvents.canPickUp('minecraft:diamond', event => {
	// Keep the diamond out of the player inventory.
	event.cancel()
})
```

## What it does

The player could pick up a stick. The diamond stayed out of the inventory.
