const dotenv = require("dotenv")
dotenv.config()
const express = require("express")
const app = express()
const cors = require("cors")
const connectDB = require("./db/db")
const cookieParser = require("cookie-parser")

const userRoutes = require("./routes/user.routes")
const captainRoutes = require("../Backend/routes/captain.routes")

connectDB();

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended : true}))
app.use(cookieParser());


app.use("/users",userRoutes)
app.use("/captains",captainRoutes)

module.exports = app;