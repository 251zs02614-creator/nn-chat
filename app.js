const express = require('express');

const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: false }));
app.use(express.static('public'));

const posts = [];
let id = 0;

app.get('/', (req, res) => {
app.post('/posts', (req, res) => {
  posts.push({
  id: id,
  userName: req.body.userName,
  content: req.body.content,
  createdAt: new Date()
});
  id++;

  res.redirect('/');
});
  res.render('index', { posts: posts });
});

app.post('/posts/delete', (req, res) => {
  const deleteId = Number(req.body.id);

  const index = posts.findIndex((post) => {
    return post.id === deleteId;
  });

  posts.splice(index, 1);

  res.redirect('/');
});


app.listen(3000, () => {
  console.log('Server Start!');
});