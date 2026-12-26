---
title: Register an unbreakable block
topic_id: core.startup.block-unbreakable
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-unbreakable.example
section: Startup scripts
related:
  - core.startup.block-traits-plain
  - core.startup.register-a-light-emitting-block
  - core.startup.block-collision
  - core.startup.block-tool
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).unbreakable()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_unbreakable'` | Registry name for the new entry. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_unbreakable with the settings below.
	event.create('kubejs:block_unbreakable').unbreakable()
})
```

## What it does

The default state reports a destroy speed of `-1`, the unbreakable hardness value.
