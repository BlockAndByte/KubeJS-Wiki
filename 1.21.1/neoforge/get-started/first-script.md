---
title: Your first script
topic_id: core.get-started.first-script
kind: getting-started
section: Get started with KubeJS
---

Use a login event for your first check. Entering a world gives you a clear way to trigger it.

1. Open [**Greet a player**](../server/player-logged-in.md) and copy the JavaScript under **Example**.
2. Save it as `kubejs/server_scripts/player-logged-in.js` in [your instance](installation.md).
3. Start Minecraft and join a world. Look for `Hello!` in chat. Only the player who joined receives the greeting.

## If nothing happens

The callback runs when a player joins. If you saved the script while playing, restart Minecraft and enter the world again. [Check the server log](logs.md) for the file name if you still see no result.

## Try a client script

[Add a tooltip line](../client/add-tooltip-line.md) and hover over a diamond hoe in your inventory.

To identify an item for your next script, [inspect the held stack](inspect-held-item.md).
