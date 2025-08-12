


// let num1=5;
// let num2=8;
// console.log("I'm regular upper code");
// if(num1>num2){
//     console.log("num 1 is greater than num2");
// }
// else{
//     console.log("num2 is greater than num1");
// }
// console.log("I'm regular bottom code");
// 
// let score=100;
// if(typeof score==='number'){
//     console.log("Yep, this is a number");
    
// }
// else{
//     console.log("Nope, this isn't a number");
    
// }

// let is_coming_home=true;
// if(is_coming_home){
//     console.log("It's coming home!!!"); 
// }
// else{
//     console.log("It's not coming home!!!");
    
// }

// let arr =[1,2,3,4,5];
// console.log(arr.length);

// if(arr.length==0){
//     console.log("The cities is empty");
// }
// else{
//     console.log("The cities is not empty");
    
// }

// let clubs=["Chelsea","Barca","Real_Madrid","Manchester_City","PSG","Arsenal","Bayern_Munich"]
// // let clubs = new cities("Chelsea","Barca","Real_Madrid","Manchester_City","PSG","Arsenal","Bayern_Munich")//Another way to create an cities
// const first_club=clubs[0];

// let cities= new cities("New_York","London","Chicago","Paris","Munich","Los-Angeles","San-Francisco");

// const third_city=cities[2];

// let cities_visited=new cities("Mumbai","Sydney");
// //cities_visited.push("Berlin"); //push method is used to add elements to the end of the cities
// cities_visited.splice(1,0,"Berlin");
// console.log(cities_visited);
// const latest_visited=cities.pop();
// console.log(latest_visited);
// const latest_visited=cities.splice(6,1);
// console.log(cities);

// let popular_clubs = new cities("Chelsea","Barca","Real_Madrid","Bayern_Munchen");
// let softcpy_clubs=popular_clubs;
// popular_clubs.splice(3,1);
// console.log(softcpy_clubs); //softcopy
// console.log(popular_clubs);

// let clubs=new cities("Barca","Arsenal","Chelsea","PSG");
// let hardcpy_clubs=[...clubs];//hardcopy
// clubs.splice(3,1);
// console.log(clubs);
// console.log(hardcpy_clubs);

// premierleague_clubs=new cities("Chelsea","Arsenal","Mancity");
// laliga_clubs= new cities("Barca","Real Madrid","Atletico Madrid");
// seriA_clubs= new cities("Juventus","AcMilan","InterMilan");
// bundesliga_clubs= new cities("Bayern Munchen","Borussia Dormund","Bayern Leverkusen");
// ligue1_clubs= new cities("PSG","Marseille","Monaco");
// let european=premierleague_clubs.concat(laliga_clubs,seriA_clubs,bundesliga_clubs,ligue1_clubs)
// let european_clubs=european.length;
// console.log(european_clubs);

/*city_bucketlist= new cities("New York","Los Angeles","Austin");
let isNew_York_in_list=city_bucketlist.includes("New York");
console.log(isNew_York_in_list);*/

/*let sum=0;
let i=1;
while(i<=5){
    sum+=i;
    i++;
    
}
 console.log(sum);*/

/*let countdown=[];
let h=5;
while(h>0){
    countdown.push(h);
    h--
}
console.log(countdown);*/

// let tea_collection=[];
// let tea;
// do {
//     tea=prompt("Enter your favourite tea(type stop to exit entering): ");
//     if(tea!="stop"){
//         tea_collection.push(tea);
//     }
// } while (tea!="stop");
// console.log(tea_collection);

/*let tea_collection = [];
let tea;

do {
    tea = prompt("Enter your favourite tea (type stop to exit entering): ");
    if (tea !== "stop") {
        tea_collection.push(tea);
    }
} while (tea !== "stop");

console.log(tea_collection);*/

/*let total=0;
let k=1;
do {
    total+=k;
    k++
    
} while (k<=3);
console.log(total);*/

/*let arr =[2,4,6];
let multiplied_by_numbers=[];
for (let l=0; l<arr.length;l++) {
    takenumber=arr[l]*2;
    multiplied_by_numbers.push(takenumber);
}
console.log(multiplied_by_numbers);*/

let cities=["Mumbai","New York","Tokyo","Paris","London"];
let corresponing_gdps = [400,1800, 1650, 750, 565];
//let citylist=[]
// for (let l = 0; l < cities.length; l++) {
//     const element = cities[l];
//     citylist.push(element);
    
// }
//citylist.reverse();
//citylist.sort();
let combined=[];
for (let j = 0; j < cities.length; j++) {
    combined.push([cities[j],corresponing_gdps[j]]);
}
combined.sort((a,b) => a[1]-b[1]);

let sortedcities=combined.map(item=>item[0]);

console.log(sortedcities);













