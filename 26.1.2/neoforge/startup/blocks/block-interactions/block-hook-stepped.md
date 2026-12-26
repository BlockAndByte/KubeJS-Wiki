---
title: Detect stepping on a block
topic_id: core.startup.block-hook-stepped
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-stepped.example
section: Startup scripts
related:
  - core.startup.block-hook-inside
  - core.startup.block-hook-use
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).steppedOn(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hook_stepped'` | Registry name for the new entry. |
| `callback` | `ctx => { … }` | Runs when an entity steps on the block. |

`ctx.entity.addTag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'stepped'` | Scoreboard tag added to the entity. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_stepped with the settings below.
	event.create('kubejs:block_hook_stepped').steppedOn(ctx => ctx.entity.addTag('stepped'))
})
```

## What it does

Stepping on the block added the tag `stepped` to the test player.
