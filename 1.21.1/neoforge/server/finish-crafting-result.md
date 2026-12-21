---
title: "Set the final crafting result"
topic_id: core.server.finish-crafting-result
kind: reference
folders:
  - server_scripts
---

Attach `.modifyResult(name)` to the recipe. Use the same name in `ServerEvents.modifyRecipeResult(name, handler)`. Inside the handler, call `event.exit()` to keep the recipe output or `event.exit(stack)` to replace it.

## What it does

With a diamond pickaxe recipe, `event.exit()` kept the pickaxe. Passing a diamond hoe instead changed the assembled stack to a hoe. Both calls stopped the next listener.

## Issues

> An empty result handler returned `null` on build 381. Finish each branch with an explicit result.
