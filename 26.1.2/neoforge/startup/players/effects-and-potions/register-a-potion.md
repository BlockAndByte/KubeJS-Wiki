---
title: Register a potion
topic_id: core.startup.register-a-potion
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.register-a-potion.example
section: Startup scripts
related:
  - core.startup.mob-effect-harmful
  - core.startup.register-a-mob-effect
  - core.startup.mob-effect-instant
  - core.startup.mob-effect-tick
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).effect(effect, duration, amplifier)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:audit_potion'` | Registry name for the new entry. |
| `effect` | `'minecraft:speed'` | Effect to apply. |
| `duration` | `120` | Duration of the status effect in ticks. |
| `amplifier` | `1` | Effect strength, starting at zero for level I. |

## Example

```javascript
// Target the potion registry and use the callback to register entries.
StartupEvents.registry('potion', event => {
	// Register kubejs:audit_potion with the settings below.
	// Effect, duration in ticks, amplifier.
	event.create('kubejs:audit_potion').effect('minecraft:speed', 120, 1)
})
```

## What it does

Registers a potion with one Speed II effect lasting 120 ticks.
