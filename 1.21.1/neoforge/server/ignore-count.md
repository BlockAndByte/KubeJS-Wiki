---
title: "Compare stacks without comparing counts"
topic_id: core.server.ignore-count
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ignore-count.example1
---

Save this in `kubejs/server_scripts/ignore-count.js`. Restart Minecraft and open a world.

## Syntax

`Item.of(value).equalsIgnoringCount(other)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:stick'` | Item ID or stack used to create the stack. |
| `other` | `Item.of('minecraft:stick', 3)` | Second value to compare. |

The second stack. Both item type and components matter, but quantity does not.

## Example

```javascript
// Compare stacks without comparing counts.
ServerEvents.loaded(event => {
	// Compare a single stick with a stack of sticks, using the item ID and a count of 3.
	console.info('ignore-count ' + Item.of('minecraft:stick').equalsIgnoringCount(Item.of('minecraft:stick', 3)))
})
```

## What it does

One stick and three sticks match when the count is ignored. On server startup the log shows `ignore-count true`.

## Related tasks

- [Inspect counts and stack data](../get-started/inspect-held-item.md)
