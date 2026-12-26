---
title: "Create a zombie variant"
topic_id: addon.entityjs.create-a-zombie-variant
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.create-a-zombie-variant.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_create-a-zombie-variant.js`. Restart Minecraft.

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:sample_zombie'` | Registry name for the new entry. |
| `type` | `'minecraft:zombie'` | Selects the builder type. |

`event.create(id, builder)` uses a new entity ID and a builder ID. The second argument selects the zombie base.

## Example

```javascript
// Register a separate zombie type on startup.
StartupEvents.registry('entity_type', event => {
	// Use a new registry ID and the Minecraft zombie builder.
	event.create('kubejs:sample_zombie', 'minecraft:zombie')
})
```

## What it does

The new type `kubejs:sample_zombie` created a zombie variant on the server. The original zombie remains a separate type. This check covers construction, not the model or texture.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
