---
title: "Make an item fire resistant"
topic_id: core.startup.fire-resistance
kind: reference
folders:
  - startup_scripts
---

Use `fireResistant` on the item builder returned by `event.create` in the item registry.

## Syntax

| Builder call | Result on the registered stack |
| --- | --- |
| `.fireResistant()` | The stack has the `minecraft:fire_resistant` component. |
| `.fireResistant(false)` | The stack has no fire-resistance component. |

To check the result after registration, read `stack.get('minecraft:fire_resistant')`. A missing component returns `null`. This check covers the component, not the behavior of a dropped item in lava.
