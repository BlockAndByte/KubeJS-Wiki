---
title: "Check command permissions before troubleshooting a listener"
topic_id: core.server.command-permissions
kind: reference
folders:
  - server_scripts
---

If `ServerEvents.command` misses a command, check whether the player can use that command. KubeJS reads the command name from the first node Minecraft parsed. If there is no first node, a listener for `time` cannot match it.

The player in this check lacked permission level 2. Minecraft recognized `help` but found no command node for `time query daytime` or `weather clear`. With the server as the source, the same `time` input parsed successfully. The listener for `time` canceled that command and left `weather clear` alone.

These checks stopped before execution. Neither command changed the world.
