---
title: Require a specific research stage
topic_id: addon.kubethaum.kubethaum-gate
kind: guide
addon_id: kubethaum
folders:
  - server_scripts
examples:
  - addon.kubethaum.kubethaum-gate.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Describe a condition for the second stage of Alumentum research.

## Syntax

`Thaumaturge.gate(entryId, stage)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entryId` | `'thaumaturge:alumentum'` | Research entry that controls access. |
| `stage` | `2` | Required progress within the named research entry. |

`Thaumaturge.gate('thaumaturge:alumentum', 2)` Entry, stage.

## Example

```javascript
// Build a stage requirement for Alumentum.
// Entry, stage.
const gate = Thaumaturge.gate('thaumaturge:alumentum', 2)
console.info('Research gate ' + gate)
```

## What it does

The log shows a condition with the Alumentum entry and stage 2. Creating the condition alone leaves recipes unchanged.
