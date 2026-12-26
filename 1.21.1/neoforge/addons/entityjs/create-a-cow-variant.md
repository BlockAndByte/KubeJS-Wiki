---
title: "Create a cow variant"
topic_id: addon.entityjs.create-a-cow-variant
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.create-a-cow-variant.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_create-a-cow-variant.js`. Restart Minecraft.

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:sample_cow'` | Registry name for the new entry. |
| `type` | `'minecraft:cow'` | Uses the cow as the base entity type. |

`event.create(id, builder)` uses a new entity ID and a builder ID. The second argument selects the cow base.

## Example

```javascript
// Register a separate cow type on startup.
StartupEvents.registry('entity_type', event => {
	// Use a new registry ID and the Minecraft cow builder.
	event.create('kubejs:sample_cow', 'minecraft:cow')
})
```

## What it does

The new type `kubejs:sample_cow` created a cow variant on the server. The original cow remains a separate type. This check covers construction, not the model or texture.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
