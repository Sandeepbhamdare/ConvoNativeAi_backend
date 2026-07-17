const { Conversation, Message } = require("../models");

const getSingleChat = async (req, res) => {
  try {
    const chats = await Conversation.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id,
      },
      include: [
        {
          model: Message,
          separate: true,
          order: [["createdAt", "ASC"]],
        },
      ],
    });
    if (!chats) {
      return res.status(404).json({ error: "Chat not found!" });
    }

    res.json({ message: "single chate fatch successfully", chat: chats });
  } catch (error) {
    res.status(500).json({ error: error.message || "Something went wrong!" });
  }
};

const getChartList = async (req, res) => {
  try {
    const chats = await Conversation.findAll({
      where: { userId: req.user.id },
      include: [
        {
          model: Message,
          attributes: ["content"],
          // order: [["createdAt", "ASC"]],
          order: [["createdAt", "DESC"]],
          limit: 1,
          separate: true,
        },
      ],
      order: [["updatedAt", "DESC"]],
    });
    if (!chats) {
      return res.status(404).json({ error: "Chat not found!" });
    }
    res.json({ message: "Chat list fetched successfully!", chats });
  } catch (error) {
    res.status(500).json({ error: error.message || "Something went wrong!" });
  }
};

const createChat = async (req, res) => {
  try {
    const userId = req?.user?.id;
    if (!userId) {
      return res.status(401).json({ error: "Invalid token." });
    }
    const chats = await Conversation.create({
      title: "New Chat",
      userId: userId,
    });
    return res.json({ message: "Success", chat: chats });
  } catch (error) {
    res.status(500).json({ error: error.message || "Something went wrong!" });
  }
};

const updateChat = async (req, res) => {
  try {
    const { title } = req.body;
    const chats = await Conversation.findOne({
      where: {
        id: req?.params?.id,
        userId: req.user.id,
      },
    });
    if (!chats) {
      return res.status(404).json({ error: "Chat not found!" });
    }
    chats.title = title;
    await chats.save();
    res.json({ message: "Chat updated successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message || "Something went wrong!" });
  }
};

const deleteChat = async (req, res) => {
  try {
    const chats = await Conversation.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id,
      },
    });
    if (!chats) {
      return res.status(404).json({ error: "Chat not found!" });
    }
    await chats.destroy();
    res.json({ message: "Chat deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message || "Something went wrong!" });
  }
};

const toggleArchiveChat = async (req, res) => {
  try {
    const userId = req?.user?.id;
    const { chatId, archive } = req.body;

    if (!userId) {
      return res.status(401).json({ error: "Invalid token." });
    }
    if (!chatId || typeof archive !== "boolean") {
      return res
        .status(400)
        .json({ error: "Invalid chatId or archive(boolean)" });
    }
    const chat = await Conversation.findOne({
      where: { id: chatId, userId },
    });

    if (!chat) {
      return res.status(404).json({ error: "Chat not found." });
    }
    chat.archived = archive;
    await chat.save();

    return res.json({
      msg: archive
        ? "Chat archived successfully"
        : "Chat unarchived successfully",
      chat,
    });
  } catch (error) {
    res.status(500).json({ error: error.message || "Something went wrong!" });
  }
};

module.exports = {
  createChat,
  updateChat,
  deleteChat,
  getSingleChat,
  getChartList,
  toggleArchiveChat
};
