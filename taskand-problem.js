// // let price = 500; 
// // let discount = 20;
// // let discountAmount = price * discount/100;
// // let finalPrice = price - discountAmount;
// // console.log(`Final price after  discount is ${finalPrice}`)


// // task-1
// let isLoggedIn = true;

// if (isLoggedIn){
//     console.log('User is logged in ')
// }
// else{
//     console.log('please login first')
// }


// // task -2 

// let  isLoggedIn = true;
// let age = 17;
// if (!isLoggedIn){
//     console.log('Please login first')
// }
// else if (age >=18){
//     console.log('Welcome! You are eligible.')
// }
// else{
//     console.log('Sorry ! You are underage')
// }


// task -3 


// 


// task -5

// for (let i = 40; i <= 90; i++) {

//     if (i >= 60 && i <= 70) {
//         continue;
//     }

//     if (i % 2 === 0) {
//         console.log(i);
//     }
// }


// task-6

// let student = {
//   name: "Rahim",
//   age: 19,
//   isRegular: true
// };


// for ( const students in student){
//     console.log(`${students} | ${typeof student[students]}`)
// }


// task -7 


// 


// task- 8 
//     let sum = 0;
// for ( let number = 1; number <= 50 ; number++){
//     if (number %3 ===0 && number % 5 === 0  ){
//         sum = sum+number;
//         console.log(number)
//     };
// }

// console.log(sum)

// taks-10


// 


// task -11

// for ( i = 55 ; i <=85 ; i++){
//     if (i % 5 === 0 ){
//     continue
//   }
  
//   if (i % 2 === 0 ){
//     console.log(i)
//   }

// }

// task-12


// let numbers = [12, 7, 5, 20, 33, 40, 9];

// for (i = 0; i<=numbers.length; i ++){


//   if( numbers[i]%3 ===0){
//     continue
//   }
//     if (numbers[i] % 2 ===0  ){
//       console.log(numbers[i])
//     }
    

// }


let users = {
  Tom: 20,
  Tim: 16,
  Tin: 25,
  Tik: 14
};


for (const  user in users ){
   
  if (users[user] <= 18 ){
      continue
  }
   else{
    console.log(user)
   }


}