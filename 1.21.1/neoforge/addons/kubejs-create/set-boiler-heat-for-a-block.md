---
title: "Set boiler heat for a block"
topic_id: addon.kubejs-create.set-boiler-heat-for-a-block
kind: guide
addon_id: kubejs-create
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-create.set-boiler-heat-for-a-block.example1
---

Requires [KubeJS Create 2101.3.1-build.18](overview.md).

Save this in `kubejs/startup_scripts/kubejs-create_set-boiler-heat-for-a-block.js`. Restart Minecraft.

## Syntax

`event.add(block, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `block` | `'minecraft:iron_block'` | Block to use. |
| `callback` | `block => { … }` | Configures the entry being added. |

`event.addAdvanced(predicate, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `predicate` | `'minecraft:gold_block'` | Decides which values match. |
| `callback` | `block => { … }` | Edits the tooltip lines for matching stacks. |

`add(block, callback)` handles one block. `addAdvanced(predicate, callback)` matches block states. The callback returns a heat value.

## Example

```javascript
// Teach Create how much boiler heat two blocks provide.
CreateEvents.boilerHeatHandler(event => {
	// Give an iron block a handler that returns one unit of heat.
	event.add('minecraft:iron_block', block => 1)
	// Match a gold block with a state predicate and return two units.
	event.addAdvanced('minecraft:gold_block', block => 2)
})
```

## What it does

Create’s heat lookup returned one for iron, two for gold and −1 for unregistered stone. This checks the lookup a boiler uses.
