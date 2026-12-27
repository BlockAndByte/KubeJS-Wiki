---
title: "Choose which hand to handle on the first click"
topic_id: core.server.first-click-hands
kind: reference
folders:
  - server_scripts
---

A single right-click can run the same item listener twice. If you award an item or play a sound on every callback, decide whether both hands should count.

| Items held | `firstLeftClicked` | `firstRightClicked` |
| --- | --- | --- |
| Apple in the main hand and stick in the offhand | No match | One match |
| Stick in both hands | One match | Two matches |

Both listeners filtered for `minecraft:stick`. The server handler checked only the main hand for the left click and checked each hand for the right click. These counts came from passing click messages directly to the server handler. They do not measure how often a client sends messages while a button is held.

## Related tasks

- [Filter for the main hand](right-click-main-hand.md)
