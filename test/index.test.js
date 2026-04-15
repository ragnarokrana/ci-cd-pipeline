const { add } = require("../src/index");

function testAdd() {
    if (add(2, 3) !== 5) {
        throw new Error("Test failed!");
    }
}

testAdd();
console.log("All tests passed!");