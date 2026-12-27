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
  - core.startup.potion-basic
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).color(color)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:mob_effect_color'` | Registry name for the new entry. |
| `color` | `0x12ab34` | Colour used for rendering. |

## Example

```javascript
// Target the mob_effect registry and use the callback to register entries.
StartupEvents.registry('mob_effect', event => {
	// Register kubejs:mob_effect_color with the settings below.
	event.create('kubejs:mob_effect_color').color(0x12ab34)
})
```

### Example with optional settings

Replace `event.create('kubejs:mob_effect_color')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:mob_effect_color').beneficial()`

- `.beneficial()` Classifies the effect as beneficial.

## What it does

Stores `#12AB34` as the color value `1223476`.
