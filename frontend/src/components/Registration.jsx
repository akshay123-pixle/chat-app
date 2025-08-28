import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
const Registration = () => {
  const navigate=useNavigate()
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPasswprd] = useState("");
  const handleRegistration = async (e) => {
    e.preventDefault();
    try {
      const userData = { name: name, email: email, password: password };
      console.log(userData);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="">
      <form
        onSubmit={handleRegistration}
        className="flex flex-col gap-10
       items-center justify-center bg-gray-100 mt-16 mx-44 border rounded-4xl border-blue-50 outline-none p-10"
      >
        <input
          value={name}
          required
          onChange={(e) => setName(e.target.value)}
          className="border w-full rounded-full p-2 outline-none"
          type="text"
          placeholder="Enter the name"
        />
        <input
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
          type="text"
          className="border w-full rounded-full p-2 outline-none"
          placeholder="Enter the email"
        />
        <input
          value={password}
          required
          onChange={(e) => setPasswprd(e.target.value)}
          type="number"
          className="border w-full rounded-full p-2 outline-none"
          placeholder="Enter the password"
        />

        <button
          type="submit"
          className="border px-8 py-2 rounded-full bg-gray-300 text-white hover:text-black"
        >
          Register
        </button>
        <button onClick={()=>navigate('/login')}  className="border px-8 py-2 rounded-full bg-gray-400 text-white hover:text-black">
          Login?
        </button>
      </form>
    </div>
  );
};

export default Registration;
