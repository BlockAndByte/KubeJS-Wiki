---
title: "Require an item to unlock research"
topic_id: addon.kubethaum.research-rule
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.research-rule.example1
---

Install [Field Notes](field-notes.md) first. This condition checks the main hand when the player tries to unlock it. Try [unlocking the entry](open-notes.md) with and without a book.

Save this in `kubejs/server_scripts/research-rule.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.research(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`ThaumProgress.require(entry, predicate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `'kubejs:field_notes'` | Research entry ID. |
| `predicate` | `player => { ... }` | Allow the unlock only when this returns true. |

## Example

```javascript
ThaumaturgeEvents.research(event => {
  // Only allow a player holding a book to unlock Field Notes.
  ThaumProgress.require('kubejs:field_notes', player => {
    return player.mainHandItem.id === 'minecraft:book'
  })
})
```

## What it does

A player with an empty hand could not unlock the entry. Switching to a book allowed the unlock.

## Issues

KubeThaum 1.4 hides `ThaumProgress.clear()` from scripts. The addon calls it internally before server scripts load to clear custom access rules. It does not erase a player’s research. Remove the unwanted rule from your script and reopen the test world.
