test('hasTitle', async ({page}) => {
    await page.goto('https:www.google.com');
}) 

//test function is a normal callback function.
//then in the callback aprt, we have an 
//anonymous arrow callback function with {page} param.
//page.goto function returns a promise so await needs to be added and
//hence the async ahead of the arrow function.