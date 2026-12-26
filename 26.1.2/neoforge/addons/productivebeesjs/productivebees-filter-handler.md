---
title: Change a bee filter key
check_scope: Direct event dispatch
topic_id: addon.productivebeesjs.productivebees-filter-handler
kind: guide
addon_id: productivebeesjs
folders:
  - server_scripts
examples:
  - addon.productivebeesjs.productivebees-filter-handler.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Group diamond bees under the vanilla bee filter key.

## Syntax

`ProductiveBeesEvents.entityFilter(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ProductiveBeesEvents.entityFilter` fires. |

Check `event.entityId` in `ProductiveBeesEvents.entityFilter` and assign the desired filter key to `event.key`.

## Example

```javascript
// Group diamond bees under the vanilla bee filter key.
ProductiveBeesEvents.entityFilter(event => {
	if (event.entityId !== 'productivebees:gems/diamond') return
	// Set the key used by the filter.
	event.key = 'minecraft:bee'
	console.info('Filter key ' + event.key)
})
```

## What it does

The manually posted event retained the new key. This changes the filter key without changing the bee.
