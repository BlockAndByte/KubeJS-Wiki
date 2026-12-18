---
title: Reward the first gateway wave
topic_id: addon.gatewaysjs.gateways-hook-waveended
kind: guide
addon_id: gatewaysjs
folders:
  - server_scripts
examples:
  - addon.gatewaysjs.gateways-hook-waveended.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Drop one diamond hoe when the first wave of any gateway ends.

```javascript
// Drop one diamond hoe when the first wave of any gateway ends.
GatewaysEvents.waveEnded(event => {
	if (event.wave !== 0) return
	// Spawn the reward at the gateway.
	// Item ID, count.
	event.addReward('minecraft:diamond_hoe', 1)
	console.info('First wave reward')
})
```

## What it does

A diamond hoe appeared as an item entity at the gateway after wave zero. The example applies to every gateway.
