const express= require('express');
const { sendMessage } = require('../controllers/messageController');
const authenticate =require('../middleware/Auth')
const router=express.Router();

router.use(authenticate);

router.post('/send',sendMessage);

module.exports=router;