---
title: Register a harmful effect
topic_id: core.startup.mob-effect-harmful
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.mob-effect-harmful.example
section: Startup scripts
related:
  - core.startup.potion-multiple
  - core.startup.mob-effect-beneficial
  - core.startup.register-a-mob-effect
  - core.startup.register-a-potion
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).harmful()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:mob_effect_harmful'` | Registry name for the new entry. |

## Example

```javascript
// Target the mob_effect registry and use the callback to register entries.
StartupEvents.registry('mob_effect', event => {
	// Register kubejs:mob_effect_harmful with the settings below.
	event.create('kubejs:mob_effect_harmful').harmful()
})
```

### Example with optional settings

Replace `event.create('kubejs:mob_effect_harmful')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:mob_effect_harmful').color(0x12ab34)`

- `.color(0x12ab34)` Uses the effect color #12AB34.

## What it does

Sets the registered effect category to `HARMFUL`.
