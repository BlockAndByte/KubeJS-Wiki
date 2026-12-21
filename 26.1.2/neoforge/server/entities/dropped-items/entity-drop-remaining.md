---
title: Set the time until despawn
topic_id: core.server.entity-drop-remaining
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-drop-remaining.example
section: Server scripts
related:
  - core.server.entity-drop-life
  - core.server.entity-drop-delay
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Set `drop.ticksUntilDespawn` to the number of ticks remaining for this item entity.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const drop = event.server.overworld().createEntity('minecraft:item')
	drop.item = Item.of('minecraft:diamond_hoe')
	drop.ticksUntilDespawn = 250
	console.info('entity-drop-remaining ' + drop.ticksUntilDespawn)
})
```

## What it does

The example uses a diamond hoe item entity without spawning it. The item reports 250 ticks remaining before despawn.
