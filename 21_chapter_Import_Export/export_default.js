import logger from './another folder/test_utilities.js';

console.log(logger(500));
 //here {} wasn't used in 'logger' as it was a default export in test_utilities.js
 //export default logger().
 //only one function can be default.