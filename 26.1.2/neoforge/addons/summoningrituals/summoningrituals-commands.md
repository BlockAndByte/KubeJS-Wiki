---
title: Give a ritual reward with a command
topic_id: addon.summoningrituals.summoningrituals-commands
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-commands.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Give the summoner a diamond hoe in addition to the crafted item. Use this flint and steel example on its own.

## Syntax

`event.recipes.summoningrituals.altar(activator).input(input).output(output).commands(commands, descriptions, requiresPlayer).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `activator` | `'minecraft:flint'` | Item used to activate the altar. |
| `input` | `'minecraft:iron_ingot'` | Ingredient to process. |
| `output` | `SummoningItem.of('minecraft:flint_and_steel')` | Item or stack produced by the recipe. |
| `commands` | `['/give @s minecraft:diamond_hoe']` | Commands to run for the summoner in the supplied order. |
| `descriptions` | `['Bonus diamond hoe']` | Descriptions paired with the commands. |
| `requiresPlayer` | `true` | Controls whether the ritual needs a player. |
| `id` | `'kubejs:altar_commands'` | Recipe ID used to look up or replace this recipe. |

`.commands(commands, descriptions, requiresPlayer)` supplies a list of commands, their descriptions and a flag requiring a player. The command targets the summoner with `@s`.

## Example

```javascript
// Give the summoner a diamond hoe in addition to the crafted item.
ServerEvents.recipes(event => {
	// Use flint to start the ritual and an iron ingot as the input.
	event.recipes.summoningrituals.altar('minecraft:flint')
		.input('minecraft:iron_ingot')
		.output(SummoningItem.of('minecraft:flint_and_steel'))
		// Commands, descriptions, requires player.
		.commands(['/give @s minecraft:diamond_hoe'], ['Bonus diamond hoe'], true)
		.id('kubejs:altar_commands')
})
```

## What it does

The command ran with the player as its source and put the hoe in the empty inventory. The command requires a player.
