---
title: Disable block occlusion
topic_id: core.startup.block-solid
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-solid.example
section: Startup scripts
related:
  - core.startup.block-box
  - core.startup.block-drop
  - core.startup.block-suffocation
  - core.startup.block-conduction
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).notSolid()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_solid'` | Registry name for the new entry. |

`.notSolid()` changes the occlusion check. To remove collision, see [noCollision](block-collision.md).

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_solid with the settings below.
	event.create('kubejs:block_solid').notSolid()
})
```

## What it does

The default state reports `canOcclude()` as `false`. This setting alone does not establish that the collision shape is empty.
