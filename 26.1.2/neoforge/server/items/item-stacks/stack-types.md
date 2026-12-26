---
title: Count item types
topic_id: core.server.stack-types
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-types.example
section: Server scripts
related:
  - core.server.stack-count
  - core.server.stack-copy
  - core.server.stack-sized
  - core.server.stack-amount
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`Item.typeList.size()`

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('lists ' + Item.typeList.size() + ' ' + Item.empty.empty)
})
```

## What it does

Prints the number of item types and confirms that the empty stack is empty.

## Issues

> `Item.getList()` raised `Item must be non-empty` in this installation. `Item.getTypeList()` returned the list of IDs.
