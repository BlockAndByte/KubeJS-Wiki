---
title: Prevent valid spawn surfaces
topic_id: core.startup.block-spawns
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-spawns.example
section: Startup scripts
related:
  - core.startup.block-traits-thin
  - core.startup.block-traits-box
  - core.startup.block-traits-collision
  - core.startup.block-traits-plain
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.noValidSpawns(true)`.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_spawns with the settings below.
	event.create('kubejs:block_spawns').noValidSpawns(true)
})
```

## What it does

The default state rejects a pig in the valid-spawn check.
