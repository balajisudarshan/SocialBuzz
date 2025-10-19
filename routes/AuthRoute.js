const express = require('express')
const router = express().router
const {registerUser,loginUser,logout} = require('../controller/Auth')
router.post('/register',registerUser)
router.post('/login',loginUser)
router.post('/logout',logout)
module.exports = router