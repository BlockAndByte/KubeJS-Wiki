---
title: "Compare fluid stacks"
topic_id: core.server.compare-fluids
kind: reference
folders:
  - server_scripts
---

Use `==` to compare ordinary water or lava stacks when the amount can vary. For a quantity requirement, check `stack.amount` separately.

| Comparison | Result |
| --- | --- |
| `Fluid.water() == Fluid.water(33)` | True |
| `Fluid.water() == Fluid.lava()` | False |
| `Fluid.lava() == 'minecraft:lava'` | True |

The stack did not expose a JavaScript method named `equalsIgnoringCount`. These comparisons used plain fluids without custom components.
