const express = require('express');
const bodyparser = require('body-parser');
const db = require('./config/db/db');
const Book = require('./models/bookModel');
const app = express();

db()

const PORT = 3001;
app.set('view engine', 'ejs')
app.use(bodyparser.urlencoded())
app.use(express.static('public'))


app.get('/', (req, res) => {
    console.log("Index page is loading.....");
    res.render('index')
})

app.get('/view-books', async(req, res) => {
   try{
        const books = await Book.find();
        console.log("View Books Page Loaded");
        console.log(books);
        res.render('view-books', {books})
   }
   catch(err){
        console.error(err);
   }

})

app.get('/add-book', (req, res) => {
    console.log("Add book page loaded");
    res.render('add-book')
})


app.post('/add-book', async(req, res) => {
   
     try {
        const book = await Book.create({
            name: req.body.name,
            description: req.body.description,
            imageUrl: req.body.imageUrl,
            price: req.body.price,
            quantity: req.body.quantity
        });

        console.log("Product Added Successfully" , book);
        res.redirect('/view-books');

    }catch(err){
        console.log("Error in adding book =====>", err);
    }
})

app.get('/edit-book/:id', async(req, res) => {
    try {
        const { id } = req.params;
        const book = await Book.findById(id);
       
        
        console.log("Edit Book loaded successfully.");
        console.log("Book Found:", book);
        res.render('edit-book', {book});
    } catch(err) {
        console.log("Error loading edit book page:", err);
    }
})

app.post('/edit-book/:id', async(req, res) => {
    try {
        const { id } = req.params;
        
        const updatedBook = await Book.findByIdAndUpdate(
            id,
            {
                name: req.body.name,
                description: req.body.description,
                imageUrl: req.body.imageUrl,
                price: req.body.price,
                quantity: req.body.quantity
            },
        );
        
        console.log("Book Updated Successfully:", updatedBook);
        res.redirect('/view-books');
    } catch(err) {
        console.log("Error updating Book:", err);
    }
})

app.get('/delete-book/:id', async(req, res) => {
    try {
        const { id } = req.params;
        
        const deletedBook = await Book.findByIdAndDelete(id);
        
       
        console.log("Product Deleted Successfully.");
        console.log("Product Deleted:", deletedBook);
        res.redirect('/view-books');
    } catch(err) {
        console.log("Error deleting product:", err);
        res.redirect('/view-books')
    }
})

app.get('/book-blog/:id', async(req,res)=>{
    try {
        const {id} = req.params;
        const book = await Book.findById(id);

        console.log("Book Detail Page Loaded successfully !");
        console.log("Book : ", book);
        res.render('book-detail',{book});
    } catch(err) {
        console.log("Error loading book detail page:", err);
    }
})

app.listen(PORT, () => {
    console.log(`Server Running on : http://localhost:${PORT}`);
})