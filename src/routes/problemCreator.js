const express = require("express");
const problemRouter = express.Router();



//create
//fatch
//update
//delete

problemRouter.post("/create", problemCreate);
problemRouter.get("/fetch/:problemId", ProblemFetch);
problemRouter.get("/", problemAllFetch);
problemRouter.patch("/update/:problemId", ProblemUpdate);
problemRouter.delete("/delete/:problemId", ProblemDelete);
problemRouter.get("/user/:userId", solvedProblem);


module.exports = problemRouter;
