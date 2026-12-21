---
title: Calculate dropped item lifespan
topic_id: core.startup.item-dynamic-life
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-dynamic-life.example
section: Startup scripts
related:
  - core.startup.item-snow
  - core.startup.item-action
  - core.startup.item-gaze-check
  - core.startup.item-immune
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

Select `getEntityLifespan(java.util.function.ToIntBiFunction)` on the item builder. The function receives the dropped stack and level and returns the lifetime in ticks.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_dynamic_life with the settings below.
	event
		.create('kubejs:item_dynamic_life')
		['getEntityLifespan(java.util.function.ToIntBiFunction)'](
			(stack, level) => 500 + stack.getCount()
		)
})
```

## What it does

The explicit Java signature selects the callback overload. The callback adds the stack count to 500, returning 501 ticks for one item.

## Issues

> Calling `getEntityLifespan` directly with the same function selected the integer overload and stopped registration with `Cannot convert Function to int`. Use the signature shown above.
