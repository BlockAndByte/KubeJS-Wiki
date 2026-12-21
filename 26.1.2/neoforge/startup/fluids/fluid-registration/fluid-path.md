---
title: Set a fluid path type
topic_id: core.startup.fluid-path
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-path.example
section: Startup scripts
related:
  - core.startup.fluid-motion
  - core.startup.fluid-fall
  - core.startup.fluid-overlays
  - core.startup.fluid-adjacent
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'fluid'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`type.pathType('water')` Register kubejs:fluid_path with the settings below.

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_path with the settings below.
	event.create('kubejs:fluid_path').type(type => type.pathType('water'))
})
```

## What it does

The fluid state reports `WATER` for the path type.
