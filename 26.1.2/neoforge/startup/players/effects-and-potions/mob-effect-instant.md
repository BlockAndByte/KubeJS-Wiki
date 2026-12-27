---
title: Register an instant effect
topic_id: core.startup.mob-effect-instant
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.mob-effect-instant.example
section: Startup scripts
related:
  - core.startup.register-a-mob-effect
  - core.startup.register-a-potion
  - core.startup.mob-effect-tick
  - core.startup.potion-basic
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'mob_effect'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).effectTick(callback).instant()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:mob_effect_instant'` | Registry name for the new entry. |
| `callback` | `(entity, amplifier) => { … }` | Runs when the active status effect ticks. |

`entity.addTag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'effect_tick'` | Scoreboard tag added to the entity. |

## Example

```javascript
// Target the mob_effect registry and use the callback to register entries.
StartupEvents.registry('mob_effect', event => {
	// Register kubejs:mob_effect_instant with the settings below.
	event
		.create('kubejs:mob_effect_instant')
		.effectTick((entity, amplifier) => entity.addTag('effect_tick'))
		.instant()
})
```

### Example with optional settings

Replace `event.create('kubejs:mob_effect_instant')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:mob_effect_instant').beneficial().color(0x12ab34)`

- `.beneficial()` Classifies the effect as beneficial.
- `.color(0x12ab34)` Uses the effect color #12AB34.

## What it does

The registered effect reports that it is instantaneous. Supply `effectTick` as well as `instant()`. The instant flag alone returned `false` without a callback.
