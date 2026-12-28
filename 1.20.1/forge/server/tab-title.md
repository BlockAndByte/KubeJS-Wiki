---
title: "Set the Combat tab title"
topic_id: core.server.tab-title
kind: guide
folders:
  - startup_scripts
examples:
  - core.server.tab-title.example1
---

Restart Minecraft after saving this startup script.

`kubejs/startup_scripts/tab-title.js`

## Syntax

`StartupEvents.modifyCreativeTab(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:combat'` | ID of the tab to change. |
| `callback` | `event => { … }` | Runs when Minecraft builds the tab contents. |

`event.setDisplayName(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `Text.of('Equipment')` | New title for the tab. |

## Example

```javascript
// Rename the Combat tab when Minecraft builds its contents.
StartupEvents.modifyCreativeTab('minecraft:combat', event => {
  event.setDisplayName(Text.of('Equipment'))
})
```

## What it does

The Combat tab reported `Equipment` after each rebuild. The event supplies the setter, so call it on `event` inside the startup callback.
