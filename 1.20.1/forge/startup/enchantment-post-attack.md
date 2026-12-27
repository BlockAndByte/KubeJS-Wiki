---
title: "React after an enchanted attack"
topic_id: core.startup.enchantment-post-attack
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.enchantment-post-attack.example1
---

Save this in `kubejs/startup_scripts/enchantment-post-attack.js`. Restart the server.

Run one example per registry ID. Other articles reuse this ID with different callbacks.

## Syntax

`event.create(id).weapon().maxLevel(maxLevel).postAttack(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'guard'` | Registry name for the new entry. |
| `maxLevel` | `3` | Highest permitted level. |
| `callback` | `(user,target,level) => { … }` | Runs after the enchanted attacker hits a target. |

`.postAttack(callback)` supplies the user, target and level. Read the stored level on the first entity.

## Example

```javascript
// Select the enchantment registry and supply a callback.
StartupEvents.registry('enchantment', event => {
	// Create a weapon enchantment with three levels.
	event.create('guard').weapon().maxLevel(3)
		// Receive the attacker, target and level and store the level under atk on the attacker.
		.postAttack((user,target,level) => user.persistentData.putInt('atk',level))
})
```

### Example with optional settings

Replace `event.create('guard')` with the following expression. Keep the rest of the chain in place.

`event.create('guard').uncommon()`

- `.uncommon()` Sets the enchantment rarity to uncommon.

## What it does

The first argument received the attack marker with the supplied level of two when the post-attack hook was called.
