const http= require('http');
const {Server}=require('socket.io');

require('dotenv').config();

const {app,sequelize}=require('./app');

const server=http.createServer(app);

const io=new Server(server,{
    cors:{
        origin:'*',
    }
});

require('./sockets/chat.socket')(io);

const PORT=process.env.PORT || 3000;

const startServer = async ()=>{
    try {
        await sequelize.authenticate();
        console.log('Database connection established successfully.');

        await sequelize.sync({alter:true});
        // await sequelize.authenticate();
        console.log('Database synced successfully.');

        server.listen(PORT,()=>{
            console.log(`Server is running on port ${PORT}`);
        });
        
    } catch (error) {
        console.error('Unable to start server :',error);
        process.exit(1);
    }
};

startServer();
