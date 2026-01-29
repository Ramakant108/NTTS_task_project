import cluster from "cluster";
import os from "os";
import { runCron } from "../cron/cron.js";

const clusters = (servercall) => {
    const cpus = os.cpus().length;
    const numWorkers = Math.max(1, cpus); // Use all available CPUs, minimum 1
    
    if (cluster.isPrimary) {
        console.log(`Master process ${process.pid} is running`);
        console.log(`Starting ${numWorkers} workers`);
        runCron()
        for (let i = 0; i < numWorkers; i++) {
            cluster.fork();
        }

        cluster.on("exit", (worker, code, signal) => {
            console.log(`Worker ${worker.process.pid} died`);
            console.log(`Starting a new worker`);
            cluster.fork();
        })
    } else {
        console.log(`Worker ${process.pid} started`);
        servercall();
    }
}

export default clusters;