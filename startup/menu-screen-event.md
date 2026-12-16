---
layout: wiki
title: "Check the menu screen registry event"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

```javascript
// Handle ClientEvents.menuScreenRegistry with the callback below.
ClientEvents.menuScreenRegistry(event => console.info('CORE_MENU ' + typeof event.register))
```

## What it does

Logs `function` when the client opens registration for menu screens. Put this listener in startup scripts even though the event belongs to `ClientEvents`. It checks the registration method without replacing anything.
