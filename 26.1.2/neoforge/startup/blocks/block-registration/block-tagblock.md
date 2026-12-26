---
title: Tag only the block
topic_id: core.startup.block-tagblock
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-tagblock.example
section: Startup scripts
related:
  - core.startup.block-falling-color
  - core.startup.block-tag
  - core.startup.block-tagitem
  - core.startup.block-tool-option
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).tagBlock(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:block_tagblock'` | Registry name for the new entry. |
| `tagBlock.id` | `'kubejs:example_tagblock'` | Identifies the entry. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_tagblock with the settings below.
	event.create('kubejs:block_tagblock').tagBlock('kubejs:example_tagblock')
})
```

## What it does

Adds `kubejs:example_tagblock` to the block only. The registered block and item tag lists were checked separately.
