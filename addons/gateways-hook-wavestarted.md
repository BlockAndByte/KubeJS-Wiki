---
layout: wiki
title: "Count active gateway enemies"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Print the wave number and the active enemy count.

```javascript
// Print the wave number and the active enemy count.
GatewaysEvents.waveStarted(event => {
	console.info('Wave and enemies ' + event.wave + '/' + event.activeEnemies)
})
```

## What it does

The first wave reported index zero and one active enemy.
