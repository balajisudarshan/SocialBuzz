const express = require('express')
const app = express()
const connectDb = require('./db/db')
const AuthRoute = require('./routes/AuthRoute')
const cookieParser = require('cookie-parser')
const ProfileRoute = require('./routes/ProfileRoute')


require('dotenv').config()
app.use(express.json())  
app.use(cookieParser())

connectDb().then(()=>{
    app.listen(process.env.PORT,()=>{
        console.log(`Server is running on port ${process.env.PORT}`)
    })
})

app.use('/api/auth',AuthRoute)
app.use('/me/profile',ProfileRoute)
