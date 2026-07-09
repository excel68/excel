// let arr = ['a', 'b', 'c', 'd', 'e'];
// const arr2 = ['j', 'i', 'h', 'g', 'f'];
// console.log(arr2.reverse());
// console.log(arr2);

// const lettern= arr.concat(arr2);
// console.log(letter);
// console.log([...arr, ...arr2]);

// javaScript ForeEach Exercises
//Skip negative values from the array below
myarr = [1, 5, -3, 5, -4]
Output: [1, 5, 5]

const positiveNumbers = []

myarr.forEach( num => {
    if ( num > 0 ) {
        positiveNumbers .push(num);
        console.log(num);
    }
});

const numbers = [1, 2, 3]

numbers.forEach( (Element, index, arr) => {
    arr[index] = element + 2;
});

// Classwork
// =======
//remove the values from an array = [3, 5, 7, 9, 2, 12, 1] whose index are
//0, 3, and 4
Output: [5, 7, 12, 1]
remainigArray = []
Array.forEach((element, index, arr) => {

    if (index != 0 && index != 3 && index != 4) {
        remainigArray.push(element);
    }
}); 