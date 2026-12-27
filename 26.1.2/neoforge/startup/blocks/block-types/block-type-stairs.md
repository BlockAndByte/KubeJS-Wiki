---
title: Register stairs
topic_id: core.startup.block-type-stairs
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-type-stairs.example
section: Startup scripts
related:
  - core.startup.block-type-wall
  - core.startup.block-type-carpet
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_type_stairs'` | The registry name for the new entry. |
| `type` | `'stairs'` | Selects the builder type. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_type_stairs with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_type_stairs', 'stairs')
})
```

### Example with optional settings

Replace `event.create('kubejs:block_type_stairs', 'stairs')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_type_stairs', 'stairs').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

Registers `kubejs:block_type_stairs` with the following state properties — `facing`, `half`, `shape`, `waterlogged`. The matching inventory item uses the same ID.
