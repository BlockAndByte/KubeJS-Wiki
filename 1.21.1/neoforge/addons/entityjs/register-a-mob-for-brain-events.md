---
title: "Register a mob for brain events"
topic_id: addon.entityjs.register-a-mob-for-brain-events
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.register-a-mob-for-brain-events.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_register-a-mob-for-brain-events.js`. Restart Minecraft.

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:thinker'` | Registry name for the new entry. |
| `type` | `'entityjs:mob'` | Selects the builder type. |

`event.create(id, type)` registers an ID for the mob builder.

## Example

```javascript
// Register the mob used by both brain events.
StartupEvents.registry('entity_type', event => {
	// Supply the entity ID and the mob builder type.
	event.create('kubejs:thinker', 'entityjs:mob')
})
```

## What it does

The server created this type for the [brain activity check](configure-a-custom-mob-s-brain.md). Provide model and texture assets before rendering the entity.
