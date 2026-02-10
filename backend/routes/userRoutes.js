const express=require('express');
const {registerController,loginController,logoutController,authController,saveBlog,getSavedBlogs} =require( '../controllers/userController');
const authMiddleware =require( "../middleware/authMiddleware.js");
const router = express.Router();


router.post("/register",registerController);


router.post("/login",loginController);


router.post("/logout",logoutController);


router.get("/me",authController);

router.patch('/saveblog/:id',authMiddleware,saveBlog);

router.get('/getsaveblog',authMiddleware,getSavedBlogs);
module.exports= router;