class PlayWright{
    private readonly baseURL:string;
    private readonly timeOut:number;
    private readonly retries:number;

    constructor(url:string,timeout:number,retries:number){
        this.baseURL=url;
        this.timeOut=timeout;
        this.retries=retries;
    }

    showConfig():void{
        console.log("Base URL is "+this.baseURL);
        console.log("timeout is "+this.timeOut+"ms");
        console.log("number of retries: "+this.retries);
    }
}

let config = new PlayWright("www.staging.api.com",1000,3);
config.showConfig();