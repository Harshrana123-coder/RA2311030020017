require('dotenv').config();

const fetch = (...args) =>
  import('node-fetch').then(({ default: fetch }) => fetch(...args));

const TOKEN = process.env.LOG_TOKEN;

const priorityMap = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

async function getNotifications() {
  try {
    const res = await fetch(
      "http://20.207.122.201/evaluation-service/notifications",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }
    );

    const data = await res.json();
    console.log("API RESPONSE:", data);
    return data.notifications;
  } catch (err) {
    console.error("Error fetching notifications:", err.message);
    return [];
  }
}

function getTopNotifications(notifications) {
  return notifications
    .map((n) => ({
      ...n,
      priority: priorityMap[n.Type] || 0,
      time: new Date(n.Timestamp),
    }))
    .sort((a, b) => {
      if (b.priority !== a.priority) {
        return b.priority - a.priority; // type priority
      }
      return b.time - a.time; // latest first
    })
    .slice(0, 10);
}

async function main() {
  const notifications = await getNotifications();

  const top10 = getTopNotifications(notifications);

  console.log("\n Top 10 Priority Notifications:\n");

  top10.forEach((n, i) => {
    console.log(
      `${i + 1}. [${n.Type}] ${n.Message} (${n.Timestamp})`
    );
  });
}

main();