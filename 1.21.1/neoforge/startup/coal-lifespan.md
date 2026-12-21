---
title: "Set dropped item lifetime by stack size"
topic_id: core.startup.coal-lifespan
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.coal-lifespan.example1
---

Save this in `kubejs/startup_scripts/coal-lifespan.js`. Restart Minecraft and open a world.

## Syntax

`item['getEntityLifespan(java.util.function.ToIntBiFunction)'](callback)`

The callback receives the item stack and the level. Return a lifetime in ticks. The full Java signature selects the callback overload.

## Example

```javascript
// Change the lifetime of dropped coal.
ItemEvents.modification(event => {
	// Select coal and configure its item behavior.
	event.modify('minecraft:coal', item => {
		// Select the callback overload. It receives the dropped stack and its level.
		item['getEntityLifespan(java.util.function.ToIntBiFunction)']((stack, level) => {
			// Allow 150 ticks for each piece of coal in the stack.
			return stack.count * 150
		})
	})
})
```

## What it does

The script allows 150 ticks per piece of coal. Three pieces returned 450 ticks and a stack of 64 returned 9,600 ticks. A stick kept its 6,000-tick lifetime. These checks read the configured time directly.

## Issues

> Passing a function directly to `item.getEntityLifespan` made this build try to convert the function to an integer. Use the explicit signature shown above for a callback. A fixed number such as `item.getEntityLifespan(850)` worked without it.
