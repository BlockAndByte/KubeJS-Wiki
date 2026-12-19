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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/client-init.js`

```javascript
// Handle client initialization.
ClientEvents.init(event => console.info('CORE1201 init END'))
```

## What it does

Register `ClientEvents.init` in startup scripts. It ran once before the player joined the world.
