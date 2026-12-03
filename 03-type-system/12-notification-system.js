"use strict";
// Q12. Notification System
// Write a function that accepts a notification type and returns an appropriate message.
function sendNotification(type) {
    switch (type) {
        case "email":
            return "Email sends";
        case "sms":
            return "Sms sends";
        case "push":
            return "Push sends";
        default:
            return "Invalid Type";
    }
}
console.log(sendNotification("sms"));
