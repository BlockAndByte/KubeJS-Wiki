---
title: Match all or any tool actions
topic_id: addon.lootjs.lootjs-tool-actions
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.lootjs-tool-actions.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Compare two LootJS filters in the server log. This example leaves chest contents unchanged.

## Syntax

`ItemFilter.toolAction(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `['axe_strip', 'axe_scrape']` | Action the tool must support. |

`ItemFilter.anyToolAction(anyToolAction)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `anyToolAction` | `['axe_strip', 'shears_dig']` | Matches if the item supports at least one listed tool action. |

Pass a list of action IDs to `ItemFilter.toolAction` to require all of them. Use `ItemFilter.anyToolAction` to accept any one.

## Example

```javascript
// Compare vanilla tools when LootJS loads the modifiers.
LootJS.modifiers(event => {
	// Require both stripping and scraping.
	const both = ItemFilter.toolAction(['axe_strip', 'axe_scrape'])
	// Accept either stripping or digging with shears.
	const either = ItemFilter.anyToolAction(['axe_strip', 'shears_dig'])

	// Check the axe first, then the shears.
	const axe = Item.of('minecraft:iron_axe')
	// Use shears to check the second alternative.
	const shears = Item.of('minecraft:shears')
	console.info('Axe: ' + both.test(axe) + '/' + either.test(axe))
	console.info('Shears: ' + both.test(shears) + '/' + either.test(shears))
})
```

## What it does

The log shows Axe: `true/true` and Shears: `false/true`. `toolAction` requires every listed action. `anyToolAction` needs only one. The iron axe also matched `axe_wax_off` in a separate check. It did not match `axe_dig`, so including that action in the required list excluded the axe.
