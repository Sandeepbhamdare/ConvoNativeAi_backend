const express= require('express');
const authenticate=require('../middleware/Auth');
const { createChat, updateChat, deleteChat, getSingleChat, getChartList, toggleArchiveChat } = require('../controllers/chatController');
const auth = require('../middleware/Auth');

const router=express.Router()

router.use(authenticate);
router.get('/', getChartList);
router.post('/',createChat);
router.get('/:id',getSingleChat)
router.put('/:id',updateChat);
router.delete('/:id',deleteChat);
router.post('/archive',auth,toggleArchiveChat);

module.exports=router;