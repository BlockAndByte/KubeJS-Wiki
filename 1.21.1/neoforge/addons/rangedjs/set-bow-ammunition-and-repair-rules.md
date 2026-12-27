---
title: "Set bow ammunition and repair rules"
topic_id: addon.rangedjs.set-bow-ammunition-and-repair-rules
kind: guide
addon_id: rangedjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.rangedjs.set-bow-ammunition-and-repair-rules.example1
---

Tested with [RangedJS 1.3.2+1.21.1](overview.md).

Save this in `kubejs/startup_scripts/rangedjs_set-bow-ammunition-and-repair-rules.js`. Restart Minecraft.

## Syntax

`settings.ammo(predicate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `predicate` | `stack => { … }` | Decides which values match. |

`settings.ammoHeld(predicate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `predicate` | `stack => { … }` | Decides which values match. |

`event.create(id, type).bow(callback).shootSound(shootSound).repairWith(ingredient)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:practice_bow'` | Registry name for the new entry. |
| `type` | `'bow'` | Selects the builder type. |
| `callback` | `properties => { … }` | Configures the bow’s behavior. |
| `shootSound` | `'minecraft:entity.arrow.shoot'` | Sound played when firing. |
| `ingredient` | `'minecraft:stick'` | Ingredient to match. |

Requires **KubeJS 2101.7.2-build.368**. `ammo(predicate)` configures inventory ammunition. `ammoHeld(predicate)` configures held ammunition. `repairWith(ingredient)` sets a repair ingredient.

## Example

```javascript
// Register a bow with separate inventory and held ammunition rules.
StartupEvents.registry('item', event => {
	// Supply the item ID and bow builder type.
	event.create('kubejs:practice_bow', 'bow')
		.bow(properties => {
			properties.modifyBow(settings => {
				settings.fullChargeTick(16)
				settings.baseDamage(4)
				settings.arrowSpeed(1.5)
				settings.enchantmentValue(17)
				settings.ammo(stack => stack.id == 'minecraft:arrow')
				settings.ammoHeld(stack => stack.id == 'minecraft:spectral_arrow')
				// Retain the settings for inspection.
				global.practiceSettings = settings
			})
		})
		.shootSound('minecraft:entity.arrow.shoot')
		.repairWith('minecraft:stick')
})
```

## What it does

In Survival with only one arrow type available, a standard arrow worked in either the off hand or the hotbar. A spectral arrow in either location prevented the draw. Both successful shots spawned `minecraft:arrow`.

The inventory predicate accepted a normal arrow and rejected a spectral arrow. The bow accepted sticks for repair. The enchantment value was 17. The fired arrow reported base damage 4 and a forward velocity near 1.5 blocks per tick. The test did not measure sound or the minimum draw time.

## Issues

> The held projectile check accepted a normal arrow and rejected a spectral arrow despite the spectral-only setting. RangedJS 1.3.2 and KubeJS build 381 registered and fired the bow. The missing `UseAnim anim` failure occurred with RangedJS 1.3.1.
