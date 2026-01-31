// const colors = {
//     red: "#ff0000",
//     green: "#00ff00",
//     blue: "#0000ff",
//     "golden rod": '#daa520'
// };

// console.log(colors["golden rod"])


// task -2
// const car = {
//     make: "Toyota",
//     model: "Corolla",
//     year: 2020
// };

// car['passanger-car'] = 5; 

// console.log(car)

// const student = {
//     name: "Hamim Sakep",
//     id: 5421,
//     physics: {
//         subject: "HSC Physics",
//         author: "Shahjahan Tapan",
//         marks: 30
//     }
// };


//  console.log(student.physics.marks)
// //  console.log(student.physics.marks);


// task - 3 

// let student = {
//     name: 'Ariana Grande',
//     age: 21,
//     city: 'Gaibandha',
//     isStudent: true
// };

// console.log(Object.keys(student).length)


let myObject = {
    name: 'John Doe',
    age: 25,
    city: 'Example City',
    isStudent: true
};

for (let key of Object.keys(myObject)) {
    console.log(`key: ${key} | type: ${typeof myObject[key]}`);
}
