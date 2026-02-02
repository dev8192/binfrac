/*
decimal fractions (base 10)
*/
function test1() {
    const num = 0.012345
    console.log(num * 10 ** 0) //      0.012345
    console.log(num * 10 ** 1) //      0.12345
    console.log(num * 10 ** 2) //      1.2345
    console.log(num * 10 ** 3) //     12.345
    console.log(num * 10 ** 4) //    123.45
    console.log(num * 10 ** 5) //   1234.5
    console.log(num * 10 ** 6) //  12345
    console.log(num * 10 ** 7) // 123450
}

function test1() {
    console.log(0.625)
    console.log(6 / 10 + 2 / 100 + 5 / 1000)
    console.log(6 * 0.1 + 2 * 0.01 + 5 * 0.001)
    console.log(6 * 10 ** -1 + 2 * 10 ** -2 + 5 * 10 ** -3)
    console.log(6 * 10 ** 1/3 + 2 * 10 ** -2 + 5 * 10 ** -3)
}


function test1() {
    console.log(Number.isInteger(5))
    console.log(Number.isInteger(5.5))
}

function test() {
    console.log(Number.MIN_VALUE)
    console.log(Number.MIN_VALUE / 2)
    console.log(Number.MIN_VALUE * 2)
    console.log(Number.MIN_VALUE * 4)
}

test()
