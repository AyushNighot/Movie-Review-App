const express = require('express')
const pool = require('../utils/db')
const result = require('../utils/result')

const router = express.Router()


router.get('/', (req, res) => {
  const sql = `SELECT * FROM movies`
  pool.query(sql, (error, data) => {
    if (error) {
      res.send(result.createResult(error, null));
      return;
    }
    res.send(result.createResult(null, data));
  })
})

router.get('/:id', (req, res) => {
  const { id } = req.params // Get ID from URL parameter
  const sql = `SELECT * FROM movies WHERE id = ?`
  console.log(`Executing SQL: ${sql} with value: ${id}`);

  pool.query(sql, [id], (error, data) => {
    if (error) {
      res.send(result.createResult(error, null));
      return;
    }
    if (data.length > 0) {
      res.send(result.createResult(null, data));
    } else {
      res.send(result.createErrorResult('Movie not found')); // Assuming you fixed the result helper function
    }
  })
})


router.post('/', (req, res) => {
  const { id,title,release } = req.body // Get data from request body
  const sql = `INSERT INTO movies(id, title, \`release\`) VALUES(?,?,?)`
  pool.query(
    sql,
    [id,title,release],
    (error, data) => {
      res.send(result.createResult(error, data))
    }
  )
})

module.exports = router
