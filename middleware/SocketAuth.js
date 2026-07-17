const auth = require("./Auth");

const socketAuth= (socket,next)=>{

    const req={
        header:(name)=>{
         if(name=='Authorization'){
            return socket?.handshake?.auth?.token
            ? `Bearer ${socket?.handshake?.auth?.token}`
            : socket?.handshake?.headers?.authorization;
         }
         return null;
        },
    };

    const res={
        status:(code)=>({
            json:(obj)=>{
                socket?.emit('error-message',obj.error||'Unauthorized');
                socket.disconnect();
            },
        }),
    };

    auth(req,res,(err)=>{
        if(err) return next(err);

        socket.user=req.user;
        next();
    })
}
module.exports=socketAuth;