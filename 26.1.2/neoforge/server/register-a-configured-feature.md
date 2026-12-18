---
title: Register a configured feature
topic_id: core.server.register-a-configured-feature
kind: guide
folders:
  - server_scripts
examples:
  - core.server.register-a-configured-feature.example
section: Server scripts
related:
  - core.server.generate-a-recipe-from-data
  - core.server.generate-an-advancement
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Register the content below during startup.
ServerEvents.registry('minecraft:worldgen/configured_feature', event => {
	// Create from json using the values below.
	event.createFromJson('kubejs:audit_stone_feature', {
		type: 'minecraft:simple_block',
		config: {
			to_place: {
				type: 'minecraft:simple_state_provider',
				state: { Name: 'minecraft:stone' }
			}
		}
	})
})
```

## What it does

Registers a configured feature named kubejs:audit_stone_feature. The test invokes the loaded feature and confirms that it places stone.
