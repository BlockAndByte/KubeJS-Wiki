---
title: "Combine movement speed modifiers"
topic_id: core.server.movement-speed
kind: reference
folders:
  - server_scripts
---

The movement speed shortcuts share a single modifier. The last call replaces the previous one.

With `defaultMovementSpeed` set to 0.2, `setMovementSpeedAddition(0.1)` raised the total to 0.3. Calling `setTotalMovementSpeedMultiplier(0.5)` afterward still gave 0.3 because it replaced that addition.

To keep both changes, use `modifyAttribute('minecraft:generic.movement_speed', 'kubejs:pace', 0.1, 'add_value')` for the addition. The arguments are the attribute, a separate modifier ID, the amount and the operation. The same multiplier then raised the total to 0.45. Read `totalMovementSpeed` to check the result.
