---
title: "Handle a jump request"
topic_id: addon.entityjs.handle-a-jump-request
kind: guide
addon_id: entityjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.entityjs.handle-a-jump-request.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/server_scripts/entityjs_handle-a-jump-request.js`. Restart Minecraft.

## Syntax

`EntityJSUtils.createJumpControl(mob, configure)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `mob` | `pig` | Mob whose movement the controller manages. |
| `configure` | `builder => { … }` | Configures how the mob handles jump requests. |

`builder.jump(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `mob => { … }` | Handles a jump request. |

`control.jump()`

`createJumpControl(mob, configure)` builds a controller. `builder.jump(callback)` receives the mob when the controller gets a jump request.

## Example

```javascript
// Check how a jump controller receives a jump request.
ServerEvents.loaded(event => {
	// Create a pig without spawning it.
	const pig = event.server.overworld().createEntity('minecraft:pig')
	// Supply the pig and a callback that configures its jump controller.
	const control = EntityJSUtils.createJumpControl(pig, builder => {
		builder.jump(mob => console.info('Jump requested for ' + mob.type))
	})
	control.jump()
})
```

## What it does

One request ran the callback once. The pig stayed in memory. Creating this controller does not replace the one used by a spawned pig.
