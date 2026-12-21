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
  - core.startup.block-hook-placement
  - core.startup.block-hook-velocity
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.bounciness(0.6)`.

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
