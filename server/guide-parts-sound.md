---
layout: wiki
title: "Set a player head’s note block sound"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. Changes apply only to the temporary stack.

```javascript
ServerEvents.loaded(event => {
  var stack = Item.of('minecraft:player_head', { 'minecraft:note_block_sound': 'minecraft:block.note_block.bell' })
  console.info('Set a player heads note block sound = ' + (stack.get('minecraft:note_block_sound').toString()))
})
```

## What it does

Reads back `minecraft:block.note_block.bell` from the head. The check reads the sound ID without playing it.
