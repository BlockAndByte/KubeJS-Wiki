---
layout: wiki
title: "Set the scale of cows"
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../startup/index.md)

Use EntityJS to set the scale value for one species.

```javascript
// Apply the EntityJS change during startup
EntityJSEvents.modifyEntity(event => {
	// Set the scale of cows
	event.modify('minecraft:cow', builder => {
		builder.scale(entity => 1.5)
	})
})
```

## What it does

The server reports a scale of `1.5` for cows. Sheep retain their usual scale.
