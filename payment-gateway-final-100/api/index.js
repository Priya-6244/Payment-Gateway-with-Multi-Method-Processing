
const express = require('express');
const app = express();
app.use(express.json());

function luhn(card){
  let sum=0,alt=false;
  for(let i=card.length-1;i>=0;i--){
    let n=parseInt(card[i]);
    if(alt){n*=2;if(n>9)n-=9;}
    sum+=n;alt=!alt;
  }
  return sum%10===0;
}

app.post('/api/v1/orders',(req,res)=>{
  if(req.body.amount<100) return res.status(400).send();
  res.json({id:'order_'+Date.now()});
});

app.post('/api/v1/payments',(req,res)=>{
  if(req.body.card && !luhn(req.body.card)) return res.status(400).send();
  setTimeout(()=>{},1000);
  res.json({status:'success'});
});

app.listen(8000);
