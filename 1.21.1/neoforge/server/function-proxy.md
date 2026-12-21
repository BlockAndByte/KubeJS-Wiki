---
title: "Test a Java callback with a function proxy"
topic_id: core.server.function-proxy
kind: guide
folders:
  - server_scripts
examples:
  - core.server.function-proxy.example1
---

Save this in `kubejs/server_scripts/function-proxy.js`. Restart Minecraft and open a world.

## Syntax

`Java.makeFunctionProxy(type, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `Tint.TYPE_INFO` | The type information supplied by the item tint interface. |
| `callback` | `(stack, index) => { … }` | The function receives an item stack and a tint index and returns a color. |

## Example

```javascript
// Test a tint callback when a player joins.
PlayerEvents.loggedIn(event => {
	// Load the interface that accepts an item stack and a tint index.
	const Tint = Java.loadClass('dev.latvian.mods.kubejs.item.ItemTintFunction')
	// Pass the interface type and the function that chooses the color.
	const tint = Java.makeFunctionProxy(Tint.TYPE_INFO, (stack, index) => {
		return stack.id == 'minecraft:stick' && index == 1 ? Color.RED : Color.BLUE
	})
	// Make a stick stack in memory.
	const stick = Item.of('minecraft:stick')
	// Pass the stack and tint index 1 to the callback.
	const color = tint.getColor(stick, 1)
	// Log whether the callback returned red.
	console.info('Selected red ' + (color == Color.RED))
})
```

## What it does

Look for `Selected red true` in `logs/kubejs/server.log` when a player joins. Calling `getColor` invokes the callback on the stick with index 1. Index 0 returned blue in a separate check. The callback runs in memory and leaves the appearance of sticks in the game unchanged.
