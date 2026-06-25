const express = require('express');
const router = express.Router();
const { Posts } = require('../models');

// Create a new post
router.post('/', async (req, res) => {
    try {
        const post = req.body;
        await Posts.create(post);
        res.json(post);
    } catch (err) {
        res.status(500).json({ error: 'Failed to create post' });
    }
});
// Get all posts
router.get('/', async (req, res) => {
    try {
        const posts = await Posts.findAll();
        res.json(posts);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch posts' });
    }
});

module.exports = router;