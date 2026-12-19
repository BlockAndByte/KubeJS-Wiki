---
title: "Find the builder for a placed block"
topic_id: core.startup.block-owner
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-owner.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/block-owner.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('block', event => {
	global.slate = event
		.create('slate')
		.noDrops()
		.pickBlock(ctx => {})
		.item(i => {
			global.held = i
		})
		.placementState(ctx => {
			global.target = ctx.minecraftBlock
		})
})
```

## What it does

For a basic custom block, the placement callback's minecraftBlock matched the block read through blockState.block after placement. Its blockBuilder and the item builder's blockBuilder both pointed to the original builder.
