---
title: Set dropped item lifespan
topic_id: core.startup.item-lifespan
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-lifespan.example
section: Startup scripts
related:
  - core.startup.item-component
  - core.startup.item-width
  - core.startup.item-gaze
  - core.startup.item-stack
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`.getEntityLifespan(ticks)` sets a fixed lifetime on the builder. See [the callback form](item-dynamic-life.md) for a lifetime based on stack size.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_lifespan with the settings below.
	event.create('kubejs:item_lifespan').getEntityLifespan(900)
})
```

## What it does

The dropped item lifespan query returns 900 ticks.
