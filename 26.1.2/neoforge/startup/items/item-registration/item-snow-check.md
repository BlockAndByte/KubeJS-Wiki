---
title: Check the stack for powder snow
topic_id: core.startup.item-snow-check
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-snow-check.example
section: Startup scripts
related:
  - core.startup.item-gaze-check
  - core.startup.item-piglin-check
  - core.startup.item-remainder
  - core.startup.item-color
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`.canWalkOnPowderedSnow(callback)` passes the stack and entity. The example requires exactly one item.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_snow_check with the settings below.
	event
		.create('kubejs:item_snow_check')
		.canWalkOnPowderedSnow((stack, entity) => stack.getCount() === 1)
})
```

## What it does

The callback checks the stack count. A one-item stack passed the powder snow check.
