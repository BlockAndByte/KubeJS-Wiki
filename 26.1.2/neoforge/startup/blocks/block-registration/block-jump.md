---
title: Set a jump factor
topic_id: core.startup.block-jump
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-jump.example
section: Startup scripts
related:
  - core.startup.block-tool
  - core.startup.block-map
  - core.startup.block-speed
  - core.startup.block-collision
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).jumpFactor(jumpFactor)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_jump'` | Registry name for the new entry. |
| `jumpFactor` | `1.4` | Multiplier applied to jump height. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_jump with the settings below.
	event.create('kubejs:block_jump').jumpFactor(1.4)
})
```

## What it does

Sets the jump factor to approximately 1.4.
