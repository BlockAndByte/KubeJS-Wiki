---
title: Count active gateway enemies
topic_id: addon.gatewaysjs.gateways-hook-wavestarted
kind: guide
addon_id: gatewaysjs
folders:
  - server_scripts
examples:
  - addon.gatewaysjs.gateways-hook-wavestarted.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Print the wave number and the active enemy count.

```javascript
// Print the wave number and the active enemy count.
GatewaysEvents.waveStarted(event => {
	console.info('Wave and enemies ' + event.wave + '/' + event.activeEnemies)
})
```

## What it does

The first wave reported index zero and one active enemy.
