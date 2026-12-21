---
title: Set an effect color
topic_id: core.startup.mob-effect-color
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.mob-effect-color.example
section: Startup scripts
related:
  - core.startup.potion-level
  - core.startup.potion-time
  - core.startup.potion-particles
  - core.startup.potion-icon
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.color(0x12ab34)`.

## Example

```javascript
// Target the mob_effect registry and use the callback to register entries.
StartupEvents.registry('mob_effect', event => {
	// Register kubejs:mob_effect_color with the settings below.
	event.create('kubejs:mob_effect_color').color(0x12ab34)
})
```

## What it does

Stores `#12AB34` as the color value `1223476`.
