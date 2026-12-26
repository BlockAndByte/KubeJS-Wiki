---
title: "Create a horse variant"
topic_id: addon.entityjs.create-a-horse-variant
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.create-a-horse-variant.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_create-a-horse-variant.js`. Restart Minecraft.

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:sample_horse'` | Registry name for the new entry. |
| `type` | `'minecraft:horse'` | Selects the builder type. |

`event.create(id, builder)` uses a new entity ID and a builder ID. The second argument selects the horse base.

## Example

```javascript
// Register a separate horse type on startup.
StartupEvents.registry('entity_type', event => {
	// Use a new registry ID and the Minecraft horse builder.
	event.create('kubejs:sample_horse', 'minecraft:horse')
})
```

## What it does

The new type `kubejs:sample_horse` created a horse variant on the server. The original horse remains a separate type. This check covers construction, not the model or texture.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
