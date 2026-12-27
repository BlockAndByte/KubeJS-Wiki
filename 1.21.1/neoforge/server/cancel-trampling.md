---
title: "Cancel a farmland trampling event"
topic_id: core.server.cancel-trampling
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cancel-trampling.example1
---

Cancel the event when something tramples farmland.

Save this in `kubejs/server_scripts/cancel-trampling.js`. Start the server or reopen the world.

## Syntax

`BlockEvents.farmlandTrampled(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Handles a trampling attempt. |

`event.cancel()` marks the attempt as cancelled.

## Example

```javascript
BlockEvents.farmlandTrampled(event => {
  event.cancel()
})
```

## What it does

A farmland event posted in a running world was cancelled. This check covered the event flag only. It did not simulate a physical fall.
