---
title: Choose a neutral effect category
topic_id: core.startup.mob-effect-category
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.mob-effect-category.example
section: Startup scripts
related:
  - core.startup.potion-explicit
  - core.startup.potion-basic
  - core.startup.potion-multiple
  - core.startup.mob-effect-beneficial
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.category('neutral')`.

## Example

```javascript
// Target the mob_effect registry and use the callback to register entries.
StartupEvents.registry('mob_effect', event => {
	// Register kubejs:mob_effect_category with the settings below.
	event.create('kubejs:mob_effect_category').category('neutral')
})
```

## What it does

Sets the registered effect category to `NEUTRAL`.
