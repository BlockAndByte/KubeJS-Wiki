---
title: "Filter a list of entities"
topic_id: core.server.filter-entities
kind: guide
folders:
  - server_scripts
examples:
  - core.server.filter-entities.example1
---

> Use an isolated test world. This can kill entities.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/filter-entities.js`

```javascript
// Filter a list of entities.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	const AABB = Java.loadClass('net.minecraft.world.phys.AABB')
	function spawn(type, x) {
		const e = l.createEntity('minecraft:' + type)
		// Pass the x, y and z coordinates.
		e.setPosition(x, 80, 1)
		e.spawn()
		return e
	}
	// Filter a list of entities.
	const pig = spawn('pig', 1)
	// Filter a list of entities.
	const cow = spawn('cow', 2)
	// Filter a list of entities.
	const outside = spawn('pig', 6)
	// Filter a list of entities.
	const nearby = l.getEntitiesWithin(new AABB(0, 79, 0, 4, 83, 4))
	const pigs = nearby['filter(java.util.function.Predicate)'](
		e => e.type === 'minecraft:pig'
	)
	const cows = nearby.filterSelector('@e[type=minecraft:cow]')
	const empty = l.createEntityList([])
	const copy = l.createEntityList(pigs)
	copy.addAllIterable(cows)
	pigs.kill()
	console.info(
		'CORE1201 found ' +
			[
				nearby.size(),
				nearby.contains(outside),
				pigs.size(),
				pigs.first === pig,
				cows.size(),
				cows.first === cow
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 copy ' +
			[empty.first == null, copy.size(), copy.contains(pig), copy.contains(cow)].join(
				'/'
			) +
			' END'
	)
	console.info(
		'CORE1201 kill ' +
			[pig.isAlive(), cow.isAlive(), outside.isAlive()].join('/') +
			' END'
	)
})
```

## What it does

Use `nearby.filterSelector('@e[type=minecraft:cow]')` to select cows. To retain KubeJS list methods when using a predicate, select `nearby['filter(java.util.function.Predicate)'](e => e.type === 'minecraft:pig')`. Only the pig inside the original search box matched. Constructing `dev.latvian.mods.kubejs.player.EntityArrayList` from a level and an iterable copied the entries. Clearing the original list left the cow in the copy. To start with an empty list, select `Entities['(net.minecraft.world.level.Level,int)']` on the class loaded as `Entities`. Construct it with the level and initial capacity. A capacity of three started with zero entries. Passing a number without selecting the signature caused the iterable constructor to fail. For a list containing a creeper and a zombie, both `runCommand` and `runCommandSilent` ran the command once per entity. With results of 4 and 2, each call returned the larger value, 4. Adding a player and an unspawned pig to a list gave two entries. The pig stayed outside the level’s live entity list.
