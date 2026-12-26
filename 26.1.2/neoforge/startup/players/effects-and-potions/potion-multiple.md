---
title: Combine two potion effects
topic_id: core.startup.potion-multiple
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.potion-multiple.example
section: Startup scripts
related:
  - core.startup.potion-basic
  - core.startup.mob-effect-category
  - core.startup.mob-effect-beneficial
  - core.startup.mob-effect-harmful
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).effect(id, ticks, amplifier).effect(id, ticks, amplifier)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:potion_multiple'` | Registry name for the new entry. |
| `effect.id` | `'minecraft:speed'` | Identifier of the status effect. |
| `effect.ticks` | `300` | Duration of the effect in game ticks. |
| `effect.amplifier` | `1` | Effect strength, starting at zero for level I. |
| `effect.id (2)` | `'minecraft:haste'` | Identifier of the status effect. |
| `effect.ticks (2)` | `200` | Duration of the effect in game ticks. |
| `effect.amplifier (2)` | `0` | Effect strength, starting at zero for level I. |

Chain `.effect(id, ticks, amplifier)` once for each effect. Each entry has its own duration and amplifier.

## Example

```javascript
// Target the potion registry and use the callback to register entries.
StartupEvents.registry('potion', event => {
	// Register kubejs:potion_multiple with the settings below.
	event
		.create('kubejs:potion_multiple')
		// Effect, duration in ticks, amplifier.
		.effect('minecraft:speed', 300, 1)
		// Effect, duration in ticks, amplifier.
		.effect('minecraft:haste', 200, 0)
})
```

## What it does

The potion holds Speed II for 300 ticks and Haste I for 200 ticks.
