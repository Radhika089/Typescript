// Q12. Notification System

// Create a union type:
type NotificationType = "email" | "sms" | "push";

// Write a function that accepts a notification type and returns an appropriate message.

function sendNotification(type: NotificationType): string {
  switch (type) {
    case "email":
      return "Email notification sent";
    case "sms":
      return "SMS notification sent";
    case "push":
      return "Push notification sent";

    default:
      return "Invalid notification type";
  }
}

console.log(sendNotification("sms"));
