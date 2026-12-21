---
title: "Control how a fluid finds a drop"
topic_id: core.startup.fluid-flow-distance
kind: reference
folders:
  - startup_scripts
---

The fluid builder’s `slopeFindDistance` controls how far it looks for a downhill route. With a drop three blocks to the east, a distance of 1 let fluid spread both ways. A distance of 3 directed the first spread east only. Both fluids used `levelDecreasePerBlock(2)` and reached level 6 in the next block.
