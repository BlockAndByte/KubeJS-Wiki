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
