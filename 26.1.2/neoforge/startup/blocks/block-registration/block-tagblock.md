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

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.tagBlock('kubejs:example_tagblock')`.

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
