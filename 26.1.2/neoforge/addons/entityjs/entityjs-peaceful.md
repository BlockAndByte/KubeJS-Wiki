---
title: Keep zombies on Peaceful
topic_id: addon.entityjs.entityjs-peaceful
kind: guide
addon_id: entityjs
folders:
  - startup_scripts
examples:
  - addon.entityjs.entityjs-peaceful.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Use EntityJS to keep existing zombies when the difficulty changes to Peaceful.

## Syntax

`builder.shouldDespawnInPeaceful(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `enabled` | `false` | Determines whether the entity disappears on peaceful difficulty. |

Call `builder.shouldDespawnInPeaceful(false)` on the zombie builder to change the Peaceful difficulty check.

## Example

```javascript
// Apply the EntityJS change during startup
EntityJSEvents.modifyEntity(event => {
	// Keep zombies on Peaceful
	// Select minecraft:zombie and apply the changes in the callback.
	event.modify('minecraft:zombie', builder => {
		builder.shouldDespawnInPeaceful(false)
	})
})
```

## What it does

The Peaceful difficulty check leaves the zombie in the world. Other despawn rules still apply.
