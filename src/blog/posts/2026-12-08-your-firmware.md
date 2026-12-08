---
title: "Ferrite is your firmware"
date: 2026-12-08
summary: "14,500 downloads in three weeks, 132 issues from people who aren't me, and a Discord that answers questions before I wake up. A thank-you, and how this project actually works."
---

Three weeks ago Ferrite went public. Since then it has been downloaded about 14,500 times, people who aren't me
have opened 132 issues, and there have been ten releases. I'm one guy with a soldering iron and a couple of test
radios. That pace isn't me. It's you.

## Who's in the room

The [Discord]({{ site.discord }}) is at 815 members and the Facebook group at 536. In both, someone posts a question
at 2 a.m. my time, and by the time I get my coffee somebody else has answered it. Correctly, most of the time.
(I check.)

On GitHub, 80 of those 132 issues are closed, most of them fixed. Every one started with someone writing down what
they saw, which version they were on, and how to make it happen again. That last part is gold: a bug I can
reproduce on my bench is usually fixed that evening.

Take the HF click. Tuning on HF clicked the speaker on every step. One of you spent your own evenings narrowing it
down until it pointed at the cause: the speaker amplifier switching off and on for every retune. The fix took an
evening because the hard part was already done.

## Issues first

People offer code, and I love that. But I'll usually ask for an issue with the fix in it, not a pull request.
Ferrite's manual is also its spec, with a decision log, thousands of tests and a pile of notes about what this
hardware will and won't do. A fix made without that can be right and still fight something else. Put it in an
issue and I build it in with the rest; it gets in faster, and you get the credit.

## Your ideas

The Colour theme (one colour on black, in a colour you pick) was someone's issue. So was the taller waterfall on the
band scope, and the European ACARS frequencies.

![Home in the Colour theme, Ultraviolet]({{ "/img/blog/home-ultraviolet.webp" | wwwUrl }})

Not every idea makes it in, or not right away. More modes will come, but each one costs memory and flash, and the
radio doesn't have much of either. And ease of use is the most important thing, so a feature has to fit without
making the radio harder to use. Some good ideas wait their turn. (A few never will: someone asked for firmware
updates over APRS. That one is cursed.)

## Free, and it stays that way

Ferrite is free, with its source public. A few of you asked how to chip in for test gear, so there's now a
[Buy Me a Coffee](https://buymeacoffee.com/infamy) page. I'll say it here the way I said it on the Discord:

1. Don't feel like you have to donate.
2. Every donation is appreciated, and goes into test gear and test radios.
3. If you can't afford to, know that I appreciate just the thought. A good bug report, a fix, or helping someone
   else out, wherever that happens, matters just as much.

It also won't vanish if I get hit by a bus (or just get busy). Ferrite has a steward who can step in, with a second
on the way, and if the project is ever archived my code in it moves to the MIT licence so anyone can carry on. The
[stewards file](https://github.com/FerriteFW/ferrite-website/blob/main/STEWARDS.md) has the details.

## Thank you

To everyone who tested a build, filed an issue, answered someone else's question or sent a fix: thank you. Ferrite
is your firmware. I just get to write most of the code.

New here? [Download it]({{ "/download/" | wwwUrl }}), come say hi on the [Discord]({{ site.discord }}), and if
something breaks, [open an issue](https://github.com/FerriteFW/ferrite/issues). I'll see it.
