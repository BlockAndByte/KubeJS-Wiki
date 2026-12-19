---
title: Assign and validate the ring slot
topic_id: addon.kubecurios.assign-and-validate-the-ring-slot
kind: guide
addon_id: kubecurios
folders:
  - server_scripts
examples:
  - addon.kubecurios.assign-and-validate-the-ring-slot.example
section: Addons
---

Put this example in `kubejs/server_scripts/` alongside the [startup item](register-a-ring-item.md). It sets the whitelist validator and assigns the ring slot to players.

```javascript
// Generate the data files configured below.
// Phase, generation callback.
ServerEvents.generateData('after_mods', event => {
	// Generate the JSON resource at the supplied path.
	// ID, data.
	event.json('curios:curios/slots/ring', {
		order: 160,
		icon: 'curios:slot/empty_ring_slot',
		validators: ['kubecurios:whitelist']
	})
	// Generate the JSON resource at the supplied path.
	// ID, data.
	event.json('kubejs:curios/entities/audit_player_ring', {
		entities: ['minecraft:player'],
		slots: ['ring']
	})
})
```

The player slot lookup returns the ring slot. The validator accepts the scripted ring and rejects a stick. Adding `.attribute('minecraft:armor', 2, 'add_value')` to the startup builder supplies a +2 armor modifier when Curios queries the item.
