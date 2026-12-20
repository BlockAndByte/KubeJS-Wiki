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

```javascript
// Listen for Forge client setup.
global.phases = []
// The first argument selects the Forge event class. The function handles matching events.
ForgeModEvents.onEvent('net.minecraftforge.fml.event.lifecycle.FMLClientSetupEvent', e =>
	global.phases.push('client')
)
```

## What it does

Startup listeners recorded common setup, `FMLClientSetupEvent`, load completion and then the integrated server start. The client script could read the recorded phases from `global` during client ticks. The Forge event wrappers themselves were undefined there.
