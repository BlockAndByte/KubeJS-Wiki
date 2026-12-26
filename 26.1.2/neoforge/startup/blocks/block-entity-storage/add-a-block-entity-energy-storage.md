---
title: Add block entity energy storage
topic_id: core.startup.add-a-block-entity-energy-storage
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.add-a-block-entity-energy-storage.example
section: Startup scripts
related:
  - core.startup.add-a-block-entity-fluid-tank
  - core.startup.add-a-block-entity-inventory
  - core.startup.block-hook-energy-add
  - core.startup.block-hook-tank-valid
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).blockEntity(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:add_a_block_entity_energy_storage'` | Registry name for the new entry. |
| `callback` | `info => { … }` | Configures the block entity attached to this block. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:add_a_block_entity_energy_storage with the settings below.
	event.create('kubejs:add_a_block_entity_energy_storage').blockEntity(info => {
		// ID, accessible sides, capacity, max input, max output, automatic output.
		info.energyStorage('energy', ['east'], 1000, 100, 100, 0)
	})
})
```

## What it does

Exposes energy storage on the east face. The tested transfer accepted at most 100 energy per insertion.
