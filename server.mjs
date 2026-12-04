// backend/server.mjs

import app from "./app.mjs";

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`Web Autopsy running at http://localhost:${PORT}`);
});

function shutdown(signal) {
  console.log(`${signal}: shutting down server...`);

  server.close((error) => {
    if (error) {
      console.error(error);
      process.exitCode = 1;
    }
  });
}

process.once("SIGINT", () => shutdown("SIGINT"));
process.once("SIGTERM", () => shutdown("SIGTERM"));












// import express from "express";
// import path from "node:path";
// // import  use  from "react";
// import auditRouter from '../backend/application/routes/auditRouter.mjs';
// import console from "node:console";

// const app=express()

// const port=3000

// app.use(express.json())
// const frontendPath=path.join(import.meta.dirname,"..",'frontend')
// app.use(express.static(frontendPath))
// app.use('/api',auditRouter)

// console.table(import.meta.dirname);



// //first api
// app.get('/api/health', (req, res) => {
//   res.json({
//     status:'success',
//     message:'Web Autopsy API is Running',
//      timestamp:new Date()
//   })
// })
// app.listen(port,()=>{
//     console.log('Server running at http://localhost:',port);
// });










