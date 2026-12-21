---
title: Register a falling block
topic_id: core.startup.block-type-falling
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-type-falling.example
section: Startup scripts
related:
  - core.startup.block-type-crop
  - core.startup.block-type-door
  - core.startup.block-type-fence
  - core.startup.block-type-fence-gate
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_type_falling'` | The registry name for the new entry. |
| `type` | `'falling'` | Selects the builder type. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_type_falling with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_type_falling', 'falling')
})
```

## What it does

Registers `kubejs:block_type_falling` with no state properties. The matching inventory item uses the same ID.
