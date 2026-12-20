---
title: "Change a block on a random tick"
topic_id: core.startup.random-tick
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.random-tick.example1
---

Save this in `kubejs/startup_scripts/random-tick.js`. Restart the server.

```javascript
// Select the block registry and supply its callback.
StartupEvents.registry('block', event => {
	event.create('spring')
		.randomTick(ctx => ctx.block.set('minecraft:gold_block'))
})
```

## What it does

The block changed into a gold block when its random tick ran. This does not set a fixed delay. The callback’s level and server matched the original block’s level and server. It retained the supplied block and random source.
