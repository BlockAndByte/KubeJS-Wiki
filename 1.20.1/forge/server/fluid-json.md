---
title: "Restore a fluid stack from JSON"
topic_id: core.server.fluid-json
kind: reference
folders:
  - server_scripts
---

The water stack serialized with an amount of 250, an NBT rank of three and a chance of 0.75. The fluid ID, amount and rank survived the round trip.

## Issues

`FluidStackJS.fromJson` did not restore the chance in this build. The test recovered it with `restored.withChance(data.chance)` using the value from the saved JSON.
