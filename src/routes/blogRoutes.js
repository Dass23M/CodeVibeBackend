const express = require('express');
const router = express.Router();
const { getBlogPosts, getBlogPostBySlug, createBlogPost } = require('../controllers/blogController');

router.get('/', getBlogPosts);
router.get('/:slug', getBlogPostBySlug);
router.post('/', createBlogPost);

module.exports = router;
