import express, { type Application, type Request, type Response } from "express"
const app: Application = express();
import config from "./config/index.js";
import { pool } from "./db/index.js";
import { userRouter } from "./modules/users/user.route.js";
import { profileRoute } from "./modules/profile/profile.route.js";

app.use(express.json())
app.use(express.urlencoded())


app.get("/", (req: Request, res: Response) => {
    // res.send("this is my first express sever");
    // console.log(req)

    res.status(200).json({
        "success": true,
        "Massage": "this is root route ",
        "author": "softilo"
    })

})

app.use("/api/v1/users", userRouter)
app.use("/api/v1/profiles", profileRoute)




// req.url /prod /231


// put 

// delete



export default app;