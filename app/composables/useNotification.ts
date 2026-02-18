export async function scheduleReminder(
  title: string,
  body: string,
  timestamp: number,
) {
  if (!("Notification" in window)) return;
  if (!("serviceWorker" in navigator)) return;

  // 1️⃣ Permission
  let permission = Notification.permission;
  if (permission === "default") {
    permission = await Notification.requestPermission();
  }
  if (permission !== "granted") return;

  const registration = await navigator.serviceWorker.ready;

  // 2️⃣ TAMPILKAN NOTIF TERJADWAL (Chrome Android support)
  if (
    "showTrigger" in Notification.prototype ||
    "showTrigger" in registration
  ) {
    registration.showNotification(title, {
      body,
      icon: "/icon-192.png",
      badge: "/icon-192.png",
      tag: "cycle-reminder",
      // 🔑 jadwal notif di masa depan
      showTrigger: { timestamp }, // timestamp = Date.now() + X
    } as any);
    console.log(
      "Scheduled notification for:",
      new Date(timestamp).toLocaleString(),
    );
  } else {
    // fallback: tampilkan langsung
    registration.showNotification(title, {
      body,
      icon: "/icon-192.png",
      badge: "/icon-192.png",
      tag: "cycle-reminder",
    });
    console.log("Immediate notification (browser tidak support scheduled)");
  }
}
