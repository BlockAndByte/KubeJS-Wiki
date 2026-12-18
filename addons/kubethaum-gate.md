---
layout: wiki
title: "Build a research gate"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Describe a condition for the second stage of Alumentum research.

```javascript
// Build a stage requirement for Alumentum.
const gate = Thaumaturge.gate('thaumaturge:alumentum', 2)
console.info('Research gate ' + gate)
```

## What it does

The log shows a condition with the Alumentum entry and stage 2. Creating the condition alone leaves recipes unchanged.
