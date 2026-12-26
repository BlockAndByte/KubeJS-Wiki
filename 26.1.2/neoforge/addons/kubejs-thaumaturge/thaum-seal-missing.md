---
title: Handle an unknown seal
topic_id: addon.kubejs-thaumaturge.thaum-seal-missing
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-seal-missing.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Check what happens when the requested seal does not exist.

## Syntax

`Golems.sealType(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:stone'` | Identifies the entry. |

`Golems.getSealStack(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:stone'` | Identifies the entry. |

Check `Golems.sealType(id).present` and `Golems.getSealStack(id).empty` before using an unfamiliar ID.

## Example

```javascript
// Check what happens when the requested seal does not exist.
PlayerEvents.loggedIn(event => {
	// Test an identifier outside the seal registry.
	const type = Golems.sealType('minecraft:stone')
	// Check whether the returned stack is empty.
	const stack = Golems.getSealStack('minecraft:stone')
	console.info('Missing seal ' + type.present + '/' + stack.empty)
})
```

## What it does

An unknown seal gives an empty optional and an empty item stack.
