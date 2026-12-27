---
title: Register a door
topic_id: core.startup.block-type-door
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-type-door.example
section: Startup scripts
related:
  - core.startup.block-type-cardinal
  - core.startup.block-type-crop
  - core.startup.block-type-falling
  - core.startup.block-type-fence
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_type_door'` | The registry name for the new entry. |
| `type` | `'door'` | Selects the builder type. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_type_door with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_type_door', 'door')
})
```

### Example with optional settings

Replace `event.create('kubejs:block_type_door', 'door')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_type_door', 'door').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

Registers `kubejs:block_type_door` with the following state properties — `facing`, `half`, `hinge`, `open`, `powered`. The matching inventory item uses the same ID.
