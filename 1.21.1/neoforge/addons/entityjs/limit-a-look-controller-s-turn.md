---
title: "Limit a look controller’s turn"
topic_id: addon.entityjs.limit-a-look-controller-s-turn
kind: guide
addon_id: entityjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.entityjs.limit-a-look-controller-s-turn.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/server_scripts/entityjs_limit-a-look-controller-s-turn.js`. Restart Minecraft.

## Syntax

`rotateTowards(current, target, limit)` returns the next angle in degrees.

## Example

```javascript
// Limit one step of a turn.
ServerEvents.loaded(event => {
	// Create a pig in memory.
	const pig = event.server.overworld().createEntity('minecraft:pig')
	// Supply the mob and an empty configuration callback.
	const look = EntityJSUtils.createLookControl(pig, builder => {})
	// Supply the current angle, target angle and maximum step in degrees.
	console.info('Next angle: ' + look.rotateTowards(0, 40, 5))
})
```

## What it does

A step from zero toward 40 degrees stopped at five degrees. This calculates an angle without turning a live mob.
