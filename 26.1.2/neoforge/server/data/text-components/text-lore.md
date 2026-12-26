---
title: Create item lore
topic_id: core.server.text-lore
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-lore.example
section: Server scripts
related:
  - core.server.text-clear-color
  - core.server.text-click-file
  - core.server.text-literal
  - core.server.text-tag
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`Text.lore(lore).lines().size()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `lore` | `['Line one', 'Line two']` | Lines to display below the item name. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('text-lore ' + Text.lore(['Line one', 'Line two']).lines().size())
})
```

## What it does

Creates a lore object with two lines. This example leaves item stacks unchanged.
