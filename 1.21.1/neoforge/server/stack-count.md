---
title: "Change the number of items in a stack"
topic_id: core.server.stack-count
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-count.example1
---

Save this in `kubejs/server_scripts/stack-count.js`. Restart Minecraft and open a world.

## Syntax

`stack.withCount(count)`

The requested item count. Read the returned stack to get its count.

## Example

```javascript
// Change the number of items in a stack.
ServerEvents.loaded(event => {
	console.info('stack-count ' + Item.of('minecraft:stick').withCount(5).count)
})
```

## What it does

The returned stack holds five sticks. On server startup the log shows `stack-count 5`.
