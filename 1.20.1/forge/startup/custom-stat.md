---
title: "Register a statistic"
topic_id: core.startup.custom-stat
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.custom-stat.example1
---

Save this in `kubejs/startup_scripts/custom-stat.js`. Restart the server.

```javascript
// Select the custom statistic registry and add an ID.
StartupEvents.registry('custom_stat', event => event.create('opened_desk'))
```

## What it does

The custom statistic registry contained `kubejs:opened_desk`. This registers the ID only.
