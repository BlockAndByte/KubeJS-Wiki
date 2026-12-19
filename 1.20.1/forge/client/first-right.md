---
title: "Detect a use click"
topic_id: core.client.first-right
kind: guide
folders:
  - client_scripts
examples:
  - core.client.first-right.example1
---

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/first-right.js`

```javascript
// Pass the event filter and callback.
ItemEvents.firstRightClicked('minecraft:stick', event =>
	console.info('CORE1201 client right ' + event.hand + ' END')
)
```

## What it does

With a stick equipped, a queued use click fired the stick listener once on each side. Both reported `MAIN_HAND`. Keep gameplay actions on one side to avoid applying them twice.
