---
title: Allow sight through a block
topic_id: core.startup.block-view
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-view.example
section: Startup scripts
related:
  - core.startup.block-tagboth
  - core.startup.block-traits-dry
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.viewBlocking(false)`.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_view with the settings below.
	event.create('kubejs:block_view').viewBlocking(false)
})
```

## What it does

The view-blocking check returns `false` for the default state.
