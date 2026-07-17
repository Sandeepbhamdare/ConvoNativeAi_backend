const sequelize = require("../config/database");
const { DataTypes } = require("sequelize");

// user schema
const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: {
        msg: "Username already exists. Please choose a different one.",
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },

    phone: {
    type: DataTypes.STRING,
    allowNull: true,
    unique: {
      msg: "Phone number already in use."
    },
    validate:{
      is:{
        args: /^\+[1-9]\d{1,14}$/,
        msg: "Phone number must include country code"
      }
    }
  },

    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "users",
    timestamps: true,
  }
);

const Conversation = sequelize.define("Conversation", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue:'New Conversation'
  },
  archived:{
    type:DataTypes.BOOLEAN,
    allowNull:false,
    defaultValue:false,
  }
},{
  tableName:'conversations',
  timestamps:true
});

const Message= sequelize.define('Message',{
  id:{
    type:DataTypes.UUID,
    defaultValue:DataTypes.UUIDV4,
    primaryKey:true,
  },
  content:{
    type:DataTypes.TEXT,
    allowNull:false
  },
  role:{
    type:DataTypes.ENUM('user','assistant'),
    allowNull:false
  },
},{
  tableName:'Messages',
  timestamps:true
})

User.hasMany(Conversation,{foreignKey:'userId'})
Conversation.belongsTo(User,{foreignKey:'userId'})

Conversation.hasMany(Message,{foreignKey:'chatId'})
Message.belongsTo(Conversation,{foreignKey:'chatId'})

User.hasMany(Message,{foreignKey:'userId'})
Message.belongsTo(User,{foreignKey:'userId'})

module.exports = { sequelize,User,Conversation,Message  };
