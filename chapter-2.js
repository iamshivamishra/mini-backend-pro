const express  = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(function(req,res,next){
  console.log('middelware chala'); 
  next();
});

app.get('/', function(req, res) {
  res.send('hellow world hii i am shivam')
})
app.get('/profile', function(req, res, next) {
    return next(new Error('kuch to gadbad hai bro'));
})

app.use(function(err,req,res,next){
  console.error(err.stack);
  res.status(500).send('kuch to gadbad hai bro');
})

app.listen(3000);


