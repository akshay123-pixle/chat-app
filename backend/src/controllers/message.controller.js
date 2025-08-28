import mongoose from "mongoose";
import Message from "../models/message.model.js";
export const sendMessage = async (req, res) => {
  try {
    const senderId = req.user.id; // From token
    const { receiverId, text } = req.body;

    if (!receiverId || !text) {
      return res.status(400).json({
        message: "Please provide receiverId and text",
        success: false,
      });
    }

    const message = await Message.create({ senderId, receiverId, text });

    return res.status(200).json({
      message: "Message sent successfully",
      success: true,
      message,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Error in sendMessage",
      success: false,
    });
  }
};

export const getMessage = async (req, res) => {
  try {
    const senderId = req.user.id; // From access token
    const { id } = req.params; // receiverId

    if (!id) {
      return res.status(400).json({
        message: "Please provide receiverId",
        success: false,
      });
    }

    const senderObjectId = new mongoose.Types.ObjectId(senderId);
    const receiverObjectId = new mongoose.Types.ObjectId(id);

    const messages = await Message.aggregate([
      {
        $match: {
          $or: [
            { senderId: senderObjectId, receiverId: receiverObjectId },
            { senderId: receiverObjectId, receiverId: senderObjectId },
          ],
        },
      },
      {
        $project: {
          text: 1,
          senderId: 1,
          receiverId: 1,
          createdAt: 1,
        },
      },
    ]);

    return res.status(200).json({
      message: "Messages fetched successfully",
      success: true,
      messages,
    });
  } catch (error) {
    console.log("Error fetching messages:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};
