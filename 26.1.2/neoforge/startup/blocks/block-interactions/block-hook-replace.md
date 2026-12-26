---
title: Allow replacement from above
topic_id: core.startup.block-hook-replace
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-replace.example
section: Startup scripts
related:
  - core.startup.block-hook-bounce
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).canBeReplaced(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hook_replace'` | Registry name for the new entry. |
| `callback` | `ctx => { … }` | Decides whether a new placement may replace the block. |

`ctx.clickedFace.name()`

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_replace with the settings below.
	event
		.create('kubejs:block_hook_replace')
		.canBeReplaced(ctx => ctx.clickedFace.name() === 'UP')
})
```

## What it does

The replacement check accepted a click on the upper face and rejected a click on the lower face.
