const router = require('express').Router();
const c = require('../controllers/gameController');

router.post('/games', c.startGame);
router.post('/games/:id/guesses', c.makeGuess);
router.post('/games/:id/hint', c.useHint);
router.get('/history', c.getHistory);
router.delete('/history', c.clearHistory);

module.exports = router;