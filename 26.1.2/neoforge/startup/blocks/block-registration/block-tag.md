---
title: Tag a block and its item
topic_id: core.startup.block-tag
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-tag.example
section: Startup scripts
related:
  - core.startup.block-hardness
  - core.startup.block-falling-color
  - core.startup.block-tagblock
  - core.startup.block-tagitem
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).tag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_tag'` | Registry name for the new entry. |
| `tag` | `'kubejs:example_tag'` | Identifies the tag. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_tag with the settings below.
	event.create('kubejs:block_tag').tag('kubejs:example_tag')
})
```

## What it does

Adds `kubejs:example_tag` to both the block and its inventory item. The registered block and item tag lists were checked separately.
