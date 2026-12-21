---
title: "Stop pigs from eating carrots"
topic_id: core.server.prevent-feeding
kind: guide
folders:
  - server_scripts
examples:
  - core.server.prevent-feeding.example1
---

Save this in `kubejs/server_scripts/prevent-feeding.js`. Restart Minecraft and open a world.

## Syntax

`ItemEvents.entityInteracted(item, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `minecraft:carrot` | Item that triggers the listener. |
| `callback` | `event => { ... }` | Runs when a player interacts with an entity using a carrot. |

## Example

```javascript
// Listen for carrot interactions and run the callback for that item.
ItemEvents.entityInteracted('minecraft:carrot', event => {
	// Cancel the interaction only for pigs.
	if (event.target.type === 'minecraft:pig') event.cancel()
})
```

## What it does

Using a carrot on a pig no longer put it into breeding mode. A potato still worked.
