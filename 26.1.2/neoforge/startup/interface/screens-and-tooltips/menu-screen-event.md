---
title: Check the menu screen registry event
topic_id: core.startup.menu-screen-event
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.menu-screen-event.example
section: Startup scripts
related:
  - core.client.add-an-item-tooltip-line
  - core.client.post-shader
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`ClientEvents.menuScreenRegistry(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ClientEvents.menuScreenRegistry` fires. |

The example reads `event.register` from the callback parameter.

## Example

```javascript
// Handle ClientEvents.menuScreenRegistry with the callback below.
ClientEvents.menuScreenRegistry(event => console.info('CORE_MENU ' + typeof event.register))
```

## What it does

Logs `function` when the client opens registration for menu screens. Put this listener in startup scripts even though the event belongs to `ClientEvents`. It checks the registration method without replacing anything.
