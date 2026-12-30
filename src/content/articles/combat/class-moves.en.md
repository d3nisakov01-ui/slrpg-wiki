---
title: 'Class moves'
description: 'How to use the special combat move of each of the six classes.'
order: 2
verified: '1.0.0'
sourceOnly: true
related: ['page/combat/combo-and-super', 'page/classes', 'page/skills', 'page/start/controls', 'page/help/server-settings']
synonyms: ['приём класса', 'приемы', 'титан', 'ярость', 'теневое преследование', 'живой бастион', 'небесный охотник', 'рунический контур', 'власть над временем', 'перемотка', 'class move', 'titan', 'rage', 'shadow pursuit', 'living bastion', 'sky hunter', 'rune contour', 'power over time', 'rewind']
---

Every class has a combat move of its own. It takes no skill slot and is yours as soon as you have the class. You need combat mode (<kbd>R</kbd>) and a weapon that suits your class.

| Class | Move | How to use it | Cost | Recovery |
| --- | --- | --- | --- | --- |
| [Assassin](../classes/assassin) | Shadow Pursuit | Strike a locked target just beyond your reach | 30 energy | 2 s |
| [Warrior](../classes/warrior) | Titan's Awakening | Build 100 rage and press "Class move" | all rage | 75 s |
| [Tank](../classes/tank) | Living Bastion | Raise the shield just before a blow | same as a block | 6 s |
| [Archer](../classes/archer) | Sky Hunter | Lock a target, jump, press dodge in the air | 35 energy | 10 s |
| [Mage](../classes/mage) | Rune Contour | Hit three different places with the staff | none | 6 s |
| [Healer](../classes/healer) | Power over Time | Press "Class move" after a wound | 50 energy | 20 s |

The "Class move" key is <kbd>`</kbd> by default. Only the Warrior and the Healer need it. <kbd>V</kbd> locks a target.

The numbers on this page are the defaults. A server owner can change some of them or turn any move off.

## The move indicator

In combat mode the picture of your move sits below the crosshair.

- **Dark, with seconds:** the move is recovering.
- **A green frame and the word "Ready":** you can use it.
- **A red frame:** you lack energy.

For the Warrior the picture fills up with rage, for the Mage it shows how many runes already lie on the ground.

Move, resize or hide the indicator in the HUD layout: every System window has a HUD button.

## Assassin: Shadow Pursuit

![An Assassin closes in on a locked monster and leaves a shadow figure behind](../../../assets/art/move-assassin.webp)

Lock a target and strike while it is no more than 5 blocks beyond your reach. You end up right next to it and facing it, and the blow lands.

- The move keeps up with a moving target. At a huge boss you stop at the edge of its body.
- The way to the target must be free. If the move does not work, the game tells you why.
- You are not protected on the way and hit nobody else.
- When the locked target dies, the lock moves to the next enemy within 12 blocks.
- By default the move does not work on other players.

## Warrior: Titan's Awakening

![A huge fiery titan stands behind a Warrior and repeats the blow](../../../assets/art/move-warrior.webp)

Every blow of the series that lands gives 10 rage, a damaging skill gives 5. At 100 press "Class move" and a titan stands behind you for 10 seconds.

- The titan repeats the blows of your series 3 blocks farther, each for 42% of your weapon's damage.
- It repeats skills and the super attack only for show.
- After 8 seconds without a hit the rage starts to fade.
- You need a Warrior's weapon. War hammers belong to the Tank and do not raise the titan.
- Training dummies give no rage.

## Tank: Living Bastion

![A Tank stands behind a stone fortress wall with two towers](../../../assets/art/move-tank.webp)

Raise your shield no more than 0.5 seconds before a blow from the front. A stone fortress wall rises in front of you and closes a place 6 blocks wide and 4.5 deep behind your back for 2.5 seconds.

- Enemies next to the walls are thrown back and stunned for 1.5 seconds, bosses for half as long. The same happens to anyone who runs into the walls later, once per bastion.
- Enemies cannot walk into the cover. Arrows and long blows still pass.
- Up to three allies in the cover take 18% less damage from the front.
- Stay within 2 blocks and keep holding a shield, or the cover is gone.
- It does not add up with Defensive Dome: only the stronger protection counts.

## Archer: Sky Hunter

![An Archer hangs in the air on wings of light and draws the bow](../../../assets/art/move-archer.webp)

Lock a target, jump and press dodge (<kbd>C</kbd>) in the air. The movement keys choose the direction. Hold attack to shoot up to three arrows.

- The arrows are aimed ahead of the locked target and bend after it a little. Walls stop them.
- Each arrow deals 65% of a plain shot and is used up as usual.
- The move does not protect you and gives no combo points.
- Under a low ceiling the leap is lower, and in a tight place it does not work at all.

## Mage: Rune Contour

![Three runes under monsters have joined into a glowing triangle](../../../assets/art/move-mage.webp)

Every staff hit leaves a rune on the ground for 4 seconds. Then there are two ways:

- **Triangle.** Three runes in different places, no more than 8 blocks from each other, close up and strike up to four enemies inside. They share half of the last hit's damage.
- **Seal.** Three hits in a row on one enemy make the third 12% stronger.

After a triangle or a seal the runes rest for 6 seconds.

## Healer: Power over Time

![A Healer with golden wings is back at an earlier place next to a glowing dial](../../../assets/art/move-healer.webp)

Aim at a wounded ally within 15 blocks and press "Class move".

- It gives back 70% of the health lost in the last 3 seconds, up to 35% of the maximum.
- The wounded hunter returns to where they stood 3 seconds ago if the place and the way to it are safe. Then the move also removes one harmful effect and halves damage for a second.
- If the place is dangerous, the move only heals.
- Alone, the move works on you. In a group, hold sneak to use it on yourself.

**An ally is moved only if they agree.** They turn on "Let a Healer bring me back to where I stood" in the mod settings. It is off by default, and then the move just heals them.

## Settings

- **For yourself:** in the mod settings you can choose how the pursuit range is shown and turn off the shadow figures of fighters.
- **On the server:** see the sections `assassin`, `warrior`, `tank`, `archer`, `mage` and `healer` on the [Server settings](../help/server-settings) page.
