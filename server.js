const express = require("express")

const app = express()

const dotenv = require("dotenv")
dotenv.config()

app.get("/", (req, res) => {
  res.send("The server is running")
})

app.listen(3000, () => {
  console.log(`The secret is ${process.env.SECRET_PASSWORD}`)
  console.log("The app is listening on port 3000")
})
