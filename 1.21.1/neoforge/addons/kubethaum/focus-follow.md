---
title: "Compare a focus draft with the spell that gets cast"
topic_id: addon.kubethaum.focus-follow
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.focus-follow.example1
---

Inscribe a blank tier 3 focus with Instant Self → Heal. Fit the finished focus to a charged wand, then cast once. Compare the two server log lines. Try one player and one focus at a time.

Save this in `kubejs/server_scripts/focus-follow.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.spellInscribe(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`ThaumaturgeEvents.spellCasted(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellInscribe(event => {
  let spell = event.getSpell()
  console.info('Draft parts ' + spell.nodes().size())
})
ThaumaturgeEvents.spellCasted(event => {
  let spell = event.getSpell()
  console.info('Cast parts ' + spell.nodes().size())
})
```

## What it does

The test prepared the focus and spell draft in a focal manipulator for a Survival player with all research granted. The client pressed Inscribe. The server fitted the inscribed focus into a wand, then the client cast it. Health rose from 8 to 10.5 with natural regeneration disabled. Both callbacks reported three parts including the origin. The test checked the completed spell against the prepared draft, moved the finished focus to the wand, and healed the player. Matching part counts alone cannot identify a spell.
