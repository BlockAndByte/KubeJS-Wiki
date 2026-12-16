---
layout: wiki
title: "Read a configured eating time"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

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
