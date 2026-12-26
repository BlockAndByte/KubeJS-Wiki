---
title: Keep a positive research gate
topic_id: addon.kubethaum.thaum-positive
kind: guide
addon_id: kubethaum
folders:
  - server_scripts
examples:
  - addon.kubethaum.thaum-positive.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Check how the gate handles an explicit false flag.

## Syntax

`Thaumaturge.gate(entryId, stage, negate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entryId` | `'thaumaturge:alumentum'` | Research entry that controls access. |
| `stage` | `0` | Required progress within the named research entry. |
| `negate` | `false` | Reverses the result of the research check. |

`Thaumaturge.gate(entryId, stage, negate)` keeps stage zero. A false third argument leaves the condition positive.

## Example

```javascript
// Check how the gate handles an explicit false flag.
PlayerEvents.loggedIn(event => {
	// Prepare the condition without changing a recipe.
	// Entry, stage, negate.
	const gate = Thaumaturge.gate('thaumaturge:alumentum', 0, false)
	console.info('Gate positive ' + String(gate))
})
```

## What it does

Stage zero remains present. The false negate flag is omitted. This creates data without applying it to a recipe.
