---
title: "Send a command from the client"
topic_id: core.client.command
kind: reference
folders:
  - client_scripts
---

Both `Client.runCommand` and `Client.runCommandSilent` sent a command name without a leading slash. The server ran both commands. Each helper returned zero on the client, so use the server response to check what ran.
