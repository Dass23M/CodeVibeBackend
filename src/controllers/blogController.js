const asyncHandler = require('../utils/asyncHandler');
const BlogPost = require('../models/BlogPost');

const getBlogPosts = asyncHandler(async (req, res) => {
  const posts = await BlogPost.find({ published: true }).sort({ publishedAt: -1 });
  res.status(200).json({ success: true, count: posts.length, data: posts });
});

const getBlogPostBySlug = asyncHandler(async (req, res) => {
  const post = await BlogPost.findOne({ slug: req.params.slug, published: true });
  if (!post) {
    return res.status(404).json({ success: false, message: 'Post not found' });
  }
  res.status(200).json({ success: true, data: post });
});

const createBlogPost = asyncHandler(async (req, res) => {
  const post = await BlogPost.create(req.body);
  res.status(201).json({ success: true, data: post });
});

module.exports = { getBlogPosts, getBlogPostBySlug, createBlogPost };
