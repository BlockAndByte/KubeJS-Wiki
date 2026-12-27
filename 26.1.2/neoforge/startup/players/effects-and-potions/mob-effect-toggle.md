---
title: Turn off instant application
topic_id: core.startup.mob-effect-toggle
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.mob-effect-toggle.example
section: Startup scripts
related:
  - core.startup.potion-basic
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'mob_effect'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).effectTick(callback).instant().instant(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:mob_effect_toggle'` | Registry name for the new entry. |
| `callback` | `(entity, amplifier) => { … }` | Runs when the active status effect ticks. |
| `enabled` | `false` | Controls whether the effect is applied instantly. |

`entity.addTag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'effect_tick'` | Scoreboard tag added to the entity. |

## Example

```javascript
// Target the mob_effect registry and use the callback to register entries.
StartupEvents.registry('mob_effect', event => {
	// Register kubejs:mob_effect_toggle with the settings below.
	event
		.create('kubejs:mob_effect_toggle')
		.effectTick((entity, amplifier) => entity.addTag('effect_tick'))
		.instant()
		.instant(false)
})
```

### Example with optional settings

Replace `event.create('kubejs:mob_effect_toggle')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:mob_effect_toggle').beneficial().color(0x12ab34)`

- `.beneficial()` Classifies the effect as beneficial.
- `.color(0x12ab34)` Uses the effect color #12AB34.

## What it does

Disables the instant flag after enabling it. The registered effect reports `false` with the callback present.
