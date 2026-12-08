const {add,sub,mul,div} = require('./calculator');

describe("Calculator Test",()=>{
    test("Add 2 Numbers",()=>{
     expect(add(10,20)).toBe(30);
    })

   test("Subtract 2 Numbers",()=>{
     expect(sub(20,10)).toBe(10);
    })

    test("Multiply 2 Numbers",()=>{
     expect(mul(10,20)).toBe(200);
    })

    test("Dividing 2 Numbers",()=>{
      expect(div(20,10)).toBe(2);
    })
})

