---
title: "Compare storage keys"
topic_id: addon.applied-kubejs.compare-storage-keys
kind: guide
addon_id: applied-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.applied-kubejs.compare-storage-keys.example1
---

Requires [Applied KubeJS v1.0.0](overview.md).

Save this in `kubejs/server_scripts/applied-kubejs_compare-storage-keys.js`. Restart Minecraft.

## Syntax

`AE2Keys.fromString(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'item:minecraft:diamond'` | Input string to parse. |

`key.same(other)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `other` | `diamond` | Second value to compare. |

`fromString(text)` expects `item:` or `fluid:` before the resource ID. `same(other)` compares two keys.

## Example

```javascript
// Compare a storage key with a diamond item.
ServerEvents.loaded(event => {
	// Include the item prefix when reading a key from text.
	const key = AE2Keys.fromString('item:minecraft:diamond')
	// Convert a diamond stack to its storage key.
	const diamond = AE2Keys.wrapItem(Item.of('minecraft:diamond'))
	console.info('Same diamond key: ' + key.same(diamond))
})
```

## What it does

The diamond key matched the wrapped diamond stack and differed from the water key. Without the type prefix the parser returned null. A direct call to `AE2Keys.wrap` with a raw item key was ambiguous.
