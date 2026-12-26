---
title: "Create a boat variant"
topic_id: addon.entityjs.create-a-boat-variant
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.create-a-boat-variant.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_create-a-boat-variant.js`. Restart Minecraft.

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:sample_boat'` | Registry name for the new entry. |
| `type` | `'minecraft:boat'` | Selects the builder type. |

`event.create(id, builder)` uses a new entity ID and a builder ID. The second argument selects the boat base.

## Example

```javascript
// Register a separate boat type on startup.
StartupEvents.registry('entity_type', event => {
	// Use a new registry ID and the Minecraft boat builder.
	event.create('kubejs:sample_boat', 'minecraft:boat')
})
```

## What it does

The new type `kubejs:sample_boat` created a boat variant on the server. The original boat remains a separate type. This check covers construction, not the model or texture.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
