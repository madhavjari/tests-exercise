import { calculator, capitalize,reverseStr, caesarCipher,analyzeArray } from "./functionTest";

test("String is blank",() => {
    expect(capitalize("")).toBe();
})

test("hello becomes Hello",() =>{
    expect(capitalize("hello")).toBe("Hello");
})

test("String is blank",() => {
    expect(reverseStr("")).toBe();
})

test("Madhav becomes vahdaM",() =>{
    expect(reverseStr("Madhav")).toBe("vahdaM");
})

const calculate = calculator();

test("No arguments no operation",() =>{
    expect(calculate.add()).toBe();
})

test("Need two values for operating",() =>{
    expect(calculate.add(1)).toBe();
})

test("string cannot be operated",() =>{
    expect(calculate.add('aergv',2)).toBe();
})

test("1 and 5 adds to 6",() =>{
    expect(calculate.add(1,5)).toBe(6);
})

test("adds float values",() =>{
    expect(calculate.add(2.511,6.3)).toBe(8.811);
})

test("No arguments no operation",() =>{
    expect(calculate.subtract()).toBe();
})

test("Need two values for operating",() =>{
    expect(calculate.subtract(1)).toBe();
})

test("string cannot be operated",() =>{
    expect(calculate.subtract('aergv',2)).toBe();
})

test("51 and 63 subtracts to -12",() =>{
    expect(calculate.subtract(51,63)).toBe(-12);
})

test("Subtracts float values",() =>{
    expect(calculate.subtract(1.2,0.1)).toBe(1.1);
})

test("No arguments no operation",() =>{
    expect(calculate.multiply()).toBe();
})

test("Need two values for operating",() =>{
    expect(calculate.multiply(1)).toBe();
})

test("string cannot be operated",() =>{
    expect(calculate.multiply('aergv',2)).toBe();
})

test("5 and 2 multiplies to 10",() =>{
    expect(calculate.multiply(5,2)).toBe(10);
})

test("Multiplies float values",() =>{
    expect(calculate.multiply(1.1,1.1)).toBe(1.21);
})

test("No arguments no operation",() =>{
    expect(calculate.divide()).toBe();
})

test("Need two values for operating",() =>{
    expect(calculate.divide(1)).toBe();
})

test("string cannot be operated",() =>{
    expect(calculate.divide('aergv',2)).toBe();
})

test("5 and 2 divided 2.5",() =>{
    expect(calculate.divide(5,2)).toBe(2.5);
})

test("Nothing can be divided by 0", () =>{
    expect(calculate.divide(5,0)).toBe();
})

test("String is blank", () =>{
    expect(caesarCipher("",2)).toBe();
})

test("'xyz', 3 should return 'abc'",() =>{
    expect(caesarCipher('xyz',3)).toBe('abc');
})

test("'Hello, World!', 3 should return 'Khoor, Zruog!'",() =>{
    expect(caesarCipher('Hello, World!',3)).toBe('Khoor, Zruog!');
})

test("Analysing array",() =>{
    const object = analyzeArray([8,3,1,4,5,6]);
    expect(object).toStrictEqual({
        average: 4.5,
        length: 6,
        min: 1,
        max: 8
    });
})