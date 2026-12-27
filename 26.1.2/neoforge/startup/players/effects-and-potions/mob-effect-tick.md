---
title: Run an effect tick callback
topic_id: core.startup.mob-effect-tick
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.mob-effect-tick.example
section: Startup scripts
related:
  - core.startup.register-a-potion
  - core.startup.mob-effect-instant
  - core.startup.potion-basic
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'mob_effect'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).effectTick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:mob_effect_tick'` | Registry name for the new entry. |
| `callback` | `(entity, amplifier) => { … }` | Runs when the active status effect ticks. |

`entity.addTag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'effect_level_' + amplifier` | Scoreboard tag added to the entity. |

`.effectTick(callback)` supplies the affected entity and the zero-based amplifier.

## Example

```javascript
// Target the mob_effect registry and use the callback to register entries.
StartupEvents.registry('mob_effect', event => {
	// Register kubejs:mob_effect_tick with the settings below.
	event
		.create('kubejs:mob_effect_tick')
		.effectTick((entity, amplifier) => entity.addTag('effect_level_' + amplifier))
})
```

### Example with optional settings

Replace `event.create('kubejs:mob_effect_tick')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:mob_effect_tick').beneficial().color(0x12ab34)`

- `.beneficial()` Classifies the effect as beneficial.
- `.color(0x12ab34)` Uses the effect color #12AB34.

## What it does

The callback adds a tag containing the amplifier. Calling the effect tick with amplifier 2 added `effect_level_2` to an unspawned chicken.
