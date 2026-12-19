---
title: "Match a block property"
topic_id: core.server.block-predicate-axis
kind: reference
folders:
  - server_scripts
---

An oak log `BlockIDPredicate` with `with('axis', 'x')` matched a log along the X axis and rejected the default vertical log. The string `minecraft:oak_log[axis=x]` passed to `BlockStatePredicate.fromString()` gave the same result. The classes are in the predicate and state subpackages of `dev.latvian.mods.kubejs.block`.
