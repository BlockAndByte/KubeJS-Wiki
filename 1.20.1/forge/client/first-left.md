---
title: "Detect an attack click"
topic_id: core.client.first-left
kind: guide
folders:
  - client_scripts
examples:
  - core.client.first-left.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/first-left.js`

```javascript
// The first argument selects the item. The function handles matching events.
ItemEvents.firstLeftClicked('minecraft:stick', event =>
	console.info('client left ' + event.hand)
)
```

## What it does

With a stick equipped, a queued attack click fired the stick listener once on the client and once on the integrated server. Both reported `MAIN_HAND` in `event.hand`.
