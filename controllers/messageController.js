const { Conversation, Message } = require("../models")

//for testing 
const generateAIResponse=async(userMessage)=>{
    const delay=Math.floor(Math.random()*3000)+2000;
    await new Promise(resolve=> setTimeout(resolve,delay));
    const responses=[
        "I understand your question. Here's what I think about that...",
    "That's an interesting point. Based on my knowledge...",
    "I can help you with that. Let me explain...",
    "Great question! Here's my response...",
    "I've analyzed your query and here's what I found..."
    ]

    const randomResponse=responses[Math.floor(Math.random()*responses.length)];
    return`${randomResponse} You said ${userMessage}`
}

const sendMessage=async(req,res)=>{
  try {
    const {chatId,content}=req.body
    const chats= await Conversation.findOne({
        where:{
            id:chatId,
            userId:req.user.id
        }
    });
    if(!chats){
        return res.status(404).json({error:'Chat not found!'})
    }
    const userMessage= await Message.create({
        content,
        role:'user',
        chatId,
        userId:req.user.id
    })
 
    // res.json({
    //     message:'Sent to server successfully.',
    //    userMessage
    // })

    const AiContent= await generateAIResponse(content)
    const AiMessage=await Message.create({
         content:AiContent ,
         role:'assistant',
         chatId,
         userId:req.user.id
    });
   chats.changed('updatedAt',true);
   await chats.save()
   res.json({
        message:'ai replay successfully.',
        replay:AiMessage
    })
  } catch (error) {
     console.log(error)
     res.status(500).json({error:error.message||'Internal server error'})
  }
}
module.exports= {sendMessage};