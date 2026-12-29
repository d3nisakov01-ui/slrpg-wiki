---
title: 'Single player, LAN and server'
description: 'How to play alone, with friends on a local network and on a dedicated server.'
order: 3
verified: '0.99.0'
sourceOnly: true
related: ['page/start/rescue-and-partners', 'page/start/install', 'page/help/server-settings', 'page/help/faq']
synonyms: ['сервер', 'lan', 'сетевая игра', 'server', 'multiplayer']
---

## Single player

There is nothing to set up. Create a world and play. Regular gates, the Tower and the campaign can all be done alone.

## Local network

1. Install the same mod version for every player.
2. Open the world and press Open to LAN in the pause menu.
3. The others will find the world in their multiplayer list.

## Dedicated server

1. Install NeoForge for Minecraft 1.21.1 on the server.
2. Put the mod file into the server's `mods` folder. Every player needs the same file of the same version.
3. Accept the Minecraft licence agreement in `eula.txt` and start the server.
4. Change the [server settings](../help/server-settings) if you need to.

The mod adds models and screens, so players without it cannot join.

## How rewards are shared

Everyone inside the same gate shares XP and gold for kills equally. Loot is shared by contribution: damage dealt, damage taken, healing and support. Healing and shields treat members of your guild and your [partner](rescue-and-partners#partner) as allies, so set this up before you go. You can create a guild and invite others from level 1.

A Healer can bring a wounded friend back to a safe place, but only if the friend agrees: [how to allow it](../combat/class-moves#healer-power-over-time).

## How strong gate enemies are

Enemies follow the number of hunters inside. Health, damage and armor of every monster and boss grow:

| Hunters in the gate | Strength of enemies |
| --- | --- |
| 1 | normal |
| 2 | ×1.5 |
| 3 | ×2 |
| each further hunter | another +0.5 |

When somebody leaves, enemies weaken again. The [Trial Temple](../gates/trial-temple) does not follow this rule. A server owner can change the increase: `gatePartyStrength` in the [server settings](../help/server-settings).

## If a teammate falls

In a group a lethal blow is not the end: you have 20 seconds to [lift the fallen hunter](rescue-and-partners).

## Playing the campaign together

The invitation list shows every player on the server, no guild needed. You can invite a newcomer who has not answered the call yet to the first act, and also a hunter who has already finished it. If you closed the party window, press Join in chat again.

## Not tested yet

The developer has not tested groups of four or more players yet. If something goes wrong, [report it](../help/report).
