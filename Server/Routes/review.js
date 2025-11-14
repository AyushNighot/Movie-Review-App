const express = require('express')
const pool = require('../utils/db')
const result = require('../utils/result')

const router = express.Router()

router.post('/submit', (req, res) => {
    const { id,movie_id, user_id, rating, review,modified } = req.body;

    const sql = `INSERT INTO reviews(id,movie_id, user_id, rating, review ,modified) VALUES(?, ?, ?, ?)`;
    pool.query(
        sql,
        [id,movie_id, user_id, rating, review,modified],
        (error, data) => {
            res.send(result.createResult(error, data));
        }
    );
});


module.exports = router
