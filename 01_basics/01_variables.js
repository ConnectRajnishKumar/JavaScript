const accountId = 123456789;
let accountEmail = "user@example.com";
var accountPassword = "securepassword123";
accountCity = "New York"; 
let accountState;

// accountId = 2 // not allowed

accountEmail = "newemail@example.com";
accountPassword = "newpassword123";
accountCity = "Los Angeles";

console.log(accountId);
console.log(accountEmail);
/*  
prefer not to use var
because of issue in block scope and  functional scope
*/
console.table([accountId, accountEmail, accountPassword, accountCity, accountState]);