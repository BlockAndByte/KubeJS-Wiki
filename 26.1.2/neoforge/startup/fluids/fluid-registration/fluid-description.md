---
title: Choose a fluid translation key
topic_id: core.startup.fluid-description
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-description.example
section: Startup scripts
related:
  - core.startup.fluid-tag
  - core.startup.fluid-source
  - core.startup.fluid-drown
  - core.startup.fluid-push
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'fluid'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`type.descriptionId('block.minecraft.water')`

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_description with the settings below.
	event
		.create('kubejs:fluid_description')
		.type(type => type.descriptionId('block.minecraft.water'))
})
```

## What it does

The fluid type returns `block.minecraft.water` as its translation key.
