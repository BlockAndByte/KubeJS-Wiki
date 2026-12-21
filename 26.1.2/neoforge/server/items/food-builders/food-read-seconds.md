---
title: Read a configured eating time
topic_id: core.server.food-read-seconds
kind: guide
folders:
  - server_scripts
examples:
  - core.server.food-read-seconds.example
section: Server scripts
related:
  - core.server.food-traits-remaining
  - core.server.food-traits-reset
  - core.server.food-traits-amplifier
  - core.server.food-traits-duration
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`getEatSeconds()` reads the configured eating time in seconds. This check inspects the builder without consuming the item.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info('food-read-seconds ' + new Food().eatSeconds(2).getEatSeconds())
})
```

## What it does

Sets the eating time to two seconds. The builder returns `2` in the server log.
