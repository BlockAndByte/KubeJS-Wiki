---
title: Clear the pickup delay
topic_id: core.server.entity-drop-instant
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-drop-instant.example
section: Server scripts
related:
  - core.server.entity-drop-never
  - core.server.entity-drop-keep
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`drop.setNoPickUpDelay()`

`drop.setDefaultPickUpDelay()`

`drop.setNoPickUpDelay()` clears the delay previously applied by `drop.setDefaultPickUpDelay()`.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const drop = event.server.overworld().createEntity('minecraft:item')
	drop.item = Item.of('minecraft:diamond_hoe')
	drop.setDefaultPickUpDelay()
	drop.setNoPickUpDelay()
	console.info('entity-drop-instant ' + drop.hasPickUpDelay())
})
```

## What it does

The example uses a diamond hoe item entity without spawning it. Clearing the default pickup delay makes the delay check return `false`. In a separate test, the player picked up an iron hoe within three ticks of spawning it at their feet. A stone hoe with the default delay was still on the ground at that point.
