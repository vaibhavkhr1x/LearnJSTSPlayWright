async function setStatus(){
    let status = await Promise.resolve(200);
    console.log(status);
}

setStatus();