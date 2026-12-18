---
title: Track quests, skills and dungeons
topic_id: addon.kubeui.quests
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
---

Checked with KubeUI 0.4.0 and KubeJS 26.1.2-8.0.9.

## Skills, quests and dialogue

With three skill points, a player could spend two on a prerequisite and one on its dependent node. Unlocking the same node twice failed. `respecSkillTree` returned all three points.

A quest with a target of two stayed active after one scripted increment. After the second, the server allowed completion once. Choosing the next dialogue node added both the starting and destination nodes to `dialogueHistory` in order.

## Dungeon progress

The second room stayed locked until the player visited the first. The boss could only be marked defeated after both visits. Opening the same chest twice counted once. `resetDungeon` cleared the chest count and locked the second room again.
