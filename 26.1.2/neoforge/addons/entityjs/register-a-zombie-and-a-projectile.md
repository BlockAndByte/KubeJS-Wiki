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

The server instantiates the registered types as a zombie and a projectile.
