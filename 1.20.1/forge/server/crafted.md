---
title: "Detect a crafted item"
topic_id: core.server.crafted
kind: guide
folders:
  - server_scripts
examples:
  - core.server.crafted.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/crafted.js`

```javascript
// The first argument selects the item. The function handles matching events.
ItemEvents.crafted('minecraft:flint_and_steel', event =>
	console.info('crafted ' + event.item.id)
)
```

## What it does

Filter `ItemEvents.crafted` by `minecraft:flint_and_steel`. Moving the output from a crafting menu to the inventory delivered one item and exposed its ID through `event.item.id`. The event kept the result separate from the inventory. A constructed event reported a diamond hoe as its result and read an apple from slot 2 of the supplied container.
