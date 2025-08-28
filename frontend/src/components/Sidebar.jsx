import React, { useState } from "react";
import SidebarChat from "./SidebarChat";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  const [sidebarchatData, setSidebarchatData] = useState(null);
  const sideBarList = [
    { id: 1, name: "Akshay" },
    { id: 2, name: "Priya" },
    { id: 3, name: "Rohan" },
    { id: 4, name: "Sneha" },
    { id: 5, name: "Vikram" },
    { id: 6, name: "Ananya" },
    { id: 7, name: "Karan" },
    { id: 8, name: "Meera" },
    { id: 9, name: "Arjun" },
    { id: 10, name: "Neha" },
  ];
// message={id:messageID,senderId:1,receiverId:4,text:"Hi Akshay"}
  return (
    <div className="grid grid-cols-2 items-center justify-center gap-10">
      <div className="flex flex-col items-start justify-center gap-10">
        <h1>ChattiFy</h1>
        <div className="flex flex-col gap-5 ">
          {sideBarList.map((n, i) => (
            <p
              onClick={() => setSidebarchatData(n)}
              className="bg-gray-100 w-40 rounded-xl border hover:border-blue-300 hover:bg-gray-200 hover:cursor-pointer"
              key={i}
            >

              {n.name} <span className="bg-green-400">online</span>
            </p>
          ))}
        </div>
      </div>

      <div>
        {sidebarchatData ? (
          <SidebarChat sidebarchatData={sidebarchatData} />
        ) : (
          ""
        )}
      </div>
    </div>
  );
};

export default Sidebar;
