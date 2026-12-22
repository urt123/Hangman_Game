# Hangman Word Guessing Game

A complete web-based Hangman game with three difficulty levels, a hint system, a result card with confetti, and a combined scoreboard stored in MySQL.
Software Development  Project

## Tech Stack

| Part | Technology |

| Frontend | HTML5, CSS3, JavaScript, Bootstrap 5 |
| Backend | Node.js, Express.js |
| Database | MySQL  |

## Features

- Three difficulty levels: **Easy**, **Medium** and **Hard**, with 500+ English words in total
- A category hint is always shown above the word (for example "Animal Name")
- **Hint button** shows one extra clue per word for **-5 points**. It never reveals a letter
- The hangman is drawn part by part. The **3rd wrong guess** ends the game and shows the correct word
- Correct guesses never add a wrong guess, and repeating a letter is ignored
- On-screen **QWERTY keyboard**, plus support for the computer keyboard
- Separate **result card** on a win (with confetti) and on Game Over, showing points, word and stats
- **Combined scoreboard** of all players, ranked by score, with your own games highlighted
- **Clear History** button with a confirmation box
- Toast notifications, animated welcome screen, rules screen
- Responsive layout for desktop and mobile
- The secret word stays on the server and is sent to the browser only after the game ends

## Game Flow

1. **Welcome** screen: press *Get Started*
2. **Rules** screen: read the rules, press *Next*
3. **Setup** screen: enter your name and choose a level
4. **Game** screen: guess letters
5. **Result card**: win or game over, then *Play Again* or *Scoreboard*
6. **Scoreboard**: all players' games, with *Start New Game*, *Home* and *Clear History*

## Scoring

| Event | Points |
|---|---|
| Each correct letter | +10 |
| Using the hint (once per word) | -5 |
| Winning bonus | 20 for every chance you still have |
| Losing | The points from correct letters minus hint cost, never below 0 |

You need at least 5 points to use the hint, so guess one correct letter first.

## Folder Structure

```
hangman-game/
├── backend/
│   ├── src/
│   │   ├── config/db.js              # MySQL connection pool
│   │   ├── data/words.js             # word bank and random picker
│   │   ├── game/gameLogic.js         # game rules and scoring
│   │   ├── game/gameStore.js         # running games kept in memory
│   │   ├── models/resultModel.js     # SQL queries
│   │   ├── controllers/gameController.js
│   │   ├── routes/gameRoutes.js
│   │   ├── middleware/errorHandler.js
│   │   ├── app.js                    # Express setup
│   │   └── server.js                 # starts the server
│   ├── tests/gameLogic.test.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── index.html
│   ├── css/style.css
│   └── js/
│       ├── api.js                    # talks to the server
│       ├── ui.js                     # updates the screen
│       └── main.js                   # buttons and events
├── database/schema.sql
├── .gitignore
└── README.md
```

## Notes

- `allowPublicKeyRetrieval: true` in `db.js` is for a local MySQL server only. Use TLS on a real server.
- Games in progress live in server memory, so restarting the server ends them. Saved history stays in MySQL.
- The **Clear History** button has no login, so anyone who opens the game can delete the scoreboard. Add an admin check before putting the game online.
- Never upload your `.env` file. The included `.gitignore` already excludes it.
