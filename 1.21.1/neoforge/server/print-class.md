---
title: "List the methods on a Java class"
topic_id: core.server.print-class
kind: guide
folders:
  - server_scripts
examples:
  - core.server.print-class.example1
---

Save this in `kubejs/server_scripts/print-class.js`. Restart Minecraft and open a world.

## Syntax

`console.printClass(className, tree)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `className` | `'net.minecraft.core.BlockPos'` | The fully qualified class name. |
| `tree` | `true` | Include parent classes in the listing. |

## Example

```javascript
// Inspect a block position's Java class when a player joins.
PlayerEvents.loggedIn(event => {
	// Print the class named here and include its parent classes.
	console.printClass('net.minecraft.core.BlockPos', true)
})
```

## What it does

When a player joins, look in `logs/kubejs/server.log` for `BlockPos`, followed by `Vec3i` and `Object`. The listing can help identify a method to investigate. Some Java methods are unavailable to scripts.
