---
layout: wiki
title: "Check an item ability"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_action with the settings below.
	event
		.create('kubejs:item_action')
		.canPerformAction((stack, ability) => ability.name() === 'hoe_till')
})
```

## What it does

The item ability check accepts `hoe_till` and rejects `axe_strip`.
