---
title: "Handle a client disconnect"
topic_id: core.client.logout
kind: guide
folders:
  - client_scripts
examples:
  - core.client.logout.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/logout.js`

```javascript
// Handle a client disconnect.
let joined = false
ClientEvents.loggedOut(event => console.info('client left ' + joined))
```

## What it does

In a Quick Play launch, the logout listener fired before the first login and again during shutdown. If a cleanup action requires an active session, track whether the client has joined.
