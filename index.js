"use strict";
function login(user) {
    console.log(`Attempting login for user: ${user.username}`);
}
const validUser = {
    username: "Abdirahman",
    password: "12345"
};
login(validUser);
function loginWithEmail(user) {
    console.log(`Logging in: ${user.username}`);
    if (user.email) {
        console.log(`Notification sent to: ${user.email}`);
    }
    else {
        console.log("No email provided for this account.");
    }
}
const userWithoutEmail = {
    username: "omartood",
    password: "password1"
};
loginWithEmail(userWithoutEmail);
const userWithEmail = {
    username: "mohamed",
    password: "password12",
    email: "mohamed@gmail.com"
};
loginWithEmail(userWithEmail);
const testUser = {
    id: 1042,
    username: "admin",
    password: "admin_password"
};
console.log(`Successfully created user with ID: ${testUser.id}`);
