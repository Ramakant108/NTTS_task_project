import nodeCron from "node-cron";

export const runCron=()=>{
    nodeCron.schedule("* * * * * ",()=>{
        console.log("cron runnig in every 1 min")
    })
}