---
title: "Set the Combat tab icon"
topic_id: core.server.tab-icon
kind: guide
folders:
  - startup_scripts
examples:
  - core.server.tab-icon.example1
---

Restart Minecraft after saving this startup script.

`kubejs/startup_scripts/tab-icon.js`

## Syntax

`StartupEvents.modifyCreativeTab(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:combat'` | ID of the tab to change. |
| `callback` | `event => { … }` | Runs when Minecraft builds the tab contents. |

`event.setIcon(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:diamond_hoe')` | Stack to display on the tab. |

## Example

```javascript
// Use a diamond hoe as the Combat tab icon.
StartupEvents.modifyCreativeTab('minecraft:combat', event => {
  event.setIcon(Item.of('minecraft:diamond_hoe'))
})
```

## What it does

The Combat tab used a diamond hoe after the rebuild. Changing the icon leaves the tab contents alone.
