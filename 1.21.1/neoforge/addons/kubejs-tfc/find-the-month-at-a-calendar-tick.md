---
title: "Find the month at a calendar tick"
topic_id: addon.kubejs-tfc.find-the-month-at-a-calendar-tick
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.find-the-month-at-a-calendar-tick.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_find-the-month-at-a-calendar-tick.js`. Restart Minecraft.

## Syntax

`TFC.calendar.getMonthOfYear(ticks, daysPerMonth)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ticks` | `192000` | Calendar time from which to determine the month. |
| `daysPerMonth` | `8` | Length of each in-game month in days. |

`getMonthOfYear(ticks, daysPerMonth)` returns a month. `getTimeAndDate` formats a date and `getTimeDelta` formats a duration using the same arguments.

## Example

```javascript
// Read the first month boundary in an eight-day calendar.
ServerEvents.loaded(event => {
	// Supply elapsed calendar ticks and days per month.
	const month = TFC.calendar.getMonthOfYear(192000, 8)
	console.info('Month: ' + month.name())
})
```

## What it does

With eight days per month, tick 191999 was in January and tick 192000 was in February. After twelve months the calendar returned to January.
