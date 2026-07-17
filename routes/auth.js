const express= require('express')
const { userRegistration, userLogin } = require('../controllers/authController')
const {getUserData, editProfile}=require('../controllers/userController');
const auth = require('../middleware/Auth')

const router= express.Router()

router.post('/register',userRegistration),
router.post('/login',userLogin)
router.get('/profile',auth,getUserData)
router.put('/edit_profile',auth,editProfile)

module.exports=router;