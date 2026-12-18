---
title: Disable entity pushing
topic_id: core.startup.fluid-push
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-push.example
section: Startup scripts
related:
  - core.startup.fluid-description
  - core.startup.fluid-drown
  - core.startup.fluid-swim
  - core.startup.fluid-boat
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_push with the settings below.
	event.create('kubejs:fluid_push').type(type => type.canPushEntity(false))
})
```

## What it does

The entity push check returns `false`.
