---
title: Set an item entity lifespan
topic_id: core.server.entity-drop-life
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-drop-life.example
section: Server scripts
related:
  - core.server.entity-drop-keep
  - core.server.entity-drop-countdown
  - core.server.entity-drop-delay
  - core.server.entity-drop-remaining
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Assign `drop.lifespan` in ticks to set the total lifespan of the item entity.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const drop = event.server.overworld().createEntity('minecraft:item')
	drop.item = Item.of('minecraft:diamond_hoe')
	drop.lifespan = 400
	console.info('entity-drop-life ' + drop.lifespan)
})
```

## What it does

The example uses a diamond hoe item entity without spawning it. The item reports a lifespan of 400 ticks.
