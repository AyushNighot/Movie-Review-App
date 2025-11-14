
const express = require('express')
const cors = require('cors')


//user defined modules
const userRouter = require('./Routes/user.js')
const movieRouter = require('./Routes/movie.js')
const reviewRouter = require('./Routes/review.js')

//creating the express object
const app = express()

//add the middlewares
app.use(cors())
app.use(express.json())


app.use('/user', userRouter)
app.use('/movies',movieRouter)
app.use('/review',reviewRouter)



//starting the server at port 4000
app.listen(4000, 'localhost', () => {
  console.log('server started at port 4000')
})







