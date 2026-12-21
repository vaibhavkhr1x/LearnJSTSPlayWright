enum Browser{
    Chrome = "chromium Chrome",
    Firefox = "Gecko",
    Safari = "Webkit",
    Edge = "Chromium Edge"
}

function launchBrowser(browserEngine:Browser):void{
    switch(browserEngine){
        case Browser.Chrome:
            console.log("Launching "+Browser.Chrome)
            break;
        case Browser.Firefox:
            console.log("Launching "+Browser.Firefox)
            break;
        case Browser.Safari:
            console.log("Launching "+Browser.Safari)
            break;
        case Browser.Edge:
            console.log("Launching "+Browser.Edge)
            break;
    }
}
launchBrowser(Browser.Chrome);