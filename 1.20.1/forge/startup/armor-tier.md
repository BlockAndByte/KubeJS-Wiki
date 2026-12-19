---
title: "Create a helmet tier"
topic_id: core.startup.armor-tier
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.armor-tier.example1
---

Save this in `kubejs/startup_scripts/armor-tier.js`. Restart the server.

```javascript
// Define an armor material.
ItemEvents.armorTierRegistry(event => {
	// Give the tier name, parent tier and callback.
	event.add('trial', 'iron', tier => {
		tier.durabilityMultiplier = 20
		tier.slotProtections = [1, 2, 3, 4]
		tier.toughness = 2
	})
})
// Select the item registry and supply a builder callback.
StartupEvents.registry('item', event => {
	// Give the item ID and armor type, then assign the tier.
	event.create('trial_helm', 'helmet').tier('trial')
})
```

## What it does

The helmet reports 220 durability, four defense points and two toughness points.
