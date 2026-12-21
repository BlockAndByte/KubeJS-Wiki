---
title: "Compare Forge server startup with KubeJS loading"
topic_id: core.startup.forge-server-starting
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.forge-server-starting.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/forge-server-starting.js`

## Syntax

`ForgeModEvents.onEvent(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'net.minecraftforge.fml.event.lifecycle.FMLCommonSetupEvent'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `ForgeModEvents.onEvent` fires. |

`global.observedBuses.push('common')`

## Example

```javascript
// Compare Forge server startup with KubeJS loading.
global.observedBuses = []
// The first argument selects the Forge event class. The function handles matching events.
ForgeModEvents.onEvent('net.minecraftforge.fml.event.lifecycle.FMLCommonSetupEvent', event =>
	global.observedBuses.push('common')
)
// The first argument selects the Forge event class. The function handles matching events.
ForgeModEvents.onEvent(
	'net.minecraftforge.fml.event.lifecycle.FMLDedicatedServerSetupEvent',
	event => global.observedBuses.push('dedicated')
)
// The first argument selects the Forge event class. The function handles matching events.
ForgeModEvents.onEvent('net.minecraftforge.fml.event.lifecycle.FMLLoadCompleteEvent', event =>
	global.observedBuses.push('complete')
)
// The first argument selects the Forge event class. The function handles matching events.
ForgeEvents.onEvent('net.minecraftforge.event.server.ServerStartingEvent', event =>
	global.observedBuses.push('starting')
)
```

## What it does

The startup listener for `net.minecraftforge.event.server.ServerStartingEvent` ran after the KubeJS `ServerEvents.loaded` observation and before the first `ServerEvents.tick` observation on the dedicated server. Register this listener through `ForgeEvents.onEvent`.
