---
title: "Listen for Forge client setup"
topic_id: core.startup.forge-client-setup
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.forge-client-setup.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/forge-client-setup.js`

## Syntax

`ForgeModEvents.onEvent(target, callback)`

Use the fully qualified Forge setup event name and append the client phase to `global.phases`.

## Example

```javascript
// Listen for Forge client setup.
global.phases = []
// The first argument selects the Forge event class. The function handles matching events.
ForgeModEvents.onEvent('net.minecraftforge.fml.event.lifecycle.FMLClientSetupEvent', e =>
	global.phases.push('client')
)
```

## What it does

The listener records client setup. The full lifecycle check also recorded common setup before it and load completion after it. Only the client setup listener is shown here.
