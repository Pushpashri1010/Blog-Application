const express = require('express');
const router = express.Router();
const {addBlog,getBlog,likeBlog,commentBlog,deleteBlog} = require('../controllers/blogController');
const authMiddleware= require('../middleware/authMiddleware');

router.post('/addblog',authMiddleware,addBlog);
router.get('/getblog',getBlog);
router.patch('/likeblog/:id',authMiddleware,likeBlog);
router.patch('/commentblog/:id',authMiddleware,commentBlog);
router.delete('/deleteblog/:blogId', authMiddleware, deleteBlog);

module.exports = router;