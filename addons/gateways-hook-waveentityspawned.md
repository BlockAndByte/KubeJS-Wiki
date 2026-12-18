---
layout: wiki
title: "Identify a gateway wave entity"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Print the entity type as the gateway creates it.

```javascript
// Print the entity type as the gateway creates it.
GatewaysEvents.waveEntitySpawned(event => {
	console.info('Wave entity ' + event.waveEntityId)
})
```

## What it does

In a single-pig wave, the entity event arrived before the wave start event. In a two-player test, both clients detected the gateway and its pig in the world. This confirms that the wave entity reached both clients. The server handled the opening and spawn events.
