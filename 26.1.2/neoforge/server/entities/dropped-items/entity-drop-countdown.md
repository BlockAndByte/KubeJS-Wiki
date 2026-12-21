---
title: Read the time until despawn
topic_id: core.server.entity-drop-countdown
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-drop-countdown.example
section: Server scripts
related:
  - core.server.entity-drop-never
  - core.server.entity-drop-keep
  - core.server.entity-drop-life
  - core.server.entity-drop-delay
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `drop.ticksUntilDespawn` after setting `drop.lifespan`. The item starts at age zero in this example.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const drop = event.server.overworld().createEntity('minecraft:item')
	drop.item = Item.of('minecraft:diamond_hoe')
	drop.lifespan = 825
	console.info('entity-drop-countdown ' + drop.ticksUntilDespawn)
})
```

## What it does

The example uses a diamond hoe item entity without spawning it. A newly created item with a lifespan of 825 reports 825 ticks remaining.
