---
title: Register a slab
topic_id: core.startup.block-type-slab
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-type-slab.example
section: Startup scripts
related:
  - core.startup.block-type-pillar
  - core.startup.block-type-pressure-plate
  - core.startup.block-type-trapdoor
  - core.startup.block-type-wall
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_type_slab'` | The registry name for the new entry. |
| `type` | `'slab'` | Selects the builder type. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_type_slab with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_type_slab', 'slab')
})
```

### Example with optional settings

Replace `event.create('kubejs:block_type_slab', 'slab')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_type_slab', 'slab').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

Registers `kubejs:block_type_slab` with the following state properties — `type`, `waterlogged`. The matching inventory item uses the same ID.
