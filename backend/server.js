import express from "express";

const app = express();

// app.get('/', (req, res) => {
//     res.send('server is running');
// });

//get a list of 5 jokes

app.get('/api/jokes', (req, res) => {
    const jokes = [

        {
            id:1,
            title:"a joke",
            content:"this is a joke"
        },
        {
            id:2,
            title:"a joke",
            content:"this is another joke"
        },
        {
            id:3,
            title:"a joke",
            content:"this is 3rd joke"
        },
        {
            id:4,
            title:"a joke",
            content:"this is 4th joke"  
        },
        {
            id:5,
            title:"a joke",
            content:"this is 5th joke"
        }

    ]
    res.json(jokes);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server at http://localhost:${PORT}`);
});