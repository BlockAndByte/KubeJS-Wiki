---
title: Set block bounciness
topic_id: core.startup.block-hook-bouncy
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-bouncy.example
section: Startup scripts
related:
  - core.startup.block-hook-random
  - core.startup.block-hook-velocity
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).bounciness(factor)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hook_bouncy'` | Registry name for the new entry. |
| `factor` | `0.6` | Multiplier applied to the original value. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_bouncy with the settings below.
	event.create('kubejs:block_hook_bouncy').bounciness(0.6)
})
```

## What it does

A vertical velocity of −1 became approximately 0.6 after the landing callback.
