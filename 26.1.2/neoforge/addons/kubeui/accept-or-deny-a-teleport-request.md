---
title: Accept or deny a teleport request
topic_id: addon.kubeui.accept-or-deny-a-teleport-request
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
---

Accepting a teleport request moved the connected requester to the simulated recipient’s location. Accepting the same request again returned an empty name.

A denied teleport request could not be accepted. Accepting a fresh request moved the requester and consumed the request. Another request expired after a wait of more than 60 seconds.
