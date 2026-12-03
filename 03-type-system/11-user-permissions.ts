// Q11. User Permissions

// Create:
type User = {
  id: number;
  name: string;
};

type UserPermissions = {
  canEdit: boolean;
  canDelete: boolean;
};

// Combine them using intersection types.

type AdminUser = User & UserPermissions;

// Create functions to check individual permissions.

const admin: AdminUser = {
  id: 1,
  name: "Radhika",
  canEdit: true,
  canDelete: false,
};

function canUserEdit(user: AdminUser): boolean {
  return user.canEdit;
}

function canUserDelete(user: AdminUser): boolean {
  return user.canDelete;
}

console.log(canUserEdit(admin)); // true
console.log(canUserDelete(admin)); // false
