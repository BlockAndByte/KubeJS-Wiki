---
title: "Listen for Forge setup events"
topic_id: core.startup.forge-mod-events
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.forge-mod-events.example1
---

Save this in `kubejs/startup_scripts/forge-mod-events.js`. Restart the server.

## Syntax

`ForgeModEvents.onEvent(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'net.minecraftforge.fml.event.lifecycle.FMLCommonSetupEvent'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `ForgeModEvents.onEvent` fires. |

`global.observedBuses.push('common')` Listen for common setup and record its name.

## Example

```javascript
// Start an empty list of setup phases.
global.observedBuses=[]
// Listen for common setup and record its name.
ForgeModEvents.onEvent('net.minecraftforge.fml.event.lifecycle.FMLCommonSetupEvent',event=>global.observedBuses.push('common'))
// Listen for dedicated server setup and record it.
ForgeModEvents.onEvent('net.minecraftforge.fml.event.lifecycle.FMLDedicatedServerSetupEvent',event=>global.observedBuses.push('dedicated'))
// Listen for load completion and record it.
ForgeModEvents.onEvent('net.minecraftforge.fml.event.lifecycle.FMLLoadCompleteEvent',event=>global.observedBuses.push('complete'))
```

## What it does

Register `ForgeModEvents.onEvent` in a startup script. On a dedicated server, the listeners recorded common setup, dedicated setup and load completion in that order. The Forge event wrappers were undefined in the server script. The example records the three phases in `global.observedBuses`.
