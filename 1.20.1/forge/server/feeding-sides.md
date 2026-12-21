---
title: "Choose where to listen for feeding"
topic_id: core.server.feeding-sides
kind: guide
folders:
  - server_scripts
examples:
  - core.server.feeding-sides.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/feeding-sides.js`

## Syntax

`ItemEvents.entityInteracted(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:wheat'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `ItemEvents.entityInteracted` fires. |

## Example

```javascript
// Choose where to listen for feeding.
let cow = null,
	spawn = 0,
	feed = 0,
	hits = 0,
	deaths = 0,
	drops = 0
// The first argument selects the item. The function handles matching events.
ItemEvents.entityInteracted('minecraft:wheat', event => feed++)
```

## What it does

Feeding a cow wheat from the client fired `ItemEvents.entityInteracted` once on each side. The server confirmed the cow entered love mode and one of the two wheat items remained.
