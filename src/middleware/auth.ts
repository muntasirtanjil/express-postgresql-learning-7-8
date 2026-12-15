import type { NextFunction, Request, Response } from "express";

const auth = (req :Request  , res : Response, next : NextFunction )=>{
    console.log("this is protected router from user");

    next();

}

export default auth;