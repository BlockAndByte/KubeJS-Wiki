---
layout: wiki
title: "Override a fast eating time"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info('food-traits-reset ' + new Food().fastToEat().eatSeconds(3).getEatSeconds())
})
```

## What it does

Calls `fastToEat()` first and then sets the duration to three seconds. The getter returns `3`.
