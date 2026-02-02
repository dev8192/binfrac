
class BinFrac {
    constructor(num = 0, exp = 0) {
        if (typeof num === 'bigint') {
            this.num = num
            this.exp = exp
            return
        }
        while (!Number.isInteger(num)) {
            num *= 2
            exp--
        }
        this.num = BigInt(num)
        this.exp = exp
    }
    static fromBin(str) {
        if (!str.includes(".")) {
            return new BinFrac(BigInt("0b" + str))
        }
        const [intPart, fracPart] = str.split(".")
        const num = BigInt("0b" + intPart + fracPart)
        const exp = -fracPart.length
        return new BinFrac(num, exp)
    }
    shiftLeft(k) {
        return new BinFrac(this.num, this.exp + k)
    }
    shiftRight(k) {
        return new BinFrac(this.num, this.exp - k)
    }
    toDec() {
        return Number(this.num) * 2 ** this.exp
    }
    toBin() {
        let n = this.num
        let e = this.exp
        if (e >= 0) {
            return n.toString(2) + "0".repeat(e)
        }
        const shift = -e
        const bin = n.toString(2).padStart(shift + 1, "0")
        const point = bin.length - shift
        return bin.slice(0, point) + "." + bin.slice(point)
    }
    compare(bf) {
        // return this.num === bf.num && this.exp === bf.exp
        return this.toDec() === bf.toDec()
    }
}
