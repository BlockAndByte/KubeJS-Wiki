---
title: "Set custom shears durability"
topic_id: core.startup.shears
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.shears.example1
---

Save this in `kubejs/startup_scripts/shears.js`. Restart the server.

## Syntax

`.maxDamage(uses)` gives the newly registered shears explicit durability.

## Example

```javascript
// Select the item registry and supply its callback.
StartupEvents.registry('item', event => {
	// Give the item ID and shears type before setting durability.
	event.create('durable_shears', 'shears').maxDamage(238)
})
```

## What it does

Shears created without a durability setting reported zero maximum damage. Explicitly setting it to 238 gave the second pair 238 durability.
