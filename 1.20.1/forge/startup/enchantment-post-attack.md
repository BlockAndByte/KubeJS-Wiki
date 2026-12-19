---
title: "React after an enchanted attack"
topic_id: core.startup.enchantment-post-attack
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.enchantment-post-attack.example1
---

Save this in `kubejs/startup_scripts/enchantment-post-attack.js`. Restart the server.

```javascript
// Select the enchantment registry and supply a callback.
StartupEvents.registry('enchantment', event => {
	// Create a weapon enchantment with three levels.
	event.create('guard').weapon().maxLevel(3)
		// Receive the attacker, target and level and store the level under atk on the attacker.
		.postAttack((user,target,level) => user.persistentData.putInt('atk',level))
})
```

## What it does

The first argument received the attack marker with the supplied level of two when the post-attack hook was called.
