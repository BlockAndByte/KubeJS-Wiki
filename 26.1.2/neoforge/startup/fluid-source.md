---
title: Allow source conversion
topic_id: core.startup.fluid-source
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-source.example
section: Startup scripts
related:
  - core.startup.fluid-tag
  - core.startup.fluid-description
  - core.startup.fluid-drown
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_source with the settings below.
	event.create('kubejs:fluid_source').type(type => type.canConvertToSource(true))
})
```

## What it does

The fluid stack reports that conversion to a source is allowed.
