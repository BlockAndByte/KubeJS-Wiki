---
title: "Keep an entity alive after lethal damage"
topic_id: core.server.prevent-lethal-hit
kind: guide
folders:
  - server_scripts
examples:
  - core.server.prevent-lethal-hit.example1
---

> Use an isolated test world. This can kill entities.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/prevent-lethal-hit.js`

```javascript
// Keep an entity alive after lethal damage.
let blocked = false
let active = false
let hits = []
// Pass the event filter and callback.
EntityEvents.spawned('minecraft:pig', event => {
	if (!active) return
	hits.push('spawn')
	if (blocked) event.cancel()
})
// Pass the event filter and callback.
EntityEvents.death('minecraft:pig', event => {
	if (!active) return
	hits.push('death')
	if (blocked) {
		event.entity.health = 4
		event.cancel()
	}
})
// Pass the event filter and callback.
EntityEvents.drops('minecraft:pig', event => {
	if (active) hits.push('drops')
})
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	active = true
	function spawn(stop) {
		blocked = stop
		const pig = l.createEntity('minecraft:pig')
		// Pass the x, y and z coordinates.
		pig.setPosition(3, 80, 0)
		const added = l.addFreshEntity(pig)
		console.info(
			'CORE1201 join ' + [added, l.getEntity(pig.uuid) != null].join('/') + ' END'
		)
		return pig
	}
	spawn(true)
	const pig = spawn(false)
	function hit(stop) {
		blocked = stop
		pig.invulnerableTime = 0
		pig.attack(40)
		console.info('CORE1201 lethal ' + [pig.isAlive(), pig.health].join('/') + ' END')
	}
	hit(true)
	hit(false)
	active = false
	console.info('CORE1201 order ' + hits.join('/') + ' END')
})
```

## What it does

Set event.entity.health to a positive value and cancel EntityEvents.death. The pig survived with four health and produced no drops. The next lethal hit with the protection disabled killed it and fired the drops event. When the hit went through, the hurt and death callbacks carried the same pig and fall damage source. Health reached zero.
