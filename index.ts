import e from "express";
import os from "os";
export const app = e();

app.get("/", async (req, res) => {
  return res.send("hello world");
});
app.get("/cpu", async (req, res) => {
  for (let i = 0; i < 10000000000; i++) {
    Math.random();
  }
  res.send("hello from cpu");
});
app.get("/hostname", async (req, res) => {
  return res.send(`${os.hostname}`);
});
