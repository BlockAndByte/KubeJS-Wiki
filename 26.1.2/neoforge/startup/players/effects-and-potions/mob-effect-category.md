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
  - core.startup.potion-basic
  - core.startup.potion-multiple
  - core.startup.mob-effect-beneficial
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).category(category)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:mob_effect_category'` | Registry name for the new entry. |
| `category` | `'neutral'` | Category assigned to the entry. |

## Example

```javascript
// Target the mob_effect registry and use the callback to register entries.
StartupEvents.registry('mob_effect', event => {
	// Register kubejs:mob_effect_category with the settings below.
	event.create('kubejs:mob_effect_category').category('neutral')
})
```

### Example with optional settings

Replace `event.create('kubejs:mob_effect_category')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:mob_effect_category').color(0x12ab34)`

- `.color(0x12ab34)` Uses the effect color #12AB34.

## What it does

Sets the registered effect category to `NEUTRAL`.
