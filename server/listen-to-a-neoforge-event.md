---
layout: wiki
title: "Listen to a NeoForge event"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Use `Java.loadClass()` for the NeoForge event type and `NativeEvents.onEvent()` to subscribe.

```javascript
const $Smelted = Java.loadClass('net.neoforged.neoforge.event.entity.player.PlayerEvent$ItemSmeltedEvent')

NativeEvents.onEvent($Smelted, event => {
    event.entity.addTag('smelted_an_item')
})
```

## What it does

Tags the player when NeoForge posts an item-smelted event. The headless test posts the event for a baked potato and checks the player tag.
