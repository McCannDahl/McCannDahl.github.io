# Math Treasure Hunt

A simple HTML/JavaScript treasure hunt game for young kids (ages ~4–6).

Each of the 20 clues shows a picture of where to look next, asks the
child to enter a password (written on a sticky note hidden at that
spot), and to answer two single-digit addition/subtraction problems.
Get all three right and the next clue appears.

## How to run

Just open `index.html` in any modern browser — no build step or server
required. (Some browsers won't load local images via `file://`; if your
pictures don't appear, run a tiny static server, e.g.
`python -m http.server` from this folder, then open
<http://localhost:8000>.)

## How to customize

Open `game.js` and edit the `CLUES` array:

- `image` — path to the picture for that clue (drop files into `images/`).
- `password` — what the child types after finding the sticky note (case-insensitive).
- `math` — two `{ question, answer }` pairs. Keep them single-digit add/subtract.

Add or remove clues freely — the game uses `CLUES.length` for progress.

## Default passwords

For convenience the clues come pre-loaded with these passwords so you
can print sticky notes right away. Each word matches the photo:

1. HORSE (dollhouse horse castle)
2. BLOKS (Mega Bloks bag)
3. TREE (mini Christmas trees)
4. TOILET (bathroom basket with toilet paper)
5. BUNNY (laundry basket with stuffed bunny)
6. SNACKS (fruit snacks box in pantry)
7. BUCKET (orange bucket with glove)
8. PAPER (paper towels under the sink)
9. POTS (pots and pans cabinet)
10. PLANTS (succulents on windowsill)
11. CASTLE (toy castle on shelf)
12. STROLLER (toy stroller in garage)
13. UNICORN (unicorn art)
14. DOLL (dollhouse bathroom)
15. TOYS (toy bin)
16. LION (Lion King II book)
17. FISH (fish pillow in crib)
18. PENS (wall organizer with pens)
19. FOOSBALL (foosball table)
20. BABY (baby bassinet)
