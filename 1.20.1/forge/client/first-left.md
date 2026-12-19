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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/first-left.js`

```javascript
// Pass the event filter and callback.
ItemEvents.firstLeftClicked('minecraft:stick', event =>
	console.info('CORE1201 client left ' + event.hand + ' END')
)
```

## What it does

With a stick equipped, a queued attack click fired the stick listener once on the client and once on the integrated server. Both reported `MAIN_HAND` in `event.hand`.
