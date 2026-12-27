---
title: Register a cardinal block
topic_id: core.startup.block-type-cardinal
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-type-cardinal.example
section: Startup scripts
related:
  - core.startup.block-type-button
  - core.startup.block-type-crop
  - core.startup.block-type-door
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_type_cardinal'` | The registry name for the new entry. |
| `type` | `'cardinal'` | Selects the builder type. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_type_cardinal with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_type_cardinal', 'cardinal')
})
```

### Example with optional settings

Replace `event.create('kubejs:block_type_cardinal', 'cardinal')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_type_cardinal', 'cardinal').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

Registers `kubejs:block_type_cardinal` with the following state properties — `facing`. The matching inventory item uses the same ID.
