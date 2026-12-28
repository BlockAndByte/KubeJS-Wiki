---
title: "Compare a cast style with its script name"
topic_id: addon.kubethaum.cast-style-value
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.cast-style-value.example1
---

Cast Instant Self → Heal with an injured player. Read the style object and the lowercase name for the same completed cast.

Save this in `kubejs/server_scripts/cast-style-value.js`. Open a test world to load it. Use a wand with vis in all six primal aspects and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellCasted(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellCasted(event => {
  let style = event.getStyle()
  console.info('Cast style ' + String(style) + ' ' + event.getStyleName())
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. The style object printed `INSTANT` and the script name was `instant`. The player gained 2.5 health.
