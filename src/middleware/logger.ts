import type { NextFunction, Request, Response } from "express";
import fs from "fs"

const logger = (req : Request, res : Response, next: NextFunction) => {
    // console.log(' method  -> url -> Time:', req.method, req.url, Date.now());
    const log = `\n method : ${req.method} | URL : ${req.url} | Time : ${Date.now()} \n`
    fs.appendFile("logger.txt", log, (error) => {
        console.log(error)
    })
    next();
}

export default logger;