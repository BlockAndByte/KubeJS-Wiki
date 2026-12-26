---
title: Negate a research gate
topic_id: addon.kubethaum.thaum-negative
kind: guide
addon_id: kubethaum
folders:
  - server_scripts
examples:
  - addon.kubethaum.thaum-negative.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Build a negated condition for stage one.

## Syntax

`Thaumaturge.gate(entryId, stage, negate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entryId` | `'thaumaturge:alumentum'` | Research entry that controls access. |
| `stage` | `1` | Required progress within the named research entry. |
| `negate` | `true` | Reverses the result of the research check. |

`Thaumaturge.gate(entryId, stage, negate)` records the stage and negates the condition when the last value is true.

## Example

```javascript
// Build a negated condition for stage one.
PlayerEvents.loggedIn(event => {
	// Prepare the condition without changing a recipe.
	// Entry, stage, negate.
	const gate = Thaumaturge.gate('thaumaturge:alumentum', 1, true)
	console.info('Gate negative ' + String(gate))
})
```

## What it does

The condition includes both the stage and a true negate flag. This creates data without applying it to a recipe.
