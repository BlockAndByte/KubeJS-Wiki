---
layout: wiki
title: "Generate an advancement"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.generateData('after_mods', event => {
    event.json('kubejs:advancement/audit_torch', {
        criteria: { script: { trigger: 'minecraft:impossible' } }
    })
})
```

## What it does

Loads an advancement with an impossible trigger and a criterion named script.
