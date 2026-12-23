# Chowkablock

**A busy junction with no lanes. A timer runs one set of lights, an AI runs the other. Same traffic, same second.**

![Two copies of a junction full of motorbikes, rickshaws, minibuses and cars. The queue on the timer's side is longer.](demo.gif)

*Chowk* is the Urdu word for a junction like this one. The model is inspired by Karachi, where motorbikes, rickshaws, painted minibuses, pickups and trucks share the full width of the road and fit together with a few centimetres to spare. It takes a lot of skill to drive like that. The drivers aren't the problem here. The question is who should run the lights.

[Open it](https://ayazai.github.io/chowkablock/). It runs in your browser: no server, no API key.

- **Practice** slides the AI back to its first shift, when it had no idea what a road was.
- **Let the cricket crowd out** sends 45 people, mostly on motorbikes, down one road.
- **See what the AI sees** swaps the traffic for the only thing the AI gets: how full each stretch of road is.
- Set *Lights run by* to **You** and take over. Tap a road, or use the arrow keys.

## How good is it?

Seconds lost per driver, averaged over 40 stretches of 15 minutes that the AI never practised on. Lower is better.

| | Calm | Busy | Rush | Longest wait (busy) |
|---|---|---|---|---|
| Timer, 45 s per road | 58.5 | 60.9 | 69.8 | 156 s |
| Timer, 15 s per road | 25.5 | 30.2 | 45.4 | 107 s |
| Timer, 10 s per road | 20.7 | 28.2 | 51.2 | 116 s |
| AI, no practice | 268 | 305 | 327 | |
| AI, 1 hour | 120.6 | 102.2 | 97.0 | 427 s |
| AI, 3 hours | 16.5 | 20.0 | 31.1 | 138 s |
| AI, 30 hours | 12.6 | 16.1 | 23.7 | 132 s |
| **AI, 300 hours** | **10.9** | **14.7** | **20.6** | **95 s** |
| Rule: empty one queue, then go to the fullest road | 10.9 | 14.7 | 20.0 | 120 s |

Look at the last row. The AI beat the 15-second timer in all 120 stretches, but a rule you could write on a matchbox does just as well on average. The AI more or less rediscovered it from scratch. What it adds is fairness: its unluckiest driver waits about 20 seconds less. You can put the two side by side on the page.

## How it works

**The drivers** ([`src/traffic.js`](src/traffic.js)). Nobody is given a lane. Each driver keeps looking for the spot across the road with the most room ahead, and drifts towards it if nobody is alongside. Left-turners lean left, right-turners lean right. Motorbikes are narrow and can shuffle sideways, so they end up at the front of every queue without being told to. In the middle, whoever reaches a crossing point first goes first.

**The lights.** One road goes at a time, the way a constable would wave it through. A green lasts at least 4 seconds, and each change costs 2 seconds of yellow plus 1.5 to 6 seconds of red while the middle clears. The rules are the same for the timer, the AI and you.

**The AI** ([`src/brain.js`](src/brain.js)). A small neural network, 9,221 numbers in all. Once a second it gets the coverage of each 10-metre slab of road, how much of that is standing still, the longest wait so far, the queue beyond the last slab, and which light is on. It answers with four guesses: how much time everyone will lose if this road goes next. The lowest wins. It isn't told what kind of vehicles they are or where they want to go.

It learned by running the junction and seeing what happened (deep Q-learning), for 300 simulated hours. That takes about 20 minutes on four processor cores.

## Read this before quoting it

- This is a simulation. The drivers are a few rules I wrote, not measurements of real people, and nothing here has been near a real road. Don't run a junction with it.
- The vehicle mix, sizes and speeds are my estimates for a Karachi-style street, not survey data.
- There are no pedestrians crossing, no vehicles stopping to pick people up, and the roads out are never blocked. Real junctions have all three.
- The timers have no idea how much traffic there is. A timer retuned through the day would do better.
- Bodies sometimes overlap a little. At a typical moment in the test, 0.25 pairs were more than 30 cm into each other.
- In the last shot of the video, "You" is a simple script.

## Run it yourself

```
npm install
npm test                          # fair traffic, no red-light running, no peeking
npm run build                     # chowkablock.js and dist/chowkablock.html
node tools/measure.js 40          # the table above, about 15 minutes
node tools/train.js 300 2 run     # train from nothing
node tools/pack.js run 0 1 3 10 30 100 300
```

## Earlier work

- [Which road gets the green?](https://github.com/Celestiq/max-pressure-traffic) is the closest thing I found: a browser simulation of lane-free Indian traffic, run by the Max-Pressure rule and paired with a study of what cameras can measure. It also covers blocked exits, which this doesn't. Read it if you want the serious version.
- [DhakaSim](https://github.com/AhmedRumi/DhakaSim) is a research simulator of lane-free traffic in Dhaka, built on data collected there.
- [Smart Traffic RL 3D Simulator](https://github.com/Sharma-Vansh/Smart-Traffic-RL-3D-Simulator) also teaches a signal with Q-learning, at an Indian junction in 3D.

## Credits

3D drawing by [three.js](https://threejs.org) (MIT). Typefaces: [Rakkas](font/rakkas-OFL.txt) and [Hind](font/hind-OFL.txt), both SIL Open Font License. The truck art is drawn by a formula and is a poor cousin of the real thing. Code is MIT.
