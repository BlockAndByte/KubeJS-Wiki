---
title: "Inspect an item stack in the log"
topic_id: core.server.print-object
kind: guide
folders:
  - server_scripts
examples:
  - core.server.print-object.example1
---

Save this in `kubejs/server_scripts/print-object.js`. Restart Minecraft and open a world.

## Syntax

`console.printObject(object)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `object` | `stack` | Object whose properties should be printed to the log. |

Pass the object you want to inspect. The example creates one diamond hoe in memory.

## Example

```javascript
// Inspect a diamond hoe stack when a player joins.
PlayerEvents.loggedIn(event => {
	// Build a stack in memory without giving the player an item.
	const stack = Item.of('minecraft:diamond_hoe')
	console.printObject(stack)
})
```

## What it does

When a player joins, the server log includes `1 minecraft:diamond_hoe` and the stack’s hash code. The script leaves the player's inventory alone.
