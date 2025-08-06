module.exports = class CalculatorService{
    static sum(value1, value2){
        return value1 + value2
    }

    static subtract(v1, v2) {
        return v1 - v2
    }

    static multiply(v1, v2){
        return v1 * v2
    }

    static divide(v1, v2){
        return v1 / v2
    }

    static factorate(v1){
        result = 1
        for(let i = 1; i <= v1; i++){
            result *= i
        }
        return result
    }
}