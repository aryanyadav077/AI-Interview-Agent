import express from "express"
import isAuth from "../middleware/isAuth.js";
import {upload} from "../middleware/multer.js";
import {analyzeResume} from "../contorllers/interview.controller.js";


const interviewRouter = express();


interviewRouter.post("/resume",isAuth,upload.single("resume"),
analyzeResume
)
export default interviewRouter