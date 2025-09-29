import cluster from "cluster";
import os from "os";
import { app } from ".";
if (cluster.isPrimary) {
  console.log("master started with id", process.pid);
  const cpu = os.cpus().length;
  for (let count = 0; count < cpu; count++) {
    const worker = cluster.fork();
    console.log("worker with pid", worker.process.pid, "started");
  }
} else {
  app.listen(3000);
}
