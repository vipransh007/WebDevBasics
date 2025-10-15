import express from "express";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
    const today = new Date();
    const day = today.getDate();
    
    //console.log(day);

    let type = "";
    let adv = "it's time to work hard"

    if(day === 0 || day === 6){
        let type = "a weekend";
        let adv = "it's time not to work hard";
    }

    res.render("index.ejs", {
    dayType: type,
    advice: adv,

    
    });
});

app.listen(port, () => {
    console.log(`server running on port ${port}.`);
});