import express from "express";
import { PORT } from "./config/serverConfig";
import apiRouter from "./routes/api_routes";

const app = express();

const db = mysql.createConnection({
  /* Data Base connection parameters*/
});

app.use(express.json());
app.use("/api", apiRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.....`);
  db.connect((err) => {
    if (err) {
      console.log("BD couldnt connect");
      console.log(err);
      throw err;
    }
    console.log("DB connected");
    db.query("show tables", (err, result) => {
      if (err) {
        console.log(err);
        throw err;
      }

      console.log(result);
    });
  });
});
