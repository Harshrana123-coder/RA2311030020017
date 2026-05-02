require('dotenv').config();

const fetch = (...args) =>
  import('node-fetch').then(({ default: fetch }) => fetch(...args));

const TOKEN = process.env.LOG_TOKEN; // read from .env

async function Log(stack, level, pkg, message) {
  try {
    const res = await fetch(
      "http://20.207.122.201/evaluation-service/logs",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${TOKEN}`,
        },
        body: JSON.stringify({
          stack,
          level,
          package: pkg,
          message,
        }),
      }
    );

    const data = await res.json();
    return data;
  } catch (err) {
    return { error: err.message };
  }
}

// 🔥 main function
async function run() {
  console.log(await Log("backend", "error", "handler", "Invalid input received"));
  console.log(await Log("backend", "fatal", "db", "Database crashed"));
  console.log(await Log("frontend", "info", "component", "User clicked button"));
}

run();