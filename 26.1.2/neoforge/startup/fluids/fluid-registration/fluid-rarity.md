---
title: Set fluid rarity
topic_id: core.startup.fluid-rarity
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-rarity.example
section: Startup scripts
related:
  - core.startup.fluid-resistance
  - core.startup.fluid-density
  - core.startup.fluid-temperature
  - core.startup.fluid-tick
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'fluid'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`type.rarity('rare')` Register kubejs:fluid_rarity with the settings below.

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_rarity with the settings below.
	event.create('kubejs:fluid_rarity').type(type => type.rarity('rare'))
})
```

## What it does

The fluid type reports `RARE` rarity.
