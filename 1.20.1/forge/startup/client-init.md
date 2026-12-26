---
title: "Handle client initialization"
topic_id: core.startup.client-init
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.client-init.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/client-init.js`

## Syntax

`ClientEvents.init(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ClientEvents.init` fires. |

Register the callback in startup scripts and look for `init` during client initialization.

## Example

```javascript
// Handle client initialization.
ClientEvents.init(event => console.info('init'))
```

## What it does

Register `ClientEvents.init` in startup scripts. It ran once before the player joined the world.
