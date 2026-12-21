---
title: Inspect settings and client shortcuts
topic_id: addon.kubeui.settings
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - client_scripts
section: Addons
---

For a settings screen, start with a schema. Both forms of `configScreen` built the label in the sample schema. A label survived a JSON round trip, and the sample produced no lint messages.

| What you want to do | Calls in argument order |
| --- | --- |
| Build a settings screen | `KubeUI.configScreen(title, schema)`, `KubeUI.configScreen(title, schema, onChange)` |
| Inspect a form or convert it to and from JSON | `KubeUI.describe(builder)`, `KubeUI.lint(builder)`, `KubeUI.toJson(builder)`, `KubeUI.fromJson(json)` |
| Inspect settings and show a first-use prompt | `KubeUISettingsHub.sections()`, `KubeUISettingsHub.conflicts()`, `KubeUISettingsHub.profileNames()`, `KubeUISettingsHub.showOnboardingOnce(onboardingId, onOpen)` |
| Register a shortcut or queue a toast | `KubeUI.registerCommand(name, callback)`, `KubeUI.toast(message, durationMs)` |
| Clear HUD labels and bars | `KubeUIHud.clear()` |
| Set sidebar icons or remove them | `KubeUISidebar.setIconPack(overrides)`, `KubeUISidebar.clearIconPack()`, `KubeUISidebar.addItem(id, item, tooltip, onClick)`, `KubeUISidebar.clear()` |
| Manage a local block list | `KubeUI.blockPlayer(playerId)`, `KubeUI.unblockPlayer(playerId)`, `KubeUI.isPlayerBlocked(playerId)` |
| Write and retrieve a contact note | `KubeUI.setContactNote(playerId, playerName, note)`, `KubeUI.contactNote(playerId)` |

Calling onboarding twice with the same ID ran the callback once. Registering a section added one entry. The test profile appeared in the profile list. Clearing the sidebar removed the item entry, while clearing the HUD emptied both the label and bar collections.

To restore a setting later, export a profile with `KubeUISettingsHub` before changing it. Importing the profile restored the original value.

## Follow another player

Adding a friend affected only the caller's list. A duplicate addition returned false. With activity notifications enabled, the player received an alert when the friend joined. Setting a custom presence and resetting it to `online` changed the reported status. The client block list accepted and removed the same player ID.
