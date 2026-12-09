# Ecosystem Simulation (JavaScript + p5.js)

A grid-based ecosystem simulation built with **JavaScript** and the **p5.js** library. A 20×20 world is populated by different characters that live, move, eat and reproduce according to their own rules.

## Characters
- **Grass**: grows and spreads
- **Grass eaters**: eat grass, move around and multiply
- **Predators**: hunt the grass eaters
- **Destroyer** and **Thunder**: special events that change the world

Each character is implemented as its own class in a separate file (`grass.js`, `grassEater.js`, `predator.js`, `destroyer.js`, `thunder.js`) and the world is drawn in `script.js`.

## Controls
Use the buttons on the page to add more grass, grass eaters or predators while the simulation is running.

## Run it
Open `index.html` in a browser (an internet connection is needed to load p5.js from a CDN).

## Project info
Built in November 2023 as part of the TUMO programming course (Programming 2). Object-oriented programming with classes, arrays and a 2D matrix.

Author: Hrant Safaryan
