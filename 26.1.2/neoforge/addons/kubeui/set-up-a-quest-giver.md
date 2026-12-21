---
title: Set up a quest giver
topic_id: addon.kubeui.set-up-a-quest-giver
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
---

`KubeUIActions.tagQuestGiver(entity, questIds)` stores the quest IDs on the entity. `tagDialogueNpc(entity, dialogueId)` stores the dialogue ID separately. A cow retained two quest IDs and one dialogue ID together.

Choosing the next dialogue node added both the starting and destination nodes to `dialogueHistory` in order.
