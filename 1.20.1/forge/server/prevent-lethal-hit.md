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

`kubejs/server_scripts/prevent-lethal-hit.js`

## Syntax

`EntityEvents.death(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:pig'` | Identifies the entry. |
| `callback` | `event => { … }` | Runs when `EntityEvents.death` fires. |

`EntityEvents.death(id, callback)` handles the lethal hit. Here the handler restores positive health before cancellation.

## Example

```javascript
// Keep an entity alive after lethal damage.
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
		// Cancel the death after restoring health.
		event.cancel()
	}
})
// The first argument selects the entity type. The function handles matching events.
EntityEvents.drops('minecraft:pig', event => {
	if (active) hits.push('drops')
})
// Run the controlled trials.
ServerEvents.loaded(event => {
	// Use the Overworld.
	const l = event.server.overworld()
	active = true
	function spawn(stop) {
		blocked = stop
		// Create the test pig.
		const pig = l.createEntity('minecraft:pig')
		// Move to the given X, Y and Z coordinates. Y sets the height.
		pig.setPosition(3, 80, 0)
		// Record whether it joined.
		const added = l.addFreshEntity(pig)
		console.info(
			'join ' + [added, l.getEntity(pig.uuid) != null].join('/')
		)
		return pig
	}
	spawn(true)
	// Select the pig for the death check.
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

Set event.entity.health to a positive value and cancel EntityEvents.death. The pig survived with four health and produced no drops. The next lethal hit with the protection disabled killed it and fired the drops event. When the hit went through, the hurt and death callbacks carried the same pig and fall damage source. Health reached zero.
