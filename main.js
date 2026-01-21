// Q1
function GetEvenOdd(num) {

    // console.log(num);

    // if (num % 2 == 0) {
    //     console.log('even number');
    // }
    // else {
    //     console.log('odd number');
    // }

    return num % 2 === 0 ? 'even num' : 'odd num'
}

// console.log(GetEvenOdd(prompt('enetr number')));
//-----------------------------------------------------

// Q2 

const Arrayy = [-10, -5]
function getSumOfPostive() {

    return Arrayy.filter((number) => {
        return number > 0
    }).reduce((acc, current) => acc + current, 0)

    // let intialValue = 0

    // for (let index = 0; index < Arrayy.length; index++) {

    //     if (Arrayy[index] > 0) {
    //         intialValue += Arrayy[index]
    //     }
    // }

    // return intialValue

}
// console.log(getSumOfPostive());
//---------------------------------------------


//Q3
let arr3 = [30, 22, 100, 10, 500]

function getSumWithoutHieghestAndLowest() {
    // console.log(Math.max(...arr3));
    // console.log(Math.min(...arr3));

    // let sum = 0

    // for (let index = 0; index < arr3.length; index++) {
    //     if (Math.max(...arr3) !== arr3[index] &&
    //         Math.min(...arr3) !== arr3[index]) {
    //         sum += arr3[index]
    //     }
    // }

    // if (arr3 === null) {
    //     return 0
    // }
    // else {
    //     return sum
    // }

    if (arr3 === null) return 0

    return arr3.sort((a, b) => a - b)
        .slice(1, -1)
        .reduce((acc, curr) => acc + curr)

}

// console.log(getSumWithoutHieghestAndLowest());

//-------------------------------------------
//Q4

function repeatStr(num, str) {

    // let newString = ''

    // for (let index = 0; index < num; index++) {
    //     newString += str
    // }
    // console.log(newString);
    return str.repeat(num)

}

// console.log(repeatStr(3, 'helloooo.'));
//-------------------------------------


//Q5
function getReversdArrOfdigits() {
    var digits = 12345

    console.log(digits.toString());

    console.log(digits.toString().split('').map((n) => Number(n)).reverse());

}

// getReversdArrOfdigits()
//-------------------------------------------
//Q6

let arrOfSheeps = [
    true, false,
    true, false,
    true, false,
    true, false,
    true, false,
    true, false,
]

function getPresentSheep() {

    // console.log(arrOfSheeps.includes(true));

    console.log('num of sheeps: ' + arrOfSheeps.filter((sheep) => sheep != false).length);

}

// getPresentSheep()
//-----------------------------
//Q7

function getTheOpposite(num) {

    return -num

}

// console.log(getTheOpposite(-8));
//---------------------------------------------
//Q8

function makeNegative(num) {


    // if (num > 0) {
    //     return -num
    // }
    // else {
    //     return num
    // }

    return num > 0 ? -num : num;

}

// console.log(makeNegative(-55));
//-----------------------------------
//Q10

let NeedleArr = ['cr7', 'kb9', 'm14', 'ss', 'ms10', 'needle', 'needle']

function findTheNeedle() {

    console.log('found the needle at position: ' + NeedleArr.findIndex((m) => m === 'needle'));

}

// findTheNeedle()
//-------------------------------------
//Q11

let arrOfPosAndNeg = [
    1, 2, 3, 4, 5, 6, 7,
    -10, -20, -30, -40, -50, 8
]



function getCountOfPosAndSumOfNeg() {
    // let SumOfNeg = 0
    // let CounterOfPos = 0
    // let newArrOfPos = []
    // for (let i = 0; i < arrOfPosAndNeg.length; i++) {
    //     if (arrOfPosAndNeg[i] < 0) {
    //         SumOfNeg += arrOfPosAndNeg[i]
    //     }
    //     else {
    //         newArrOfPos.push(arrOfPosAndNeg[i])
    //         CounterOfPos = newArrOfPos.length
    //     }
    // }
    // return 'Sum of negative: ' + SumOfNeg + '\n' + 'Count of positive: ' + CounterOfPos

    return [arrOfPosAndNeg.filter((num) => num < 0).reduce((acc, curr) => acc + curr), arrOfPosAndNeg.filter((num) => num > 0).length]
}

// console.log(getCountOfPosAndSumOfNeg())
//--------------------------------------------
// Q12

function DoubleChar(str) {
    // let str2 = ''
    // // console.log(str + str);
    // for (let i = 0; i < str.length; i++) {
    //     str2 += str[i] + str[i]
    // }
    // return str2

    let reapeatedStr = str.split('').map((m) => m.repeat(2)).join('')
    return reapeatedStr
}

// console.log(DoubleChar('hello'));
//---------------------------------------------
//Q13

function BasicOp(operation, val1, val2) {

    // if (operation == '+') {
    //     return val1 + val2
    // }
    // else if (operation == '-') {
    //     return val1 - val2
    // }
    // else if (operation == '*') {
    //     return val1 * val2
    // }
    // else if (operation == '/') {
    //     return val1 / val2

    // }

    return eval(val1 + operation + val2)

}

// console.log(BasicOp('*', 6, 20));
//-------------------------------------------
//Q14


function squareRootOrNot() {
    let arrOfNums = [2, 4, 6, 7, 9, 12]
    // let newArr = []

    // for (let i = 0; i < arrOfNums.length; i++) {
    //     if (Number.isInteger(Math.sqrt(arrOfNums[i]))) {
    //         newArr.push(Math.sqrt(arrOfNums[i]))
    //     }
    //     else {
    //         newArr.push(arrOfNums[i] * arrOfNums[i])
    //     }
    // }

    // return newArr

    return arrOfNums.map((number) =>
        Number.isInteger(Math.sqrt(number)) ? Math.sqrt(number) : number * number
    )


}

// console.log(squareRootOrNot());
//-----------------------------------------
///Q15

function getCountByX(x, n) {

    // let newArr = []

    // for (let i = 1; i <= n; i++) {

    //     newArr.push(i * x)
    // }

    // return newArr


    return Array.from(Array(n + 1).keys()).slice(1).map((number) => number * x)

}

// console.log(getCountByX(2, 6))
//----------------------------------------
//Q16

function removeSpaces(str) {


    return str.split(' ').join('');

}

// console.log(removeSpaces('hsoes sdf'));

//--------------------------------------
//Q17

function invertVals() {
    let arr = [2, 4, 5, 6, -20, -7]
    let newArr = []

    // for (let i = 0; i < arr.length; i++) {
    //     newArr.push(arr[i] * -1)
    // }
    // return newArr

    return arr.map((number) => number * -1)

}

// console.log(invertVals());

//-------------------------------------
//Q18
function convertBoolToStr(bool) {


    if (bool === true) {
        return 'Yes'
    }
    else if (bool === false) {
        return 'No'
    }
    else return 0

}

// console.log(convertBoolToStr(true));
//------------------------------------------
//Q19

function reverseWords() {

    let str = 'hello world'

    console.log(str.split(' ').reverse().join(' '));

}

// reverseWords()

function getNumOfLiters(hrs) {

    return Math.floor(hrs * 0.5)

}

// console.log(getNumOfLiters(11.8));

//------------------------------------------
//Q20
function convertNumtoString(num) {
    return num.toString()
}

// console.log(convertNumtoString(555426));
//-------------------------------------------------
//Q21

function calcAvg() {
    let arr = []
    let sum = 0

    // for (let i = 0; i < arr.length; i++) {

    //     sum += arr[i]

    // }
    // if (arr.length > 0) {
    //     return sum / arr.length
    // }
    // else {
    //     return 0
    // }
    if (arr.length === 0) return 0
    return arr.reduce((acc, curr) => acc + curr, 0) / arr.length
}

// console.log(calcAvg());
//-----------------------------------
//Q22
function convertStrToNum(str) {
    // return Number(str)
    return +str
}

// console.log(convertStrToNum('2222'));
//-----------------------------------------------------
//Q23
function countMonkey(mon) {
    let arrOfMonkeys = []
    for (let i = 1; i <= mon; i++) {
        arrOfMonkeys.push(i)
    }
    return arrOfMonkeys
}

// console.log(countMonkey(10));
//--------------------------------
//Q24

function DisplayGreetings(language) {

    let greetObj = {
        english: 'welcome',
        spanish: 'hola',
        arabic: 'marhaba',
        french: 'bonjour',
        danish: 'velmoskt',
        dutch: 'welkom'
    }

    if (greetObj.hasOwnProperty(language)) {
        return greetObj[language]
    }
    else {
        return greetObj['english']
    }

}
// console.log(DisplayGreetings('french'));
//--------------------------------------------
//Q25

function smash() {
    let arrOfWords = ['hello', 'my', 'name', 'is', 'ziad']
    return arrOfWords.join(' ')
}

// console.log(smash());
//---------------------------------------
//Q26 
function SwitchNumToText(number) {

    switch (number) {
        case 0:
            return 'zero';
            break;
        case 1:
            return 'one';
            break
        case 2:
            return 'two';
            break
        case 3:
            return 'three';
            break
        case 4:
            return 'four';
            break
        case 5:
            return 'five';
            break
        case 6:
            return 'six';
            break
        case 7:
            return 'seven';
            break
        case 8:
            return 'eight';
            break
        case 9:
            return 'nine';
            break
        default:
            return 'wrong number'
    }
}

// console.log(SwitchNumToText(50));
//--------------------------------------------
//Q27

function getBounsOrNot(salary, bouns) {
    // if (bouns) {
    //     return 'you got bouns :' + salary * 10
    // }
    // else {
    //     return 'you got no bouns :' + salary
    // }

    return bouns ? `${salary * 10}EGP` : salary

}

// console.log(getBounsOrNot(2000, true));

//-------------------------------------------
//Q28

function removeExMark() {

    let str = '!!Hiii!!!'

    return str.replace(/!$/, '')

}

// console.log(removeExMark());
//--------------------------------------
//Q29

function playingBanjoOrNot(name) {


    if (name.startsWith('R') || name.startsWith('r')) {
        return name + " playin banjo"
    }
    else {
        return name + " does not playing banjo"
    }

}

// console.log(playingBanjoOrNot('amro'));
//-----------------------------------------
//Q30

function removeEverySecElemnt() {
    let arr = ['hello', 'bye', 'hello', 'bye', 'hello', 'bye']
    let newArr = []

    // for (let i = 0; i < arr.length; i++) {
    //     if (i % 2 === 0) {
    //         newArr.push(arr[i])
    //     }
    // }
    // return newArr

    return arr.filter((a, i) => i % 2 === 0)




}

// console.log(removeEverySecElemnt());
//-----------------------------------------
//Q31

function calcDiscountOnRent(days) {
    let total = 0
    if (days >= 7) {
        return total = (days * 40) - 50 + `${'usd'}`
    }
    else if (days >= 3) {
        return total = (days * 40) - 20 + `${'usd'}`
    }
    else {
        return total = days * 40 + `${'usd'}`
    }


}
// console.log(calcDiscountOnRent(2));
//---------------------------------------
//Q32
function xor(a, b) {
    return a === b ? false : true
}
// console.log(xor(false, false));
//-------------------------------------------------

//Q33
function firstNonConsecutive() {
    let arr = [1, 2, 3, 4, 6, 7, 8, 9]
    let newArr = []

    for (let i = 1; i < arr.length; i++) {
        //2    - 1           0 
        if (arr[i] - 1 !== arr[i - 1]) {
            return arr[i]
        }
    }
    return null

}

// console.log(firstNonConsecutive());

//--------------------------------------------
//Q34
class Kata {
    static getVolOfCuboid(length, width, height) {
        return length * width * height
    }
}

// console.log(Kata.getVolOfCuboid(20, 20, 20));

function twoDecimalPlaces(n) {
    return Number(n.toFixed(2))
}

// console.log(twoDecimalPlaces(7.5678));

//---------------------------------------------
//Q34

function formatMoney(amount) {
    return `$${amount.toFixed(2)}`
}

// console.log(formatMoney(5555.2));
//-------------------------------------
//Q35

function getPosOfAlphapet(letter) {
    let str = 'abcdefghijklmnopqrstuvwxyz'
    // for (let i = 0; i <= str.length; i++) {
    //     if (letter === str[i]) {
    //         return `position of alphapet: ${i + 1}`
    //     }
    // }
    return `position of alphapet: ${str.indexOf(letter) + 1}`
}

// console.log(getPosOfAlphapet('z'));

//------------------------------------------------
//Q36

function checkFlowers(flower1, flower2) {

    // if ((flower1 % 2 === 0 || flower1 % 2 !== 0)
    //     && (flower2 % 2 !== 0 || flower2 % 2 === 0)) {
    //     return 'they are in love'
    // }
    // else {
    //     return 'they are not in love'
    // }

    return flower1 % 2 !== flower2 % 2
}

// console.log(checkFlowers(101, 166));
//-----------------------------------------
//Q37

function noBoringZeros() {
    let num = 115550

    console.log(num.toString().endsWith());
}

noBoringZeros()