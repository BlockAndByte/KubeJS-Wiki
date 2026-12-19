---
title: "Handle right-clicks on a custom block"
topic_id: core.startup.block-right-click
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-right-click.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/block-right-click.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('block', event => {
	event
		.create('target')
		.resistance(0)
		.pickBlock(ctx => ctx.setPickBlockItem('minecraft:diamond_hoe'))
		.rightClick(e =>
			console.info('CORE1201 click ' + e.block.id + '/' + e.facing + ' END')
		)
		.exploded(ctx =>
			console.info(
				'CORE1201 blast ' +
					[
						ctx.radius,
						ctx.cause == null,
						ctx.igniter == null,
						ctx.affectedPlayers.size()
					].join('/') +
					' END'
			)
		)
})
```

## What it does

The `rightClick` callback received the target block through `e.block` and the clicked face through `e.facing`. Using the top face returned success.
