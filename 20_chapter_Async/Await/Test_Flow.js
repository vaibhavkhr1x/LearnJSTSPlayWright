async function testFlow() {
    let step_1 = await Promise.resolve("OPEN");
    console.log(step_1);
    let step_2 = await Promise.resolve("SEARCH");
    console.log(step_2);
    let step_3 = await Promise.resolve("CLOSE");
    console.log(step_3);
}
testFlow();