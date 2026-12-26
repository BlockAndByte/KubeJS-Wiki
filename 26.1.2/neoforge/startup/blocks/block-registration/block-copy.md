---
title: Copy ice friction
topic_id: core.startup.block-copy
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-copy.example
section: Startup scripts
related:
  - core.startup.block-traits-join
  - core.startup.block-item
  - core.startup.block-box
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).copyPropertiesFrom(copyPropertiesFrom)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_copy'` | Registry name for the new entry. |
| `copyPropertiesFrom` | `'minecraft:ice'` | Block whose properties are copied to the new block. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_copy with the settings below.
	event.create('kubejs:block_copy').copyPropertiesFrom('minecraft:ice')
})
```

## What it does

The block inherits ice friction, approximately 0.98. A plain block measured 0.6. Check other properties separately because builder defaults can override individual values.
