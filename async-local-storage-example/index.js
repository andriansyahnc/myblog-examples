// index.js
import express from "express";
import { runWithContext, getContext } from "./context.js";
import { logInfo } from "./logger.js";
import { randomUUID } from "node:crypto";

const app = express();

app.use((req, res, next) => {
  const store = { requestId: randomUUID(), url: req.url };
  runWithContext(store, () => next());
});

app.get("/", (req, res) => {
  logInfo("Hello World!");
  res.send("Check logs for request context!");
});

app.get("/db", async (req, res) => {
  await fakeDbCall();
  res.send("DB request done");
});

async function fakeDbCall() {
  return new Promise((resolve) => {
    setTimeout(() => {
      logInfo("Query executed");
      resolve();
    }, 200);
  });
}

async function deepAsyncOperation() {
  await new Promise((resolve) => setTimeout(resolve, 100));
  const ctx = getContext();
  logInfo(`Deep async operation for request: ${ctx?.requestId}`);
}

app.get("/deep", async (req, res) => {
  await deepAsyncOperation();
  res.send("Deep async operation done");
});

app.listen(9000, () => console.log("Server running on http://localhost:9000"));