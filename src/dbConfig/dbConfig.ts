import mongoose from "mongoose";

export async function connect() {
  try {
    console.log("process.env.MONGO_URL", process.env.MONGO_URL);
    mongoose.connect(process.env.MONGO_URL!);
    const connection = mongoose.connection;
    connection.on("connected", () => {
      console.log("MongoDB connected succesfu;ly");
    });

    connection.on("error", (err) => {
      console.log(
        "MongoDb connection error. Please make sure MongoDB is running....",
        err
      );
      process.exit();
    });
  } catch (error) {
    console.log("Something went wrong!");
    console.log(error);
  }
}
