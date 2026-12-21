---
title: Add a fluid tag
topic_id: core.startup.fluid-tag
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-tag.example
section: Startup scripts
related:
  - core.startup.fluid-source
  - core.startup.fluid-description
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.tag('kubejs:sample_fluids')`.

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_tag with the settings below.
	event.create('kubejs:fluid_tag').tag('kubejs:sample_fluids')
})
```

## What it does

The source fluid’s tags include `kubejs:sample_fluids`.
