# Ferrite user guide

For Ferrite 0.9.21. The same guide with its screens: https://ferritefw.dev/manual/

## 1. Getting started

Ferrite is replacement firmware for the [Radtel RT-950 Pro](https://www.radtels.com/products/radtel-rt-950-pro-27mhz-tx-rx-10w-walkie-talkie-am-fm-usb-lsb-cw-receive-gps-aprs-wireless-bluetooth-phone-programming-noaa-two-way-radio?ref=FERRITEFW&variant=44669996794064), and radios built on the same hardware, and, as an experiment, for Radtel's RM-08 mobile radio. It is free, and its source is public. This guide shows you how to do things on the radio, one task at a time.

How keys are written:
- `MENU 0 5 3` means press MENU, then 0, then 5, then 3.
- `hold ABC` means hold the ABC key for about a second.
- `knob +1` means turn the knob one click to the right. `knob -1` is one click to the left.
- `SIDE1 + knob` means hold SIDE1 and turn the knob.
- `▲▼` and `◀▶` are the arrow keys.

### Install Ferrite

**Why:** Ferrite goes on the radio through the radio's own bootloader. You can always put a new image on, or go back to the original firmware.

**An RM-08?** It installs over its own USB-C port, with other steps and other keys, and it is experimental. Go to chapter 14 instead. What follows is for the RT-950 Pro.

Before you start:
- You need the programming cable and a computer with Chrome, Edge or Firefox, or the Ferrite Console desktop app.
- Keep the stock firmware file (the `.BTF`, from the radio maker's website). You need it to go back to the stock firmware.
- Installing replaces the radio's channels and settings. Console won't install until it has a full backup of the radio and you have saved it. Keep that file safe, off the computer too.

In short, on [Ferrite Console](https://console.ferritefw.dev), **Firmware › Install**:
1. Charge the radio to over half first.
2. Plug in the cable and turn the radio on. Any firmware is fine.
3. **Connect**, then **Back up the radio** (about 4 minutes) and save the backup file. On a radio still on its stock firmware, the backup also finds the SSB support (USB, LSB and CW in HF mode) by itself.
4. **Install Ferrite:** about a minute. The radio restarts, Ferrite sets up its storage and opens setup.

Install shows the firmware as cards: **Standard**, or **Ferrite XL** with larger text (chapter 9). Standard is picked unless you pick another.

Chapter 10 has each step, what to do if the install stops, and how to go back to the stock firmware.

Your calibration is never erased. Nothing comes across from the old firmware, so you add channels again after installing (or import them in Console).

Coming back to Ferrite after stock or other firmware? Use Install, not Update. Install brings back the channels and settings Ferrite had before, from the backup it takes first.

### First run: setup

**Why:** setup asks the few things the radio needs to know. Every page has a sensible default.

1. Turn the radio on. Setup starts by itself on a new install.
2. Answer each page, then press `OK` for the next one. `BACK` goes to the previous page. `#` skips the rest (on the callsign and owner card pages, `#` changes the letters instead).
3. The pages are:
   - **Callsign.** Type it on the keypad: the digits type letters, and `#` switches between letters and digits. You can leave it empty, but APRS and some transmit features need it.
   - **Region.** Pick where you are. It sets where you may transmit and a few regional defaults.
   - **Owner card.** Your name and contact. Optional. `*` types a space, `#` changes case, and `1` has . - / @ for an e-mail address.
   - **Time.** Time zone, clock format and units. The GPS sets the clock once it has a fix.
   - **Look.** The home layout and the colour theme.
   - **Battery Save.** How much the receivers sleep to save battery.
   - **Summary.** Your choices.
4. After setup, the radio is ready to receive and transmit. It starts with no channels.

To run setup again: `MENU 0 9 7 1`.

**Each time you turn it on:** the radio comes back as you left it. If a tool was open when you turned it off (the band scope, the frequency counter, HF mode, tone search, satellites, SSTV, ACARS or the crossband repeater), it opens again after the boot screen and the PIN. A tool you closed first, or a menu left open, brings you home.

### The home screen and the three slots

**Why:** everything starts from home. Knowing the slots makes the rest easy.

- The radio has three **slots**: A, B and C. Each one is on a VFO (any frequency) or a channel.
- The **active** slot is the big one. Your keys and the knob work on it.
- The other two are shown as cards. The radio keeps listening to them too. This is called **watch**.
- Press `ABC` to make the next slot active: A, then B, then C.
- **PTT A** (the big PTT) transmits on the active slot. **PTT B** (the smaller one) always transmits on slot B, or does nothing if you set it Off (`MENU 0 9 1 4`).
- The bar at the top shows the clock, the screen's name, and marks for the key lock, scan (**SCN**), watch (**DW** for two slots, **TW** for three), **VOX** (amber, while VOX is on), **SPK** (a speaker mic is plugged in), unread messages, GPS, Bluetooth, Low Power Mode (**LOW**) and the battery, with its charge as a number.
- The bar at the bottom shows what the main keys do on this screen.
- On a channel with a position, home also shows how far away it is and which way ("SE 3.1km"), once the radio knows where you are (chapter 8).

To go home from anywhere: `hold BACK`.

#### Glance at the status

**Why:** one page with everything the status bar can't fit.

1. Open `MENU 0 0` (hold `MENU`, then `0`).
2. Read transmit state, region, inbox, scan, watch, beacon, Battery Save, GPS, Bluetooth, battery and the key lock. `OK` on a row opens its setting.
3. Press `BACK` to return.

If a watched slot is receiving, `#` pauses watch instead. The bottom bar says "# Pause" when that is what it will do.

### The keys

**Why:** Ferrite has one fixed key layout. Learn it once and it never changes.

- **MENU/OK:** on home, opens quick settings. Held, opens the full menu.
- **BACK:** back one step. Held, goes home from anywhere.
- **Knob and ▲▼:** tune, or step through channels. In lists, the knob changes the highlighted value and ▲▼ move.
- **◀▶:** on a channel, change zone. On a VFO, change band.
- **ABC:** next slot. Held, edit the slot.
- **V/M:** switch between VFO and channels. Held, open the zone list.
- **SIDE1:** monitor (hear everything, even below squelch), on any screen that doesn't use SIDE1 for something else. Hold it and turn the knob to set squelch.
- **SIDE2:** start or stop a scan. Hold it and turn the knob for big steps.
- **\***: mute or unmute the active slot. Press it twice within a second to turn the slot off (chapter 2). Held, the quick menu.
- **#:** help: the keys and the menu numbers, a page at a time (`#` again for the next, `BACK` to leave). Held, lock or unlock the keys.
- **Digits:** type a frequency or channel number. Held, a shortcut (see the key card at the end).

#### Quick settings

**Why:** the nine things you change most, for the active slot.

1. On home, press `MENU`.
2. Press a digit to jump to that item: `1` squelch, `2` TX power, `3` mode, `4` tones, `5` offset, `6` step, `7` watch, `8` save or edit the channel, `9` Battery Save.
3. Turn the knob to change it. The change applies at once.
4. Press `BACK` to leave. (`OK` opens a bigger editor for that item.)

`0` opens the full menu (More).

#### The full menu

**Why:** every other setting lives here, in nine groups.

1. On home, `hold MENU`. (Or press `MENU`, then `0`.)
2. Press the group's digit, then the item's digit.

This guide writes menu paths from home in full: `MENU 0 5 2` is APRS messages. On home, `hold MENU 5 2` is the same thing with one press less.

In any settings list:
- `▲▼` move, and the knob changes the value at once.
- `#` puts the value back to its default.
- `*` undoes the last change for a few seconds.
- `BACK` goes back one level.

#### Edit the slot in place

**Why:** see and change all of a slot's settings on one screen.

1. On home, `hold ABC`.
2. Move with the arrows. Turn the knob to change a setting. It applies at once.
3. Press `BACK` or `ABC` when you're done.

#### The quick menu

**Why:** five switches you might want in the dark or the sun, without a menu.

1. On home, `hold *`. A small box opens.
2. Then:
   - `knob`: screen brightness.
   - `PTT A`: reverse (listen on a repeater's input).
   - `PTT B`: night red, then daylight, then back to your usual theme.
   - `SIDE1`: GPS Off, Auto or On.
   - `SIDE2`: Bluetooth on or off.
3. The box closes by itself after 5 seconds, or press `BACK`.

The PTT keys never transmit while this box is open.

#### Lock the keys

**Why:** stops pocket presses.

1. `hold #`. The keypad locks at once and a padlock shows in the status bar.
2. For 3 seconds a popup offers more: press `*` to lock all keys, or `0` for all keys but PTT. Do nothing to keep the keypad lock.
3. `hold #` again to unlock, whichever lock it is.

- **Keypad** (`hold #`, let go): the front keys, SIDE2 and the knob. PTT and SIDE1 still work.
- **All but PTT** (`hold #`, then `0`): every key, the side keys too. PTT still works.
- **All** (`hold #`, then `*`): PTT too. The padlock turns red.

The volume knob and `hold #` always work. The radio always starts unlocked. To lock the keypad by itself after a while: `MENU 0 9 1 1`.

## 2. Receiving

### Volume

**Why:** the first thing you reach for.

- Turn the knob on top. It is also the power switch.

### Squelch

**Why:** squelch keeps the speaker quiet until a signal comes in. Too low and you hear hiss. Too high and you miss weak stations.

1. Hold `SIDE1`.
2. Turn the knob. The level shows large, and you hear the change as you go.
3. Let go of `SIDE1`. The level is kept.

Another way: `MENU 1`, then turn the knob. Its **Signal now** bar shows the live level, so you can set the squelch just above the noise.

A channel can have its own squelch: `hold ABC` on the channel and change **Squelch**.

The radio chip decides when the squelch opens, with a short hold so a weak or fluttery signal doesn't chop, and a CTCSS or DCS tone that misses a beat doesn't mute the audio. `MENU 0 9 5` offers **Software** instead: Ferrite decides from the signal and noise readings, opening a little sooner and shutting the moment a station unkeys. **Chip** is the default and suits nearly everyone.

Home's S-meter stays empty while the squelch is closed. To see the level and the noise below the squelch, press `SIDE1` (monitor) or open `MENU 1`. While a signal is in, an amber mark above the active slot's bars holds its peak for two seconds.

### DTMF heard

When someone sends DTMF, such as a radio's ID at key-up or digits dialled on a repeater, the digits show on that slot's card in green: **DTMF 101#**. They stay a few seconds after the signal ends. Digits only count while the squelch is open, and not on AM or NAM. DTMF decode is off while APRS mode is on. Turn it off with `MENU 0 4 3`.

### CW ID heard

Many repeaters send their callsign in Morse. Turn on CW decode at `MENU 0 4 6` (off to start, as it uses more battery), and the ID shows on that slot's card in green, as DTMF does: **CW VE7RPT**. It stays 30 seconds, and a callsign goes to the event log (`MENU 0 4 1`). It follows speeds from 5 to 30 words a minute. Speech, noise and a lone courtesy "K" show nothing. The first few characters of an ID can be missed while it finds the speed; repeaters usually send the ID twice.

CW decode shares the audio decoder with APRS, so it's off while APRS mode, KISS, Hybrid mode or Pager mode runs, on AM, and while you transmit.

### Fox hunt

**Why:** find a hidden transmitter by its signal strength.

1. Tune the active slot to the fox's frequency.
2. `MENU 0 4 7`. The signal level shows large (green while the squelch is open), with its peak, a bar scaled to the last 4 seconds so a turn of the antenna shows even a dB or two, and a history graph.
3. Turn and walk toward the strongest signal. `▲▼` set the history's length (5 to 60 seconds); `1` starts over.

The screen stays lit and Battery Save waits while it's open. `BACK` leaves it.

### Monitor

**Why:** hear a weak or quiet signal that doesn't open squelch.

- Hold `SIDE1` to listen with squelch open. Let go to stop.
- Or tap `SIDE1` once to keep it open. The slot's card says **MON** while it stays open. Tap again to close it.
- Monitor works on every screen that doesn't use `SIDE1` for something else, with the keys locked too.
- Changing the active slot turns a kept-open monitor off, and says so.

### Tune a VFO

**Why:** the VFO tunes any frequency. Use it to explore, or for a frequency you haven't saved.

1. If the slot shows a channel, press `V/M` to switch to its VFO.
2. Turn the knob, or press `▲▼`, to step by the slot's step.
3. `SIDE2 + knob` steps 1 MHz at a time.
4. `◀▶` change band.

Each slot has its own VFO.

#### Type a frequency

1. On a VFO, type the digits. The screen shows the band and whether you may transmit there.
2. The point goes in by itself after three digits. Six digits enter the frequency: `type 147330` tunes 147.330 MHz.
3. For a shorter number, press `OK` (or `*`) when you're done: `146 * 52 *` tunes 146.520.
4. `BACK` deletes a digit.

What you type is tuned exactly. On the airband with the 8.33 kHz step, type a channel as it's printed on charts: `type 118010` tunes 118.00833 MHz, and the radio shows 118.010.

If you'd rather see the frequency itself, as scanners show it, set **Airband 8.33** (`MENU 0 7 3 5`) to **Frequency**: 118.00833 then shows as 118.008 33, and you type frequencies (118.008 is the same channel). **ICAO name** is the default. What is tuned is the same either way.

#### Mode

`MENU 3`, then turn the knob. Each mode shows its width:

- **FM** (25 kHz) and **NFM** (12.5 kHz): voice. Your region picks which one new frequencies start on.
- **AM** and **NAM** (narrow AM, for 8.33 kHz airband channels): receive only. A VFO on the airband starts in NAM, which keeps an 8.33 kHz neighbour out. Choosing the 8.33 kHz step on an AM slot turns NAM on too.
- **WFM:** broadcast FM, 64–108 MHz (chapter 6). Receive only.

From 18 to 64 MHz (CB, 10 m, 6 m) the mode steps FM, NFM and AM.

Each VFO remembers the mode you last used on each band, so going back to the airband brings NAM back. A band you haven't used yet starts in its default.

#### Step size

- `hold 6` moves to the next step size (VFO only).
- `MENU 6` picks one from the list.

The step is kept per band too (8.33 kHz on the airband stays when you visit 2 m and come back), until the radio is turned off.

### Channels

**Why:** a channel remembers a frequency with its tones, shift, power and name.

1. Press `V/M` to switch the active slot to channels.
2. Turn the knob, or press `▲▼`, to step through the channels in this zone.
3. `SIDE2 + knob` steps 10 channels.
4. To go to a channel by number, type it, then press `OK`.

#### Zones

**Why:** zones are folders of channels, such as "Repeaters" or "Air". Each channel is in one zone.

- On a channel, `◀▶` move to the next or previous zone, passing over zones not marked to show on home. A zone comes back on the channel you last used in it, not its first. The radio remembers the last 8 zones you used until you turn it off. Local isn't remembered (its order follows where you are), and a zone whose channel was moved or deleted comes back on its first channel.
- `hold V/M` opens the zone list. Move to a zone and press `OK`. The slot goes to that zone, on the channel you last used there, and you're back home.
- In the zone list, `ABC` edits the zone (name, scan, priority), `#` makes a new one, and `*` deletes one. Deleting a zone keeps its channels.

With a GPS fix, and channels that have a position, a **Nearby** row at the top lists the channels nearest you.

No zones yet? Then every channel is in one zone, so `V/M`, stepping and scanning work from the start. The zone list says "No zones · 12 ch".

#### Browse all channels

**Why:** find, edit, move or delete channels.

1. `MENU 0 2 1`.
2. Pick a zone, or a view: all channels, by band, recent, or nearby.
3. Press `OK` on a channel for its actions: edit, rename, move, renumber, copy to the slot, skip, hide, delete.

#### Edit a channel

1. Put the active slot on the channel.
2. `hold ABC`. The channel's zone, name and frequency are at the top, its settings below.
3. Move with the arrows and turn the knob to change. Changes apply at once.
4. `BACK` when you're done.

#### Home channel

**Why:** one key back to your favourite channel.

1. To choose it: `hold ABC` on the channel and set **Home** to Yes.
2. To jump there from anywhere on home: `hold 0`.

#### Copy a channel to the VFO

1. On the channel, `hold 9`. The radio asks "Copy to VFO?".
2. Press `OK`. The slot is now on its VFO, with the channel's settings. The channel is untouched.
3. Press `V/M` to go back to the channel.

### Mute or turn off a slot

**Why:** silence a busy slot without losing it, or stop listening to it at all.

On home, `*` works on the active slot:

| Press | The slot | Its card says |
| --- | --- | --- |
| `*` | **Muted:** still receives, but you don't hear it | **Muted** in amber, with **RX** beside it while a signal is in |
| `*` again, more than a second later | Back to normal | its usual state |
| `* *` (twice within a second) | **Off:** not received or watched at all | a dimmed card with a dashed outline and **OFF** |
| `*` on an off slot | Back on | its usual state |

- A muted slot still shows activity: its S-meter, RX tag and green LED work. It never takes the speaker from another slot.
- An off slot's watch turns go to the other slots, so they hear better. It can't transmit, scan or monitor: PTT says "Slot A is off" until you turn it back on.
- The APRS slot can be muted but not turned off.
- Mute and off are not saved: turning the radio off and on brings every slot back to normal.

### What a slot's card says

Each card has a state word at the top right.

| Card says | Means |
| --- | --- |
| **idle** | Listening, nothing heard. (The large card shows nothing.) |
| **RX** (green) | Receiving. |
| **MON** (amber) | Monitor is held open with a tap of `SIDE1`. |
| **Muted** (amber) | Muted with `*`. With **RX** beside it, it is receiving but you don't hear it. |
| **Off** | Turned off with `* *`. |
| **off** (grey) | Not watched: watch is off, or set for fewer slots. |
| **scanning** | The slot is scanning. |
| **paused** | Watch is paused, after you transmit or with `#`. |
| **Heard 88.5** (amber) | A station is there, but your tone keeps it quiet (chapter 3). |
| **DTMF 101#** (green) | DTMF digits heard. |
| **TX** (red) | The radio is sending data on this slot, such as an APRS beacon. |
| **APRS on C** | This slot is on the APRS frequency, so the APRS slot listens for it. |
| **FM**, **FM on B** | Broadcast FM plays on this slot, or on another slot (chapter 6). |
| **Watch off: relay** (amber) | The radio can't watch this slot while broadcast FM plays. |

### Band scope

**Why:** see activity around your frequency at a glance.

1. `hold 1`.
2. `◀▶` move the marker. The knob moves the centre.
3. `0`, `4`, `6`, `7` or `8` opens the centre's entry, empty: type the new centre, such as `1` `4` `6`.
4. `#` jumps to the strongest signal.
5. `SIDE1` listens to the marker. `SIDE2` listens to the strongest.
6. `OK` tunes the active slot to the marker.
7. `1` changes the number of bars, `3` the step between them (5 kHz and up).
8. `hold MENU` for the scope's settings.

**The scale:** the top left shows the bars' range in dBm, such as `-120/-64 dBm`. In grey, the scope sets it by itself (autogain). To set it by hand:

- `▲` `▼` slide the scale 5 dB. `▲` makes the signals rise. Hold to repeat.
- `2` zooms in, `5` zooms out.
- The readout turns amber while the scale is set by hand.
- `9` goes back to autogain.

The scope always opens in autogain: the scale set by hand isn't saved.

The marker box shows the marker's frequency and its level in dBm.

The waterfall under the bars keeps the recent sweeps: each sweep paints one row, and a dark row marks where the next one goes. Its colours follow the bars' scale. Turn it off at `MENU 0 3 1 5`.

Nothing is heard while the scope sweeps.

### Weather radio (US and Canada)

**Why:** NOAA weather broadcasts in the US, and their alerts.

Canada's own weather radio ended in March 2026. Near the border you can still hear the US stations, so the Canada region keeps the weather channels and alerts. For alerts there, add the US county's FIPS code.

- The weather channels come as a zone called **Weather**. Choose it like any zone.
- Alerts: `MENU 0 4 5`. Turn **SAME** on and add your location codes. With no codes, every alert shows.
- An alert fills the screen with a flashing border and a tone. `OK` silences it. `BACK` returns to where you were.
- The event log keeps each alert with its event's name ("Flash Flood Watch").

### Pager mode (POCSAG)

**Why:** read pages from an amateur paging network (DAPNET and the like) on the radio.

Pager mode gives slot C to the pager, as APRS mode does to APRS (chapter 5). APRS stops while it listens.

1. Set the pager frequency first: `MENU 0 4 2 3` (439.9875 MHz to start). `MENU 0 4 2 5` sets the speed: 1200 for ham paging, 2400, or 512 for the older paging networks that still use it. The radio decodes one speed at a time.
2. Turn it on: `MENU 0 4 2 2` (**Decode**). Slot C tunes to the pager frequency, and its card says **Pager**, with the pages heard.
3. Pages land in your messages (`MENU 0 5 2`) among the APRS messages, marked with a pager icon and their capcode. `MENU 0 4 2 1` lists the pages alone.
   Slot C starts muted: pages are decoded, not heard. `*` on slot C lets you hear them, and it stays that way.
   A new page plays the message sound once, at the message volume (`MENU 0 7 5 5`, `MENU 0 7 5 6`), even with slot C muted.
   Pages with nothing to read (tone only, or empty) and repeats of the same page to the same capcode within 10 minutes are hidden. C's card counts them ("12 hidden"), so a busy area doesn't look silent. They play no sound.
4. To hear only one pager, type its capcode in `MENU 0 4 2 4` (**Capcode filter**). That capcode's pages are all kept, tone-only ones too ("(tone only)"). `#` there clears it.
5. Turn Decode off to give slot C back. APRS mode comes back as it was.

Pages up to 240 characters are kept whole. A longer one keeps its first 237 characters and ends in "...".

**Capcode names:** give up to 16 capcodes a name of up to 12 characters, such as "Fire hall 3", in Ferrite Console (**Decoders › Pager names**, chapter 10). The name shows instead of the number on the pages, the messages, C's card and the event log, pages heard before included. A tone-only page to a named capcode is shown. To see only the named ones, turn on **Named only** (`MENU 0 4 2 6`); the capcode filter, when set, still comes first.

With slot C active, `OK` opens the pager list: 1 Pages, 2 Event log, 3 Capcode filter, 4 Pager settings. `PTT A` there opens the pages: nothing is ever sent.

While pager mode listens, home's scope strip (the Single + scope layout) doesn't sweep slot C's receiver.

### Aircraft messages (ACARS)

**Why:** see the short data messages airliners exchange with their airlines: positions, departure and arrival times, weather and crew messages, each with its flight.

ACARS is on trial: it may change, or leave Ferrite if it doesn't earn its place.

1. `MENU 0 3 8`. The radio listens on 131.550 MHz in AM and decodes the bursts itself. The header says "listening", or "receiving" while a signal is in.
2. `◀▶` pick another ACARS frequency: 131.725, 130.025, 129.125, 130.450, 131.450, 136.900, 131.825 or 131.525, then your own (up to eight, set in Ferrite Console under Radio Settings › ACARS frequencies), or your active slot's frequency (`◀` once). For a frequency on neither list, tune the slot to it on the home screen first; the header then names the slot, "Slot A 131.125". If the slot is outside the airband (118 to 137 MHz), the radio still listens there and the header says "not airband".
3. `SIDE2` scans your own ACARS frequencies (or the list above when you have fewer than two): about 2.5 s on each, longer while a message comes in. `SIDE2` again stops.
4. The messages are listed newest first, ten to a page, two lines each. Repeats of the same short message count up on one row. Messages with text are marked `*`. A message sent in several blocks, such as a NOTAM or weather package, is joined whole, up to eight blocks.
5. `OK` opens a message: the flight, airline and aircraft, then the text. `▲▼` or the knob scroll it, `◀▶` go to the newer or older message, `BACK` returns to the list. A data report says what kind it is and how long it is, rather than a wall of hex. A ground station's "on the air" message (SQ) shows its airport's IATA and ICAO codes, the station's position and the other frequency it names.
6. `*` shows only the messages with text; `*` again shows them all.
7. `#` shows slot B in a strip above the list.

While ACARS is open, the slots aren't received, and watch, scans and the other decoders wait. They come back when you leave. Messages are kept until you turn the radio off. A flight's airline shows by name, from a table of airlines that comes with each update; Ferrite Console can bring it up to date (chapter 10, Radio settings).

## 3. Transmitting

### Talk

**Why:** the radio's main job.

1. Hold `PTT A` and talk, with the radio a few centimetres from your mouth.
2. Let go to listen.

- `PTT A` transmits on the active slot. `PTT B` always transmits on slot B. Keep pressing `PTT B` by mistake? Set it to Off at `MENU 0 9 1 4`, and it does nothing. Or set it to **Tone burst** there: `PTT B` then transmits on the active slot with the 1750 Hz burst (see Tone burst).
- The Transmit screen shows the frequency you send on, the power level, your mic level and the time left before the timeout.
- If the radio won't transmit, the screen says why and which setting fixes it. Press `OK` to go there. If it says only "TX refused (code N)", the radio is missing its text pack: see chapter 9, Update Ferrite.
- A slot turned off with `* *` doesn't transmit: press `*` to turn it back on.
- `PTT A` or `PTT B` on that screen tries again, each on its own slot.
- A slot on broadcast FM (WFM) doesn't transmit: change its mode to FM or NFM (`MENU 3`).
- While Ferrite Console is connected over the cable, PTT on the radio is off. The screen says "Console is connected over the cable". It works again about 10 s after Console disconnects or the cable comes out. A cable plugged in with nothing talking over it doesn't block PTT, and neither does a Bluetooth connection. With Dry TX on (`MENU 0 8 8 5`), PTT still keys.

**Which mic:** the PTT you press picks it. The radio's own PTT keys talk through the radio's built-in mic, even with a speaker mic plugged in. The speaker mic's PTT talks through the speaker mic. VOX, a key-up from Ferrite Console and data (APRS, SSTV) use the speaker mic when one is plugged in. The Transmit screen names the mic in use ("Spk mic" or "Radio mic") beside the mic meter, and **SPK** shows in the status bar while a speaker mic is connected.

**Long transmissions:** the radio keeps track of how long it has been transmitting, to protect itself from heat. The limit follows the power: from cold, about 4 minutes of continuous transmit on High, 8 on Mid and 16 on Low. It cools down while you listen. Separately, each transmission stops at the timeout (`MENU 0 8 1`, 2 minutes to start). 30 s before it, a short beep on your own speaker warns you; the other side hears a moment of quiet carrier while it plays. The timeout counts on every screen, home included if you `hold BACK` while transmitting. After it, let go of `PTT` and press again.

**Alerts while you transmit:** a weather or distress alert shows as a short banner, and opens when you let go. Low Power Mode's Auto waits for you to let go too.

**Where you can transmit:** your region's amateur bands. You set the region in setup, or at `MENU 0 9 4`.

| Region | 2 m | 1.25 m | 70 cm | 6 m |
| --- | --- | --- | --- | --- |
| United States | 144–148 | 222–225 | 420–450 | 50–54 |
| Canada | 144–148 | 219–225 | 430–450 | 50–54 |
| United Kingdom, Europe | 144–146 | — | 430–440 | 50–52 |
| Australia | 144–148 | — | 420–450 | 50–54 |
| New Zealand | 144–148 | — | 430–440 | 50–54 |
| Japan | 144–146 | — | 430–440 | 50–54 |
| China | 144–148 | — | 430–440 | 50–54 |
| Latin America | 144–148 | 220–225 | 430–440 | 50–54 |
| Philippines | 144–146 | — | 430–440 | 50–54 |
| Other | 144–146 | — | 430–440 | 50–52 |

Every region also has 17 m, 15 m, 12 m and 10 m. Your licence may allow less. Staying inside it is up to you.

### TX power

**Why:** use the least power that works. It saves battery and keeps the channel clear for others.

- `hold 2` cycles low, mid and high. A popup shows the new level.
- Or `MENU 2`, then turn the knob.
- On 1.25 m the radio always transmits on low: the higher levels give no more power out there, only more heat.

### Set up a repeater

**Why:** a repeater relays your signal over a wide area. You need three things from the repeater's listing: its output frequency, its shift (+ or −) and its tone.

The easiest way saves it as a channel:

1. `MENU 0 2 2` (Add repeater).
2. Press `OK` and type the output frequency: `type 147330`. The shift fills in by itself from the band plan.
3. Press `▼` to **Shift**. If the listing says otherwise, turn the knob.
4. Press `▼` to **Tone**. Turn the knob to the repeater's tone (67.0, 69.3, ... 100.0 ...).
5. Optional: `▼` to **Name**, press `OK` and type a name.
6. Press `OK` to save. The channel's edit screen opens so you can check it.
7. `hold BACK` to go home. The active slot is on the new channel.

#### On the VFO instead

**Why:** for a repeater you only need today.

1. On a VFO, type the output frequency: `type 147330`.
2. `hold 7` opens the shift's choices: simplex, +, − or Split. Each shows the frequency you'd transmit on. Pick one and press `OK`.
3. `hold 5` opens the tone picker. Type the tone without the point: `type 885` for 88.5. Press `OK`.
4. To keep it: `hold 9`, then `OK`. It is saved as the next free channel.

The shift amount is 600 kHz on 2 m and 5 MHz on 70 cm (7.6 MHz in Europe). To change it: `hold 8`, then type the amount in MHz (`7 * 6` is 7.6). `▲` makes the shift +, `▼` makes it −, and the TX frequency follows as you type. `OK` keeps it.

`hold 7` and `hold 8` work the same on a channel, and save the change in it.

**10 m and 6 m repeaters:** a channel from 18 to 64 MHz can have a shift too, as long as both its frequencies stay in 18–64 MHz. Add repeater (`MENU 0 2 2`) offers 100 kHz down on 10 m and 1 MHz down on 6 m (600 kHz in the UK, Europe and Other); type any other shift.

#### "They can't hear me"

Check these in order:
- **The tone.** Most repeaters need one. `hold 5` shows it.
- **The shift.** + or −, from the listing.
- **Reverse is off.** The shift shows **R** when it's on. `hold *`, then `PTT A` turns it off.
- **Power.** Try `hold 2` for more.

### Tones

**Why:** a tone (CTCSS or DCS) opens a repeater, or keeps other users' traffic quiet on your radio.

1. `hold 5` (or `MENU 4`).
2. **RX tone** is what you need to hear a station. **TX tone** is what you send.
3. `◀▶` choose the kind: Off, CTCSS, DCS-N, DCS-I.
4. Turn the knob, or type the value (`885` is 88.5 Hz).
5. `OK` keeps it. `*` undoes.

#### Find an unknown tone

**Why:** you hear a repeater's users but don't know its tone.

1. Tune to the repeater while people are using it.
2. `MENU 0 3 5`. The radio listens and shows the tone it finds.
3. Press `OK` to set the RX tone. It then asks about the TX tone: `OK` sets that too.
4. `BACK` cancels and keeps your tones.

When a station is heard but your tone keeps it quiet, the slot's card may show "Heard 88.5". Open `MENU`, then press `OK` on **Tones** to use it.

#### Tone burst

Some repeaters open with a 1750 Hz burst. Hold `PTT` and press `SIDE2`. The burst lasts as long as you hold `SIDE2`.

With `PTT B` set to **Tone burst** (`MENU 0 9 1 4`), holding `PTT B` does the same with one key: it transmits on the active slot and sends the burst while held.

### Save the VFO as a channel

**Why:** keep a frequency with all its settings.

1. On the VFO, `hold 9` (or `MENU 8`).
2. The form shows the next free number, the zone and the name. Turn the knob to change the highlighted row. `OK` on **Name** types one.
3. `OK` on any other row saves.

### Crossband repeater

**Why:** pass a handheld's signal on to a far repeater, for example from inside a building.

1. Put one slot on a VHF frequency and another on a UHF frequency, with their tones.
2. `MENU 0 3 4`. Check the two sides and the warnings on the page.
3. Press `#` to start.
4. Any key stops it. Hold `SIDE1` to listen in.

While it runs, watch, scan, APRS and Battery Save pause.

It won't start with slot C as a side while APRS, KISS or pager mode has slot C, or with a side that's turned off (`* *`). If you turn off a side while it runs, or move it to the other side's band, it stops and says why.

**One way, into a repeater:** the start page's **Direction** row (`▼` to the bottom) sets Both ways, 1 → 2 or 2 → 1. One way repeats only from the input side, and the output side transmits on its own transmit frequency, with its shift or split, so your handheld can reach a repeater through the radio. What the output side hears (the repeater's own transmissions) is never repeated. Set a receive tone on the output side to hear the repeater cleanly on the radio's speaker. Power stays at Low or Mid.

### Other transmit settings

| To | Go to |
| --- | --- |
| Transmit timeout | `MENU 0 8 1` |
| VOX (hands-free transmit) | `MENU 0 8 2` |
| Mic gain, the radio's mic and a speaker mic (1 to 12) | `MENU 0 8 3` |
| End tone (roger beep) | `MENU 0 8 4` |
| DTMF dialer and memories | `MENU 0 8 5` |
| Callsign and CW ID | `MENU 0 8 6` |
| Busy lockout (no transmit on a busy channel) | `MENU 0 8 7` |
| Talk permit (tones on your own speaker at key-up) and its volume | `MENU 0 7 5 7`, `MENU 0 7 5 8` |
| Voice filters (bass on transmit and receive) | `MENU 0 8 8 6` to `MENU 0 8 8 9` |

To send DTMF live: hold `PTT` and press the digits, `*` or `#`. `MENU`, `▲`, `▼` and `BACK` send A, B, C and D.

The end tone goes out at the end of your transmission, and plays once more on your own speaker after you let go, so you hear what was sent. It waits until receive is back, so a quick reply isn't cut.

With tail elimination off (Tail removal, `MENU 0 8 8 2`), the carrier drops 100 ms after the end tone and CW ID, so the other side hears no tail and you're back on receive sooner. With it on, the carrier stays 400 ms, as before.

**Talk permit** (`MENU 0 7 5 7`, off to start): up to six short tones of your choosing play on your own speaker as you key up, then the mic opens. They're never sent: the other side hears a quiet carrier meanwhile. Let go early and nothing is sent. `OK` on the row opens the editor: `▲▼` pick a tone, `◀▶` its pitch or length, the knob changes it, `OK` plays it and `#` turns the talk permit on or off. **Permit volume** (`MENU 0 7 5 8`) makes it louder or quieter than your other beeps, 5 steps either way; turning it plays the tones at the new level.

**Voice filters** (`MENU 0 8 8 6` to `MENU 0 8 8 9`): the radio chip's TX high-pass, pre-emphasis, RX high-pass and de-emphasis, each on or off. All on is the usual sound; with a high-pass off, voice has more bass. On a side with a sub-tone the high-pass stays in, so the tone isn't heard. For FM voice only.

The keypad light goes off while you transmit (its switching could put a faint whine under your voice) and comes back when you let go.

#### Mic gain

`MENU 0 8 3` has two: **Radio mic** (`0 8 3 1`, 8 to start) for the radio's own mic, and **Speaker mic** (`0 8 3 2`, 9 to start) for a speaker mic. Each sets how loud you are on the air, 1 to 12. If people say you're quiet, go up a step or two. 10, 11 and 12 are for quiet mics, a speaker mic mostly. On a narrow (NFM) channel a loud voice at 10 to 12 can go past the allowed deviation, so turn it up only as far as your mic needs. The mic meter on the Transmit screen shows the level with the gain.

### Work an FM satellite

**Why:** talk through the FM satellites and the ISS with the radio alone: it predicts the passes, points you at the satellite and corrects Doppler on both sides while you talk.

Before you start: load the satellites with Ferrite Console (chapter 10), which sets the clock too. The radio needs its position: a GPS fix, or a fixed position (`MENU 0 6 9`).

1. `MENU 0 3 6`. The coming passes, soonest first: the satellite, when it rises, how high it gets and for how long. `◀▶` show one satellite's passes. The list tunes nothing, so it's quiet; a pass page listens.
2. `#` on a pass sets a reminder: pick how long before it rises (5 minutes to start). A toast and a tone come at that time; `OK` on the toast opens the pass.
3. `OK` on a pass opens it: the sky track, a countdown to the rise, and the downlink and uplink with their Doppler correction.
4. `0` opens the pointing page: the direction and height to aim at, large, with the bearing on a compass. `0` again goes back.
5. Hold `PTT` to talk. The radio sends on the corrected uplink, with the satellite's tone. As anywhere, PTT is off while Console is connected over the cable.
6. `BACK` from the pass list goes home, as it was.

On a pass:
- The downlink starts with the squelch open, so you hear a weak satellite through the noise. `SIDE1` puts the squelch on, and again takes it off.
- `◀▶` fine-tune the downlink. It's kept for that satellite.
- `1` to `5` pick a transponder (voice, APRS and so on), where the satellite has more than one.
- `*` switches full duplex (hear the downlink while you talk) and half duplex.
- `hold 2` cycles the uplink power: Low, Mid, High.
- `hold MENU` for the satellite's options: Doppler, power, duplex, transponder, trim, and the lowest pass worth listing.
- On an SSTV or APRS transponder, the downlink is decoded too: pictures go to SSTV's pictures (`MENU 0 3 7`), APRS packets to Heard and Traffic. While a picture comes in, a green line on the pass page says so, and `#` opens it, with where to point and the time left under it; `BACK` returns to the pass. Mark a transponder as SSTV in Console's satellite editor.

While the satellite screen is open, watch, scans, APRS and the decoders pause, and nothing transmits by itself. From 5 minutes before a pass to 5 minutes after, the screen stays lit and auto power off waits.

### SSTV pictures

**Why:** receive slow-scan TV pictures (the ISS's SSTV events, the SSTV nets) and send one back.

1. Tune the active slot to the SSTV frequency, then `MENU 0 3 7`. The radio listens on the active slot; the other slots pause.
2. A picture starts by itself when its header is heard, and draws line by line. The newest one is kept; save the ones worth keeping to Ferrite Console.
3. If a picture started before you opened the screen, `#` picks the mode by hand: Robot 36, Martin M1, Scottie S1, PD90, PD120, then Auto. The picture starts at that mode's next line.
4. `◀▶` step through the pictures: the one received, the two to send from Ferrite Console ("To send 1", "To send 2"), and the built-in test card with your callsign.
5. To send one: `OK` on it, turn the knob for the mode (Robot 36, Martin M1, Scottie S1 or PD90), and `OK` to send. Robot 36 takes 36 seconds, the others 1.5 to 2 minutes. `BACK` stops it. The picture you picked is the one sent, even if another starts coming in.

A picture is a transmission like any other: the slot's power, your region's bands and the transmit timeout all apply.

## 4. Scanning and watch

### Scan

**Why:** let the radio look for activity while you listen.

1. Press `SIDE2`. **SCN** shows in the status bar.
   - On a channel, the radio scans the channels in its zone.
   - On a VFO, it scans the band, at the slot's step: with 8.33 kHz set on airband, it visits every 8.33 kHz channel.
2. On a signal, the scan stops so you can listen. It goes on by itself after the signal ends: with a timed resume (`MENU 0 1 2`, 1 to 10 s), the wait counts from the end of the signal, and starts again if the signal comes back. In a channel scan, each channel is heard with its own mode, bandwidth and tone, and a channel with a receive tone stops the scan only when that tone is heard: a signal without it is passed. With the scan set to stop on a signal (`MENU 0 1 2` on **Stop on hit**), the slot stays on that channel, set up as the channel is.
3. `BACK` goes home and leaves the scan running; `BACK` on home brings its scan screen back. Press `SIDE2` again to stop. The slot stays on the last signal the scan found. To go back to where the scan started instead, set `MENU 0 1 7 4` to **Start**.

While scanning:
- `*` skips the current signal for the rest of this scan.
- `#` skips it in every scan from now on: a channel gets its Skip flag; in a range scan, the frequency goes in that range's skip list (up to 48).
- `▲▼` change direction and move on from the current signal.
- Digits add or remove zones from the scan, numbered as in the zone list and Console: `1` to `9` for zones 1 to 9, `0` for zone 10. When the added zones don't fit on the scan page, it says how many more ("+7 zones").
- `OK` lists the recent hits.
- `PTT` transmits on the frequency the scan stopped on.

An FM channel with nothing on it is left almost at once, so a scan gets through a zone quickly. Airband (AM) channels take a little longer each. Other slots being watched, APRS and busy channels slow it down.

The priority channel follows the same rule as the others: with a receive tone, only its own tone stops the scan.

#### Dual scan: VHF and UHF at the same time

**Why:** in a zone with both VHF and UHF channels, the radio's two receivers can each scan one band, so the scan goes round faster.

1. `MENU 0 1 6`, and turn the knob to **On**. It's off to start.
2. `SIDE2` scans the zone as usual. The keys work the same, and the first signal on either band stops the scan.

- It uses more battery, as both receivers run.
- Watch pauses while it scans ("Watch paused") and comes back when the scan ends.
- With APRS, KISS or pager mode on slot C, the radio scans the ordinary way and says "Dual scan off".
- It scans the ordinary way too for a zone on one band, a list of more than 512 channels, and frequency scans.

#### Scan settings

| To | Go to |
| --- | --- |
| How long to wait after a signal ends | `MENU 0 1 2` |
| How often to check the priority channel | `MENU 0 1 3` |
| Frequency ranges with their own step and skips (`SIDE2` on one scans it) | `MENU 0 1 4` |
| See the channels `*` skipped in this scan, let one back in or clear them all | `MENU 0 1 5` |
| Dual scan: VHF and UHF at the same time | `MENU 0 1 6` |
| Watch's pause, direction, scanning repeater inputs, where to stop | `MENU 0 1 7` |

A zone's priority channels are set in the zone list: `hold V/M`, then `ABC` on the zone.

### Watch: listen to two or three slots

**Why:** keep an ear on a second or third frequency, such as a repeater and a simplex channel, or APRS.

- `hold 4` turns watch on or off. A popup shows the new state.
- `MENU 7` chooses which slots: off, A+B, or A+B+C.

How it works:
- The active slot is heard first. A watched slot is heard when the active one is quiet.
- A watched slot that receives lights up on its card.
- After a call ends, its slot stays first for 2 seconds so the reply is caught. Slots on the same chip still get their turns meanwhile, so a call on one of them isn't missed.
- The radio never changes the active slot by itself. Only you do.
- To answer on slot B, press `PTT B`. To answer on slot C, press `ABC` until C is active, then `PTT A`.
- While a watched slot is receiving, `#` pauses watch for a minute (`MENU 0 1 7 1` sets how long). The bottom bar shows "# Pause".
- After you transmit, watch waits 30 seconds so you don't miss the reply. The APRS slot keeps listening meanwhile.
- With APRS, KISS or pager mode on slot C and another slot on the other band, both bands are received all the time (chapter 5).
- A slot turned off with `* *` isn't watched. Its turns go to the other slots.

Watch and scan can run at the same time: one slot can scan while you listen on another.

### Frequency counter

**Why:** find the frequency and tone another radio is transmitting on, from close by.

1. Hold `SIDE2` on its own, or `MENU 0 3 2`. The counter opens.
2. Key the other radio close to this one, and keep it keyed for several seconds.
3. The counter shows the frequency and rounds it to the channel. Then it listens there for the tone, CTCSS or DCS, or says there's none.
4. `OK` copies the channel and its tone to your slot, then asks about the TX tone.

It keeps a list of recent hits. If you already know the frequency and only need the tone, `MENU 0 3 5` opens the same screen for that (chapter 3). A weak signal can round to the wrong channel, so the measured frequency shows too: hold the other radio closer.

The counter never transmits.

## 5. APRS

APRS is a packet system on one shared frequency (144.390 MHz in North America). Stations send their position, short messages and weather. Ferrite decodes it in the background while you use the radio for voice.

### Before you start

1. Set your callsign: `MENU 0 8 6 1`. Nothing is sent without one.
2. Your SSID and map symbol: `MENU 0 5 5`. SSID 7 (handheld) is the usual choice.
   A comment (`MENU 0 5 5 3`, up to 40 characters) goes out with every beacon, or with every second, fourth or eighth timed one (**Text rate**, `MENU 0 5 6 5`). Ambiguity (`MENU 0 5 5 6`) sends a less exact position.
   Mic-E (`MENU 0 5 5 7`) sends shorter beacons with a status: Off duty, En route, In service, Returning, Committed, Special or Priority. Off sends the usual beacon.
   With no GPS, set a fixed position: `MENU 0 5 5 5`, and `MENU 0 5 5 4` to **Fixed** to always use it. On **GPS** with the GPS on, a beacon waits for a fix rather than sending the fixed position; with the GPS off, the fixed position is sent.
3. The APRS frequency: `MENU 0 5 4`. It is set for your region already. It can also be on 70 cm (430–440 MHz), such as the ISS's 437.825 MHz or IARU Region 1's 432.500 MHz. Your region's bands still decide whether a beacon may go out there.

### Turn APRS on or off

**Why:** APRS mode gives slot C to APRS. You keep A and B for voice.

`MENU 0 5 3` is APRS mode. Turn the knob to one of:

- **Off:** nothing is decoded or sent. Slot C is yours.
- **Tracker:** your position beacons only. Nothing is decoded and no messages are sent or acked. Its card says **APRS Tracker**.
- **On:** full APRS: decoding, messages, acks and beacons. From Off, that's `knob +2`.
- **KISS:** an app on your computer or phone uses the radio as its TNC (below).
- **Pager** shows here while pager mode has slot C (chapter 2).

- With any of them but Off, slot C tunes to the APRS frequency. With **On**, it decodes in the background. It starts muted in every one of them: packets are decoded, not heard. `*` on slot C lets you hear them, and it stays that way, after a power-off too.
- Set `MENU 0 5 3` back to **Off** to give slot C back. It goes back to what it was.

Beacons only go out with APRS mode on **Tracker** or **On**. Beacons, messages and retries wait while HF mode, the band scope, the frequency counter, tone search or the satellite screen is open, and go out once you leave.

#### The APRS card

While APRS mode is on, slot C's card shows APRS. The large card (slot C active) shows, from the top:

- **APRS Mode**, then the card's state on the right (**Muted**, **RX**). When A or B shares C's VHF chip, a note says who comes first: **APRS first** or **A·B first** (see below).
- The frequency, with **3 heard · 11 /hr**: the stations heard since you turned the radio on, and in the last hour, so you can tell when the channel is busy.
- The two newest stations: callsign, how long ago, and their distance and direction from you ("2.4 km NE"), in your units (`MENU 0 6 4`), as everywhere in APRS. "via digi" means you heard it through a digipeater. With no GPS fix, only the ages show.
- Unread messages take the second row: "2 new from VE3KPW-9".
- Your last beacon: "Last beacon digi'd by VE7RHS" when a digipeater repeated it, or "not heard back" in amber.
- The beacon row: "Beacon in 5m", "Beacon off" or "no fix", with the beacon power at the right.

The small card shows the frequency, the counts and the last station heard.

With slot C active:
- `OK` opens the stations heard, as the bottom bar says ("OK Heard"). Each station shows its APRS symbol as a small icon (a car, a house, a digipeater star, a weather station); a symbol with an overlay character shows it on the icon. A station an igate passes on from the internet shows with its own position, "via" the igate. With Tracker (beacons alone), `OK` opens the APRS list on **Beacon now** instead, and one more `OK` sends, so a single press never transmits.
- `hold MENU` opens the APRS list: 1 Messages, 2 Heard, 3 Sent, 4 Beacon now, 5 Event log, 6 Clear the heard list, 7 APRS settings, 8 Traffic, 9 Map. `hold MENU`, then `1` reads your messages.
- `hold V/M` sends a beacon now. A tap of `V/M` only reminds you.
- `PTT A` opens a new message. It never sends voice on the APRS frequency.
- `*` mutes or unmutes C.

#### APRS first or A·B first

The radio has one chip for 2 m. When slot A or B is also on that band, the chip takes turns between them and C.

- **APRS first** (the default): C gets long turns and A and B short looks. C misses fewer packets; a call on A or B can be heard a moment late.
- **A·B first:** A and B get their usual turns, and C misses more packets.

Choose at `MENU 0 5 9 7`. The note on the card shows only while a slot shares C's chip. With A and B on 70 cm, or turned off, C has the chip to itself and the note goes. With APRS on 70 cm it's the other way round: C shares the UHF chip with a slot on 70 cm.

#### APRS on one band, voice on the other

With slot C on 2 m and A or B on 70 cm (or the other way round), both bands are received all the time: the radio doesn't leave the APRS frequency to check a voice slot. KISS and pager mode do the same. Battery Save still rests the voice slots' receiver between checks.

You still hear one at a time: whichever started first plays to its end. A packet that arrives during a call on the other band isn't decoded.

### Read messages

**Why:** see what other stations sent you.

An envelope in the status bar means something is unread.

Messages are conversations, one for each station, like on your phone.

1. `MENU 0 5 2`. The stations are listed with the newest message first. A dot and "2 new" mark unread ones; "You:" is your own last message, with its state.
2. `OK` opens the conversation: the oldest at the top, the newest at the bottom, yours indented. Each of yours says where it is: pending, "try 2/5", acked, failed or cancelled.
3. The knob or `▲▼` go a message at a time. A new message never moves you off the one you're reading; the top says "1 new".
4. `OK` replies. `BACK` returns to the list.

Another SSID of the same callsign is a conversation of its own. Pages (chapter 2) are one row in the list, marked **Page**.

With APRS mode on and slot C active, you can also `hold MENU` on home, then press `1`.

Opening a conversation in Ferrite Pocket or Ferrite Console marks its messages read on the radio too, and the envelope clears.

#### The message card

A message to you shows as a card over home: the sender, their distance and direction when the radio has heard their position, and the whole text. If it arrives while you're in a menu or transmitting, it waits until you're back on home. It stays until you press a key:

- `OK` replies to the sender.
- `hold MENU` opens the conversation with that station.
- `BACK` closes it. The message stays unread in Messages.

Prefer the short toast? Turn **Message card** off at `MENU 0 4 8`.

### Reply or send a message

1. Open the conversation (above) and press `OK` to reply.
2. The quick messages show ("73", "On my way", "Call me" ...). Turn the knob to pick one and press `OK` to put it in. They're only a shortcut: press `*` (Write) for an empty message, or just start typing. Turn the knob on an empty message to see them again.
3. Type your own. Text is predictive: press each letter's key once, turn the knob to pick the word, and `*` for a space. `#` goes round T9 (word by word), `abc`, `ABC` and `123` (letter by letter); the screen says which.
4. Punctuation is on `1`: press it once for a full stop, again for the next mark: `. , ? ! ' / - @ : +`. The marks show above the hint bar while you pick. `hold` a digit to type the digit (73, 146.52).
5. Press `OK` to send. The message shows "pending" until the other station acknowledges it, and "try 2/5" and so on while the radio sends it again.

Your messages are numbered, and the numbers go on after a power-off, so a station that has your last one doesn't take a new one for a copy.

The radio tries a message 5 times over about 7 minutes, then marks it failed. Fewer tries, or one: **Message retries**, in the Messages options (`hold MENU` in `MENU 0 5 2`). Up to 4 messages can be sending at once.

A message to you says who it was sent to under the sender ("To VE7GPL-7"). A message to your callsign without its SSID reaches you too. A message to another of your own SSIDs shows in Traffic (below), not in your messages.

#### Messages to everyone (CQ)

Messages to CQ, QST or ALL show at the top of your messages for 30 minutes, newest first, with a short notice when one arrives. They play no message sound and aren't acked, so a busy net doesn't keep the radio chiming. `OK` opens one; `OK` again writes its sender a reply.

**Stop, resend or delete:**
- To stop one that's still sending, select it and `hold MENU`, then press `OK` on **Stop sending**. It stays in the list as "cancelled".
- To try a failed or cancelled one again, `hold MENU` on it and choose **Send again**. It goes as a new message, so you don't retype it.
- To delete one message, `hold MENU` on it in its conversation, choose **Delete message** and press `OK` twice. It works on any message, yours or to you. One still sending stops.
- To delete a whole conversation, `hold MENU` on the station, choose **Delete chat** and press `OK` twice.
- **Delete all messages** (`hold MENU` in the list) clears the whole list and stops anything still sending.
- Messages still sending when you turn the radio off show as failed when you turn it on again. Nothing old goes out by itself.

To start a new message: `MENU 0 5 2`, then `#`. Pick a recent station, a contact or a station heard with the knob, or type a callsign.

With APRS mode on and slot C active, `PTT A` opens a new message. From an open conversation, it writes to that station.

### Auto reply while you're away

The radio can answer messages for you, once per station, after a short delay. `MENU 0 5 9 9` opens it:

1. **Auto reply:** turn it on.
2. **Reply to:** who gets an answer. `*` is everyone; `VE7*` is every callsign starting VE7; or type one callsign, such as `VE3DTJ-7`. The `*` key types the `*`.
3. **Delay:** 10 seconds, 30 seconds, 1 minute or 2 minutes.
4. **Message:** what to send, up to 45 characters, such as "Away from the radio, back at 5".

`UP` and `DOWN` move between the rows, the knob changes them, and `OK` types the pattern or the message.

A station gets one reply in 30 minutes, however many messages it sends, so two radios on auto reply don't answer each other forever. Services, acks and your own callsign never get one. Each reply shows in your sent messages like any other.

### Stations heard

**Why:** see who is around and how far away.

1. `MENU 0 5 1`, or `OK` on slot C. Newest first, with distance and route.
2. `OK` opens a station: position, course, comment, distance and a direction arrow. A station that sends Mic-E reports has a **Status** row too ("En route", "In service"; Emergency in red). Its **Message** line is the last message it sent to anyone, with "to CALL:".
3. On a station, `OK` writes it a message and `#` saves it as a waypoint.
4. In the list, `#` shows the stations on the map (below).

The list keeps the last 50 stations and survives a restart. After you turn the radio on, stations from before show "earlier" until GPS knows the time. To empty it, choose 6 in the APRS list: **Clear the heard list**.

### The map

**Why:** see what's around you at a glance: the APRS stations heard, and your channels that have a position (repeaters, for example).

1. With slot C active, `hold MENU`, then `9` (**Map**). `#` in Heard opens it with the stations alone, and `#` in Nearby (chapter 2) with the channels alone.
2. You're in the middle and north is up. The three rings show the distance, in your units (`MENU 0 6 4`).
3. The knob or `▲▼` zoom, up to 150 km, miles or nautical miles.
4. `◀▶` go through what's shown, nearest first. The name, distance and direction are under the rings.
5. `OK` opens a station, or puts a channel on your active slot. With slot C on APRS active, it asks **Slot A or B?** first: turn the knob to pick, `OK` tunes it and goes home, `BACK` cancels.
6. `#` shows both, the stations alone, or the channels alone.

A dot is a station and a hollow square is a channel. A dimmed station was last heard over an hour ago. The map needs your position: a GPS fix, or a fixed one (`MENU 0 6 9`).

### Traffic: every packet heard

**Why:** see what's going on, on the APRS frequency: messages between other stations, acks, positions, weather, objects.

1. With slot C active, `hold MENU`, then `8` (**Traffic**).
2. Every packet heard lately, newest first, two lines each: who sent it and how long ago (`VE7GPL-1 > TEST` for a message), then what it was (`"6"`, `ack 12`, `position · 2.1 km NE`, or with a Mic-E status `position · En route · 2.1 km NE`). The same packet heard again counts up on its row (`x3`).
3. `OK` on a row opens its station.

Traffic empties when you turn the radio off, and with **Clear the heard list**.

Packets that arrive whole but don't read as APRS (a bad frame, a bad position or Mic-E) are counted on the APRS list's Traffic row ("3 malformed", since power-on); with that row picked, its help says why the last one was dropped.

### Send a beacon

**Why:** put your position on the map.

**Now, once:**
1. Make slot C active (APRS mode on), then `hold MENU`. The APRS list opens. (With Tracker, `OK` opens it on Beacon now.)
2. Press `4` for **Beacon now**, then `OK`.

Quicker: with slot C active, `hold V/M`. In the message editor, tap `V/M`.

The APRS list is the same from slot C and from the stations heard (`hold MENU` on either): 1 Messages, 2 Heard, 3 Sent (your beacons since power-on and who repeated them), 4 Beacon now, 5 Event log, 6 Clear the heard list, 7 APRS settings, 8 Traffic, 9 Map. Automatic beacons are set in `MENU 0 5 6 1`.

**Automatically:**
1. `MENU 0 5 6`.
2. **Mode:** manual, every 1 to 60 minutes, or **Smart**. Smart follows your speed. Its preset is at `MENU 0 5 6 6`: **Walking** (to start: every 30 minutes when you're still, about every 6 minutes walking, every 3 minutes from a bike up, and straight away when you turn a corner), **Cycling**, **Driving** or **Custom**. `OK` on it opens the seven values (slow and fast speed and rate, turn angle, slope and time); changing one makes it Custom. Speeds show in your units (`MENU 0 6 4`).
   Automatic beacons go out with APRS mode on **Tracker** or **On** (`MENU 0 5 3`). Tracker always beacons: from manual or off, it sets every 10 minutes, and leaving it puts your own setting back.
3. **After voice TX:** send a beacon after you talk.
4. **Power:** the power for beacons and messages. On slot C, `hold 2` changes it too.
5. **Telemetry** (`MENU 0 5 6 4`): off unless you turn it on. Then every beacon ends its comment with the battery voltage, the radio's temperature and the beacon power in watts, such as `Ferrite 7.8V 31C 9W`. Maps such as aprs.fi show them with your comment. Nothing extra is sent. A long comment leaves less room: the values that don't fit are left off, power first.

### Your beacons: Sent

**Why:** see whether your beacons reach a digipeater.

1. With slot C active, `hold MENU`, then `3` (**Sent**).
2. Your beacons since you turned the radio on, newest first: how long ago each went out, and up to two digipeaters heard repeating it ("by VE3RSB-1"). "not heard back" in amber means none was heard.

The list keeps the last 20 and empties when you turn the radio off.

### Digipeat

**Why:** relay other stations' packets, to fill a gap in coverage.

- `MENU 0 5 7`. Turn it on and pick the aliases. Leave it off unless your area needs it.

### Use the radio as a TNC (KISS)

**Why:** let an app on your computer or phone send and receive APRS through the radio.

1. `MENU 0 5 8`: the port, **Cable** or **Bluetooth**.
2. `MENU 0 5 3`: **KISS**.
3. For Bluetooth, turn it on too: `MENU 0 9 2 1`. With it off, the radio says "Bluetooth is off: 0 9 2 1" and KISS waits; it starts by itself once Bluetooth is on.
4. Connect from the app. Received packets go to the app, and the app's packets are sent on the APRS frequency.
5. Set `MENU 0 5 3` back to **Off** or **On** when you're done.

Turning KISS on lets apps transmit. Every normal transmit check still applies.

Frames the app sends while one is going out wait their turn, and those waiting go out together in the same key-up. The KISS TX delay is at least 100 ms, so the far end hears the start.

#### Hybrid mode

Some apps run their own APRS and also control the radio: they can send and hear packets over their connection while tuning and reading the radio on the same link (for example, look up the nearest repeater, then set the radio to it). Nothing to turn on here: the app asks for it, and the slot's card shows **Hybrid mode** while it holds it.

iPhone APRS apps look for a kind of Bluetooth service that the radio's module can't offer, so they won't find the radio. Android apps that use plain Bluetooth serial work.

### The event log

**Why:** every decode and alert in one place.

1. `MENU 0 4 1`.
2. `◀▶` filter by source. `OK` opens an event.
3. `hold MENU` to mark all read or clear the log.

### Message sound

`MENU 0 7 5 5` picks the sound for a message to you: Off, Ding, Mail, Packet, Droid or Pager. `MENU 0 7 5 6` sets how loud it is.

### Advanced APRS settings

`MENU 0 5 9`. The defaults suit nearly everyone.

| To | Go to |
| --- | --- |
| Path: none, WIDE1-1, WIDE1-1,WIDE2-1, APRSAT, ARISS, or your own | `MENU 0 5 9 1` (your own: `MENU 0 5 9 2`) |
| TX delay | `MENU 0 5 9 3` |
| Deviation of your packets | `MENU 0 5 9 4` |
| FX.25 (error correction on what you send) | `MENU 0 5 9 5` |
| Mute the slot while APRS, KISS, Tracker, Hybrid or Pager mode has it | `MENU 0 5 9 6` |
| APRS first or A·B first | `MENU 0 5 9 7` |
| Log packets heard but not decoded (for finding missed packets) | `MENU 0 5 9 8` |
| Auto reply | `MENU 0 5 9 9` |

## 6. FM broadcast and HF

The radio has a second receiver chip for broadcast FM, AM and shortwave. Ferrite uses it for FM broadcast on any slot, and for HF mode.

### FM broadcast

**Why:** music and news, while the radio keeps listening to your other slots.

**On a slot:**
1. On a VFO, type a broadcast frequency: `type 1011`, then `OK`, for 101.1 MHz.
2. The slot plays broadcast FM, and its card says **WFM**. It shows the station, stereo and the station's text (RDS) when it sends one. Many stations also send their format: the card's top line shows it (Jazz, News) in place of Broadcast.
3. Turn the knob or press `▲▼` to tune. `◀▶` seek the next station.
4. `MENU` on it: the step, AGC, radio monitor, the sleep timer, and `5` your saved stations. Turn the knob to one and press `OK` to play it.
5. Tune the slot out of the broadcast band and it is a normal slot again.

The same settings are in `MENU 0 2 6`.

While broadcast plays:
- Your other slots keep watching. When one of them receives, the broadcast goes quiet, and comes back 2 seconds after.
- `PTT` stops the broadcast, transmits, and starts it again after. APRS beacons and SSTV pictures pause it the same way.
- To keep a station, save the slot as a channel: `hold 9`, then `OK`. Saved stations are channels in any zone; `MENU 5` on the broadcast slot lists every channel on 76-108 MHz.
- The sleep timer counts only while the broadcast plays, and mutes the broadcast slot when its time is up; `*` on it plays it again.

### HF mode (shortwave, SSB and CW)

**Why:** listen to shortwave broadcasts and the HF amateur bands, in AM, SSB and CW.

1. `MENU 0 3 3`. In USB, LSB or CW, a progress bar shows for a few seconds while the SSB support loads, each time you come in or come back from AM.
2. Tune:

| To | Press |
| --- | --- |
| Tune | Knob or `▲▼` |
| Big step (1 MHz) | `SIDE2 + knob` |
| Change the step | `◀▶` (◀ bigger, ▶ smaller; the digit it tunes is underlined) |
| Tune up or down, holding the key | `hold SIDE1`, `hold SIDE2` |
| Next band (round the list) | `SIDE1` |
| Change mode: AM, USB, LSB, CW, FM (as the frequency allows) | `SIDE2` |
| Narrower or wider filter | `*`, `#` |
| Type a frequency | Digits, `*` for the point |
| Seek up or down (AM below 18 MHz) | `hold 3`, `hold 1` |
| Next AGC setting | `hold 4` |
| The last 10 frequencies | `hold 7` |
| Save as a channel | `hold 9` |
| Your saved HF channels | `V/M` |
| Step, bandwidth, AGC, recent list | `hold MENU` |
| Leave | `BACK` (`hold BACK` goes home) |

While HF mode is open, watch, scan, APRS and the decoders pause, and nothing transmits by itself: beacons and messages wait until you leave. Both PTTs stay in HF mode, also with slot C as the APRS slot.

- **HF memories:** `V/M` lists your channels below 64 MHz, from any zone. `OK` tunes one, and `ABC` edits, renames, moves or deletes it. `V/M` or `BACK` goes back with nothing changed. HF mode keeps playing meanwhile.
- **Two receivers:** below 18 MHz the broadcast receiver hears AM, USB, LSB and CW. From 18 to 64 MHz (17 m to 6 m, CB) the main receiver hears FM and AM. The screen names the one in use.
- **Band switches:** in USB, LSB or CW, `SIDE1` keeps you in SSB: CW stays CW, otherwise LSB below 10 MHz and USB above. A band you last used in AM or FM, or not yet, starts with 100 Hz steps and the 3 kHz filter (0.5 kHz in CW).
- **The band relay's safety limit:** after more than 10 band switches in a minute, the receiver stays where it was and the screen says "Relay / wait a moment, then retune". Retune once a moment has passed.
- **SSB and CW** need the SSB support, which comes from your radio's stock firmware: Console finds it during the install, or adds it later (**Firmware › Add SSB**, chapter 10). Without it, USB, LSB and CW are hidden. `MENU 0 9 6` says whether the radio has it.
- **SSB past 18 MHz is experimental:** USB, LSB and CW go up to 30 MHz (17 m, 15 m, 12 m and 10 m), but the receiver is only specified to 23 MHz and we haven't tested it on the air there. The screen says "Experimental" when you go past 18 MHz. Please tell us how it works for you, band by band.
- **Transmit:** from 18 to 64 MHz, where your region allows, in FM. AM, SSB and CW are receive only.
- **Steps:** in USB, LSB and CW, 10 Hz, 100 Hz, 500 Hz, 1 kHz, 10 kHz or 100 kHz (`hold MENU`); in AM, 1, 5, 9, 10, 50 or 100 kHz. The two big ones move across a band quickly. Each band keeps the step you left it on.
- **Bandwidth:** in AM, 6 kHz suits strong stations; narrower cuts noise and neighbours on weak ones. In SSB, 3 to 0.5 kHz.
- Some early boards can't hear medium or long wave. That is a hardware fault.

## 7. GPS and Bluetooth

### GPS: Off, Auto or On

**Why:** GPS gives APRS your position, sets the clock and finds nearby channels. It also uses battery, so the radio only runs it when it's needed.

- `MENU 0 6 1`: Off, Auto or On.
- Or `hold *`, then `SIDE1`. Each press steps Off, Auto, On. The quick menu shows the new state.

**Auto** is the default. The GPS turns itself on only while something needs your position:

- APRS beacons (Tracker or On), when you haven't set a fixed position.
- The satellite screen.
- A GPS screen: position, satellites, waypoints, or going to a waypoint.
- The arrival alarm, while it watches a waypoint.
- The clock from GPS: one fix after you turn the radio on.

When nothing needs it any more, the GPS turns off a minute later. The first fix after it was off can take longer.

**On** keeps the GPS ready all the time, for the quickest fix. **Off** never turns it on.

Low Power Mode turns the GPS off, whatever this setting says.

A GPS icon in the status bar shows while the GPS is on, and follows the setting at once: a dim grey ring while it searches, green with its centre filled once it has a fix. The GPS sleeps between fixes to save power. It wakes once a minute, before each timed beacon, and when you open a GPS screen.

### Where am I?

1. `MENU 0 6 2`.
2. The fix, satellites and accuracy are at the top. Below: latitude and longitude, grid square, altitude, speed, course, local time and UTC, and the nearest waypoint.
3. `◀▶` show the satellites: a sky plot and a signal bar for each.
4. `#` marks this spot as a waypoint.

### Waypoints

**Why:** mark a place and find your way back to it.

1. `MENU 0 6 7`. Waypoints are listed nearest first, with distance and direction.
2. `OK` on one opens a dial with the distance, bearing and time to get there. It turns as you move.
3. `#` marks where you are now.
4. To delete one: pick it, `hold MENU`, then **Delete** (`6`) and `OK` twice. The ones after it move up.

### Time, units and position format

| To | Go to |
| --- | --- |
| Coordinates | `MENU 0 6 3` |
| Metric or imperial | `MENU 0 6 4` |
| Time zone | `MENU 0 6 5` |
| Clock format, or set it by hand with no GPS | `MENU 0 6 6` |
| GPS during receive and transmit | `MENU 0 6 8` |
| A fixed position, for when there is no fix | `MENU 0 6 9` |

The clock shows `Z` after the time when it is UTC, and `--:--` when it has no time yet.

### Bluetooth

**Why:** connect the radio to Ferrite Console or an APRS app without a cable.

1. Turn it on: `hold *`, then `SIDE2`. Or `MENU 0 9 2 1`. It is off by default.
2. Pair from your phone or computer. The radio shows up as "walkie-talkie".
3. `MENU 0 9 2 2` shows the link.

The Bluetooth icon in the status bar shows while a device is connected.

If you set a PIN (`MENU 0 9 3 1`), every Bluetooth connection asks for it first. The cable never asks.

### Ferrite Console

Ferrite Console is the companion app, in the browser at [console.ferritefw.dev](https://console.ferritefw.dev) or as a desktop app. Over Bluetooth it needs Chrome or Edge; on an iPhone or iPad, the Bluefy browser (Safari has no Bluetooth for web pages).

Over Bluetooth it does Live View, channels and zones, settings and APRS. Firmware updates and Listen need the cable. Chapter 10 covers it all.

While Console writes to the radio, the radio shows the progress. `BACK` cancels.

## 8. Display, sound and power

### Brightness and night red

**Why:** a dim, red screen keeps your night vision. A bright one reads in the sun.

- **Brightness:** `hold *`, then turn the knob.
- **Night red:** `hold *`, then `PTT B`. `PTT B` again switches to daylight (high contrast, for the sun), and once more back to your usual theme.

### Theme

1. `MENU 0 7 1 1`.
2. Turn the knob: **Dark**, **Daylight** (high contrast for sun), **Night red**, **Cyberpunk** or **Colour**.

**Colour** draws the whole screen in one colour on black, like a terminal of old. Pick the colour at `MENU 0 7 1 2`: **Phosphor**, **Amber**, **Aurora**, **Ice**, **Plasma**, **Neon**, **Xenon**, **Sodium**, **Radium** or **Ultraviolet**. Every colour keeps text readable. The Colour row is greyed unless the theme is Colour. Setup offers the Colour theme too.

### Home layout

1. `MENU 0 7 2`.
2. Turn the knob:
   - **Watch:** one slot large, two cards. The default.
   - **Single + scope:** one slot with all its settings and a small band scope. While the strip sweeps, the receiver can't listen for anything else: `#` pauses the strip so APRS and watch can listen, and `#` again sweeps. While the active slot scans, the strip waits ("Scope off: scanning") and sweeps again after the scan.
   - **Watch + activity:** three equal slots with their last minute of activity.

The keys work the same in every layout.

**Distance to a channel:** with a position (a GPS fix, or the fixed position at `MENU 0 6 9`) and the active slot on a channel that has one, home shows how far away the channel is and which way, such as "SE 3.1km", in your units (`MENU 0 6 4`). On the watch and single + scope layouts it sits beside the small frequency under the channel's name; on the activity layout, on the active card when it fits.

### Screen and lights

| To | Go to |
| --- | --- |
| S-meter style, power-on message, boot screen, picture time, airband 8.33 kHz names | `MENU 0 7 3` |
| Backlight timeout, brightness, light while transmitting, what wakes the screen, keypad light (always off while you transmit) | `MENU 0 7 4` |
| The LEDs | `MENU 0 7 6` |
| How long menus stay open | `MENU 0 7 9` |

- **Dim instead of dark** (`MENU 0 7 4 6`, off to start): when the backlight timeout runs out, the screen dims rather than going dark. **Dark after** (`MENU 0 7 4 7`: Never, 1 minute to 1 hour) turns it off that much later. A dimmed screen uses more battery than a dark one.
- **Owner card at power-on:** with the boot screen set to the owner card (`MENU 0 7 3 3`), it shows for at least 8 seconds, so a finder has time to read it. Any key skips it.
- **Your own boot picture:** a picture of yours after the Ferrite logo at power-on. Send it from Ferrite Console first (chapter 10), then set the boot screen (`MENU 0 7 3 3`) to **Picture**. **Picture time** (`MENU 0 7 3 4`) keeps it up for 2.5, 5 or 10 seconds. The radio is already receiving behind it, and any key takes it away. An update keeps the picture; a reset clears it.
- **What the LEDs mean:** press `#` on home for the help, and go on to its LEDs page: steady red is transmitting, steady green receiving, a fast green flash the way back to stock, red-green-red an unread message or alert, and with the screen dark or dimmed a short flash every 5 seconds in the battery's colour.
- The LEDs stay dark while Console or Pocket reads or writes the radio.

### Sound

- **Volume:** the knob on top.
- **Key beep, beep volume, alert tones, waypoint arrival tone, message sound and its volume, talk permit and its volume, the receive noise gate:** `MENU 0 7 5`. Beep volume (`MENU 0 7 5 2`) goes Low, Mid, High and Max; the DTMF tones you send on air don't change with it.
- **End tone (roger beep):** `MENU 0 8 4`. You hear it on your own speaker after you let go.
- **RX noise gate** (`MENU 0 7 5 9`, on to start): keeps the hiss down between words on FM. If weak voices sound choppy or "pump", try it off; you'll hear more hiss between words.

**Speaker-mics:** plug into the side connector. **SPK** shows in the status bar while one is connected. Receive audio goes to it; the PTT you press picks the mic you talk on (chapter 3). Never use an adapter that grounds a speaker wire (the Kenwood style). It can burn out the radio's audio amplifier.

### Battery

The battery on the status bar shows its charge as a number, green above 80 %, amber down to 31 %, and red at 30 % and below (the outline too). It blinks red when the battery is too low to transmit. The number moves a point at a time, so it doesn't jump with every transmission or volume change. It follows a measured lithium cell, so a charged battery reads in the 90s once it's off the charger. On the charger it reads the charger's voltage, so it climbs to 100 before the pack is really full. The Status page (`MENU 0 0`) shows the percentage too, and About (`MENU 0 9 8`) the voltage. Just after power-on it shows `--` for about 15 seconds, until the reading settles.

#### Battery Save

**Why:** the receivers sleep between short checks. Deeper levels last longer but hear the start of a call later.

1. `MENU 9`.
2. Turn the knob:

| Level | Receiver on | Off | A call can be heard up to |
| --- | --- | --- | --- |
| Off | always | — | at once |
| 1 | 300 ms | 500 ms | 0.5 s late |
| 2 | 180 ms | 700 ms | 0.7 s late |
| 3 | 180 ms | 800 ms | 0.8 s late |

Watched slots follow the same cycle.

#### Low Power Mode

**Why:** stretch a low battery. The radio keeps only what you need to talk on one frequency.

- Scan, watch, APRS, the decoders, broadcast, HF, satellites, GPS and Bluetooth turn off. The frequency counter, tone search and ACARS don't open.
- The screen dims and shows one slot in an amber frame. **LOW** shows in the status bar.
- Tuning, the menus and editing work as usual.

To set it: `MENU 0 7 7 2`: **Off**, **On** or **Auto**.
- **On** turns it on at once, and it stays on until you leave it.
- **Auto** (the default) turns it on below the level at `MENU 0 7 7 3` (20 % unless you change it), and off again on the charger at 80 %.
- **To leave it now:** hold `SIDE1` and `SIDE2` together for a second.

#### Auto power off

`MENU 0 7 8`: off, or after 30 minutes to 4 hours without use.

#### Dynamic clocking

**Why:** the radio spends most of its time waiting for a signal, and it doesn't need full speed to wait.

Ferrite runs the processor at 24 MHz at rest. It goes to full speed (120 MHz) only while something needs it:
- a key or the knob
- APRS and the decoders
- a scan, the band scope and the other special modes
- transmit
- a Bluetooth or cable connection

A second after the last need ends, it slows down again. You won't notice the switch.

It's on by default, with nothing to set. On our bench, a resting radio (screen off, receivers sleeping in their cycle) drew about 19 mA instead of about 65 mA at full speed all the time.

APRS mode is the exception: it keeps its receiver awake and the processor at full speed, ready to decode, so it uses noticeably more.

If you ever suspect it, `MENU 0 9 9 3` (MCU clock) has **Fixed**, which keeps full speed always and uses more battery.

Low Power Mode is separate: it turns features off. Dynamic clocking saves power with everything still on.

#### Turning off

Turn the volume knob off. The screen says "Saving…" while it finishes writing, then the radio turns off.

## 9. Updating, backups and reset

### Which version do I have?

1. `MENU 0 9 8`.
2. About shows the version, the self-test result, the calibration, the FM and HF chip's revision (SI4732) and the SSB support.

**Unofficial build** in amber on About means the radio runs an image that isn't an official Ferrite release: one you or someone else built.

### Update Ferrite

**Why:** new releases fix things and add features. Your channels, settings and SSB support stay.

With Ferrite Console (chapter 10 has the details). Update Console first: each Ferrite release comes with its own Console, and Console updates the firmware only once it is itself the latest version.
1. Charge the radio to over half. An update on a low battery can stop part way. Console checks: below 50% it warns, below 30% it won't start.
2. Connect the radio by cable.
3. Open **Firmware › Update**. It lists what's new in each version since yours. Press **Update…**.
4. Check the versions, then press **Update**. About a minute; keep the cable in. Console writes only what changed of Ferrite's own data (text, logo, symbols), so an update is often quicker.
5. The radio restarts on the new version.

**If the radio doesn't restart by itself:** turn it off, hold the bottom two side buttons (`SIDE1` and `SIDE2`), and turn it on. The screen stays dark while the bootloader waits; press **Try again** in Console.

The bootloader is the radio's own and is never changed, so an update can always be tried again.

**"No text pack" at power-on:** the long texts (notes, tips, the reasons a transmit is refused) live in a text pack on the radio's flash chip, which Console's Update puts on with the firmware. Without it the radio still works, but a refusal reads "TX refused (code N)" and notes are left out. Update again with Console to put it back; if it still says so, tick **Reload all of Ferrite's own data** in the update window (chapter 10).

**The terminal:** the builds you install have no cable or Bluetooth terminal since 0.9.13. A serial program gets one line pointing to Ferrite Console, which does all it did.

### Ferrite XL: larger text

**Why:** the text is easier to read at arm's length, or without your glasses.

Ferrite XL is the same firmware with its text made larger wherever it fits: 16 px where the standard firmware uses 12 px. It is for the RT-950 Pro. Everything works as in the standard firmware: the same menus, menu numbers and keys. What changes is what fits on a screen:
- Menus show fewer rows and scroll, with a mark at the side showing where you are in the list.
- The `#` help box is larger, and a long help card comes in parts: press `#` again for the next part ("1/3").
- Some lists show fewer rows at a time and scroll, such as setup's region list and the zone preview.
- On the band scope, the band name sits under the graph.
- An ACARS message takes two pages: the details, then `▼` for its text.
- The boot screen's logo has "XL" on it, so you can tell from power-on which one the radio runs.

**Choose it** when you install: Install shows Standard and Ferrite XL as cards; pick one.

**Switch later** in Ferrite Console, **Firmware › Update**: Update stays on the one the radio runs and says so ("Standard · stays Standard"). Press **Change flavour** and pick the other; the row then shows the switch ("Standard → Ferrite XL") before anything is written. Your channels and settings stay, as in any update.

### Backups

**Why:** the backup made at install is your way back to the original firmware, with its channels and settings.

- Keep the backup file from the install (Console names it with your radio's ID), and the stock firmware's `.BTF`.
- Your calibration is never erased, so it needs no restore.
- While on Ferrite, save your channels and settings in Console as a `.ferrite` codeplug file: **Back up everything…** reads the whole radio into one (chapter 10).

### Go back to the original firmware

On Ferrite Console's **Firmware › Back to stock** tab: drop in your backup file and the stock `.BTF`, connect the radio by cable (still on Ferrite), and press **Back to stock**. Console writes your old channels and settings back (never the calibration), then installs the stock firmware. Chapter 10 has the steps.

### Come back to Ferrite

Going from stock or other firmware back to Ferrite is an install, not an update: use **Firmware › Install**. Ferrite starts fresh with setup, and Console brings back the channels, zones, contacts and settings Ferrite had before, from the backup it takes first (chapter 10). Saving a codeplug in Console while still on Ferrite is still a good idea. Calibration and the SSB support are never touched.

To wipe a radio that runs Ferrite and install it again, **Install** offers **Start fresh** (chapter 10).

### Run setup again

`MENU 0 9 7 1`. Your channels stay.

### Reset

**Why:** start again from a clean radio.

- `MENU 0 9 7 2`. The screen lists what goes and what stays, and asks before it resets.
- It erases every setting, the PIN, channels, zones, messages, the event log and your boot picture. Calibration and the SSB support stay.
- To reset the settings only, hold `MENU` while turning the radio on.

### PIN lock

**Why:** stop others using the radio or changing it over Bluetooth.

| To | Go to |
| --- | --- |
| Turn the PIN on or off | `MENU 0 9 3 1` |
| Channel-only mode: no VFO, no editing | `MENU 0 9 3 2` |
| Change the PIN | `MENU 0 9 3 3` |

Three wrong PINs make the radio wait 30 seconds before the next try. Turning it off doesn't skip the wait: at the next power-on it waits the 30 seconds again.

The PIN screen at power on also shows your owner card ("If found, please contact", then your name, callsign, phone and e-mail), so a found radio can find its way home. Set the card in setup, or in Ferrite Console.

### Key test

`MENU 0 9 1 2` shows each key as you press it. Useful if a key seems not to work.

## 10. Ferrite Console

Ferrite Console is the companion app for the radio. It installs and updates Ferrite, edits channels, zones and settings, shows the radio's screen with its keys, and handles APRS messages. Everything it writes goes through a backup and a list of changes first.

### What it is and where to get it

**Why:** pick the way in that suits your computer.

- **In the browser:** open [console.ferritefw.dev](https://console.ferritefw.dev). Nothing to install.
  - Cable: Chrome, Edge or Firefox, on a computer.
  - Bluetooth: Chrome or Edge.
  - iPhone and iPad: the Bluefy browser, Bluetooth only. Safari can't reach the cable or Bluetooth.
- **As a desktop app:** the same Console in its own window, with its own list of ports and radios.

The sidebar has the jobs: **Live View**, **Channels & Zones**, **Radio Settings**, **APRS**, **Decoders**, **Satellites**, **SSTV** and **Firmware**. Under **More**: **Event Log**, **Terminal**, **Videos** (short feature videos, from ferritefw.dev) and **About**. **User guide ↗** at the bottom opens this guide.

### Connect the radio

**Why:** Console asks first how to reach the radio.

1. Turn the radio on.
2. Open Console. The welcome asks how to connect.
3. Pick a way:
   - **Cable:** plug in the programming cable and pick its port. Everything works over the cable, firmware updates too.
   - **Bluetooth:** turn the radio's Bluetooth on (`hold *`, then `SIDE2`), then pick the radio. Live View, channels, settings and APRS work; updates, installs and Listen need the cable.
4. The welcome closes once the radio answers. The bar at the top says **Connected**, with the callsign and the version.

- If the radio has a PIN (`MENU 0 9 3 1`), Console asks for it on Bluetooth. Type it and press **Unlock**. The cable never asks.
- While Console is connected over the cable, the radio's PTT is off, so a slip of the thumb at the desk never transmits. It works again about 10 s after you disconnect. Over Bluetooth, PTT works as usual.
- Every radio calls itself "walkie-talkie" on Bluetooth. The desktop app lists each one by its Bluetooth ID instead, with the one you used last at the top.
- If the link drops (cable pulled, the radio restarted, Bluetooth out of range), the bar says **Radio lost: reconnecting…** and Console picks the same radio up again by itself, with no welcome. **Stop** ends the retrying. Listen stays off until you turn it on again.
- **Look around without a radio** closes the welcome. Files, the library and the editors work without a radio. **Disconnect** is at the top right.

**If it won't connect:**
- "No answer" on the cable: the radio is most likely on stock or other firmware. The welcome offers **Install Ferrite** (next section). If it runs Ferrite but won't answer, Install's backup step reaches it through the bootloader; a backup that finds Ferrite offers **Update**.
- A radio started in update mode (side keys held at power-on) can't say what's on it. Console says to turn it on normally first.
- A way that is greyed out says why: usually the browser. Try Chrome or Edge.
- Plug the cable straight into the computer. Long USB extensions and some hubs lose data.

### Install Ferrite on a new radio

**Why:** the first install takes a radio from its stock firmware to Ferrite, with a full backup first.

You need the programming cable, a computer with Chrome, Edge or Firefox (or the desktop app), a radio charged to over half, and about 10 minutes. Ferrite runs on the Radtel RT-950 Pro, and radios built on the same hardware.

1. Open **Firmware › Install** and press **Start install…** (or **Install Ferrite** on the welcome).
2. **Connect:** plug in the cable, turn the radio on, and press **Connect cable…**. Any firmware is fine.
3. **Back up:** press **Back up the radio**. Console reads the radio's whole memory and checks it, about 4 minutes. Keep the cable in. On a radio still on its stock firmware, it also finds the SSB support (USB, LSB and CW in HF mode) in the radio's own firmware, here on your computer.
4. **Save the backup:** press **Save the backup…**, then **I have saved it**. The file is named with your radio's ID. **Check the saved file…** checks the copy you kept. Nothing is written to the radio until you confirm.
5. **Install:** the page says whether SSB was found. Press **Install Ferrite**. About a minute. Don't transmit. In the browser, the Ferrite release comes from ferritefw.dev; the desktop app carries its own.
6. **Done:** the radio restarts into Ferrite and opens its setup (chapter 1).

- Keep the backup file safe, off the computer too. It is the only way back to a fully working stock radio. Never post it: it holds your radio's calibration.
- If the install stops part way, the radio waits in its bootloader with a blank screen. That's safe: press **Try again**. If it doesn't answer, turn it off, hold `SIDE1` and `SIDE2` and turn it on, then try again.
- A radio already on Ferrite: the wizard says so and sends you to **Update**.
- **Coming back from stock or other firmware:** when the radio doesn't answer as Ferrite, Install treats it as a new install. If an earlier install left Ferrite's data on the radio, the install step says it will be erased: tick the box and press **Erase old data and install**. Ferrite starts fresh with setup. Calibration and the SSB support are never touched. Console reads the old channels, zones, contacts and settings from the backup it just took and says what it found ("Found in the backup: 212 channels, 9 zones and the settings."): **Save as codeplug…** keeps them in a file, and after the install **Put it back on the radio** writes them back, with the usual list of changes first. Save this backup too, but it can't take the radio back to stock firmware: keep the one from your first install for that.
- **Start fresh:** on a radio running Ferrite, the Update note also offers to erase everything and reinstall. It reminds you to save a codeplug first (**Save a codeplug first**), and needs a tick before **Erase everything and reinstall**. The backup comes first, as for any install.

### Add SSB

**Why:** USB, LSB and CW in HF mode need the SSB support from the radio's stock firmware. If the install didn't find it, add it later without reinstalling.

1. Connect the radio, by cable or Bluetooth.
2. Open **Firmware › Update**. The **SSB receive** box says whether the radio has it.
3. Press **Add SSB…** and pick your stock `.BTF` (from the radio maker's website). Console takes the part it needs from the file, here on your computer, and sends it to the radio.
4. USB, LSB and CW show in HF mode at once, with no restart.

### Back to stock

**Why:** take Ferrite off and put the radio back as it was.

On **Firmware › Back to stock**:
1. Drop in your backup (`.bin`) and the stock firmware (`.BTF`).
2. Connect the radio by cable, still on Ferrite.
3. Press **Back to stock**. Console checks the backup is this radio's own. If it can't tell, it asks you to type the radio's ID (About, `MENU 0 9 8`, shows it).
4. Console writes your old channels and settings back, never the calibration, then installs the stock firmware.
5. The radio restarts on the stock firmware, as it was before Ferrite.

If it stops part way, don't let Ferrite start again: turn the radio off, hold `SIDE1` and `SIDE2`, turn it on, and press **Send the stock firmware only**.

### Update Ferrite

**Why:** new releases fix things and add features. Your channels, settings and SSB support stay.

1. Update Console first, then charge the radio to over half and connect it by cable. Updates don't go over Bluetooth.
   - When a newer Console is out, **Update** stays off and the page says **Update Console first**, with a button to get it (install and restart, the download, or in the browser a reload). So the radio never runs a Ferrite newer than its Console.
   - Console checks the battery first, here and for **Back up** and **Back to stock**: below 50% it warns and asks, below 30% it won't start.
2. Open **Firmware › Update**. It shows your radio's version and the latest one, with the release notes of every version newer than yours. "Up to date" means there is nothing to do.
3. Press **Update…**. The wizard has three steps:
   - **Check:** the version now, the new one, and the signature. "Signed by Ferrite" means the file is a Ferrite release.
   - **Update:** usually a minute or less. Keep the cable in and don't transmit.
   - **Done:** the radio restarts on the new version.

- **A file of your own:** under **Advanced: install an update file (.ffw)**, press **Choose a file…** and pick a Ferrite update file (`.ffw`), such as an earlier release's. Console checks the file, then **Update** installs it. A bare `.btf` isn't taken here: the stock firmware goes back with **Back to stock**, and SSB comes from **Add SSB**. Only signed files install unless you tick **Allow unsigned files** (for your own builds). Console won't install a file with a bad signature. A radio on an unofficial build shows "Unofficial firmware" in Console and "Unofficial build" on About.
- **Reload all of Ferrite's own data:** Console compares the radio's text, logo and symbols with the new ones and writes only what changed. Tick this box in the update window to write them all again, for example if text on the radio looks wrong. It takes longer. Your channels and settings aren't touched either way.
- **If the update stops:** the radio waits in its bootloader with a blank screen. Press **Try again**. After closing Console, the Update page offers **Open the cable and resume**.
- A file you picked stays picked, even when Console's download of the latest release finishes afterwards.

#### Finish the update (a new data layout)

Some releases keep the radio's data in a new layout (more channels and zones). The new firmware leaves your old data untouched and shows **Finish the update** on the radio until Console moves it. Console does that by itself as part of **Update**: no extra step.

1. Console backs up the old data first: it keeps a copy, and saves it as a file too (`ferrite-<callsign>-layout2-backup-<date>.bin`) unless you untick **Save … to a file too**.
2. It moves everything (channels, zones, settings, contacts, waypoints, stations heard, messages, the event log) and restarts the radio. About a minute; the bar shows the seconds left.
3. **Done** lists what moved. A zone of more than 256 channels is split: its first 256 stay, the rest go to a new zone with the same settings ("Repeaters 2").

- **If it stops** (the cable pulled, the radio turned off): nothing is lost. The banner **Finish the update…** at the top of Console starts it again from Console's copy.
- **A radio that already shows Finish the update** (flashed another way, or the move was stopped): connect by cable and press **Finish the update…** in the banner. On another computer, open **Advanced** and **Use a saved backup…** with the `.bin` file.
- Until it's done, Console doesn't read or write the radio's channels or settings, and the radio saves nothing. On the radio, `BACK` uses it as it is for now.

### Channels and zones

**Why:** the fastest way to set up many channels.

**Read and edit:**
1. Open **Channels & Zones**. Console reads the radio's channels, zones and range presets the first time. **Read from radio** reads them again.
2. Edit in the table: name, RX and TX frequencies, tones, power, zone, skip. **Shift** shows the repeater shift when TX is within 10 MHz of RX ("−600 kHz", "+5 MHz"); type a shift there instead (`+600k`, `-0.6`, `+5M`) and TX follows. A TX further away (crossband, satellites) just shows no shift.
3. Click a channel's number for the side panel: every field, the options (scan skip, priority, APRS, RX only, hidden, busy lockout, reverse) and **Delete channel**. On a wide window it sits beside the table; `Esc` closes it.
4. **+ Add channel** adds one. **All zones** and **Find** narrow the table. The list sorts by number, name, zone or frequency; that's only for viewing, and each channel keeps its number.
5. **Copy channels:** **Duplicate** in a row's menu, or `Ctrl+C` and `Ctrl+V` (`⌘C`, `⌘V` on a Mac). A copy keeps every field and goes in the same zone when it has room.

The radio holds 4,000 channels and 512 zones. A zone holds 256 channels at most: a full zone shows **(full)** in the zone lists, and Console won't put a 257th in it ("Zone 3 Repeaters is full (256 channels at most)"). Moving many at once moves as many as fit and says how many.

- **Position:** in the side panel, type degrees (`45.4215, -75.6972`, north and east positive) or a grid square (`FN25dk`). The radio uses it for Nearby and distances. A 📍 marks a channel with one.
- **Many at once:** tick the rows. The bar above the table sets power, zone, skip or mode for all of them, clears their positions, or deletes them.
- **Undo:** **↶ Undo**, or `Ctrl+Z` (`⌘Z` on a Mac). A delete can also be undone from the notice.

**Arrange the channels:** a channel's number is its place on the radio, so each of these renumbers. Zones keep their channels, and the priority channels and the home channel follow theirs. Each is one undo.
- **Drag** a channel by its `⠿` handle onto another row: it takes that number, and the ones it passes move one along. A gap in the numbers stops the shift: nothing past it changes.
- **Show empty numbers** shows the free numbers between channels as rows. Drop a channel there, or **+ Add at N**. A long run of free numbers is one row.
- **Insert a channel:** right-click a row (or its `⋯`), then **Insert channel above** or **below**. The channels after it move one along as far as the next gap. With every number up to 4,000 in use, Console says so and changes nothing.
- **Move several:** tick them, then **Move to…** and type the first number. They keep their order; the ones in the way move along. Dragging a ticked row moves all the ticked ones.
- **Renumber…** numbers every channel 1, 2, 3… top to bottom and closes the gaps. It says how many change before it does anything.

Write lists the channels that change number. Each is written at its new number. A slot on the radio that was on a moved number tunes what's there now.

Changed rows are tinted and new ones are green. The sidebar shows "N unwritten" until you write.

#### Write to the radio

1. Press **Write to radio (N changes)**.
2. Console backs the radio's channels up to a file in your downloads. Open that file later to put them back.
3. It lists every change: added, changed and deleted channels, field by field, and the home channel. Anything the radio would refuse is listed first, to fix.
4. Press **Write N changes**. The radio shows the progress; `BACK` on the radio cancels.
5. Console reads the channels back and says whether the radio holds the table.

Unwritten changes survive closing the page: next time, Console offers **Write** or **Discard**. **File › Discard unwritten changes** puts the table back as it was read.

An older Ferrite can't store positions. Write says so and keeps them in the table; update Ferrite to write them.

When the radio's Ferrite and Console don't match, **Write** is off, and Console says which one to update.

#### Zones

**Why:** zones group channels, and they are what the radio scans.

1. Open the **Zones** tab. The zones are on the left. Type a name and press **Add** for a new one.
2. Pick a zone. Set its name, resume, dwell, the two priority channels, **Scan all**, **Shown** (in `◀▶` on home) and **By distance**.
3. Its channels are listed in order. **Other channels** below: **Add** one, or **Move here** to take it from its zone. A channel is in one zone at most.
4. `✕` takes a channel out of the zone. **Delete** removes the zone: an empty one goes at once; for one with channels, choose to keep them (in no zone) or delete them too. **Undo** brings it all back.

`▲▼` swap a channel's number with its neighbour's, so the radio's order changes too. The zone's priority channels and the home channel follow the channel to its new number.

#### Range presets

The **Range presets** tab edits your own band scans (`MENU 0 1 4`): name, start and end MHz, step, mode and resume. They are read and written with the channels.

A range can't cross 18 or 64 MHz.

**Skipped frequencies** under each preset are the ones its scan passes over (up to 48). Type one in MHz and press **Skip it**, or `✕` to stop skipping one. Each must lie within the range. Write sends them after the presets. A radio on older firmware keeps its own list, and the page says to update Ferrite.

#### Import channels

- **CHIRP or RepeaterBook:** **File › Import CHIRP / RepeaterBook…** takes a CHIRP CSV file. Add them in a new zone, merge by channel number, or replace every channel. RepeaterBook's latitude and longitude become positions, and 10 m and 6 m repeaters keep their shift. **File › Export CHIRP…** saves the table as CHIRP CSV.
- **Long lists:** more than 256 channels into a new zone go into several, 256 each ("Repeaters 1", "Repeaters 2"…). A merge that would fill a zone past 256 offers **Split them over new zones**. In the library, **Past 256, go on in a new zone** (on to start) does the same; untick it to skip the rest instead.
- **The library:** **Add from library…** has fixed sets by region (pick your region at the top: its calling frequencies, licence-free services such as FRS, GMRS or PMR446, marine, weather and more) and **Near me**: amateur repeaters, business and public radio (licensed VHF and UHF sites in Canada and the US) and airports (airband, AM, receive only), near a place. Type a place (`49.2827, -123.1207` or a grid square), take the radio's position (asked for when the tab opens), or click **Use my location** (in a browser; the browser asks first), then pick a radius.
- **Near me** opens on a map that fills most of the window; **List** switches to the rows. Under **Near me** in the dialog's sidebar, **Repeaters**, **Business & public** and **Airports** each switch on and off (Repeaters and Business & public are on to start), in any mix (at least one stays on), with how many are near the place beside each. They decide what shows on the map and in the list, and Console remembers them. Clicking one from **Fixed sets** opens Near me with it on. With Business & public shown, its categories sit under it in the sidebar as switches too, and the **Canada** and **US** chips switch each country's sites on and off. A marker is one site, with its number of frequencies; nearby markers group into a count until you zoom in. Click a marker and tick the frequencies you want: they collect under **Picked**, and **Add** takes them, airports as AM, licensed sites in their own mode and repeaters with their shift and tones. Add takes only what is shown, so its count always matches what you see; picks of a hidden kind stay picked for when you show it again. The circle is your search: drag its edge or the **Radius** slider and the results load again. The target button under the map's zoom buttons centres the map on you: the radio's position when one is connected, else this computer's location (in a browser), and brings the view back after you have panned away. Picks are the same in the map and the list; with several kinds on, the list shows the repeaters, then business and public, then the airports. The search box keeps a name, category, airport, callsign or the start of the MHz, on the map and in the list.
- **Business & public** (licensed sites) come from data.ferritefw.dev, a few squares at a time, so Console needs a connection the first time you look at a place. Digital-only licences are left out: Ferrite has no digital modes. Channels are receive only by default and keep the site's position.
- **The Business & public list** sorts by category: public safety first, then transit, utilities, marine, schools and government, and business last. Each category is a switch under **Business & public** in the sidebar, with its count; the map and the list follow them. Business starts off: it is over half the sites, most of the clutter on the map, and one click brings it back. Under each category, a licensee's names are grouped as one organization ("Vancouver, City of" and "City of Vancouver" are the same), nearest first: tick the organization to take all of it, or open it to pick frequencies. Each frequency shows once per organization, from its nearest site, with how many of its sites share it. The filter matches an organization, a category or the start of the MHz.
- **Airports** come from data.ferritefw.dev too (OurAirports, worldwide). Each frequency is named by its use, like `CYVR TWR` or `CYVR ATIS`. Tick the common frequencies to add the **Airband (common)** set as well: 121.5 emergency, air-to-air, multicom and en route frequencies not tied to one airport. The set's notes say which apply in Canada and which in the US.
- **Repeaters** come from data.ferritefw.dev too: HearHam's user-contributed list (worldwide), keeping operational repeaters that pass analog FM on 2 m, 1.25 m and 70 cm. Each frequency shows its offset and tones: `T 100.0` is the tone to send, `TSQL 100.0` the same tone both ways, `R` one the repeater sends. **Add** makes a channel named by the callsign that receives on the output and transmits on the input (the offset), with the tones as listed (none received when HearHam gives none), in NFM where HearHam says so, else by the region's band plan (FM in the Americas and Asia-Pacific, NFM in Europe and Africa). They go in one **Repeaters** zone and keep the repeater's position. Listings are user-contributed: check one before relying on it.
- **Save … for offline** (at the bottom of Near me) downloads a whole country once (or every airport or repeater, about 0.25 MB each), with its size shown first. When newer data is published, the tab offers **Update channel data**; nothing downloads by itself.

Imported channels go into the table only. Nothing reaches the radio until **Write**.

**Print** (the **Print…** button on the Channels toolbar) prints the table to take with you: one table per zone, with the zones you tick. **Pocket card** prints smaller, in two columns, without mode and power; **Power column** adds the power. It works without the radio connected, from whatever the table holds.

### Save and open a codeplug file

**Why:** keep a copy, move a setup to another radio, or share it with your club.

- **File › Save as…** saves one `.ferrite` file: the channels and zones (with positions), the range presets (with their skipped frequencies), Radio Settings, APRS settings, contacts, quick messages, waypoints and DTMF memories, whatever Console has read or opened, unwritten changes included. It is named with your callsign and the date.
- **File › Open…** loads a `.ferrite` file (or an older Console `.json` backup). Each part opens as unwritten changes on its page. Write each page to put it on the radio. A file from before November 2026 with a zone of more than 256 channels opens with that zone split ("Repeaters 2" takes the rest); the notice says so, and **Undo** puts it back.
- **File › Back up radio…** reads this page's part of the radio afresh into a `.ferrite`, leaving the table alone.
- **File › Back up everything…** reads the whole radio (channels, settings, APRS settings, contacts, pager names, satellites and the other lists) into one `.ferrite`, and says if it couldn't save something.

A codeplug never holds the PIN or the radio's ID, so it is safe to share. Opening one keeps the radio's own PIN.

### Radio settings

**Why:** see every setting at once, by menu number.

1. Open **Radio Settings**, then press **Read from radio**.
2. The settings are grouped as in the radio's menu, with the menu numbers (`0 1 4` is `MENU 0 1 4`). **Find a setting** searches them.
3. Change a setting.
4. Press **Write to radio…**. As with channels: a backup file, the list of changes, then the write and a read back. **Undo edits** goes back to what was read.

Some settings change only on the radio, and each says why:
- Region and Extend TX, for safety: they decide where the radio may transmit.
- The PIN lock and channel-only mode: the PIN never goes over the link.
- The cable port and KISS: changing them would cut Console's own connection.

The **owner card** (name, callsign, phone, e-mail) is set in setup on the radio, then edited here. The e-mail can be up to 40 characters, set here; a long one takes two lines on the boot card. It shows on the radio's boot screen when `MENU 0 7 3 3` says so, and on the PIN screen.

The **Crossband repeater** group holds the repeater's sides, power, timeout, hang time, tone gate, ID and speaker, as on its start page (`MENU 0 3 4`). The repeater itself starts only on the radio.

The **ACARS** group holds your own ACARS frequencies: up to eight, each in the airband (118.000 to 137.000 MHz). On the radio's ACARS screen, `◀▶` reach them after the fixed list, and `SIDE2` scans them when two or more are set (chapter 2). Its **Airline table** row shows the radio's table of airline names beside the latest one from data.ferritefw.dev; **Update airline table** writes the new one over the cable, and the radio restarts. Each Ferrite update brings a table too.

#### Boot picture

The **Boot picture** tab puts a picture of your own on the radio, shown after the Ferrite logo at power-on. It needs the cable and Ferrite 0.9.20 or newer.

1. **Pick a picture…** (PNG or JPEG). The preview is the radio's screen: drag it to move the crop, and use **Zoom** to make it larger.
2. **Write to radio**.
3. Set **Boot screen** (`MENU 0 7 3 3`) to **Picture**, on the radio or in Radio Settings. **Picture time** (`MENU 0 7 3 4`) is how long it stays.

**Read from radio** shows the picture on the radio now, and **Remove** erases it.

#### DTMF memories

The **DTMF memories** tab holds the dialer's 16 memories. Each has symbols (1 to 16 of `0-9`, `A-D`, `*`, `#`) and a name of up to 10 characters, such as `*79#` "Link on". **Clear** empties one. Write them with **Write to radio**, as the channels are. The dialer's speed and delays are settings (`MENU 0 8 5`).

### Live View

**Why:** use the radio from the computer, or show it to someone.

- The radio's screen and keys, in the radio's own theme. Click a key; hold it for a long press. The knob turns with the mouse wheel. Untick **Keypad** for the screen alone.
- Keyboard: digits, `Enter` or `M` for MENU, `Esc` for BACK, the arrows, `,` and `.` for `*` and `#`, `S` for ABC, `V` for V/M, `Q` and `W` for SIDE1 and SIDE2, `[` and `]` for the knob. Shift with a key is a long press. **?** (the button, or the `?` key) lists them. The keys go to the radio except while you type in a box or a dialog is open.
- Live View never transmits: there is no PTT.
- **Listen** (cable only) plays what the radio receives on the computer, with volume and mute. It shows which slot you hear. It is off each time you connect.
- The dot by Listen is green while no audio is lost. It turns amber when the radio dropped blocks, or the playback had gaps, in the last 10 s. Hover it for the count.
- **Record** (while listening) saves what you hear as a WAV file, 12 kHz mono. Quiet stretches are kept as silence, so the file keeps time. It shows the time and size; **■ Stop** saves it. It stops by itself at 60 minutes.
- **Tune from map** opens the Near me map. Click a repeater, a business or public frequency, or an airport's: the radio's active slot tunes to it as a VFO frequency, and the map closes. A repeater brings its shift and tones; an airport tunes in AM. Nothing is saved as a channel. It needs a connected radio. The target button centres this map on you too.
- **Recent** lists the last 10 frequencies you tuned from the map, kept on this computer. Click one to tune it again. **Add as channel** puts it in the channel table, green until you write.
- **Save PNG** saves the screen at 240 × 320. `▾` beside it saves at twice the size, or copies it.
- **Radio** shows the radio's details.
- The screen shows a channel's distance and direction on home, as the radio does.
- **The side panel:** on a window at least 1200 px wide, with room for the radio beside it, a panel shows the slots (frequency or name, mode, tone, power, receiving or scanning), **Heard now** (APRS stations and new events from the event log as they arrive), the radio's battery, GPS and Bluetooth, and Listen. The **Panel** switch hides it.
- **⋯ › Send a key sequence…** presses a list of keys for you, such as `MENU 0 7 1`. Write a long press as `MENU:long`.

Over the cable the screen updates several times a second, over Bluetooth about once a second.

### APRS

**Why:** read and send APRS messages and see who's around, on a big screen.

- **Messages:** one conversation per station. **New message**, type the callsign-SSID and the text (up to 67 characters), then **Send**. The radio sends it by its own rules: at once if APRS mode is on, otherwise when you turn it on. Each message shows its state: pending, retrying, acked or failed. **Stop sending** ends the retries; **Delete** removes a message on the radio, after you confirm. Opening a conversation marks it read on the radio too.
- **Heard stations:** who the radio heard, with distance (when the radio knows its position), symbol, comment and the time. **Find a station** searches them.
- **Quick messages:** the nine texts the radio's compose offers. Edit one to make it yours (up to 67 characters, none of `|`, `~`, `{`), or **Back to the factory text**. Write them with **Write to radio**.
- **Map:** the stations heard with a position, and your own, on OpenStreetMap. The radio's waypoints show as diamonds; untick **Waypoints** to hide them.
- **Waypoints:** the places the radio keeps, newest first (up to 2,032). **+ Add** puts a new one on top. Type its position as degrees (`49.2827, -123.1207`) or a grid square (`CN89lg`). Each shows where it came from (marked on the radio, an APRS station, Console or a grid square). **Map** shows it on the map. Write them with **Write to radio**.
- **Contacts:** the radio's address book, up to 128. Add, rename or delete: each change is written at once. **Import CSV…** (callsign,name lines) adds many; press **Write to radio** to keep them. **Save CSV** exports them.
- **Settings:** the APRS menu (`MENU 0 5`): the frequency (2 m or 70 cm), beacon (with the smart beacon preset and its seven values), path, symbol, comment and the rest. Read and written as Radio Settings are.

Distances, speeds and altitudes, on Heard, the map, Waypoints and the station graphs, follow the radio's units (`MENU 0 6 4`).

### Decoders

**Why:** read the pages the radio has decoded on a big screen, and set the pager up.

- **Pager:** the pages in the radio's event log, newest first: time, capcode, text, function and baud. New pages appear as they arrive. A long page shows as one row with its whole text, here, in Event Log and the live panel, and as one line in the CSV. **Find** searches them; **Export CSV** saves the pages shown.
- **Capcodes:** the list beside the pages has each capcode heard and how many pages it got. Click one to see only its pages (or click a capcode in the table); **All capcodes** shows them all again.
- **Pager names:** up to 16 capcodes, each with a name of up to 12 characters. The name shows on the radio and here in place of the number. With a capcode picked in the list, **Name it…** opens a free place with it filled in. Write them with **Write to radio**, as the DTMF memories are.
- **Pager settings:** below the pages: Decode, the frequency, the capcode filter, the speed (512, 1200 or 2400) and Named only (`MENU 0 4 2`). They are Radio Settings' own: edit them here or there, then **Write to radio…** as for Radio Settings. Decode on takes slot C from APRS.

On the radio: chapter 2, Pager mode (POCSAG).

### Satellites

**Why:** put the FM satellites you want on the radio, with fresh orbits, and keep them fresh.

1. Open **Satellites**. Console loads the list from data.ferritefw.dev: the satellites a 2 m / 70 cm FM handheld can work (orbits from CelesTrak, transponders from SatNOGS DB). It keeps a copy for when you're offline.
2. The list is sorted by the next pass: one overhead first, then the soonest. Each row shows the next pass, whether the radio holds the satellite, the age of its orbit data (amber past 7 days, 3 for the ISS; red past 30) and its transponders. A line above says whether the radio has this list.
3. Tick the satellites you want on the radio: it keeps 32. To start, your own and the two-way ones (with an uplink) are ticked; receive-only ones wait for a tick. A line counts them ("Picked for the radio: 19 of 32"); **Back to the default picks** starts again.
4. Click a satellite for the map: where it is now, its track for the next two orbits, the area that can hear it, and its next passes over the place set in Near me (else over this computer). No radio is needed for the map.
5. Press **Write to radio**. Console writes the picked satellites, sets the radio's clock, and writes the magnetic declination at the radio's position, so the pointing page can give a compass bearing. Each satellite's own settings on the radio (trim, FD or HD, transponder, power) stay.

**Your own satellite:** **Add your own satellite** takes its TLE (the name line, then lines 1 and 2, pasted), one to five transmitters (FM or APRS, the downlink, an uplink or none, a tone) and a name for the radio of up to 16 characters. A satellite with an uplink stays on 2 m and 70 cm; a receive-only one can be on any frequency the radio receives (64 to 630 and 756 to 1300 MHz). It is kept in Console on that computer, marked "yours", with **Edit** and **Remove**; its orbit doesn't refresh by itself, so paste a fresh TLE with **Edit** now and then.

**Keep satellites up to date** (on to start): each time you connect, if the radio's satellites aren't the list's, or the list online is newer, Console writes it again with fresh orbits, the declination and the clock. It doesn't ask. It does this at most once a day.

On the radio: chapter 3, Work an FM satellite.

### SSTV

**Why:** see the pictures the radio received, and choose the two it sends.

1. Open **SSTV** and press **Read from radio**. The received picture shows, with the radio's two pictures to send; **Save as PNG** keeps one. The radio keeps only its newest received picture, so save the ones worth keeping.
2. **To send:** **Pick a picture…**, choose which of the two send slots it goes in, then **Write to radio**. Use the cable if you can. From Ferrite 0.9.21 it works over Bluetooth too, but a picture takes about 7 minutes.

On the radio: chapter 3, SSTV pictures.

### Event log, terminal and theme

- **Event Log** (under More): what the radio's event log holds (APRS, pager, weather alerts, DSC, AIS, DTMF, Selcall, GPS), newest first. New events appear as they happen. Filter by source, search, see a position on the map, or **Export CSV**. Reading it here doesn't mark anything read on the radio.

Quick messages, waypoints, DTMF memories, skipped frequencies and live events need the current Ferrite. On an older radio Console says to update it. The sidebar shows how many changes in each section aren't written yet.
- **Terminal** (under More): a command line for the bench builds, for developers. The builds you install answer that line commands aren't in them: everything they did is in Console's own pages.
- **Theme:** the icon at the top right picks ☀ Light, ☾ Dark or ◐ Auto (follows your computer).

## 11. Key card and menu map

### Keys on home

| Key | Press | Hold |
| --- | --- | --- |
| `MENU` | Quick settings | The full menu |
| `BACK` | Back one step | Home, from anywhere |
| Knob, `▲▼` | Tune, or step channels | — |
| `◀▶` | Channel: zone. VFO: band | — |
| `ABC` | Next slot, A → B → C | Edit the slot |
| `V/M` | VFO or channels | The zone list |
| `SIDE1` | Monitor on or off | Monitor while held. With the knob: squelch |
| `SIDE2` | Scan start or stop | Frequency counter. With the knob: big steps |
| `*` | Mute or unmute the slot. Twice quickly: slot off | The quick menu |
| `#` | Help (or pause watch; Single + scope: pause the strip) | Lock or unlock the keys (then `*` all, `0` all but PTT) |
| Digits | Type a frequency or channel | A shortcut (below) |
| `PTT A` | Transmit on the active slot | — |
| `PTT B` | Transmit on slot B (or nothing, or the tone burst: `MENU 0 9 1 4`) | — |
| `PTT` + `SIDE2` | 1750 Hz tone burst | — |
| `SIDE1` + `SIDE2` | — | Leave Low Power Mode |

### Hold a digit on home

| Hold | Does | Hold | Does |
| --- | --- | --- | --- |
| `0` | Home channel | `5` | Tone picker |
| `1` | Band scope | `6` | Next step size (VFO) |
| `2` | TX power: low, mid, high | `7` | Shift: simplex, +, −, Split |
| `3` | Squelch | `8` | Offset amount, typed in MHz |
| `4` | Watch on or off | `9` | Save the VFO as a channel, or copy a channel to the VFO |

On a channel, `hold 7` and `hold 8` work the same, and save the change in it.

### The quick menu (`hold *`)

| Then | Does |
| --- | --- |
| Knob | Brightness |
| `PTT A` | Reverse on or off |
| `PTT B` | Night red, then daylight, then back |
| `SIDE1` | GPS: Off, Auto or On |
| `SIDE2` | Bluetooth on or off |

### On the APRS slot

With APRS mode on and slot C active:

| Key | Does |
| --- | --- |
| `OK` | Stations heard (Tracker: the APRS list on Beacon now) |
| `hold MENU` | The APRS list: 1 Messages, 2 Heard, 3 Sent, 4 Beacon now ... 8 Traffic, 9 Map |
| `hold V/M` | Send a beacon now |
| `PTT A` | A new message |
| `*` | Mute or unmute C |
| `hold 2` | Beacon power |

### Quick settings (`MENU`)

| | | | |
| --- | --- | --- | --- |
| `1` | Squelch | `6` | Step (VFO) |
| `2` | TX power | `7` | Watch |
| `3` | Mode | `8` | Save or edit the channel |
| `4` | Tones | `9` | Battery Save |
| `5` | Offset | `0` | The full menu |

### In lists and settings

| Key | Does |
| --- | --- |
| `▲▼` | Move |
| Knob, `◀▶` | Change the value (it applies at once) |
| `OK` | Open, or a bigger editor |
| `#` | Back to the default |
| `*` | Undo, for 5 seconds |
| `BACK` | Back one level |
| `PTT` | Keep the change, go home and transmit |

**Typing text** (names, callsigns, messages): press a digit several times for its letters. `*` is a space and `#` changes upper case, lower case and symbols, as the keys are marked. `1` has . - / @ before its digit; in a callsign only `-` (your own callsign: `-` and `/`). In a message, `#` also reaches T9, typing word by word. `BACK` deletes.

### Menu map

From home: `MENU 0`, then the digits. `hold MENU` is the same as `MENU 0`.

**1 Watch and scan**
- 1 Watch · 2 Resume · 3 Priority check · 4 Range presets · 5 Skip list
- 6 Dual scan
- 7 Advanced: 1 Pause time · 2 Direction · 3 Scan inputs · 4 Return to

**2 Channels**
- 1 Browse · 2 Add repeater · 3 Zones · 4 Channel shows · 5 Local zone
- 6 FM broadcast: 1 Step · 2 AGC · 3 Radio monitor · 4 Sleep timer

**3 Tools**
- 1 Band scope (its settings; 5 Waterfall row, 6 opens it) · 2 Frequency counter · 3 HF mode · 4 Crossband repeater · 5 Tone search · 6 Satellites · 7 SSTV · 8 ACARS (on trial)

**4 Decoders and alerts**
- 1 Event log
- 2 POCSAG: 1 Pages · 2 Decode (pager mode) · 3 Frequency · 4 Capcode filter · 5 Speed (1200, 2400, 512) · 6 Named only
- 3 DTMF decode · 4 Popups
- 5 Weather alerts: 1 SAME · 2 Location codes
- 6 CW decode · 7 Fox hunt · 8 Message card

**5 APRS**
- 1 Heard · 2 Messages · 3 APRS mode (Off, Tracker, On, KISS, Pager) · 4 Frequency (2 m or 70 cm)
- 5 My station: 1 SSID · 2 Symbol · 3 Comment · 4 Position source · 5 Fixed position · 6 Ambiguity · 7 Mic-E
- 6 Beacon: 1 Mode · 2 After voice TX · 3 Power · 4 Telemetry · 5 Text rate · 6 Smart beacon (Walking, Cycling, Driving, Custom)
- 7 Digipeat: 1 Digipeat · 2 Aliases · 3 Wait
- 8 KISS port
- 9 Advanced: 1 Path · 2 Custom path · 3 TX delay · 4 Deviation · 5 FX.25 · 6 Mute speaker · 7 Shared VHF (APRS first or A·B first) · 8 Decode log · 9 Auto reply

**6 GPS and time**
- 1 GPS (Off, Auto, On) · 2 Position · 3 Coordinates · 4 Units · 5 Time zone · 6 Clock · 7 Waypoints · 8 GPS off during · 9 Fixed position

**7 Display, sound, power**
- 1 Theme: 1 Theme · 2 Colour
- 2 Layout
- 3 Display: 1 S-meter · 2 Power-on text · 3 Boot screen · 4 Picture time · 5 Airband 8.33
- 4 Backlight: 1 Timeout · 2 Brightness · 3 On transmit · 4 Wake on · 5 Key light · 6 Dim · 7 Dark after
- 5 Sounds: 1 Key beep · 2 Beep volume · 3 Alert tones · 4 Arrival tone · 5 Message sound · 6 Message volume · 7 Talk permit · 8 Permit volume · 9 RX noise gate
- 6 LEDs
- 7 Power saving: 1 Battery Save · 2 Low Power Mode · 3 Auto below
- 8 Auto power off · 9 Menu timeout

**8 Transmit**
- 1 Timeout
- 2 VOX: 1 VOX · 2 Level · 3 Tail
- 3 Mic gain: 1 Radio mic · 2 Speaker mic (1–12) · 4 End tone
- 5 DTMF: 1 Dialer · 2 Memories · 3 Speed · 4 Sidetone · 5 Start delay
- 6 Callsign and ID: 1 Callsign · 2 CW ID
- 7 Busy lockout default
- 8 Advanced: 1 Subtone level · 2 Tail removal · 3 Phase · 4 Extend TX · 5 Dry TX (bench tests: keys with no power out) · 6 TX high-pass · 7 Pre-emphasis · 8 RX high-pass · 9 De-emphasis

**9 System**
- 1 Keys and lock: 1 Auto lock · 2 Key test · 3 Shortcuts · 4 PTT B (Slot B, Off or Tone burst)
- 2 Connections: 1 Bluetooth · 2 Link status · 3 Cable port
- 3 PIN and lock: 1 PIN lock · 2 Channel-only mode · 3 Change PIN
- 4 Region (US, Canada, UK, Europe, Australia, New Zealand, Japan, China, Latin America, Philippines, Other) · 5 Squelch (Chip or Software) · 6 SSB patch
- 7 Setup and reset: 1 Run setup again · 2 Reset
- 8 About
- 9 Advanced: 1 Advanced squelch · 2 Calibration · 3 MCU clock · 4 Cable log

`MENU 0 0` opens the Status page.

## 12. Known issues and reporting a problem

Ferrite is an early release: most things work every day on our own radios, some don't yet, and your reports decide what we fix first.

### Known issues

**Radio:**
- A few radios froze or restarted after busy APRS traffic ([ferrite#73](https://github.com/FerriteFW/ferrite/issues/73)). 0.9.9 fixes the likely cause. If it still happens to you, please add to the issue what the radio was doing.
- Restarts on the Dynamic MCU clock: a few radios restarted where ours never did. 0.9.12 makes a stuck clock switch keep the radio at its current speed instead of restarting it, and Console's debug file shows when that happened. Why it happens on those radios is still open. Meanwhile, the fixed clock (`MENU 0 9 9 3`, MCU clock) avoids it.
- Squelch at 0 after an update: a few people found a slot's squelch at 0, which makes it hiss and stops scans. We haven't been able to reproduce it. Set that slot's squelch back up (4 is the default), and please tell us how you updated ([ferrite#875](https://github.com/FerriteFW/ferrite/issues/875)).
- APRS with a watched slot on the same receiver as slot C can miss about 1 packet in 20, while the receiver checks the other slot.
- Pager mode with watch on: a faint click about every half second while slot C takes turns with another slot on the same band ([ferrite#553](https://github.com/FerriteFW/ferrite/issues/553)).
- Scanning with other slots on: short gaps in a channel's audio while the other slots take their turns. Hold `4` on the slot you scan with to turn the others off ([ferrite#576](https://github.com/FerriteFW/ferrite/issues/576)).
- CB and HF power: some radios gave about 1 W on 27 MHz where the latest stock firmware gives about 4.5 W. 0.9.20 fixes how Ferrite reads the radio's power table.
- With the MIC950 speaker mic, keying on the radio leaves both microphones live, and some setups don't work properly ([ferrite#475](https://github.com/FerriteFW/ferrite/issues/475)). A speaker mic can also add noise to your transmitted audio ([ferrite#640](https://github.com/FerriteFW/ferrite/issues/640)).
- POCSAG decodes one speed at a time (`MENU 0 4 2 5`): on a channel that mixes 512, 1200 and 2400, the pages at the other speeds are missed.
- KISS over Bluetooth: frames from some apps through Bluetooth bridges were counted but not heard on the air ([ferrite#343](https://github.com/FerriteFW/ferrite/issues/343)). 0.9.10's queue and longer TX delay should fix it. If it still happens to you, please say so on the issue.
- HF after many band switches: after more than 10 in a minute, the band relay's safety limit holds the receiver where it was, and the screen says "Relay / wait a moment, then retune". Retune once a moment has passed.
- SSB and CW past 18 MHz are experimental: the receiver isn't specified that high, and results vary by band. Reports are welcome.
- ACARS is on trial.
- Some early boards can't hear medium or long wave. That is a hardware fault, not Ferrite.
- APRS, pager and KISS mode use more battery than plain receive: C's receiver and the active slot's stay awake.
- English only.

**RM-08 (Experimental, chapter 14):**
- It hasn't had the months on the air the RT-950 Pro has had. It may freeze or stop working.
- If it freezes it doesn't restart by itself: switch it off and on.
- Low power may not be low: on our radio all three levels gave about 15 W on 70 cm, with the stock firmware too. HF transmit has had little testing. Check yours with a power meter and a dummy load.
- Bluetooth headphones and headsets: we haven't tested them, so expect them to fail. BLE headphones don't work yet. If you tried Headset and Console can't connect over Bluetooth, set `MENU 0 3 9 7` back to Phone / PC.
- Power saving is greyed out: nothing under it applies to a radio on a fixed supply.
- Some owners asked for better receive sensitivity ([ferrite#934](https://github.com/FerriteFW/ferrite/issues/934)). We haven't measured it properly yet.

**Ferrite Console:**
- The cable needs Chrome, Edge or Firefox on a computer, or the desktop app; Bluetooth needs Chrome or Edge. Safari can't reach either. The RM-08's USB needs Chrome or Edge, or the desktop app.
- The install's backup takes about 4 minutes. Keep the cable in and the radio on until it says done.
- If a backup or install stops part way, plug the cable straight into the computer and try again. Long USB extensions and some hubs lose data on long transfers.

### Get help

Questions, how-tos and "is this normal?": ask on the Ferrite Discord, [discord.gg/fYygBVD2Kx](https://discord.gg/fYygBVD2Kx). Problems that need fixing go on the issue tracker, below, so they don't get lost in the chat.

### Report a problem

**Why:** a good report gets fixed quickly. Two minutes now saves a lot of guessing.

1. Note the version: `MENU 0 9 8` (About). A photo of the About page is perfect.
2. Write what you did, key by key if you can (`MENU 0 5 3`, `hold ABC`, ...).
3. Write what you expected, and what happened instead.
4. Add a photo or a short video of the screen, if it shows the problem.
5. Say whether it happens every time, sometimes, or once.
6. Open an issue on Ferrite's GitHub issue tracker, [github.com/FerriteFW/ferrite/issues](https://github.com/FerriteFW/ferrite/issues), with the above. One problem per issue.

**If the radio froze:** note what was on the screen, then turn it off and on. If it doesn't start, see [Go back to the original firmware](https://ferritefw.dev/manual/#go-back-to-the-original-firmware) and tell us.

**Never send:** your backup file. It holds your radio's calibration and your channels, and we don't need it.

## 13. Field notes

How Ferrite works inside the radio, and why it behaves the way it does. You don't need any of this to use the radio. It helps when something surprises you, such as one slot hearing better than another.

### Two receivers, two jobs

The radio has two transceiver chips. Each one tunes one frequency at a time.

| Chip | Covers |
| --- | --- |
| Chip 0 | 64 to 300 MHz: 2 m, 1.25 m, VHF airband and marine |
| Chip 1 | Below 64 MHz, and 300 MHz and up: HF, 6 m, 70 cm, UHF |

A third chip handles broadcast FM, AM and shortwave on its own. That's why FM broadcast can play while the radio still watches your slots.

Which chip a slot uses depends only on its frequency. A slot on 146.520 always uses chip 0. A slot on 446.000 always uses chip 1.

### One antenna, one way in at a time

Both chips share the antenna. A splitter divides the signal by band, and each band has its own small amplifier in front of its chip. The firmware switches on the amplifier for the band it wants to hear.

The radio is built to have **one receive path on at a time**. So even with both chips awake, only the chip whose path is on is really listening. This is the main limit behind everything below.

Transmit is different: the crossband repeater listens on one band while it transmits on the other. Each chip does one job, and both paths are on together.

### How watch shares time

With watch on, the radio takes turns. Each slot gets the receive path for a moment:

- The active slot's turn is 150 ms.
- A watched slot's turn is 70 ms.
- A slot that hears a signal keeps the path until the signal ends, and for 2 seconds after it gets a turn after each other slot's, so the reply is caught. The others keep their turns.
- A slot turned off (`* *`) takes no turns at all.

Two slots on **different chips** switch fast: each chip stays tuned, and only the path changes. Two slots on the **same chip** take longer: the chip has to retune and settle before it can hear.

**Tip:** to watch two frequencies well, put them on different chips, such as one on 2 m and one on 70 cm.

### APRS mode

APRS packets are short, about half a second. A packet that starts while the radio listens elsewhere can be missed. So in APRS mode, slot C comes first:

- When C is alone on its chip (A and B on 70 cm, say), C gets the receive path every other turn, for 100 ms, and the active slot's turn drops to 70 ms. The cycle is A, C, B, C: C hears about 60 % of the time and is never deaf for more than 70 ms.
- When A or B shares C's chip (both on 2 m), the chip has to retune for each turn. With **APRS first** (`MENU 0 5 9 7`, the default) C gets 400 ms turns and the other slots 100 ms looks: C hears about three quarters of the time. **A·B first** gives A and B their usual turns instead, and C misses more.
- A slot that hears a signal keeps the path until the signal ends, so a voice call on A still holds C off until it's over.
- After the radio sends a beacon or message, C keeps the chip for a second, so the digipeater's repeat or the other station's ack is heard from its start. Data transmissions also drop the carrier at once, with no tail.
- After you talk on A or B, watch pauses for 30 seconds, but C keeps listening.
- C's chip is set up for data, not voice: two of the filters that shape voice are off on the APRS slot, which helps the decoder.

**Tips for the best APRS reception:**
- Put C on a different chip from the slots you watch: A and B on 70 cm.
- Turn a slot you don't need off (`* *`): its turns go to C.
- Keep A and B quiet, or turn watch off, when APRS matters most.

**What's next:** the hardware may allow both receive paths on at the same time. If it does, C could listen all the time while A and B still take turns. We're testing whether reception stays as good with both on before we turn it on.

### Squelch: two ways to decide

Each chip can decide squelch by itself. Ferrite can also decide from the chip's signal and noise readings.

- **Chip** (the default): the chip decides, with a short hold before it closes, so a weak or fluttery signal rides through, and a CTCSS or DCS tone that misses a beat doesn't mute the audio.
- **Software** (`MENU 0 9 5`): Ferrite decides. It opens a little sooner and shuts the moment a station unkeys, with no tail.
- The APRS slot always uses the chip's squelch. It holds through a noisy moment, so a packet reaches the decoder whole instead of losing its end.

APRS and DTMF decoding listen to the same audio as the speaker. When squelch shuts, they stop hearing too. That's why DTMF digits only count while squelch is open: noise can look like a digit.

### Sleep and speed

Most of the time, the radio waits for a signal. Two things save battery while it waits:

- **Battery Save** puts the receivers to sleep between short checks (`MENU 9`). Watched slots follow the same cycle.
- **Dynamic clocking** runs the processor slowly while nothing needs speed, and at full speed for keys, APRS, transmit and connections.

APRS mode keeps the decoder and C's chip awake, so it uses more battery than plain receive. With APRS, Pager or KISS mode on C, your active slot's receiver stays awake too, so the start of a call isn't clipped.

## 14. The RM-08 (Experimental)

The RM-08 is Radtel's mobile radio. Ferrite runs on it from 0.9.21. Most of this guide applies to it as written. This chapter has what is different: installing, the keys, the screen, and what to do when something goes wrong.

### Read this first

**This is experimental.** It may set your house on fire while chasing your cat. We're (mostly) joking about that part. These are real:

- **It may stop working or freeze.** You may have to switch it off and on, or put the stock firmware back.
- **Low power may not be low.** On our RM-08 all three levels gave about 15 W on 70 cm. It was set that way at the factory, and the stock firmware does the same. HF transmit has had little testing. Check yours with a power meter and a dummy load.
- **Keep the backup Console makes.** It's your way back to stock.
- **Don't rely on it** for emergencies, or anything else that matters.

It works well on our radio and for a handful of testers. It hasn't had the months on the air the RT-950 Pro has had.

### What you need

- The RM-08 on a 13.8 V supply that won't be switched off part way.
- A USB-C cable that carries data, not only charging, from the radio's **USB-C DATA** port to a computer. The RT-950 Pro's programming cable isn't used.
- [Ferrite Console](https://console.ferritefw.dev), in Chrome or Edge, or the desktop app. Firefox can't reach the RM-08's USB.
- The stock firmware for your radio, from Radtel's website, if you want to be able to go back. Use the version the radio has now, or V0.16 or newer, so note the version before you install.
- A hand near the radio's power knob. The radio switches itself off a few times on the way, and only you can switch it on again.

### Install Ferrite

**Why:** Ferrite goes on through the radio's own bootloader, which is never changed. Console backs up the whole radio first. To do that it puts a small reading program in place of the radio's firmware, but your channels, settings and calibration aren't touched before you have saved the backup.

Installing replaces the radio's channels and settings. They stay in the backup.

1. In Console, open **Firmware › Install**, pick **RM-08** and press **Start install…**.
2. **Your radio:** read the warning and tick the box. Plug in the USB-C cable, switch the radio on and press **Connect with USB**.
3. **Back up:** press **Back up**. On the stock firmware, Console asks you to start the radio's bootloader:
   - Switch the radio off.
   - Hold `EXIT` and `BAND` on the front panel, and switch it on.
   - Keep holding both until Console says it has found the bootloader.
4. The radio takes a small reading program, then switches itself off. Console beeps and shows **Your turn**: press and hold the power knob until the boot screen shows. The backup takes a few minutes.
5. **Save the backup:** press **Save the backup…**. If the browser downloaded it, press **I have the downloaded file**. Keep a copy off this computer too. Never post it: it holds your radio's calibration.
6. **Install:** press **Install Ferrite**. The radio switches off again when the firmware is in. Hold the power knob when Console asks.
7. Console writes the texts and fonts, then the radio restarts. Switch it on again only if it stays off. Console also adds the SSB support from your backup.
8. **Done:** press **Open Live View**, or go on at the radio.

- Keep the cable in and the supply on until Console says **Done**.
- **Console doesn't notice the radio is on?** Press **Cancel the wait**, then start that step again.
- **The install stopped part way?** Open **Firmware › Install** again. If the firmware is in already, the button says **Finish the install**.
- **Ferrite was on this radio before?** Console finds what it left and asks you to tick a box before it erases that. Your calibration and the SSB support stay. That backup isn't one of the stock firmware: keep the one you took before the first install.

### First start: setup

**Why:** setup asks the few things the radio needs to know. Every page has a sensible default.

1. Press the channel knob (`Push`) or `MENU` for the next page. `EXIT` goes back. `#` on the microphone skips the rest. On a page where you type, `EXIT` deletes and `#` changes the letters.
2. The pages are **Welcome**, **Callsign**, **Region**, **Owner card**, **Time**, **Look** and **All set**. Chapter 1 says what each one asks. There is no Battery Save page.

To run setup again: `MENU 0 9 7 1`, on the microphone.

### The front panel

**Why:** the front panel has few keys, so each has two jobs. Its holds are mostly the ones printed on the radio.

| Key | Press | Hold |
| --- | --- | --- |
| Power knob | Turn: volume | On, or off (about a second) |
| Channel knob | Turn: tune or step channels. `Push`: OK | `Push` on home: the full menu. On other screens: that screen's options |
| `MENU` | Quick settings on home, OK elsewhere | VFO or channels |
| `EXIT` | Back. On home: slot A or B | Slot A or B |
| `BAND` | VFO: next band. Channels: next zone | Nothing yet |
| `—` | Monitor on or off | GPS position |

- To switch on, hold the power knob until the boot screen shows. The radio won't switch off in its first 5 seconds.
- Holding the channel knob opens the menu. It doesn't transmit.
- Turning the channel knob clockwise steps up in frequency or channel.

### The microphone

**Why:** the microphone has the digits and most of the shortcuts, so the numbers in this guide work from it. `MENU 0 5 3` is typed there.

| Key | Press | Hold |
| --- | --- | --- |
| `MENU` | Quick settings, or OK | On home: the full menu |
| `EXIT` | Back | Home, from anywhere |
| `A/B` | Slot A or B | Edit the slot |
| `V/M` | VFO or channels | The zone list |
| `P1` | Monitor on or off | Monitor while held. With the knob: squelch |
| `P2` | Scan start or stop | Frequency counter. With the knob: big steps |
| `APRS` | Messages | — |
| `*` | Mute the slot, or the decimal point | The quick menu |
| `#` | Help | Lock or unlock the keys |
| `▲▼` | Step frequency or channel | Repeat |
| Digits | A frequency or a channel | A shortcut (chapter 11) |

Where another chapter names a key of the RT-950 Pro, use this one:

| In this guide | On the RM-08 |
| --- | --- |
| `OK` | `Push`, or `MENU` |
| `BACK` | `EXIT` |
| `ABC` | `A/B` |
| `SIDE1` | `P1`, or `—` on the front |
| `SIDE2` | `P2` |
| `◀▶` for the band or zone | `BAND` |

`#` on home shows the keys on the radio itself. Press it again for the next card.

### The home screen

**Why:** the screen is wide, so home shows two large slots, A and B.

- **A and B** are the two slots you talk on. The blue one is active.
- **C** is for data: APRS, the pager, or a scan of its own. It has one line at the bottom, and `A/B` doesn't stop on it.

Pick the layout at `MENU 0 7 2`:

- **Watch:** A and B, the same size. The default.
- **Watch + activity:** the same, with each slot's last minute of activity.
- **Single + scope:** the active slot large, with its tone, step, offset and squelch, and a small band scope. The other two share a line.

### Supply voltage

The RM-08 has no battery. The status bar shows a supply icon while the voltage is good. At about 11.7 V and below it shows the volts in amber. Below about 10.6 V they turn red and the radio refuses to transmit. Check the supply and its wires if you see volts there.

### What is different from the RT-950 Pro

**It has:**
- A sound card over USB. Plugged into a computer, the radio shows up as **Ferrite**, with receive audio for programs such as decoders and loggers.
- A serial port over USB for logging programs. Pick the **Kenwood TS-2000**. A program can read and set the frequency and the mode. It can't make the radio transmit.

**It doesn't have:**
- Working Bluetooth headphones and headsets: the settings are there (`MENU 0 3 9 7` and `0 3 9 8`), but we haven't tested them, so expect them to fail. BLE headphones don't work yet. Set to Headset, the radio can't connect to Console over Bluetooth: set `0 3 9 7` back to Phone / PC. Bluetooth is for Console and phone apps for now.
- Battery Save and Low Power Mode. The Power saving page (`MENU 0 7 7`) is greyed out.
- Screen brightness. The light is on or off, so Brightness, Dim and Dark after (`MENU 0 7 4 2`, `0 7 4 6` and `0 7 4 7`) are greyed out.
- A keypad light setting.
- Ferrite XL. The text is larger already.
- Medium and high power in the crossband repeater: it uses low power only. Low may not be low on your radio, so check it first.

### Move your RT-950 Pro's setup

1. In Console, connect the RT-950 Pro and save its setup as a `.ferrite` file.
2. Connect the RM-08 and open that file.
3. Read the note before you write: it says what doesn't carry over. The RM-08 keeps its own for those.

Channels, zones, presets, APRS settings and most other settings move. Brightness, Key light, Dim, Dark after, Battery Save, Low Power Mode and Auto below don't. The same works the other way. The full radio backup (`.fbin`) is for the radio it came from only.

### Connect to Console

- **USB:** everything works, updates too.
- **Bluetooth:** Live View, channels and settings. Updates need USB.

### Update Ferrite

**Why:** your channels, settings and SSB support stay.

1. Keep the radio on its 13.8 V supply, connect it over USB and update Console first.
2. Open **Firmware › Update** and press **Update Ferrite…**.
3. **Update file:** Console shows the new version. Press **Next**.
4. **Update:** start it. The radio switches itself off when the firmware is in. Console beeps: hold the power knob until the boot screen shows.
5. The radio restarts once more. Switch it on only if it stays off.
6. **Done:** Console connects again.

If the update stops part way, open **Firmware › Update** again: Console carries on from there.

### Back to stock

**Why:** this puts Radtel's firmware back, with the channels and settings the radio had before Ferrite.

You need the backup from your install (`.fbin`) and Radtel's stock firmware for the RM-08 (`.binX`, or the `.zip` it came in; unpack a `.rar` first). Use the version your radio had, or V0.16 or newer. Console names the version once you pick the backup.

1. Open **Firmware › Back to stock** with the RM-08 picked.
2. Choose the two files, then **Next**.
3. Tick that the radio is on a 13.8 V supply, and press **Back to stock**.
4. Do what Console asks: the radio switches itself off more than once, and you hold the power knob each time.
5. The radio starts on its stock firmware.

- If the radio shows its stock screen but Console keeps waiting, press **Find my radio**, or **It shows stock's screen: finish**.
- If it stops part way, open **Back to stock** again and press **Finish Back to stock**. Don't install anything else in between.
- Console never writes your calibration, and refuses a backup from another radio.

### If it freezes or won't start

**It froze:** hold the power knob to switch it off, then on. If the knob does nothing, disconnect the 13.8 V supply, wait a few seconds and connect it again. The radio doesn't restart by itself. A red light with the radio off the air means Ferrite stopped on a fault: switch it off and on the same way.

**It won't start:** the bootloader is still there. Start it by hand:

1. Switch the radio off and connect it to the computer over USB.
2. Hold `EXIT` and `BAND` on the front panel, and switch it on.
3. Open Console. It says the radio is waiting for an update and asks what you want to do: **Install Ferrite**, **Update Ferrite** or **Back to stock**.
4. Pick one and follow the steps.

The bootloader doesn't start new firmware by itself. When it's done, the radio goes off, and you switch it on. If you started the bootloader by mistake, switch the radio off and on.

Please tell us about any freeze: chapter 12 says how, and what to write down. Say that it is an RM-08.
