const express = require('express');
const app = express();

const userModel = require('./usermodel');


app.get('/', function(req,res){
  res.send('Hello World no ');
})
app.get('/create', async function(req,res){
  let createdUser = await userModel.create([
    {
      name: 'John Doese',
      email: 'shivam@gmail.com',
      username: 'shivani',
      password: '12345'
    }
  ])
  res.send(createdUser)
})

app.get('/read', async function(req,res){
   let readUser = await userModel.find({username: 'shivani '});       // find appko array deta he 
   res.send(readUser)
})
app.get('/update', async function(req,res){
  let updatedUser = await userModel.findOneAndUpdate({username: "shivani"},{name: "harsh vandana sharma"}, {returnDocument: 'after'})   //findOne  aapko object deta he 
  res.send(updatedUser)
})

app.get('/delete', async  function (req, res)  {
     let deleteUser  = await userModel.findOneAndDelete({username: "shivani"});
     res.send(deleteUser); 
})


app.listen(3000, function(){
  console.log('app listening on port 3000!');
})


