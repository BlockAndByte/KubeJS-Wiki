---
title: "Apply damage to a custom mob"
topic_id: addon.entityjs.apply-damage-to-a-custom-mob
kind: guide
addon_id: entityjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.entityjs.apply-damage-to-a-custom-mob.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/server_scripts/entityjs_apply-damage-to-a-custom-mob.js`. Restart Minecraft.

## Syntax

`cow.attack(source, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `source` | `cow.damageSources().generic()` | Damage source responsible for the attack. |
| `amount` | `2` | Incoming damage before the target processes the hit. |

`attack(source, amount)` enters the normal damage handler. This test requires a custom cow registered as `kubejs:sample_cow`. First [register the cow variant](create-a-cow-variant.md).

## Example

```javascript
// Check damage on a separate EntityJS mob without spawning it.
PlayerEvents.loggedIn(event => {
	// Create a test cow using the registered custom entity type.
	const cow = event.level.createEntity('kubejs:sample_cow')
	// Save its original health.
	const before = cow.health
	// Supply a generic damage source and two points of damage.
	cow.attack(cow.damageSources().generic(), 2)
	console.info('Health lost: ' + (before - cow.health))
})
```

## What it does

The cow lost two health points.

## Issues

> Direct `actuallyHurt(source, amount)` calls outside the damage handler raised `EmptyStackException`. Use `attack` to begin damage processing.
