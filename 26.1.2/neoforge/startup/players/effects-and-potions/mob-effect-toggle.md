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
  - core.startup.potion-icon
  - core.startup.potion-hidden
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'mob_effect'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`entity.addTag('effect_tick')`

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

## What it does

Disables the instant flag after enabling it. The registered effect reports `false` with the callback present.
