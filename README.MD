 
## TypeScript Exercise 4
 
  
  ## Developer Name: Eng Abdirahman Ai
  
  ***
  
  ## Group A
  
  ***
  
  [GitHub Link](https://github.com/engai2025/Exercise_04_typeScript)
  
  ***
  ## Code

  ***
  ```typeScript
  
interface User {
    readonly id?: number;  
    username: string;
    password: string;
    email?: string;       
}

function login(user: User): void {
    console.log(`Attempting login for user: ${user.username}`);
}

 
const validUser: User = {
    username: "Abdirahman",
    password: "12345"
};

login(validUser);
 

function loginWithEmail(user: User): void {
    console.log(`Logging in: ${user.username}`);
    if (user.email) {
        console.log(`Notification sent to: ${user.email}`);
    } else {
        console.log("No email provided for this account.");
    }
}

 
const userWithoutEmail: User = {
    username: "omartood",
    password: "password1"
};
loginWithEmail(userWithoutEmail);

 
const userWithEmail: User = {
    username: "mohamed",
    password: "password12",
    email: "mohamed@gmail.com"
};
loginWithEmail(userWithEmail);

 
const testUser: User = {
    id: 1042, 
    username: "admin",
    password: "admin_password"
};

console.log(`Successfully created user with ID: ${testUser.id}`);
 


  ```
  ***
 
  
 

## Output 1
  
  ***
 
  ![Output The Code](result.png)
 
 
   
 
  ***




 
 
  
  ***
  
  ## Programming Language Used
  
  ***
  
  | Programming Language | Framework | Database |
  |:--------------------|:----------|:---------|
  |  TypeScript|         0  |       0 |
  
  ***
  
  ## Task
  
  - [x] Done
  
  





 






