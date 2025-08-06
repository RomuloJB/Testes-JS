const CalculatorService = require("../src/service/CalculatorService")

test("Deve retornar a soma de 2 numeros", () => {
    //ESTRUTURA DO BDD
    // dado data
    let value1 = 10
    let value2 = 20
    let expectedExit = 30

    // quando when
    let answer = CalculatorService.sum(value1, value2)

    // esperado expect
    expect(answer).toBe(expectedExit)
})

test("Deve retornar a subtracao de 2 numeros", () => {
    let v1 = 11
    let v2 = 7
    let expectedExit = 4

    let answer = CalculatorService.subtract(v1, v2)

    expect(answer).toBe(expectedExit)
})

test("Deve retornar a multiplicacao de 2 numeros", () => {
    let v1 = 9
    let v2 = 4
    let expectedExit = 36

    let answer = CalculatorService.multiply(v1, v2)

    expect(answer).toBe(expectedExit)
})

test("Deve retornar a divisao de 2 numeros", () => {
    let v1 = 10
    let v2 = 2
    let expectedExit = 5

    let answer = CalculatorService.divide(v1, v2)

    expect(answer).toBe(expectedExit)
})

test("Deve retornar o fatorial de 1 numero", () => {
    let v1 = 5
    let expectedExit = 120

    let answer = CalculatorService.factorate(v1)

    expect(answer).toBe(expectedExit)
})

