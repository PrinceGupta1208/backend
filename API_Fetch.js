const https = require("https");
const url = "https://shortstories-api.onrender.com/?utm_source=chatgpt.com";
https.get (url,(res)=>{
     let random_joks = "";

    res.on("data", (chunks) =>{
        random_joks = random_joks + chunks;
        console.log(chunks);
    })

    res.on("end" , ()=>{
        const readLine = JSON.parse(random_joks);
        console.log(readLine);
    });

    res.on("error", (err)=>{
        console.log(err);
    });
}) 
