---
title: Keep a crop at its current age
topic_id: core.startup.block-crop-static
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-static.example
section: Startup scripts
related:
  - core.startup.block-crop-age
  - core.startup.block-crop-drop
  - core.startup.block-crop-no-seeds
  - core.startup.block-crop-shape
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:probe_static with the settings below.
	event
		// ID, builder type.
		.create('kubejs:probe_static', 'crop')
		.age(5)
		.bonemeal(ctx => 0)
		.growTick(ctx => 0)
})
```

## What it does

Returning zero from both callbacks left the crop at its starting age after either bone meal or a random tick. This held at ages 0, 2, 4 and 5.

An immature crop still qualifies as a bone meal target. If you need to prevent targeting, setting the growth amount to zero is insufficient.

[Compare growth at different ages](block-crop-growth.md)
