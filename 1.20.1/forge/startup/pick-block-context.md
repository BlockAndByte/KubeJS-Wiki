---
title: "Read a block state during pick block"
topic_id: core.startup.pick-block-context
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.pick-block-context.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/pick-block-context.js`

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	event.create('preview').pickBlock(ctx => {
		global.lookup = ctx.blockGetter.getBlockState(ctx.blockPos) === ctx.state
		ctx.setPickBlockItem('minecraft:diamond_hoe')
	})
})
```

## What it does

Inside a pick-block callback, `ctx.blockGetter.getBlockState(ctx.blockPos)` matched `ctx.state`. The callback selected a diamond hoe for the block.
