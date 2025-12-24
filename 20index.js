// function Step() {

//     console.log(" One more");
// }
// for (let i = 0; i <= 8; i++) {

//     Step();
// }
// // console.log("nimber");
// let studentList = [
//     {
//         name: "Kuvonchbek", age: 23, status: " student"
//     }
// ]
// console.log(studentList.map((st) => st.name));









// Function findLargest() finds the largest of three number by using “>” and “&&” operator in JavaScript.

// Print num1 is the largest if num1>num2 and num1>num3.
// Print num2 is the largest if num2<num3.
// Else print num3.

function nimberList(num1, num2, num3) {


    if (num1 > num2 && num1 > num3) {
        return " num1 eng kattasi"

    }
    else if (

        num2 > num1 && num2 > num3
    ) {
        return " num2 eng kattasi"

    }
    else {
        return "num3 eng kattasi "
    }


}
console.log(nimberList(20, 25, 30))





