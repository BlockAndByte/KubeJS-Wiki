---
title: Build a form and save settings
topic_id: addon.kubeui.screens
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - client_scripts
section: Addons
---

Checked with KubeUI 0.4.0 and KubeJS 26.1.2-8.0.9.

## Client screens and settings

In a client script, add an element before calling `width` or `height`. These methods size the element you just added. Calling them immediately after `KubeUI.builder` raised an error.

A form with a label in a row, text field, toggle and slider fired `onOpen` once. The context returned the updated text, toggle and slider values. Calling `KubeUI.close()` fired `onClose` once.

With `KubeUISettingsHub`, exporting a profile preserved its original value. After changing that value, importing the profile restored the saved setting. Registering and removing a HUD label, a bar and a sidebar texture also changed their respective entry counts from zero to one and back.

## Read a form when a player clicks a button

In the client test, the form displayed a material dropdown, quantity selector, five-star rating and progress bar. The bar showed 60% for 3 out of 5.

Clicking Apply once ran the handler once. The context’s `getDropdownValue`, `getNumberValue` and `getRatingValue` returned the selected material, quantity and rating respectively. A separate `KubeUISocialHub` check registered tabs in reverse order. The tab list sorted them by their numeric order.

## Issues

> In KubeUI 0.4.0, a form with a text field, button and label accepted text-field focus, but dragging the lower-right handle scrolled the content instead of resizing the panel. The test used `resizable(30, 100)`. The panel stayed at 30 units high. At every point on the 8 by 8 handle, the screen selected a different widget for input. Other layouts may behave differently.
