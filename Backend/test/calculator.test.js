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

test('Check Array',()=>{
   const course = ['React','Express','MongoDB'];

   expect(course).toContain('React');
})

test('Check String',()=>{
  expect('React Library').toContain('React');
})

test('Check Values',()=>{
  expect(null).toBeNull();
  expect(undefined).toBeUndefined();
  expect(true).toBeTruthy();
  expect(false).toBeFalsy();
  expect(10).toEqual(10);
  expect(0.3).toBe(0.3);
})
