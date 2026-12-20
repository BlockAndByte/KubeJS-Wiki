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

`kubejs/client_scripts/first-right.js`

```javascript
// The first argument selects the item. The function handles matching events.
ItemEvents.firstRightClicked('minecraft:stick', event =>
	console.info('client right ' + event.hand)
)
```

## What it does

With a stick equipped, a queued use click fired the stick listener once on each side. Both reported `MAIN_HAND`. Keep gameplay actions on one side to avoid applying them twice.
