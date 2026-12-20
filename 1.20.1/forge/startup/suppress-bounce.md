---
title: "Check whether an entity suppresses bouncing"
topic_id: core.startup.suppress-bounce
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.suppress-bounce.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/suppress-bounce.js`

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

The steppedOn callback returned false from `ctx.isSuppressingBounce()` for an ordinary step and true when the pig's shift flag was set. The same step context reported false for a standing pig and true when it crouched. It retained the original entity, position, level and block state.
