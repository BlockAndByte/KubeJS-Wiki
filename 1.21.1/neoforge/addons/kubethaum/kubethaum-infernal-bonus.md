---
title: "Add an Infernal Furnace bonus"
topic_id: addon.kubethaum.kubethaum-infernal-bonus
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.kubethaum-infernal-bonus.example1
---

Give clay balls a 50% chance to yield an extra brick. The `after_mods` phase runs after mods supply their data maps.

Save this in `kubejs/server_scripts/kubethaum-infernal-bonus.js` and open a world.

## Syntax

`Thaumaturge.infernalBonus(event, input, output, count, chance)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Receives the generated bonus data. |
| `input` | `'minecraft:clay_ball'` | Item going into the furnace. |
| `output` | `'minecraft:brick'` | Extra item to award. |
| `count` | `1` | Number of extra bricks on a successful roll. |
| `chance` | `0.5` | Probability of a bonus on each roll. |

## Example

```javascript
// Apply the bonus after mod data loads.
ServerEvents.generateData('after_mods', event => {
  // Give each clay ball a 50% chance of one extra brick.
  Thaumaturge.infernalBonus(event, 'minecraft:clay_ball', 'minecraft:brick', 1, 0.5)
})
```

## What it does

The live server loaded one bonus for clay balls with a count of 1 and a chance of 0.5. Sand had no bonus. The check read the loaded data without running individual smelts.
