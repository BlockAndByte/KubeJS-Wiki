---
title: "Set custom arrow damage and knockback"
topic_id: addon.entityjs.set-custom-arrow-damage-and-knockback
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.set-custom-arrow-damage-and-knockback.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_set-custom-arrow-damage-and-knockback.js`. Restart Minecraft.

## Syntax

`event.create(id, type).setBaseDamage(amount).setKnockback(level)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:barbed'` | Registry name for the new entry. |
| `type` | `'entityjs:arrow'` | Selects the builder type. |
| `amount` | `4` | Attack damage to assign. |
| `level` | `2` | Strength of the knockback applied by the arrow. |

`setBaseDamage(amount)` configures the damage contribution. `setKnockback(level)` sets the initial knockback.

## Example

```javascript
// Configure the base damage and knockback of an arrow.
StartupEvents.registry('entity_type', event => {
	// Supply the arrow ID and EntityJS builder type.
	event.create('kubejs:barbed', 'entityjs:arrow')
		.setBaseDamage(4)
		.setKnockback(2)
})
```

## What it does

The arrow started with knockback 2. Changing its knockback to 3 updated that value.

## Issues

> On a newly created arrow, setting base damage to 4 produced 8, and 3 produced 6. The constructor passes the configured value to a setter that adds it again. Calling the setter with 1 on the first arrow then produced 5. These are stored base values before any hit.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
