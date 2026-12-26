---
title: "Override a look controller’s turn calculation"
topic_id: addon.entityjs.override-a-look-controller-s-turn-calculation
kind: guide
addon_id: entityjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.entityjs.override-a-look-controller-s-turn-calculation.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/server_scripts/entityjs_override-a-look-controller-s-turn-calculation.js`. Restart Minecraft.

## Syntax

`builder.setRotateTowards(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `context => { … }` | Handles rotation toward the selected target. |

`look.rotateTowards(current, target, limit)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `current` | `0` | Current angle before turning. |
| `target` | `40` | Angle to turn toward. |
| `limit` | `5` | Maximum turn allowed in one step. |

`setRotateTowards(callback)` supplies the computed angle. `rotateTowards(current, target, limit)` requests one turn step.

## Example

```javascript
// Test a custom turn calculation on a temporary pig.
ServerEvents.loaded(event => {
	// Create a pig without adding it to the world.
	const pig = event.server.overworld().createEntity('minecraft:pig')
	// Supply the pig and a callback that configures its look controller.
	const look = EntityJSUtils.createLookControl(pig, builder => {
		builder.setRotateTowards(context => 7)
	})
	// Pass the current angle, target angle and normal step limit.
	console.info('Turn: ' + look.rotateTowards(0, 40, 5))
})
```

## What it does

The controller returned seven degrees for a turn from zero toward 40 with a normal limit of five. The callback supplied a fixed result for this check.
