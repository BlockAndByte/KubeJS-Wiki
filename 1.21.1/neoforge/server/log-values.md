---
title: "Log several values on separate lines"
topic_id: core.server.log-values
kind: guide
folders:
  - server_scripts
examples:
  - core.server.log-values.example1
---

Save this in `kubejs/server_scripts/log-values.js`. Restart Minecraft and open a world.

## Syntax

`console.log(first, second)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `first` | `'Selected tool'` | The label printed on the first line. |
| `second` | `Item.of('minecraft:diamond_hoe').id` | The item ID printed on the next line. |

`Item.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:diamond_hoe'` | Item ID or stack used to create the stack. |

## Example

```javascript
// Write two messages when a player joins.
PlayerEvents.loggedIn(event => {
	// Log the label first and the diamond hoe's item ID second.
	console.log('Selected tool', Item.of('minecraft:diamond_hoe').id)
})
```

## What it does

When a player joins, `logs/kubejs/server.log` shows `Selected tool` on one line and `minecraft:diamond_hoe` on the next. Each argument gets its own log entry.
