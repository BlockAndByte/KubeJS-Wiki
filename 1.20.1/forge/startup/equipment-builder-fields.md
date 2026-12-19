---
title: "Read an equipment tier after registration"
topic_id: core.startup.equipment-builder-fields
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.equipment-builder-fields.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/equipment-builder-fields.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('item', event => {
	// Pass the entry ID and builder type.
	global.cap = event.create('garden_cap', 'helmet').tier('diamond')
	// Pass the entry ID and builder type.
	global.spade = event.create('garden_spade', 'shovel').tier('iron')
})
```

## What it does

The helmet builder exposed `armorType` and `armorTier`. The diamond helmet shared that material and provided three defense points. On the iron shovel builder, `toolTier` and `anim` were undefined. Reading the finished shovel’s `item.tier.uses` gave 250.
