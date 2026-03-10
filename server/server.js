require("dotenv").config()

const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const authRoutes = require("./routes/auth")
const setlistRoutes = require("./routes/setlists")
const musicRoutes = require("./routes/music")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://localhost:27017/setlist")

app.use("/api/auth", authRoutes)
app.use("/api/setlists", setlistRoutes)
app.use("/api/music", musicRoutes)

app.listen(5000, () =>
  console.log("Server running on port 5000")
)