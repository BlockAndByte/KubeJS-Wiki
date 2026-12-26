---
title: "Attach functions to a loot entry"
topic_id: addon.lootjs.attach-functions-to-a-loot-entry
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.attach-functions-to-a-loot-entry.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_attach-functions-to-a-loot-entry.js`. Restart Minecraft.

## Syntax

`entry.setCount(count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `count` | `3` | Number of items in the resulting stack. |

`entry.limitCount(min, max)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `min` | `1` | Lower bound of the range. |
| `max` | `2` | Upper bound of the range. |

`setCount(count)` sets a quantity. `limitCount(min, max)` restricts the quantity when the loot is rolled.

## Example

```javascript
// Check the function list on a new entry.
ServerEvents.loaded(event => {
	// Create a diamond entry.
	const entry = LootEntry.of('minecraft:diamond')
	// Set the stack size before capping it.
	entry.setCount(3)
	// Limit the count to a minimum of one and a maximum of two.
	entry.limitCount(1, 2)
	console.info('Functions: ' + entry.functions.size())
})
```

## What it does

The entry held two functions in its list. This example does not change a chest or roll the entry.
