const express = require('express')
const router = express.Router()
const {profile,changePassword} = require('../controller/Profile.controller')
const checkToken = require('../utils/CheckToken')
router.get('/', checkToken,profile)
router.patch('/changePassword',checkToken,changePassword)
module.exports = router