---
title: Register a cow entity type
topic_id: addon.entityjs.register-a-cow-entity-type
kind: guide
addon_id: entityjs
folders:
  - startup_scripts
examples:
  - addon.entityjs.overview.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:audit_cow'` | The registry name for the new entry. |
| `type` | `'minecraft:cow'` | Selects the builder type. |

## Example

```javascript
// Target the entity_type registry and use the callback to register entries.
StartupEvents.registry('entity_type', event => {
	// Register kubejs:audit_cow with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:audit_cow', 'minecraft:cow')
})
```

## What it does

Registers a new entity type. Creating an instance on a headless server produced a cow.
