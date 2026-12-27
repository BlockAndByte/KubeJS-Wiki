---
title: Register a fence gate
topic_id: core.startup.block-type-fence-gate
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-type-fence-gate.example
section: Startup scripts
related:
  - core.startup.block-type-falling
  - core.startup.block-type-fence
  - core.startup.block-type-pillar
  - core.startup.block-type-pressure-plate
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_type_fence_gate'` | The registry name for the new entry. |
| `type` | `'fence_gate'` | Selects the builder type. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_type_fence_gate with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_type_fence_gate', 'fence_gate')
})
```

### Example with optional settings

Replace `event.create('kubejs:block_type_fence_gate', 'fence_gate')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_type_fence_gate', 'fence_gate').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

Registers `kubejs:block_type_fence_gate` with the following state properties — `facing`, `in_wall`, `open`, `powered`. The matching inventory item uses the same ID.
