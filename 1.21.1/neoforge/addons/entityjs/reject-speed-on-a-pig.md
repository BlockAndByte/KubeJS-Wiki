---
title: "Reject Speed on a pig"
topic_id: addon.entityjs.reject-speed-on-a-pig
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.reject-speed-on-a-pig.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_reject-speed-on-a-pig.js`. Restart Minecraft.

## Syntax

`canBeAffected(callback)` evaluates an effect before it is applied. `superCall()` requests the original check.

## Example

```javascript
// Check whether pigs can receive Speed.
EntityJSEvents.modifyEntity(event => {
	// Select pigs and supply a builder callback.
	event.modify('minecraft:pig', builder => {
		builder.canBeAffected(context => {
			if (context.effect.effect == Java.loadClass('net.minecraft.world.effect.MobEffects').MOVEMENT_SPEED) {
				context.entity.addTag('prevented_speed')
				return false
			}
			return context.superCall()
		})
	})
})
```

## What it does

The test pig rejected Speed and received the `prevented_speed` tag. The same pig accepted Jump Boost through the original check.
