---
title: "Move a mob to another dimension"
topic_id: core.server.change-dimension
kind: reference
folders:
  - server_scripts
---

With the destination chunk loaded, `pig.teleportTo('minecraft:the_nether', 5.5, 80, 3.5, 75, 20)` moved the pig to those coordinates with yaw 75 and pitch 20. The old entity object was removed. Find the new entity by UUID before using it. Passing an Overworld block to `setPosition` moved the pig back and preserved the angles and persistent data.
