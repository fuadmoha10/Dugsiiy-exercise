
function operatorFunction(a, b, callback) {
    return callback(a, b);
}

function multilyMath(a, b) {
    return a * b
};

function divideMath(a, b) {
    return a / b
};

const finalResults = operatorFunction(4, 4, divideMath);
const finalResult = operatorFunction(4, 4, multilyMath);

console.log(`The final result: ${finalResults}`);
console.log(`The final result: ${finalResult}`);


