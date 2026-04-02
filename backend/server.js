import express from 'express';

const app = express();

// app.get('/', (req,res) => {
//     res.send('Server is ready');
// });

app.get('/login', (req,res)=>{
    res.send('login user name Om Babde');
})

//get a list of 5 jokes
app.get('/api/jokes', (req,res)=>{
    const jokes = [
        {
            id:1,
            title:'A joke',
            content:'This is a joke'
        },
        {
            id:2,
            title:'Another joke',
            content:'This is another joke'
        },
        {
            id:3,
            title:'Third joke',
            content:'This is thid joke'
        }
    ];
    res.json(jokes);   
})

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Serve at http://localhost:${port}`)
})






// import express from 'express';
// const PORT = process.env.PORT || 3000 ;
// const app = express();

// // app.get('/', (req,res)=>{
// //     res.send('Server is ready');
// // });

// app.get('/api/login', (req,res)=>{
//     res.send(`<h1>login page</h1>`);
// });

// app.get('/api/jokes', (req,res)=>{
//     const jokes = [
//         {
//             id:1,
//             name:"joke1",
//         },
//         {
//             id:2,
//             name:"joke2",
//         },
//         {
//             id:3,
//             name:"joke3",
//         },
//         {
//             id:4,
//             name:"joke4",
//         }
//     ]; 
//     res.json(jokes); 
// });

// app.listen(PORT, ()=>{
//     console.log(`The app is running at port http://localhost:${PORT}`);
// });
