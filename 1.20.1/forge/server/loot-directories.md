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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/loot-directories.js`

```javascript
// Read a loot table directory.
ServerEvents.genericLootTables(event => {
	console.info('CORE1201 generic [' + event.getDirectory() + '] END')
})
```

## What it does

Use `event.getDirectory()` inside a loot table event. Block, chest and entity events return `blocks`, `chests` and `entities`. Fishing returns `gameplay/fishing` and gifts return `gameplay/hero_of_the_village`. The generic event returns an empty string. Use `event.getType()` for the loot context. It returned `minecraft:block`, `minecraft:chest`, `minecraft:entity`, `minecraft:fishing`, `minecraft:generic` and `minecraft:gift` in the corresponding events. For example, gift tables use `gameplay/hero_of_the_village` as their directory. Be careful with `removeAll()`. In an isolated map shared by all six event types, calling it through the chest event cleared every entry, including the five other types. A separate copy retained all six.
