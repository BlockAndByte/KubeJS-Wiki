---
title: Set a source quality
topic_id: addon.kubejs-oritech.oritech-source
kind: guide
addon_id: kubejs-oritech
folders:
  - server_scripts
examples:
  - addon.kubejs-oritech.oritech-source.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Choose one block to use as a source for Oritech.

## Syntax

`event.add(itemId, quality)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `itemId` | `'minecraft:dirt'` | Item identifier to register. |
| `quality` | `0.75` | Quality assigned to the registered source. |

Call `event.add(itemId, quality)` inside `OritechEvents.schrodingersSourceModification` to register a source with its numeric quality.

## Example

```javascript
// Edit the source data when server resources load.
OritechEvents.schrodingersSourceModification(event => {
	// Assign a quality of 0.75 to dirt.
	// Block, source quality.
	event.add('minecraft:dirt', 0.75)
})
```

## What it does

Dirt reports a source quality of 0.75. The existing redstone block entry keeps its original quality of 0.2.

A direct dirt entry reported quality 0.75 and an oak log selected through a tag reported 0.5. Removal checks covered both a direct entry and a tag member.
