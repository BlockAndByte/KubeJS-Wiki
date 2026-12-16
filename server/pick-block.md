---
layout: wiki
title: "Change the pick block result"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle BlockEvents.picked with the callback below.
BlockEvents.picked('minecraft:stone', event => {
	// Exit using the values below.
	event.exit(Item.of('minecraft:diamond_hoe'))
})
```

## What it does

Returns a diamond hoe stack when KubeJS handles a pick request for stone. A dirt request receives no override. This changes the pick result without changing block drops.
