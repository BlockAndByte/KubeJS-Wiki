---
title: "Read a loot table directory"
topic_id: core.server.loot-directories
kind: guide
folders:
  - server_scripts
examples:
  - core.server.loot-directories.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/loot-directories.js`

## Syntax

`event.getDirectory()`

Reports the directory for this table type. The script prints only the generic result. The other directories below were checked separately.

## Example

```javascript
// Read a loot table directory.
ServerEvents.genericLootTables(event => {
	console.info('generic [' + event.getDirectory() + ']')
})
```

## What it does

Use `event.getDirectory()` inside a loot table event. Block, chest and entity events return `blocks`, `chests` and `entities`. Fishing returns `gameplay/fishing` and gifts return `gameplay/hero_of_the_village`. The generic event returns an empty string. Use `event.getType()` for the loot context. It returned `minecraft:block`, `minecraft:chest`, `minecraft:entity`, `minecraft:fishing`, `minecraft:generic` and `minecraft:gift` in the corresponding events. For example, gift tables use `gameplay/hero_of_the_village` as their directory. Be careful with `removeAll()`. In an isolated map shared by all six event types, calling it through the chest event cleared every entry, including the five other types. A separate copy retained all six.
