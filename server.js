import express from "express";
import bodyParser from "body-parser";
import axios from "axios";

const app = express();
const port = 3000;
const API_URL = "https://api.adviceslip.com";

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(express.json());

app.get("/", async (req, res) => {
  try {
    res.render("index.ejs", {
      id: 0,
      advice: "Click below to get a random advice",
    });
  } catch (error) {
    res.status(404).json({ message: "Couldn't load the page" });
  }
});

app.get("/advice", async (req, res) => {
  try {
    const response = await axios.get(`${API_URL}/advice`);
    console.log(response.data.slip);

    res.render("index.ejs", {
      id: response.data.slip.id,
      advice: response.data.slip.advice,
    });
  } catch (error) {
    res.status(404).json({ message: "Couldn't load the advice" });
  }
});

app.listen(port, () => {
  console.log(`Listening to the port ${port}`);
});
