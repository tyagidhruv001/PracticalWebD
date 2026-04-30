const express = require('express');
const router = express.Router();
const User = require('../models/user');
const passport = require('passport');


router.get('/register', (req, res) => {
    res.render('register');
});


router.post('/register', async (req, res, next) => {
    try {
        const { username, password, isFaculty, aadharNumber, phoneNumber, gender } = req.body;
        const user = new User({
            username,
            isFaculty: isFaculty === 'on',
            aadharNumber,
            phoneNumber,
            gender
        });
        const registeredUser = await User.register(user, password);
        req.login(registeredUser, (err) => {
            if (err) return next(err);
            req.flash('success', 'Welcome! Registered successfully.');
            res.redirect('/canteen');
        });
    } catch (e) {
        req.flash('error', e.message);
        res.redirect('/register');
    }
});


router.get('/login', (req, res) => {
    res.render('login');
});


router.post('/login', passport.authenticate('local', {
    failureFlash: true,
    failureRedirect: '/login'
}), (req, res) => {
    req.flash('success', 'Logged in successfully!');
    res.redirect('/canteen');
});


router.get('/logout', (req, res, next) => {
    req.logout(function (err) {
        if (err) return next(err);
        req.flash('success', 'Logged out!');
        res.redirect('/login');
    });
});

module.exports = router;
