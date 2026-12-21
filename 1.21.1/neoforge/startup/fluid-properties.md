---
title: "Set fluid properties"
topic_id: core.startup.fluid-properties
kind: reference
folders:
  - startup_scripts
---

In the `fluid` startup registry, pass a callback to `.type(...)` on the new fluid. Its argument is the fluid type builder.

| Method on the type builder | Property read back |
| --- | --- |
| `.density(1250)` | Density of 1250 |
| `.temperature(310)` | Temperature of 310 |
| `.viscosity(2300)` | Viscosity of 2300 |
| `.lightLevel(6)` | Light level of 6 |
| `.rarity('rare')` | Rare |

On the fluid builder itself, chaining `.noBucket().noBlock()` kept the fluid registered and omitted both the bucket item and the block.
