const socketAuth = require("../middleware/SocketAuth");
const { Conversation, Message } = require("../models");
require("dotenv").config();

// const { InferenceClient } = require("@huggingface/inference");


const HF_TOKEN = process?.env?.HF_TOKEN;
const MODEL = "mistralai/Mistral-7B-Instruct-v0.2";
// const MODEL = "tiiuae/falcon-7b-instruct"; // free model

// const client = new InferenceClient(HF_TOKEN);

// const generateAIResponse = async (userMessage, chatId) => {
//   const messages = await Message.findAll({
//     where: { chatId },
//     order: [["createdAt", "ASC"]],
//     limit: 20,
//   });

//   const chatMessages = messages.map((m) => ({
//     role: m.role === "user" ? "user" : "assistant",
//     content: m.content,
//   }));

//   chatMessages.push({ role: "user", content: userMessage });

//   try {
//     const response = await client.chatCompletion({
//       model: MODEL,
//       messages: chatMessages,
//       max_tokens: 200,
//       temperature: 0.7,
//     });

//     console.log(response, "HF Response----------------");

//     const reply = response.choices?.[0]?.message?.content;
//     return reply || "AI could not generate a response.";
//   } catch (err) {
//     console.error("HF Inference error:", err);
//     return "AI could not generate a response.";
//   }
// };

// const generateAIResponse = async (userMessage, chatId) => {
//   const messages = await Message.findAll({
//     where: { chatId },
//     order: [["createdAt", "ASC"]],
//     limit: 20,
//   });

//   let history = "";
//   messages.forEach((m) => {
//     const speaker = m.role === "user" ? "User" : "Assistant";
//     history += `${speaker}: ${m.content}\n`;
//   });

//   const prompt = `${history}\nUser: ${userMessage}\nAssistant:`;
//   const aiResponse = await fetch(
//     `https://api-inference.huggingface.co/v1/models/${MODEL}`,
//     {
//       method: "POST",
//       headers: {
//         Authorization: `Bearer ${HF_TOKEN}`,
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         inputs: prompt,
//         parameters: {
//           max_new_tokens: 200,
//           temperature: 0.7,
//           return_full_text: false,
//         },
//       }),
//     }
//   );

//   console.log(aiResponse, "sdsdsdsdsdsd");
//   const data = await aiResponse.json();
//   // if(Array.isArray(data)) return data[0]?.generated_text || "AI could not generate a response.";
//   // if (data?.generated_text)return data.generated_text;

//   return "AI could not generate a response.";
// };

// async function generateAIResponse(userMessage, chatId) {
//   const messages = await Message.findAll({
//     where: { chatId },
//     order: [["createdAt", "ASC"]],
//     limit: 20,
//   });

//   const chatMessages = messages.map(m => ({
//     role: m.role === "user" ? "user" : "assistant",
//     content: m.content,
//   }));

//   // Add latest user message
//   chatMessages.push({ role: "user", content: userMessage });

//   try {
//     const res = await fetch("https://router.huggingface.co/v1/chat/completions", {
//       method: "POST",
//       headers: {
//         Authorization: `Bearer ${HF_TOKEN}`,
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         model: "mistralai/Mistral-7B-Instruct-v0.2:featherless-ai",
//         messages: chatMessages,
//         max_tokens: 200,
//         temperature: 0.7,
//       }),
//     });

//     if (!res.ok) {
//       const text = await res.text();
//       console.error("HF API error:", res.status, res.statusText, text);
//       return "AI could not generate a response.";
//     }

//     console.log(res,"sdds--------------------")
//     const data = await res.json();
//     const reply = data.choices?.[0]?.message?.content;
//     return reply || "AI could not generate a response.";
//   } catch (err) {
//     console.error("Fetch error:", err);
//     return "AI could not generate a response.";
//   }
// }

//   const generateAIResponse = async (userMessage, chatId) => {
//   const messages = await Message.findAll({
//     where: { chatId },
//     order: [["createdAt", "ASC"]],
//     limit: 20,
//   });

//   const chatMessages = messages.map((m) => ({
//     role: m.role === "user" ? "user" : "assistant",
//     content: m.content,
//   }));

//   chatMessages.push({ role: "user", content: userMessage });

//   try {
//     const response = await client.chatCompletion({
//       model: MODEL,
//       messages: chatMessages,
//       max_tokens: 200,
//       temperature: 0.7,
//     });

//     console.log(response, "HF Response----------------");

//     const reply = response.choices?.[0]?.message?.content;
//     return reply || "AI could not generate a response.";
//   } catch (err) {
//     console.error("HF Inference error:", err);
//     return "AI could not generate a response.";
//   }
// };

const query = async (data) => {
  const response = await fetch(
    "https://router.huggingface.co/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.HF_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  return response.json();
};


const generateAIResponse = async (userMessage, chatId) => {
  try {
    // Fetch last 20 messages
    const messagesFromDB = await Message.findAll({
      where: { chatId },
      order: [["createdAt", "ASC"]],
      limit: 20,
    });

    // Convert to chat completion format
    const messages = messagesFromDB.map((msg) => ({
      role: msg.role, // "user" | "assistant"
      content: msg.content,
    }));


    messages.push({
      role: "user",
      content: userMessage,
    });

    const response = await query({
      model: "mistralai/Mistral-7B-Instruct-v0.2:featherless-ai",
      messages,
      temperature: 0.7,
      max_tokens: 512,
    });
    console.log(response?.choices?.[0]?.message,"sdsdsdsdsdsdsd")
    return (
      response?.choices?.[0]?.message?.content ??
      "AI could not generate a response."
    );
  } catch (error) {
    console.error("AI Error:", error);
    return "AI could not generate a response.";
  }
};


module.exports = (io) => {
  io.use(socketAuth); // auth middleware

  io.on("connection", (socket) => {
    console.log("🔌 User connected:", socket.id, "User:", socket.user.id);

    socket.on("send-message", async (data) => {
      try {
        const { chatId, content } = data;
        const userId = socket?.user?.id;
        //find chat
        const chat = await Conversation.findOne({
          where: { id: chatId, userId },
        });

        if (!chat) {
          socket.emit("error-message", "Chat not found");
          return;
        }

        //save user message
        const userMessage = await Message.create({
          content,
          role: "user",
          chatId,
          userId,
        });

        //send user message immediately
        socket.emit("new-message", userMessage);

        //tell client AI is typing
        socket.emit("ai-typing", { chatId, userId: "AI" });

        //generate AI reply
        const aiContent = await generateAIResponse(content, chatId);

        const aiMessage = await Message.create({
          content: aiContent,
          role: "assistant",
          chatId,
          userId,
        });

        chat.changed("updatedAt", true);
        await chat.save();

        //send AI message
        socket.emit("new-message", aiMessage);
      } catch (err) {
        console.error(err);
        socket.emit("error-message", "Internal server error");
      }
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
};
