+++
title = "This Month in Urbit: December 2026"
date = "2027-01-01"
description = "Ship-inspector, new apps, computers in computers, and the Miladys getting after it."
summary = "December 2026’s Urbit roundup covers ship-inspector, Sato, Glurff, Starscape, Mimebit, and Libirl. It includes commands to boot a moon with the December pill and install 19 apps."
search_terms = [
    "this month in urbit",
    "december 2026 pill",
    "ship-inspector",
    "%glioblastoma",
    "%jurbnl",
    "%u2do",
    "urputer",
    "sato",
    "~nosfyl",
    "%punchcard",
    "%glurff",
    "%starscape",
    "%mimebit",
    "%libirl"
]

[extra]
ship = "~sarlev-sarsen"
image = "https://s3.us-east-1.amazonaws.com/urbit.orgcontent/Blog/Blog_TMIU+December/Blog_TMIU+December_Social.jpg"
imageCard = "https://s3.us-east-1.amazonaws.com/urbit.orgcontent/Blog/Blog_TMIU+December/Blog_TMIU+December_Social16_9.jpg"
imageIndex = "https://s3.us-east-1.amazonaws.com/urbit.orgcontent/Blog/Blog_TMIU+December/Blog_TMIU+December_Banner.jpg"
tags = ["this-month-in-urbit", "ecosystem", "applications", "self-hosting", "agents", "native-clients"]
+++

![December’s Urbit apps as cargo ships, roadside signs and landmarks on a wooded coastline.](https://s3.us-east-1.amazonaws.com/urbit.orgcontent/Blog/Blog_TMIU+December/Blog_TMIU+December_Hero.jpg)

Welcome to This Month in Urbit, where we share happenings from around the network and interesting experiments from the community. And of course, if you are reading this on release day, Happy New Year!

Ready to get started? You'll need a running urbit and a curious attitude!

As always, you can get the default `vere` runtime:

```sh
curl -fsSL https://urbit.org/get-runtime.sh | sh
```

and then boot into the December "This Month in Urbit" pill:

```sh
urbit -w <moon-name> -G <moon-key> -u https://s3.us-east-1.amazonaws.com/urbit.orgcontent/tmiu-pills/tmiu-december.pill --http-port 8899
```

If you need help with self-hosting, share this page with your favorite AI and it will walk you through the different ways to run your ship.

In need of a planet? There are many ways to get one, but just recently released by community members is [urbitvending.com](https://urbitvending.com), where you can pick up ['urbit card packs'](https://urbitvending.com/packs/1/1). It's a fun experience unwrapping a small set of Urbit IDs.

## Further understanding your ship

![A magnifying glass reveals three tiles labeled Finder UI, %glioblastoma and %dbug.](https://s3.us-east-1.amazonaws.com/urbit.orgcontent/Blog/Blog_TMIU+December/TIMU+December_inspect.jpg)

So you have managed to self-host your ship, but want to understand a bit more about what is going on with it? You could look at `+dbug` in the dojo. Or the `%dbug` dashboard. But maybe those are a bit daunting. Thankfully, Tlon's `~bosser-hatber` (fka `~rilfun-lidlen`) just [released 'ship-inspector'](https://x.com/nerveharp/status/2130489012892643606?a=yID3ZK9K4sgdCjAPaKc&s=20), a native desktop app with a Finder-like graphical interface for exploring the state of your running urbit.

Ship-inspector gives a familiar interface for exploring the "Apps" (aka Gall *agents*) running on your ship, your Ames connections, Clay desks, and Eyre state. Each element also comes with helpful documentation, plus there is a built-in Assistant for using AI to ask "What does all this even mean?!?"

If you've ever been curious to explore around your ship but needed a legible interface through which to do it, this is one for you. Currently, you will need to [compile from source](https://github.com/tloncorp/ship-inspector), but `~bosser-hatber` promises a dedicated binary is coming soon.

Still want to use `+dbug` from the terminal? `~sovbus-sovbus` is at your service with `%glioblastoma`, a new webterm front end. Copy your terminal output without having to remember which modifier key to click and drag with. Huzza! Install it over the network with:

```hoon
|install ~sovbus-sovbus %glioblastoma
```

## Naming things remains hard

![Roadside signs for Workout Tracker, u2do, ur2do and Pocket Mod.](https://s3.us-east-1.amazonaws.com/urbit.orgcontent/Blog/Blog_TMIU+December/TIMU+December_Naming.jpg)

Harder even than spinning up urbit apps for yourself, now. So to go along with the oddly named terminal app we have a bunch of `urb`-ish apps: `%jurbnl`, `%u2do`, and `%ur2do`. All art is derivative, right?

From `~mogtus-sanlux`, we get [`%jurbnl`, a journal app](https://x.com/mogtus_sanlux/status/2132464277114261783) in the style of [jrnl.sh](https://jrnl.sh). The idea is simple: write *your* journal entries into *your* computer. And you can do it all from the dojo. Try it out in `%glioblastoma`. They make a nice pairing.

To go along with his journal, `~mogtus-sanlux` needed a todo list. [`%u2do` is exactly that](https://x.com/mogtus_sanlux/status/2132448017815085235). A todo list based on the [todo.txt](http://todotxt.com) concept. A concept so simple that their website still doesn't use `https://`.

The source code for both [`%jurbnl`](https://github.com/mogtus-sanlux/jurbnl) and [`%u2do`](https://github.com/mogtus-sanlux/u2do) is available on GitHub. You can also install them both from his distribution moon:

```hoon
|install ~rabdef-ticned-mogtus-sanlux %jurbnl
|install ~rabdef-ticned-mogtus-sanlux %u2do
```

Not to be left behind—like `http://` sites in a modern browser—resident mentalist/magician/master of persuasion `~minder-folden` (and everyone's favorite Hoon School dropout) took a shot at making an urbit app for himself. Enter [`%ur2do`](https://x.com/thezavant/status/2131826769757917662). It's a todo app. Also. What's impressive is not that it's a todo app. Or that the name has more letters than `%u2do`. But rather that `~minder-folden` made it. The man is a literal magician, not a software developer.

In line with not being a wireheaded software loyalist, he likes using pen and paper for things. So [he made `%pocketmod`](https://x.com/thezavant/status/2137615028983603572?I9=9czjmU76cBvpgkwnzc8). An app on his ship for making little printable notebooks.

We also have it on good authority that [he made himself a workout tracker](https://x.com/thezavant/status/2137872639410729395?R5=r05aYGnvU43IwMKwReY), with custom features for the specific fitness program he is following. What we don't have, though, are install commands or source repositories. Such is the world of personal, bespoke software. Bug `~minder-folden` on the network and see if he'll let you run his artisanal software...

## Computers in Computers

![An Urputer sign overlooks a winding cutaway with a computer nested inside.](https://s3.us-east-1.amazonaws.com/urbit.orgcontent/Blog/Blog_TMIU+December/TIMU+December_inside+computers.jpg)

There are a growing number of 'founder-led' operating systems coming out of the agentic era. And even some wild [non-operating system computing approaches](https://x.com/lemonDefi1/status/2133727682353328434?EC=2HIxc_8HLnjVvNrxr18). As agentic software creation continues to proliferate, we are seeing urbiters grab the bull by the horns and create the computing environments they've always wanted.

["Urputer" (*name in progress...*)](https://x.com/davetist/status/2132533343270948925) is underway from `~firmer-rovmyl`. From what we can tell, it's an urbit running in the browser. We've heard other rumors about Arvo runtime environments like this, but can neither confirm nor deny any details about their existence...

Also in the wings with an ambitious project is `~tansyr-tilbus`, the creator of `%ursketch`. He has [revived Holium's "Realm" codebase](https://x.com/Sovereign_Stack/status/2132595849502859405) to run with modern urbits and is working towards having a Linux build that comes with your urbit baked in at the ground floor. Talk to him about it (and convince him to call it "SketchyOS"). Interested in following along with the development or providing feedback? Join the group: `/1/group/~sarhut/v8ih13i`

And of course, not to be left behind on the desktop, those scouring the Tlon GitHub will find [a test release of "Sato"](https://github.com/tloncorp/tlon-apps/releases/tag/desktop-v0.3.0-testing.12), a desktop client for `%groups` and their agent-enabled 'Workspaces'.

## The Miladys are getting after it

![A winding banner among the trees displays seven Urbit contributors’ sigils.](https://s3.us-east-1.amazonaws.com/urbit.orgcontent/Blog/Blog_TMIU+December/TIMU+December_Contributers.jpg)

Adjacent to—or perhaps embedded in—the founder-led distro is the network of the community that uses it. The Milady cohort has long understood the presence and impact of network participation. Whether you call it 'Network Spirituality', a cult, or wrap it in a c-corp, the point is the same: a community building things for themselves and their friends. Whether it's shaping culture, amassing capital, or producing software... The act of creation itself coming together with some sort of shared vision can drive amazing impact.

In this case, Urbit's Milady enthusiasts continue to get after it. `~raddem-tidwyt` [put out six apps on `~nosfyl` heading into Christmastime](https://x.com/nosfyl/status/2135744077849354735?M5=te3aFXRNCTi728dDZVc):

```hoon
|install ~nosfyl %vantage
|install ~nosfyl %shortwave
|install ~nosfyl %sextant
|install ~nosfyl %drift
|install ~nosfyl %chibi
|install ~nosfyl %iron
```

And the above-mentioned work from `~firmer-rovmyl` on "Urputer"? He goes by [@davetist](https://x.com/davetist) on X.com, where he rocks a 'Radbro' PFP and a `$CULT` ticker in his bio. And `~hassun-hassel` seems to have [a `@p` ranking system](https://x.com/hassundotX/status/2138039594717171813?WB=M1u-W6LyZhz0GjL0QHc) coming down the pipe.

## In the week since Christmas

Now, for those paying close attention last year, you may have expected this post to go live on the last Friday of the year, the 25th. And usually, you would be right. But we figured, "Why not see what the last week of the year has in store?"

And boy-howdy did the community make use of the Christmas-to-New Year's extension!

Firstly, `~mogtus-sanlux` [added to his suite of Grok-prompting creations](https://x.com/mogtus_sanlux/status/2138262034093383820?Ow=CnE10H1hKRmQwYe_c0M) with `%punchcard`:

```hoon
|install ~rabdef-ticned-mogtus-sanlux %punchcard
```

The idea is simple: punch in, punch out. And do it for anything. By default, there are buttons for clocking in and out, plus coffee. But you can add buttons for anything. Habits you want to start, habits you want to break. A great tool for quantifying your life in 2027 and seeing how badly you miss your New Year's resolutions.

Then, a bunch of people took advantage of `~disden-talhes`'s new personal [Glurff customization functionality](https://x.com/GlueWear/status/2138072336930631975) to make their own pixel art worlds. [`~sicdev-pilnup` went for a coastal forest](https://x.com/sicdev_pilnup/status/2138079349991673870?wN=Vf9VfWAG2LWC4wg1z7g), [`~minder-folden` created a spaceship theme](https://x.com/GlueWear/status/2138336992073327091?RO=yX17wLomxr9LOwiv9Dw), and [`~somlus-savlev` went with a medieval castle and village motif](https://x.com/GlueWear/status/2138337358520971351?Ob=i7aP1VmyaisIpIW4Nk4). Not to mention, `~disden-talhes` built a guest linking mechanism so that you can do things like [have a link that drops a visitor directly into `~minder-folden`'s glurff](https://glurff.com/~ref%5Bnote-~2026.12.30..17.24.55..1351%7C~minder-folden%7C~minder-folden's%2520Glurff%5D) as a moon.

### `~disden-talhes`'s ever-expanding universe of apps

And that's just what other people did with his apps. Not to be left behind, and joining in on the game of custom `%landscape` replacements, `~disden-talhes` released `%starscape`. It supports [widgets](https://x.com/GlueWear/status/2138315483061629097?EC=j0rXEtlyXpKHrKwiUK8), [multiple layouts](https://x.com/GlueWear/status/2138632428126457866?P7=Bmc_jVwieb-iryUjj-Q), and you can save it to your mobile device home screen as a Progressive Web App (PWA).

And then there is his new smash hit, [`%mimebit`](https://x.com/GlueWear/status/2137566488768733596?M5=ww9O3pAh8zm_k_PP_Dw). 1 part Tamagotchi, 1 part Pokémon, and 3 parts chaos agent. People have been dueling their `%mimebit`s and going for the throat as they try to win. What they win, we don't know. But they definitely want to win.

We're short on time and space, so we'll just mention he also built [`%ur7`](https://x.com/GlueWear/status/2126654424663945320?Ob=kUgG2cgZUTlpuGf-mCY) (a 007: GoldenEye-style first-person shooter), [`%wopr`](https://x.com/GlueWear/status/2127184353520153020?LW=Xd-Oay9uj0ZnK4PpUAI) (an adversarial elimination game), and [`%ur808`](https://x.com/GlueWear/status/2133907364914872406?Yg=hF8OxtT7oop5HS66ZD0) (a sequencer, synthesizer, and drum machine), and [`%jot`](https://x.com/GlueWear/status/2137890951834071466?Ki=zahLnmxyqQNnVf_s3_I) (a mini notepad).

```hoon
|install ~nolset %noltbook
|install ~nolset %glurff
|install ~nolset %starscape
|install ~nolset %mimebit
|install ~nolset %ur808
|install ~nolset %ur7
|install ~nolset %wopr
|install ~nolset %jot
```

If you are having trouble reaching `~nolset`, reach out to `~disden-talhes` as [he has designs for an 'individualized breach'](https://x.com/GlueWear/status/2138657242232545617?Ob=DqeEUX3iOwFsSTaLmDY) that will fix that specific networking issue. Buyer beware, but we've heard `%rumors` that it works...

- `~raddem-tidwyt` then went and built [compatibility for `%starscape` widgets into `%vantage`](https://x.com/itsTylerIRL/status/2138364651087745158?I9=JkeSUotXNZfByJpDz_4).

### They won't stop shipping.

![Cargo ships carry containers labeled with December app names, including %punchcard, %starscape and %libirl.](https://s3.us-east-1.amazonaws.com/urbit.orgcontent/Blog/Blog_TMIU+December/TIMU+December_Shipping.jpg)

Honestly, at this point we are just trying to wrap up this article since it is New Year's Eve, but people won't stop shipping.

`~mogreb-nocter` built `%libirl` using a development environment he built out on top of [Omabit](https://github.com/thelifeandtimes/omabit). In his words, ["Catalog your books, show them off on shelves, and share your notes, study guides, or the books themselves with other ships."](https://x.com/EthanBerman/status/2138769084779262068?Dk=nuKPcU3btyoTJBnkzl8) And yes, he shipped this on New Year's Eve. Seriously, the pace at which people are creating apps on Urbit is surpassing what we can cover. As we mentioned last month, these are just the publicly discussed productions of the community. There are even more creations across the network, but you'll need to boot your ship and ask around if you want to get a better view! Install it over the network today:

```hoon
|install ~ripdev-labpyl %libirl
```

If all this wasn't enough for you, `~raddem-tidwyt` ["stuffed a qwen into a mac mini, bound it to a moon, and now it roams the glurff as radbud"](https://x.com/itsTylerIRL/status/2138439244993761757?9W=zOQWsgUCf-kiDy7w3es) (and all inside his bespoke `%vantage` interface). And he also built [`%gambit`](https://x.com/nosfyl/status/2138747997395538178), an app full of board games. Then `~somlus-savlev` built an app for [custom `%starscape` backgrounds](https://x.com/GlueWear/status/2138705169823211594?9W=jRp6BdQ8x9c1IXcXol8). No, we don't have a download link for you. Ask him about it, he's just a DM away.

Aaaaanddd... `~minder-folden` [wired his Pebble Ring to take voice notes and save them into his urbit](https://x.com/thezavant/status/2138808996358218048?SJ=ekQ7rpg4NaTOE-SYxJQ). There. Done. This article is over now. Everything else counts as a 2027 app.

Curious about an end-to-end recap of the year? Check out this [2026 review thread from everyone's favorite urbit documentarian, `~hassun-hassel`](https://x.com/hassundotX/status/2138785572927799408?M5=83nNg0SkmuesE50zDTo), and we'll see you on the network!
