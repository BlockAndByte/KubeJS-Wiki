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

## Syntax

`ClientEvents.loggedOut(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ClientEvents.loggedOut` fires. |

Log each disconnect. This example initializes `joined` to false and never changes it. Use the log entry to detect the event.

## Example

```javascript
// Handle a client disconnect.
let joined = false
// Log each disconnect with the initial flag value.
ClientEvents.loggedOut(event => console.info('client left ' + joined))
```

## What it does

In a Quick Play launch, the logout listener fired before the first login and again during shutdown. If a cleanup action requires an active session, track whether the client has joined.
