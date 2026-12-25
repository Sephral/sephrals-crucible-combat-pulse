# Sephral’s Crucible Combat Pulse: Manual

This manual covers the details. For a quick overview see the [README](README.md).

## In the combat tracker

Everything appears in the combat tracker, in the sidebar and in the popout, as soon as a fight is running.

* **Heroism in numbers:** under Crucible's Heroism meter a chip shows the AP on the meter and how many are still missing, for example *14 / 24 AP, 10 to go*. Every confirmed action that damages, heals or affects another creature adds its AP cost. Every 12 AP per hero, every combatant with a Heroism maximum gains 1 Heroism. Hover the chip for the rule and the total of the fight.
* **Heroism alert:** when the meter is full, the meter flashes and everyone gets a notification. Each user can keep only the flash or turn it off.
* **Escalation:** before round 7 a chip counts down to the Morale escalation. From round 7 on it shows the current amount and the next one. At the start of each round the first combatant in the turn order gains Morale equal to the round number, and the last one who is not incapacitated loses the same amount. A badge in their rows shows who gained and who lost, also after someone delays.
* **Initiative forecast:** Crucible rolls initiative again at the start of every round. A badge next to each combatant shows the boons and banes the next roll would have if the round ended now: unspent AP, slow weapons, bulky armor, Broken, the rank of elite and boss adversaries and talents. Crucible builds this roll itself, the module only reads it and never rolls it. Hover the badge for the dice pool, the average and the sources. Incapacitated and unaware combatants show their fixed initiative.
* **The gear** at the end of the chips opens the settings of the module.

The module never rolls dice and never changes an actor, a combat or a roll. It only shows what Crucible already knows.

## Settings

All options are in *Game Settings → Configure Settings → Sephral’s Crucible Combat Pulse*:

| Setting | What it does |
| --- | --- |
| Module language | Follow Foundry, German or English, for you |
| Show Heroism progress | The AP chip under Crucible's meter (for you) |
| Heroism alert | Flash and notification, only the flash, or nothing (for you) |
| Show escalation | The escalation chip and the badges (for you) |
| Show initiative forecast | The forecast badges (for you) |
| Who sees the forecast | Only the GM, owners of the character, everyone for heroes and the GM for adversaries, or everyone. The forecast shows unspent AP, so the GM decides (GM) |
| Self test | Checks the parts of Crucible the module relies on (GM) |
| Debug file | Saves a file for bug reports, see [Debug file](#debug-file) (GM) |

## Tips

`Show tips (Did you know?)` shows one short tip at the top of the Heroism strip in the combat tracker about a feature this browser has not used yet in this world, for example the tooltip of the initiative forecast. `Show me` points at the control or opens the place, the arrow shows the next tip, the cross hides a tip for good, `No tips` switches the line off. It is a personal setting, on by default. The state stays in the browser and nothing is sent anywhere.

## Usage statistics

The module can take part in a small usage report shared by all of Sephral’s modules. Nothing is counted or sent until the GM agrees: shortly after the world starts, the active GM is asked, and the question comes back at every start until there is an answer. The answer counts for all of Sephral’s modules in the world. *Share usage statistics* in the module settings turns the report on or off at any time, and *Manage statistics* below it shows what the report contains right now.

With the GM’s consent only the active GM’s browser counts, and it sends at most one report a day. The counts are kept in a hidden world setting, so all browsers and computers of the GM count together, and turning the statistics off deletes them. A copy of a world gets its own world ID. The question lists everything the report contains, from the Foundry version to a random world ID. For Combat Pulse it holds:

* on how many of the last 30 days the module was used
* how often a Heroism point is earned in a tracked combat, the Morale escalation is recorded and the settings gear in the tracker is used
* the settings *Who sees the forecast*, *Heroism alert* and *Show initiative forecast* (only the chosen option)
* where errors occur in the module code: file, line, error type and whether the error arose in the module itself, in Foundry, in the game system or in another module, never the error message or the name of another module

No names, chat messages, notes, dice results or other content of the world are sent.

## Self test

Crucible is still in development and changes its internals between versions. After an update of Crucible or Foundry the GM gets a short notice. The self test in the settings checks the Heroism meter, the escalation, the initiative roll and the dice limits of Crucible and posts the result as a chat message only the GM sees. Run it with a combat running, then it also checks the current fight.

## Module tools

When Sephral's modules bring more than two tools, one button in the token controls on the left collects them: *Sephral’s Module Tools* (grid icon). A click opens a small window that lists every tool by name, sorted into categories. With many modules it has a tab for each category, a search and the tools used last. It only shows what this user may use.

The star behind a name keeps a tool in the bar, right below the button, and another click takes it out again. Every user decides this for themselves. Until then a few tools are chosen. Switches that show a state, for example a running recording, always stay in the bar, and so do the buttons of all other modules.

Arrow keys move through the list, Enter opens a tool and Escape closes the window. With one or two tools there is no such button, and the modules keep their own buttons in the bar.

This module is listed as *Combat tracker*. It opens the combat tracker in a window of its own.

## Debug file

For bug reports, the GM saves one file about all of Sephral’s modules in this world: `Save debug file` in the module settings, or `Save Debug File (Sephral’s Modules)` in the context menu of a chat message. It holds the versions of Foundry, the system and the active modules, the settings of the modules and what they recorded, for Combat Pulse the verified and installed versions and the current combat with its round, Heroism meter, escalation and the initiative forecast of every combatant. Macros call `game.modules.get("sephrals-crucible-combat-pulse").api.saveDebugFile()`.

It starts with a short summary and also lists where the world runs, the errors and warnings of the session from every source and the core and system settings the module depends on. The file contains chat text, whispers and error messages. Check it before you share it.

## Sephral’s Modules

The first button in the module settings, *Sephral’s Modules* (GMs only), opens one window for all of Sephral's modules in the world: the version, self test, settings, manual and demo video of each, a button that switches on an installed module that is off (Foundry then reloads the world for everyone), and the debug file. Below, *More from Sephral* lists other modules that fit the game system of the world, shown only after a click, each with its demo video and an *Install* button. Foundry installs modules only on its setup screen, so the button copies the module's link (manifest URL) and shows the steps with a short clip. When the GM launches the world again, the window opens once with the new module and its *Enable* button. The list is part of the module. Only a video you start is loaded, from the module page on GitHub. If the GM agreed to the usage statistics, the window also counts how it is used: opened, the other modules shown, a video or install link of one of them, a module installed or switched on from it. It never records which module.

## API

`game.modules.get("sephrals-crucible-combat-pulse").api` offers:

| Function | What it does |
| --- | --- |
| `forecast(combatant)` | The initiative a combatant would roll if the round ended now |
| `heroism(combat)` | The Heroism meter of a combat, the current one by default |
| `escalation(combat)` | The escalation of the current round and who it hit |
| `rules` | The pure rule helpers for the Heroism meter and the escalation |
| `refresh()` | Redraws the module's parts of the combat tracker |
| `runSelfTest()` | Runs the self test (GM) |
| `saveDebugFile()` | Saves the debug file of Sephral’s modules (GM) |

## Limits

* The module works in Crucible worlds on Foundry 14 only. In other worlds it stays inert.
* The forecast shows the state of this moment. Actions taken before the round ends still change the next roll.
