---
title: "Remove a stage without losing other tags"
topic_id: core.server.stages-and-tags
kind: reference
folders:
  - server_scripts
---

Use `player.stages.remove('mining')` to remove one known stage by name. On the core-only installation, player stages use Minecraft's entity tags. A tag added through Minecraft appeared in the player's stage list and a stage added through KubeJS appeared among the entity tags.

## Issues

Both `player.stages.replace(...)` and `player.stages.clear()` removed unrelated Minecraft tags in the test. Avoid bulk changes when those tags need to survive.
