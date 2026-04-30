const express = require('express');
const router = express.Router();
const Canteen = require('../models/canteen');


function isLoggedIn(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }
    req.flash('error', 'Please login first!');
    res.redirect('/login');
}


router.get('/', async (req, res) => {
    const items = await Canteen.find({});
    res.render('canteen', { items });
});


router.get('/new', isLoggedIn, (req, res) => {
    res.render('new');
});

router.post('/', isLoggedIn, async (req, res) => {
    const { FoodName, price, image } = req.body;
    await Canteen.create({ FoodName, price, image });
    req.flash('success', 'Item added!');
    res.redirect('/canteen');
});


router.get('/:id/edit', isLoggedIn, async (req, res) => {
    const item = await Canteen.findById(req.params.id);
    res.render('edit', { item });
});


router.put('/:id', isLoggedIn, async (req, res) => {
    const { price, image } = req.body;

    await Canteen.findByIdAndUpdate(req.params.id, { price, image });
    req.flash('success', 'Item updated!');
    res.redirect('/canteen');
});

router.delete('/:id/delete', isLoggedIn, async (req, res) => {
    await Canteen.findByIdAndDelete(req.params.id);
    req.flash('success', 'Item deleted!');
    res.redirect('/canteen');
});

module.exports = router;
