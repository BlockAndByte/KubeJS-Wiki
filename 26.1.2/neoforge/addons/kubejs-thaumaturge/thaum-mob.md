---
title: Check a mob for special traits
topic_id: addon.kubejs-thaumaturge.thaum-mob
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-mob.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Inspect a zombie before spawning it.

## Syntax

`MobTraits.isChampion(mob)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `mob` | `mob` | Mob to check for champion status. |

`MobTraits.isTainted(mob)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `mob` | `mob` | Mob to check for taint. |

`MobTraits.traits(mob)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `mob` | `mob` | Mob whose traits are requested. |

Pass the unspawned zombie to `MobTraits.isChampion`, `MobTraits.isTainted` and `MobTraits.traits`. The last check reads whether the trait list is empty.

## Example

```javascript
// Inspect a zombie before spawning it.
PlayerEvents.loggedIn(event => {
	// Create a zombie in memory.
	const mob = event.player.level.createEntity('minecraft:zombie')
	console.info('Zombie traits ' + MobTraits.isChampion(mob) + '/' + MobTraits.isTainted(mob) + '/' + MobTraits.traits(mob).empty)
})
```

## What it does

The unspawned zombie had no champion status, taint or traits. Spawn events could still change it.
