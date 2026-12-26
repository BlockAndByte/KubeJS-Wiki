---
title: Preview a loot table result
check_scope: Server command
topic_id: addon.kubeui.machines
kind: guide
limitation: The loot stack exposes count as a function here. Use getCount() to read the number of items.
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
examples:
  - addon.kubeui.machines.example
---

With KubeUI 0.4.0 installed, run `/previewloot` as a player and check the server log.

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

## Syntax

`ServerEvents.basicCommand(command, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'previewloot'` | The command name without a leading slash. |
| `callback` | `event => { … }` | Runs when someone enters this command. The example requires a player. |

`KubeUIActions.defineLootTable(id, entries)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'example_sticks'` | Identifier to use when rolling this table. |
| `entries` | `[{ item: 'minecraft:stick', count: 3, weight: 1 }]` | Possible entries in the new loot table. |

`KubeUIActions.rollLoot(tableId, rolls)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tableId` | `'example_sticks'` | Identifier of the loot table to roll. |
| `rolls` | `1` | Number of times to roll the table. |

`KubeUIActions.defineLootTable('example_sticks', [{ item: 'minecraft:stick', count: 3, weight: 1 }])` Name the table and give its only entry an item, count and selection weight.

`KubeUIActions.rollLoot(tableId, rolls)` selects the named table and rolls it once when `rolls` is 1.

## Example

```javascript
// Register /previewloot and run this handler for each command.
ServerEvents.basicCommand('previewloot', event => {
	if (!event.player) return
	// Name the table and give its only entry an item, count and selection weight.
	KubeUIActions.defineLootTable('example_sticks', [{ item: 'minecraft:stick', count: 3, weight: 1 }])
	// Roll the named table once.
	const stack = KubeUIActions.rollLoot('example_sticks', 1)
	console.info('Preview: ' + stack.getCount() + ' ' + stack.id)
})
```

## What it does

The server logs `Preview: 3 minecraft:stick` because the table has a single possible result. Previewing the stack leaves the inventory unchanged.

If the preview returns an empty stack, check the table ID. An unknown ID produced an empty stack.

## Further reading

- <span id="trades-loot-and-machines"></span>[Inspect trades and offer limits](inspect-trades-and-offer-limits.md)
- <span id="connect-two-machines"></span>[Power and connect machines](power-and-connect-machines.md)
- <span id="resolve-a-loot-vote"></span>[Resolve a loot vote](resolve-a-loot-vote.md)
- <span id="display-a-boss-bar-and-vote-on-loot"></span>[Update a boss bar](update-a-boss-bar.md)
