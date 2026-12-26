---
title: Fill a jar to its limit
topic_id: addon.kubejs-thaumaturge.thaum-jar-limit
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-jar-limit.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Request one unit more than the capacity of a normal jar.

## Syntax

`Essentia.itemCapacity(stack, aspectId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `jar` | Item stack to use. |
| `aspectId` | `'thaumaturge:aer'` | Identifies the aspect the operation acts on. |

Read `Essentia.itemCapacity(stack, aspectId)` and request one unit more with `Essentia.fillItem`. Compare the amount moved with the capacity.

## Example

```javascript
// Request one unit more than the capacity of a normal jar.
PlayerEvents.loggedIn(event => {
	// Use a fresh jar without changing the player's inventory.
	const jar = Item.of('thaumaturge:jar_normal')
	// Read the capacity for Aer.
	// Stack, aspect.
	const limit = Essentia.itemCapacity(jar, 'thaumaturge:aer')
	// Ask for one extra unit.
	// Stack, aspect, amount.
	const fill = Essentia.fillItem(jar, 'thaumaturge:aer', limit + 1)
	console.info('Jar limit ' + (limit > 0 && fill.amountMoved() === limit))
})
```

## What it does

The jar accepts exactly its capacity. Use amountMoved() to find out how much actually fit.

## Comparing containers

A stick reported zero capacity and moved no essentia when filled or drained. In a separate test, a placed normal jar accepted essentia through its top face. An unsupported face transferred nothing.
