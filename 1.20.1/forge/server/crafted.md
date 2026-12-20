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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/crafted.js`

```javascript
// Pass the event filter and callback.
ItemEvents.crafted('minecraft:flint_and_steel', event =>
	console.info('CORE1201 crafted ' + event.item.id + ' END')
)
```

## What it does

Filter `ItemEvents.crafted` by `minecraft:flint_and_steel`. Moving the output from a crafting menu to the inventory delivered one item and exposed its ID through `event.item.id`. The event kept the result separate from the inventory. A constructed event reported a diamond hoe as its result and read an apple from slot 2 of the supplied container.
