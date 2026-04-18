import mongoose from "mongoose";

const connectDB = async () => {
  try {
    if (mongoose.connection.readyState === 1) {
      return;
    } else {
      await mongoose.connect(process.env.MONGO_URI);
      console.log(`Connection success1, info: ${mongoose.connection.host}`);
    }
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};
export default connectDB;
