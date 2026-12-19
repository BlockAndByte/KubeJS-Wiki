---
title: "Detect a client login"
topic_id: core.client.login
kind: guide
folders:
  - client_scripts
examples:
  - core.client.login.example1
---

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/login.js`

```javascript
// Detect a client login.
let joined = false
ClientEvents.loggedIn(event => {
	joined = true
	console.info('CORE1201 client join END')
})
```

## What it does

The client login callback ran once as the local player joined the integrated world. Register `ClientEvents.loggedIn` in the client scripts folder.
