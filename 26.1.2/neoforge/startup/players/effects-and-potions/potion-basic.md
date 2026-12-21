---
title: Add Speed to a potion
topic_id: core.startup.potion-basic
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.potion-basic.example
section: Startup scripts
related:
  - core.startup.mob-effect-modifier
  - core.startup.potion-explicit
  - core.startup.mob-effect-category
  - core.startup.potion-multiple
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`.effect(id)` supplies only the effect ID. The stored duration and amplifier both default to zero here.

## Example

```javascript
// Target the potion registry and use the callback to register entries.
StartupEvents.registry('potion', event => {
	// Register kubejs:potion_basic with the settings below.
	event.create('kubejs:potion_basic').effect('minecraft:speed')
})
```

## What it does

The Speed entry has duration 0 and amplifier 0. Specify a duration for a timed effect.
