"use strict";
// Q11. User Permissions
// Create functions to check individual permissions.
const admin = {
    id: 1,
    name: "Radhika",
    canEdit: true,
    canDelete: false,
};
function canUserEdit(user) {
    return user.canEdit;
}
function canUserDelete(user) {
    return user.canDelete;
}
console.log(canUserEdit(admin)); // true
console.log(canUserDelete(admin)); // false
