import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { messages } from "../constants/Message.js";
const SidebarChat = ({ sidebarchatData }) => {
  const receiverChatId = sidebarchatData.id;
  const senderId = 1;

  return (
    <div className="flex flex-col items-center justify-center w-90">
      <h2 className="text-yellow-500">open chat</h2>

      <p className="pt-10">{sidebarchatData.name}</p>
      {/* <div className="bg-green-300 mx-30 rounded-2xl px-2 h-auto mr-60 w-[400px] ">
        <p className="text-left"></p>
        {messages.some((obj) => obj.receiverId === receiverChatId) ? (
          <p className="text-left">{messages["receiverId"].text ||"hi"}</p>
        ) : (
          <p className="text-right">{messages["senderId"].text ||'hello'}</p>
        )}
      </div> */}

      <div className="bg-green-300 mx-30 rounded-2xl px-2 h-64 overflow-auto  mr-60 w-[400px] ">
        {messages
          .filter(
            (msg) =>
              (msg.senderId === senderId &&
                msg.receiverId === receiverChatId) ||
              (msg.senderId === receiverChatId && msg.receiverId === senderId)
          )
          .map((msg, index) => (
            <div key={index}>
            
              <p
                className={
                  msg.senderId === senderId ? "text-right" : "text-left"
                }
              >
                
                {msg.text}
              </p>
            </div>
          ))}
        <form className=" flex w-full items-center justify-between border rounded-full ">
          <input type="text" className="py-2 w-full"  placeholder="type a message" />
        <button className="bg-blue-400 text-white border py-2 px-2 rounded-full">send</button>
        </form>
      </div>
    </div>
  );
};

export default SidebarChat;
