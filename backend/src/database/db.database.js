import mongoose from "mongoose";

export const dbConnect = async () => {
  try {
    const connect = await mongoose.connect(process.env.MONGO_URI);

    console.log("Datbase connected successfully");
  } catch (error) {
    console.log("Error occured while connevted in db.datavase.js,error");
    return "issue occured"
  }
};
