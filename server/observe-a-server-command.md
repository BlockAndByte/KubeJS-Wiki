---
layout: wiki
title: "Observe a server command"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.basicPublicCommand('audit_public_hoe', event => {
    const player = event.getPlayer()
    if (player != null) player.getInventory().add(Item.of('minecraft:diamond_hoe'))
})

ServerEvents.command('audit_public_hoe', event => {
    event.server.persistentData.putString('audit_command_input', event.input)
})
```

## What it does

Records the input when /audit_public_hoe runs. The example registers the command and its listener together.

This example includes the public command. Use it on its own or add just the listener if you already installed the public command example.
