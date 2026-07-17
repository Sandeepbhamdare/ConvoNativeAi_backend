const express = require("express");
const cors = require("cors");
require("dotenv").config();

const  {sequelize}  = require("./models/index");

//import routes
const authRoute= require('./routes/auth');
const chatsRoute=require('./routes/chats');
const msgRoute=require('./routes/messages');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth',authRoute)
app.use('/api/chats',chatsRoute)
app.use('/api/message',msgRoute)

// check version
app.get('/',(req,res)=>{
   res.json({
    Service:'Convo Native AI Api',
    status:'running',
    version:'1.0.0'
   })
})

// const PORT = process.env.PORT || 3000;

// const startServer = async () => {
//   try {
//     await sequelize.authenticate();
//     console.log("Database connection established successfully.");

//     await sequelize.sync({ alter: true });
//     console.log("Database synced successfully.");

//     app.listen(PORT, () => {
//       // console.log("Server is running on port", PORT);
//       console.log(`Server is running on port ${PORT}`);
//     });
//   } catch (error) {
//     console.error("Unable to start server:", error);
//     process.exit(1);
//   }
// };

// startServer();

module.exports={app,sequelize};