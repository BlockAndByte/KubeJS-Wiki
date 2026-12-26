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

`kubejs/client_scripts/login.js`

## Syntax

`ClientEvents.loggedIn(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ClientEvents.loggedIn` fires. |

Listen for the local player joining a world.

## Example

```javascript
// Detect a client login.
let joined = false
// Record the login and print a confirmation.
ClientEvents.loggedIn(event => {
	joined = true
	console.info('client join')
})
```

## What it does

The client login callback ran once as the local player joined the integrated world. Register `ClientEvents.loggedIn` in the client scripts folder.
