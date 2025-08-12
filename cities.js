// let clubs=["Barca","Chelsea","Arsenal","PSG","Napoli"];
// let selectedclubs=[];
// let i;
// for (let i = 0; i < clubs.length; i++) {
//     if (clubs[i]==="PSG"){
//         break;
//     }
//     selectedclubs.push(clubs[i]);    
// }
// console.log(selectedclubs);
// 
// let numbers =[1,2,3,4,5];
// let smallNumbers=[];

// for (const num of numbers) {
//     if(num===4){
//         break;
//     }
//     smallNumbers.push(num);   
// }
// console.log(smallNumbers);
// let teatypes=["chai","herbal tea","black tea","green tea","blue tea","oolong tea"];
// let preferred_teas=[];
// for (const tea of teatypes) {
//     if(tea==="herbal tea"){
//         continue;
//     }
//     preferred_teas.push(tea);  
// }
// console.log(preferred_teas);

// let citiespopulation={
//     "London":89000000,      //keys=London,NewYork,Paris,Berlin
//     "New York":84000000, 
//        //values=89000000,84000000,10000000,90000000
//     "Paris":100000000,
//     "Berlin":90000000,
    

// };
// let citypopulations={};
// // console.log(Object.keys(citiespopulation));
// // console.log(Object.values(citiespopulation));
// // for (const city /*refers to the key*/ in citiespopulation /*refers to the object*/) {
// //     console.log(citiespopulation[city]);
   
    

// // }
// // for (const city /*refers to the key*/ in citiespopulation /*refers to the object*/) {
// //     console.log(city);
    
   
    

// // }
// for (const city in citiespopulation) {
//     if(city==="Berlin"){
//         break;
//     }
//     citypopulations[city]=citiespopulation[city];
    
        
//     }
// console.log(citypopulations);

/*let worldcities={
    "Tokyo":9000000,
    "Sydney":5000000,
    "HongKong":2000000,
    "Madrid":1000000,
    "Naples":7000000,

}
let largecities={};
for (const city in worldcities) {
    if(worldcities[city]<3000000){
        continue;

    }
    largecities[city]=worldcities[city]
           
        
    }
    console.log(largecities);*/
    let clubs=["chelsea","barca","PSG","mancity","liverpool"];
    let availableclubs=[];
    clubs.forEach(function(club) {
        if(club=="mancity"){
            return;
        }
        availableclubs.push(club)
        
    });
    //console.log(availableclubs);

    let cities=["Berlin","Tokyo","Sydney","Paris"];

    let travelledcities=[];
    cities.forEach(function(city){ //instead of function(city) I could have also written city =>{}
        if(city=="Sydney"){
            return;
        }
        travelledcities.push(city);

        
    });
    //console.log(travelledcities);

    let num_list=new Array(2,5,7,9);
    let doubled_num_list =new Array();
    for (let i = 0; i < num_list.length; i++) {
        if(num_list[i]===7){
            continue;
        }
        const element = num_list[i]*2;
        doubled_num_list.push(element);    
    }
    //console.log(doubled_num_list);

    let beverages=["chai","coffee","juice","hot chocolate","lemonade","jasmine tea","oolong tea","herbal tea"];
    short_teas=[];
    for (const drink of beverages) {
        if(drink.length>10){
           break; //continue;
        }
        short_teas.push(drink);
        
    }
    //console.log(short_teas);

    /*function maketea(typeoftea){
        return `Making ${typeoftea}`;
        //console.log(); console.log() is unreacheable code as the function ends after return
    }
    let teaorder=maketea("green tea");
    console.log(teaorder);*/

    /*function ordertea(teaType){
        function confirmorder(){
            return `Order confirmed for ${teaType}`;

        }
        return confirmorder;
    }
    let orderconfirmation=ordertea("chai");
    //console.log(orderconfirmation());
    //execution context*/

    const calculatetotal = (price,quantity) =>{
        return price*quantity;

    }
    //if you have only one line of code like in this case then the syntax can be const calculatetotal=(price,quantity)=>price*quantity
    let total_cost=calculatetotal(40,100);
    //console.log(total_cost);
    
    
    function make_tea(typeoftea){
        return `make_tea:${typeoftea}`
    }
    function processTeadorder(teaFunction){
        return teaFunction("earl gray");
    }


    let order = processTeadorder(make_tea);
    //console.log(order);
    
//anything (function) that takes the function as a parameter is called a higher order function.

function createTeaMaker(name){
    let score=100;
    return function(tea_type){
        return `Making ${tea_type} ${name}'s score is:${score} out 100`;

    };
}

let teaMaker=createTeaMaker("Tanny");
let result=teaMaker("green tea");
//console.log(result);


    



    
    
    

    
    

    
    
    


    









