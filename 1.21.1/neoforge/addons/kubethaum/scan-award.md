---
title: "Award two aspect points with Scanning"
topic_id: addon.kubethaum.scan-award
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.scan-award.example1
---

Use a test world where the player has discovered compound aspects. Run the example once and remove it before reconnecting. It rewards every player on login.

Save this in `kubejs/server_scripts/scan-award.js`. Join a test world to run it. The callback runs on each login.

## Syntax

`Scanning.addKnowledge(player, type, category, points)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `type` | `'theory'` | Theory selects discovered compound aspects. |
| `category` | `'thaumaturge:alchemy'` | Required argument ignored by this implementation. |
| `points` | `2` | Number of aspect points requested. |

## Example

```javascript
PlayerEvents.loggedIn(event => {
  let player = event.player
  // Convert two theory units into aspect points.
  let accepted = Scanning.addKnowledge(player, 'theory', 'thaumaturge:alchemy', 2)
  console.info('Aspect award ' + accepted)
})
```

## What it does

The combined aspect pool rose by two. The alchemy theory balance stayed unchanged. In Thaumaturge 1.1.1 this call ignores the category and converts theory into aspect points. Use [the stage reward](stage-pay.md) for category knowledge.
