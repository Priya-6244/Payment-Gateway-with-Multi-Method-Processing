
const express=require('express');const app=express();
app.get('/',(req,res)=>res.send('<button data-testid="pay-button">Pay</button>'));
app.listen(3001);
