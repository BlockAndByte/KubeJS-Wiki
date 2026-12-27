---
title: Register a beneficial effect
topic_id: core.startup.mob-effect-beneficial
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.mob-effect-beneficial.example
section: Startup scripts
related:
  - core.startup.mob-effect-category
  - core.startup.potion-multiple
  - core.startup.mob-effect-harmful
  - core.startup.register-a-mob-effect
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).beneficial()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:mob_effect_beneficial'` | Registry name for the new entry. |

## Example

```javascript
// Target the mob_effect registry and use the callback to register entries.
StartupEvents.registry('mob_effect', event => {
	// Register kubejs:mob_effect_beneficial with the settings below.
	event.create('kubejs:mob_effect_beneficial').beneficial()
})
```

### Example with optional settings

Replace `event.create('kubejs:mob_effect_beneficial')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:mob_effect_beneficial').color(0x12ab34)`

- `.color(0x12ab34)` Uses the effect color #12AB34.

## What it does

The registered effect returns `true` for the beneficial check.
