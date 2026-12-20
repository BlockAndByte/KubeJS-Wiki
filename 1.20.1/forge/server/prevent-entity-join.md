---
title: "Stop an entity from joining the world"
topic_id: core.server.prevent-entity-join
kind: guide
folders:
  - server_scripts
examples:
  - core.server.prevent-entity-join.example1
---

> Use an isolated test world. This can kill entities.

Load this server script before opening the test world.

`kubejs/server_scripts/prevent-entity-join.js`

```javascript
// Stop an entity from joining the world.
let blocked = false
let active = false
let hits = []
// The first argument selects the entity type. The function handles matching events.
EntityEvents.spawned('minecraft:pig', event => {
	if (!active) return
	hits.push('spawn')
	if (blocked) event.cancel()
})
// The first argument selects the entity type. The function handles matching events.
EntityEvents.death('minecraft:pig', event => {
	if (!active) return
	hits.push('death')
	if (blocked) {
		event.entity.health = 4
		event.cancel()
	}
})
// The first argument selects the entity type. The function handles matching events.
EntityEvents.drops('minecraft:pig', event => {
	if (active) hits.push('drops')
})
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	active = true
	function spawn(stop) {
		blocked = stop
		const pig = l.createEntity('minecraft:pig')
		// Move to the given X, Y and Z coordinates. Y sets the height.
		pig.setPosition(3, 80, 0)
		const added = l.addFreshEntity(pig)
		console.info(
			'join ' + [added, l.getEntity(pig.uuid) != null].join('/')
		)
		return pig
	}
	spawn(true)
	const pig = spawn(false)
	function hit(stop) {
		blocked = stop
		pig.invulnerableTime = 0
		pig.attack(40)
		console.info('lethal ' + [pig.isAlive(), pig.health].join('/'))
	}
	hit(true)
	hit(false)
	active = false
	console.info('order ' + hits.join('/'))
})
```

## What it does

Canceling EntityEvents.spawned for a pig made the level reject it. A lookup by UUID found only the pig whose spawn was allowed. With the spawn allowed, the callback received the same pig and reported the overworld. For a cow, the event returned the cow and its level. `getPlayer()` returned null.
