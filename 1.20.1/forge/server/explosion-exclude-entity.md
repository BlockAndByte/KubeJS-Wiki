---
title: "Protect one entity from an explosion"
topic_id: core.server.explosion-exclude-entity
kind: guide
folders:
  - server_scripts
examples:
  - core.server.explosion-exclude-entity.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/explosion-exclude-entity.js`

```javascript
// Protect one entity from an explosion.
let pig, near, mode
LevelEvents.afterExplosion(event => {
	if (!mode) return
	const control = event.affectedBlocks.some(b => b.id === 'minecraft:red_wool')
	const found =
		control &&
		event.affectedEntities.contains(pig) &&
		event.affectedBlocks.some(b => b.pos.equals(near.pos))
	if (mode === 'one') {
		event.removeAffectedEntity(pig)
		event.removeAffectedBlock(near)
	} else {
		event.removeAllAffectedEntities()
		event.removeAllAffectedBlocks()
	}
	console.info(
		'CORE1201 filter ' +
			[
				mode,
				found,
				!event.affectedEntities.contains(pig),
				!event.affectedBlocks.some(b => b.pos.equals(near.pos)),
				event.affectedBlocks.size() === 0
			].join('/') +
			' END'
	)
})
```

## What it does

Use `event.affectedEntities` to find the entity and `event.removeAffectedEntity(entity)` to exclude it. The pig retained all 10 health points while a nearby block broke.
