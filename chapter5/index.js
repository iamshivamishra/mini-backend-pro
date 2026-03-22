const express = require('express')
const app = express();
const path = require('path');
const  userModel = require('./models/user.model')

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.json());
app.use(express.urlencoded({extended: true}))
app.use(express.static(path.join(__dirname,'public')))

app.get('/', function(req,res) {
  res.render('index')
})

app.get('/read', async function(req,res) {
  let users = await userModel.find()
  res.render('read', { users })
})
app.get('/delete/:id', async function(req,res) {
  let users = await userModel.findOneAndDelete({_id: req.params.id})
  res.redirect('/read')
})

app.post('/create', async function(req,res) {
  let {name,email,image} = req.body;

  await userModel.create({
    name,
    email,
    image
  })

  res.redirect('/read')
})


app.post('/create', async function(req,res) {
  let {name,email,image} = req.body;
  let createdUser  = await userModel.create({
    name,
    email,
    image
  })
  res.redirect('/read')
})

app.listen(3000, function(){
  console.log('sirver is live on port 3000')
})