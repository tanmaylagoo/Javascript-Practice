let isLoggedin=false;
let ispaid=true;
console.log(isLoggedin && ispaid) 
/* writing console.log(isLoggedin && ispaid) is the same as
console.log(isLoggedin==true && ispaid==true) and so when both are actually true the output is true and when one of them is false the output is false && operator asserts the "and" criterion.*/
let isEmailuser=false;
let isGoogleuser=true;
console.log(isEmailuser || isGoogleuser)
/*Same logic here except instead of the && operator the || operator
is being used so || operator asserts the "or" criterion.*/