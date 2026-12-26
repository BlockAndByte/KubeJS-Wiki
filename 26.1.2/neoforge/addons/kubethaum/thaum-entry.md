---
title: Require a research entry
topic_id: addon.kubethaum.thaum-entry
kind: guide
addon_id: kubethaum
folders:
  - server_scripts
examples:
  - addon.kubethaum.thaum-entry.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Create a research condition for Alumentum.

## Syntax

`Thaumaturge.gate(entryId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entryId` | `'thaumaturge:alumentum'` | Research entry that controls access. |

`Thaumaturge.gate(entryId)` creates a condition without a stage number.

## Example

```javascript
// Create a research condition for Alumentum.
PlayerEvents.loggedIn(event => {
	// Prepare the condition without changing a recipe.
	const gate = Thaumaturge.gate('thaumaturge:alumentum')
	console.info('Gate entry ' + String(gate))
})
```

## What it does

Only the research entry appears in the condition. This creates data without applying it to a recipe.
