---
title: Scripting basics and reading syntax
topic_id: core.scripting.index
kind: directory
section: Scripting basics
directory: true
---

These guides explain how to read and organize the verified examples. Each guide links to concrete tasks so you can move between an explanation and working code.

## Articles

- [Beans and explicit getters](beans.md)
- [Global object](global.md)
- [Persistent data](persistent-data.md)
- [Script headers](headers.md)

Start with [script folders](../get-started/script-folders.md) if you are unsure where an example belongs.

## Reading syntax

Start with the **Example** to see a complete script. The **Syntax** section names the parts you can change. Each argument table pairs a name with the actual value in that example and explains what the value controls.

### Follow a call from left to right

In [Build food properties](../startup/items/food-builders/item-meal.md), the item builder calls `food(callback)`. The callback receives a food builder. The example names it `food` and configures it during item registration.

| Part of the call | How to read it |
| --- | --- |
| `food.nutrition(4)` | The receiver is `food`. The whole number `4` sets hunger points. |
| `.saturation(0.5)` | The decimal is a multiplier. With 4 hunger points this gives 4 saturation points. |
| `.alwaysEdible()` | Empty parentheses mean the call takes no arguments here. This form allows eating at full hunger. |

Each of these calls returns the builder, so the next call can follow on the same line. A method marked `void` gives you no value to chain from. For example, [setting tool durability](../startup/items/tool-materials/tool-durability.md) ends with `tier.setUses(321)`.

### Choose the right form

- **Booleans.** [Toggle eating at full hunger](../startup/items/food-builders/item-edible.md) passes `true` and then `false`. The final setting is off. Quoted text such as `'false'` is a string.
- **Strings and IDs.** In [read an identifier namespace](../server/data/identifiers/util-id-namespace.md), the whole input is `'minecraft:diamond_hoe'`. The result is `'minecraft'`. For a number stored as text, see [parse numbers with a fallback](../server/data/strings/string-number.md).
- **Overloads.** [Offset a block position](../server/entities/math-and-positions/world-offset.md) shows three forms of the same method. Match the number and order of arguments to the form you need.
- **Properties.** [Changing dirt hardness](../startup/blocks/block-modifications/change-block-properties.md) assigns a value to `block.destroySpeed`. A property has no parentheses. See [beans and explicit getters](beans.md) for the corresponding reading pattern.

Check the folder above the example before using it. A callback runs when its owner invokes it. The food builder runs during registration, while the [login greeting](../get-started/first-script.md) runs when a player joins.
