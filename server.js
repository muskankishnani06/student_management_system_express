import express from "express";
import HttpError from "./middleware/HttpError.js";
import connectDB from "./config/connectDb.js";
import studentRoutes from "./routes/student.route.js";

const app = express();

app.use(express.json());



app.get("/student", studentRoutes);

app.get("/", (req, res) => {
  res.json("Hello from server");
});

app.use((req, res, next) => {
  next(new HttpError("requested rout is not found", 404));
});

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  res.status(error.statuscode || 500).json({
    message: error.message || "Internal Server Error",
  });
});
const port = 5000;

async function startServer() {
  try {
    const connect = await connectDB();

    if (!connect) {
      throw new Error("failed to connect Db");
    }

    app.listen(port, (err) => {
      if (err) {
        return console.log(err);
      }

      console.log(`server is running on port ${port}`);
    });
  } catch (error) {}
}
startServer();
