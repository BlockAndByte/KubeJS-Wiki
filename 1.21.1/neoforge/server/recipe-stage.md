---
title: "Check recipe stage support"
topic_id: core.server.recipe-stage
kind: reference
folders:
  - server_scripts
---

The `stage` method is present on the recipe object in this build. Core KubeJS rejects the call.

## Issues

> Calling `recipe.stage('tools')` raised an error stating that recipe stages are no longer supported by default. The filter form `event.stage({id: 'minecraft:diamond_pickaxe'}, 'tools')` also raised this error. The pickaxe recipe remained available. Player stage membership alone does not establish support for this recipe modifier.
