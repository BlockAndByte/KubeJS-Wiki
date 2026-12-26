---
title: Prevent item despawning
topic_id: core.server.entity-drop-keep
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-drop-keep.example
section: Server scripts
related:
  - core.server.entity-drop-instant
  - core.server.entity-drop-never
  - core.server.entity-drop-countdown
  - core.server.entity-drop-life
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`drop.setNoDespawn()`

Call `drop.setNoDespawn()` and inspect `drop.age` for the special value that prevents despawning.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const drop = event.server.overworld().createEntity('minecraft:item')
	drop.item = Item.of('minecraft:diamond_hoe')
	drop.setNoDespawn()
	console.info('entity-drop-keep ' + drop.age)
})
```

## What it does

The example uses a diamond hoe item entity without spawning it. The item’s age changed to the no-despawn sentinel `-32768`.
