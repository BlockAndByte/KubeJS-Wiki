---
title: Register a zombie and a projectile
topic_id: addon.entityjs.register-a-zombie-and-a-projectile
kind: guide
addon_id: entityjs
folders:
  - startup_scripts
examples:
  - addon.entityjs.register-a-zombie-and-a-projectile.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:audit_zombie'` | The registry name for the new entry. |
| `type` | `'minecraft:zombie'` | Selects the builder type. |

## Example

```javascript
// Target the entity_type registry and use the callback to register entries.
StartupEvents.registry('entity_type', event => {
	// Register kubejs:audit_zombie with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:audit_zombie', 'minecraft:zombie')
	// Register kubejs:audit_projectile with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:audit_projectile', 'entityjs:projectile')
})
```

## What it does

The server instantiates the registered types as a zombie and a projectile.

## Projectile items in EntityJS 2.4.8

The `entityjs:projectile` builder registered an item with the projectile’s ID. Chain `.noItem()` to skip that item. To customize it, use `.item(i => i.maxStackSize(7))`. The three checks found a default item, no item and a custom item with a stack limit of seven, respectively.
