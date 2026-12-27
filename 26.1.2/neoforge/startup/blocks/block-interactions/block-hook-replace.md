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

### Example with optional settings

Replace `event.create('kubejs:block_hook_replace')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_hook_replace').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The replacement check accepted a click on the upper face and rejected a click on the lower face.
