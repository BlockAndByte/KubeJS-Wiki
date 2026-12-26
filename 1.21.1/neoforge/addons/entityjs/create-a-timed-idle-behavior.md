---
title: "Create a timed idle behavior"
topic_id: addon.entityjs.create-a-timed-idle-behavior
kind: guide
addon_id: entityjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.entityjs.create-a-timed-idle-behavior.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/server_scripts/entityjs_create-a-timed-idle-behavior.js`. Restart Minecraft.

## Syntax

`doNothing(minimum, maximum)` takes an interval measured in ticks.

## Example

```javascript
// Create an idle behavior after loading the server.
ServerEvents.loaded(event => {
	// Access the EntityJS behavior factory.
	const Behaviors = Java.loadClass('net.liopyu.entityjs.util.ai.Behaviors')
	// Supply the minimum and maximum idle durations in ticks.
	const idle = Behaviors.INSTANCE.doNothing(20, 40)
	console.info('Idle behavior created: ' + (idle != null))
})
```

## What it does

The factory returned an idle behavior. It has not been assigned to a mob brain, so the example does not make existing mobs stop moving.
