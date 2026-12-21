---
title: Register a crop
topic_id: core.startup.block-type-crop
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-type-crop.example
section: Startup scripts
related:
  - core.startup.block-type-button
  - core.startup.block-type-cardinal
  - core.startup.block-type-door
  - core.startup.block-type-falling
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_type_crop'` | The registry name for the new entry. |
| `type` | `'crop'` | Selects the builder type. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_type_crop with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_type_crop', 'crop')
})
```

## What it does

Registers `kubejs:block_type_crop` with the following state properties — `age`. The seed item is `kubejs:block_type_crop_seeds`. There is no item under the block’s own ID.
