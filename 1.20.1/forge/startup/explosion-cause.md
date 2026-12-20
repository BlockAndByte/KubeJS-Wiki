---
title: "Read the cause of a block explosion"
topic_id: core.startup.explosion-cause
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.explosion-cause.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/explosion-cause.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('block', event => {
	event
		.create('fragile')
		.resistance(0)
		.exploded(ctx => {
			console.info(
				'CORE1201 cause ' +
					[
						ctx.explosion != null,
						ctx.damageSource != null,
						ctx.radius,
						ctx.cause.type
					].join('/') +
					' END'
			)
		})
})
```

## What it does

The exploded callback received an explosion object, a damage source and a radius of two. Its `ctx.cause.type` identified the pig supplied by the explosion builder. A constructed explosion context reported the pig as both cause and igniter and a radius of three. The saved `blockState` retained stone after the live `block` changed to granite. The context did not detonate the explosion.
