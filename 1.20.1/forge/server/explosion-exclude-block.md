---
title: "Protect one block from an explosion"
topic_id: core.server.explosion-exclude-block
kind: guide
folders:
  - server_scripts
examples:
  - core.server.explosion-exclude-block.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/explosion-exclude-block.js`

```javascript
// Protect one block from an explosion.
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

Find the target in `event.affectedBlocks` and pass its block object to `event.removeAffectedBlock(block)`. The white wool survived while adjacent red wool broke. Read the position again from the level to check the result.
