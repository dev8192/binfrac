function test1() {
    let bf = new BinFrac(13)
    console.log(bf.toBin().padStart(6, '0'), bf.toDec())

    bf = new BinFrac(13, 1)
    console.log(bf.toBin().padStart(6, '0'), bf.toDec())

    bf = new BinFrac(13, 2)
    console.log(bf.toBin().padStart(6, '0'), bf.toDec())
}

function test1() {
    let bf = new BinFrac(15)
    console.log(bf.toBin(), bf.toDec())
    
    bf = BinFrac.fromBin('1110')
    console.log(bf.toBin(), bf.toDec())
}

/*
    0.0001100110011001100110011001100110011001100110011001101 = 0.1
    0.001100110011001100110011001100110011001100110011001101 = 0.2
    0.01100110011001100110011001100110011001100110011001101 = 0.4
    0.1100110011001100110011001100110011001100110011001101 = 0.8
    1.100110011001100110011001100110011001100110011001101 = 1.6
   11.00110011001100110011001100110011001100110011001101 = 3.2
  110.0110011001100110011001100110011001100110011001101 = 6.4
 1100.110011001100110011001100110011001100110011001101 = 12.8
11001.10011001100110011001100110011001100110011001101 = 25.6

11001.10011001100110011001100110011001100110011001101 = 25.6
 1100.110011001100110011001100110011001100110011001101 = 12.8
  110.0110011001100110011001100110011001100110011001101 = 6.4
   11.00110011001100110011001100110011001100110011001101 = 3.2
    1.100110011001100110011001100110011001100110011001101 = 1.6
    0.1100110011001100110011001100110011001100110011001101 = 0.8
    0.01100110011001100110011001100110011001100110011001101 = 0.4
    0.001100110011001100110011001100110011001100110011001101 = 0.2
    0.0001100110011001100110011001100110011001100110011001101 = 0.1
*/
function test1() {
    // const bf = new BinFrac(0.1)
    const bf = new BinFrac(25.6)
    for (let i = 0; i <= 8; i++) {
        // const x = bf.shiftLeft(i)
        const x = bf.shiftRight(i)
        console.log(x.toBin(), x.toDec())
    }
}

function test1() {
    const samples = [
        "0.00001101",
        "0.0001101",
        "0.001101",
        "0.01101",
        "0.1101",
        "1.101",
        "11.01",
        "110.1",
        "1101"
    ]
    for (const s of samples) {
        const x = BinFrac.fromBin(s)
        console.log(s, x.toDec())
    }
}

function test() {
    const arr = [0.125, 0.5, 1.75, 3.25, 6.5, 13]
    for (const num1 of arr) {
        let bf = new BinFrac(num1)
        const num2 = bf.toDec()
        bf = BinFrac.fromBin(bf.toBin())
        const num3 = bf.toDec()
        if (num1 !== num2 || num1 !== num3) {
            console.log(num1, num2, num3)
            return
        }
    }
    console.log('pass')
}

/*
11 * 2 ** -1 === 5.5
65535 * 2 ** -8 === 255.99609375
255 * 2 ** -8 === 0.99609375
1 * 2 ** -8 === 0.00390625
3602879701896397 * 2 ** -55 === 0.1
*/
function test1() {
    // const bf = new BinFrac(5.5)
    // const bf = new BinFrac(255.99609375)
    // const bf = new BinFrac(0.99609375)
    // const bf = new BinFrac(0.00390625)
    // const bf = new BinFrac(0.1)
    const bf = new BinFrac(Number.MIN_VALUE) // 5e-324
    console.log(bf.toDec(), bf.exp)
}

/*
I intentionally leave it as is for the sake of simplicity
*/
function test1() {
    let bf = BinFrac.fromBin('1.00') // 4n -2 '1.00' 1
    console.log(bf.num, bf.exp, bf.toBin(), bf.toDec())

    bf = BinFrac.fromBin('1') // 1n 0 '1' 1
    console.log(bf.num, bf.exp, bf.toBin(), bf.toDec())
}

function test1() {
    const bf1 = BinFrac.fromBin('1.00')
    const bf2 = BinFrac.fromBin('1')
    // const bf2 = BinFrac.fromBin('11')
    console.log(bf1.compare(bf2))
}

function test1() {
    let bf = new BinFrac(15)
    console.log(bf.toBin(), bf.toDec())

    bf = new BinFrac(0xF)
    console.log(bf.toBin(), bf.toDec())

    bf = new BinFrac(0b1111)
    console.log(bf.toBin(), bf.toDec())

    // const bf1 = BinFrac.fromBin('12')
}

/*
    0.00001101   0.05078125
    0.0001101    0.1015625
    0.001101     0.203125
    0.01101      0.40625
    0.1101       0.8125
    1.101        1.625
   11.01         3.25
  110.1          6.5
 1101           13
11010           26
*/
function test1() {
    const bf = new BinFrac(0.05078125)
    let bf2
    bf2 = bf.shiftLeft(0); console.log(bf2.toBin(), bf2.toDec())
    bf2 = bf.shiftLeft(1); console.log(bf2.toBin(), bf2.toDec())
    bf2 = bf.shiftLeft(2); console.log(bf2.toBin(), bf2.toDec())
    bf2 = bf.shiftLeft(3); console.log(bf2.toBin(), bf2.toDec())
    bf2 = bf.shiftLeft(4); console.log(bf2.toBin(), bf2.toDec())
    bf2 = bf.shiftLeft(5); console.log(bf2.toBin(), bf2.toDec())
    bf2 = bf.shiftLeft(6); console.log(bf2.toBin(), bf2.toDec())
    bf2 = bf.shiftLeft(7); console.log(bf2.toBin(), bf2.toDec())
    bf2 = bf.shiftLeft(8); console.log(bf2.toBin(), bf2.toDec())
    bf2 = bf.shiftLeft(9); console.log(bf2.toBin(), bf2.toDec())
}

function test1() {
    const bf = new BinFrac(26)
    let bf2
    bf2 = bf.shiftRight(0); console.log(bf2.toBin(), bf2.toDec())
    bf2 = bf.shiftRight(1); console.log(bf2.toBin(), bf2.toDec())
    bf2 = bf.shiftRight(2); console.log(bf2.toBin(), bf2.toDec())
    bf2 = bf.shiftRight(3); console.log(bf2.toBin(), bf2.toDec())
    bf2 = bf.shiftRight(4); console.log(bf2.toBin(), bf2.toDec())
    bf2 = bf.shiftRight(5); console.log(bf2.toBin(), bf2.toDec())
    bf2 = bf.shiftRight(6); console.log(bf2.toBin(), bf2.toDec())
    bf2 = bf.shiftRight(7); console.log(bf2.toBin(), bf2.toDec())
    bf2 = bf.shiftRight(8); console.log(bf2.toBin(), bf2.toDec())
    bf2 = bf.shiftRight(9); console.log(bf2.toBin(), bf2.toDec())
}

test()
