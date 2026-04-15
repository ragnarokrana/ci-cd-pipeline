function add(a, b) {
    return a + b;
}

if (require.main === module) {
    console.log("App running...");
}

module.exports = { add };