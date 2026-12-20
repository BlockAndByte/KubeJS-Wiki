---
title: "Check waterlogging support"
topic_id: core.startup.legacy-waterlogged
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.legacy-waterlogged.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/legacy-waterlogged.js`

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	event
		.create('old_tile')
		.material('metal')
		.setWaterlogged(true)
		.setWaterlogged(false)
		.transparent(true)
		.steppedOn(ctx => {
			const tag = ctx.entity.persistentData
			// Store the integer under the specified key.
			tag.putInt('steps', tag.getInt('steps') + (ctx.isSuppressingBounce() ? 2 : 1))
		})
})
```

## What it does

The builder reported true for `canBeWaterlogged()` after adding the waterlogged property. Calling the deprecated `setWaterlogged(false)` afterward left the property in place. The transparent test block returned a shade brightness of 1.
