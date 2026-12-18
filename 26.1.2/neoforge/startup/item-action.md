---
title: Check an item ability
topic_id: core.startup.item-action
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-action.example
section: Startup scripts
related:
  - core.startup.item-meal
  - core.startup.item-dynamic-life
  - core.startup.item-gaze-check
  - core.startup.item-piglin-check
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
