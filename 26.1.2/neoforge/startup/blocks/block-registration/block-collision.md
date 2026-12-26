---
title: Remove a block collision shape
topic_id: core.startup.block-collision
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-collision.example
section: Startup scripts
related:
  - core.startup.register-a-light-emitting-block
  - core.startup.block-unbreakable
  - core.startup.block-tool
  - core.startup.block-traits-collision
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).noCollision()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_collision'` | Registry name for the new entry. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_collision with the settings below.
	event.create('kubejs:block_collision').noCollision()
})
```

## What it does

The default state has an empty collision shape.
