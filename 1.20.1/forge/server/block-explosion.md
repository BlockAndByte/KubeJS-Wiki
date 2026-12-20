---
title: "Create an explosion at a block"
topic_id: core.server.block-explosion
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.block-explosion.example1
  - core.server.block-explosion.example2
---

> Use an isolated test world.

Save the following files before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/block-explosion.js`

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	event
		.create('fragile')
		.resistance(0)
		.exploded(ctx => {
			console.info(
				'cause ' +
					[
						ctx.explosion != null,
						ctx.damageSource != null,
						ctx.radius,
						ctx.cause.type
					].join('/')
			)
		})
})
```

`kubejs/server_scripts/block-explosion.js`

```javascript
// Create an explosion at a block.
LevelEvents.beforeExplosion(event => {
	const v = event.position
	console.info(
		'center ' + [v.x(), v.y(), v.z(), event.exploder.type].join('/')
	)
})
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	// Create an explosion at a block.
	const b = l.getBlock(0, 80, 0)
	b.set('kubejs:fragile')
	const pig = l.createEntity('minecraft:pig')
	// Move to the given X, Y and Z coordinates. Y sets the height.
	pig.setPosition(6, 80, 0)
	const blast = b.createExplosion()
	blast.exploder(pig).strength(2).causesFire(false).explosionMode('block').explode()
	// Create an explosion at a block.
	console.info('gone ' + l.getBlock(0, 80, 0).id)
})
```

## What it does

Calling `block.createExplosion()` on the block at 0, 80, 0 placed the center at 0.5, 80.5, 0.5. The builder accepted an exploder, strength 2, fire disabled and block interaction mode. Calling `explode()` destroyed the zero-resistance target. For a center at `-2.25, 80.5, 2.75`, the event reported the block at `-3, 80, 2`. Negative coordinates round down to the containing block. Canceling the event left the wool intact. A separate builder passed a strength of 1 and the triggering pig to the before-explosion callback. Constructed before and after events also kept the supplied level and source. The client level also returned an explosion builder. This check did not trigger a client explosion.
