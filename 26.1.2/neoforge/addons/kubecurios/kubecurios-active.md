---
title: Run a command from a ring
topic_id: addon.kubecurios.kubecurios-active
kind: guide
addon_id: kubecurios
folders:
  - startup_scripts
examples:
  - addon.kubecurios.kubecurios-active.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Use a ring slot configured for KubeCurios. Activate this ring to give the wearer a scoreboard tag.

```javascript
// Register a ring with an active command.
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Give the wearer a tag and set a 40 tick cooldown.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:signal_ring', 'kubecurios:curio')
		.slot('ring')
		// Command, cooldown ticks.
		.onActiveCommand('tag @s add signal_ring_active', 40)
})
```

## What it does

The command added `signal_ring_active` to the wearer. After the tag was removed, an immediate second activation did not add it back. The cooldown was 40 ticks. In a separate inventory check, a scripted ring with an emerald texture appeared once in the Curios panel beside the player. After a server reload the panel opened without accessory slots. A fresh launch showed the slots again. If your slots disappear, check them after restarting before changing your script.
