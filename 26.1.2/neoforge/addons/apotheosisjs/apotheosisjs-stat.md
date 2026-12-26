---
title: Set a spawner item's spawn count
topic_id: addon.apotheosisjs.apotheosisjs-stat
kind: guide
addon_id: apotheosisjs
folders:
  - server_scripts
examples:
  - addon.apotheosisjs.apotheosisjs-stat.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Configure a cow spawner with Apothic Spawners installed.

## Syntax

`ApothSpawner.createSpawnerItem(entityId, settings, level)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entityId` | `'minecraft:cow'` | Entity type the spawner item should generate. |
| `settings` | `{ spawn_count: 3 }` | Spawn settings stored on the spawner item. |
| `level` | `event.player.level` | World where the operation takes place. |

`ApothSpawner.createSpawnerItem(entityId, settings, level)` creates a cow spawner stack. Pass the stack and level to `getItemStats` to read `spawn_count`.

## Example

```javascript
// Read the spawner data after the server loads the player.
PlayerEvents.loggedIn(event => {
	// Set the number of spawn attempts on a cow spawner.
	// Entity ID, stats, level.
	const spawner = ApothSpawner.createSpawnerItem('minecraft:cow', { spawn_count: 3 }, event.player.level)
	// Read back the stored value without placing the block.
	// Stack, level.
	const stats = ApothSpawner.getItemStats(spawner, event.player.level)
	console.info('Cow spawn count ' + stats.get('spawn_count'))
})
```

## What it does

The item stores a spawn count of three. The example does not place a spawner or spawn cows.
