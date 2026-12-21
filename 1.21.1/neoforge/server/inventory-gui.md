---
title: "Open an inventory menu"
topic_id: core.server.inventory-gui
kind: reference
folders:
  - server_scripts
---

The server accepted three forms of `player.openInventoryGUI` with a captured 36-slot inventory.

| Arguments in order | Layout selection |
| --- | --- |
| `inventory, title` | Use the inventory’s default width |
| `inventory, title, columns` | Specify a column count |
| `inventory, title, columns, rows` | Specify both dimensions |

The 9-column, 2-row layout used 18 of the 36 available slots. A request for 9 columns and 5 rows needed 45 slots and was rejected. The checks tracked the active menu on the server.
