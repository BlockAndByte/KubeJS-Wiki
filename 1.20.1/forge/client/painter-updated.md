---
title: "Detect a painter update"
topic_id: core.client.painter-updated
kind: guide
folders:
  - client_scripts
examples:
  - core.client.painter-updated.example1
---

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/painter-updated.js`

```javascript
// Detect a painter update.
let left = false,
	right = false,
	painted = false,
	updated = false,
	watch = false
ClientEvents.painterUpdated(event => {
	if (!watch || updated) return
	updated = true
	console.info('CORE1201 updated END')
})
```

## What it does

A text object sent with `player.paint` on the server triggered the client update listener. Use this event to react to a change in painter data.
