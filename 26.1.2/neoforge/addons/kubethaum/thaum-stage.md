---
title: Select a research stage
topic_id: addon.kubethaum.thaum-stage
kind: guide
addon_id: kubethaum
folders:
  - server_scripts
examples:
  - addon.kubethaum.thaum-stage.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Build an Alumentum condition for stage one.

## Syntax

`Thaumaturge.gate(entryId, stage)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entryId` | `'thaumaturge:alumentum'` | Research entry that controls access. |
| `stage` | `1` | Required progress within the named research entry. |

`Thaumaturge.gate(entryId, stage)` specifies the research entry and stage to require.

## Example

```javascript
// Build an Alumentum condition for stage one.
PlayerEvents.loggedIn(event => {
	// Prepare the condition without changing a recipe.
	// Entry, stage.
	const gate = Thaumaturge.gate('thaumaturge:alumentum', 1)
	console.info('Gate stage ' + String(gate))
})
```

## What it does

The stage field contains one. This creates data without applying it to a recipe.
