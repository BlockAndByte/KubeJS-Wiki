---
title: "Log a client connection"
topic_id: core.client.login
kind: guide
folders:
  - client_scripts
examples:
  - core.client.login.example1
---

Save this in `kubejs/client_scripts/client-logged-in.js`. Restart Minecraft and open a world.

## Syntax

`ClientEvents.loggedIn(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ClientEvents.loggedIn` fires. |

The callback runs on the client when it connects to a world.

## Example

```javascript
// Record when the client connects to a world.
ClientEvents.loggedIn(event => {
	console.info('Connected to the world')
})
```

## What it does

The client writes `Connected to the world` to the log.
