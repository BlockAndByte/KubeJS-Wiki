---
title: Open built-in screens from the client
topic_id: addon.kubeui.requests
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - client_scripts
section: Addons
---

To find uses for a diamond, pass `minecraft:diamond` as the first argument to `KubeUI.recipesFor` and supply a callback to receive the results. The result included the diamond hoe recipe. Passing the hoe itself did not find that recipe.

| What you want to do | Calls in argument order |
| --- | --- |
| Browse recipes or look up an ingredient | `KubeUI.recipeScreen(recipeTypeId)`, `KubeUI.recipesFor(itemId, onResult)` |
| Read quests or open a dialogue | `KubeUI.questLog()`, `KubeUI.dialogue(dialogueId, npcUuid)` |
| View transactions and rankings for a currency | `KubeUI.currencyHistory(currency)`, `KubeUI.leaderboard(currency)` |
| View storage history or a network | `KubeUI.storageHistory()`, `KubeUI.storageNetworkView(networkId)` |
| Open skill screens | `KubeUI.skillTree(treeId)`, `KubeUI.skillLeaderboard(treeId)` |
| Open a map, set an icon color or share a waypoint | `KubeUI.worldMap()`, `KubeUI.registerMapIcon(entityTypeId, color)`, `KubeUI.shareWaypoint(waypointId, targetPlayerName)` |
| Inspect a machine network | `KubeUI.machineNetworkStatus(networkId)` |
| Ask for confirmation or show a notice | `KubeUI.confirm(title, message, onYes, onNo)`, `KubeUI.alert(title, message, onClose)` |

Open a storage crate before requesting its history. Use a currency, dialogue and skill tree defined on the server. The screen checks confirmed the requested titles.

## Send a waypoint to another player

Use an existing waypoint ID and the recipient's player name. The second player saw a confirmation. Choosing Yes added the waypoint to their local list with its name, coordinates, dimension and color intact.
