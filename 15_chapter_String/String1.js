let url = "www.pannatigerreserve.com"
console.log(url.includes("tiger"));
console.log(url.startsWith("www"));
console.log(url.endsWith("com"));
let url2 = "/bookings";
console.log(url.concat(url2));
console.log(url);
console.log(url2);
console.log(url.charCodeAt(0));
console.log(url.charAt(0));
console.log(url[0]);
console.log(url.indexOf("y"));
//since y is not present in the string url,
//-1 is returned.