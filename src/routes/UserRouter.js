const router = require("express").Router();
const multer = require('multer');
const UserController = require("../controllers/Usercontroller");
const authMiddleware = require("../middlewares/authmiddleware"); 
const upload = multer();

router.post("/create-user", UserController.createUser);
router.post("/login-user", upload.none(),UserController.loginUser);
console.log("authMiddleware:", typeof authMiddleware);  // should be 'function'
console.log("getUsers:", typeof UserController.getUsers);

router.get("/fetch-user-list",authMiddleware,UserController.getUsers);
router.get("/fetch-user-list-by-id",authMiddleware,UserController.fetchUserListById);

router.post("/search-user", authMiddleware,upload.none(),UserController.searchUsers);
router.post("/update-active-flag", authMiddleware,upload.none(),UserController.updateActiveFlag);
router.post("/create-promo-code", authMiddleware,upload.none(),UserController.createPromoCode);
router.get("/fetch-promo-code",authMiddleware,UserController.fetchPromoCode);
router.get("/fetch-payment-history",authMiddleware,UserController.fetchPaymentHistory);

//router.get("/", UserController.getUsers); 

module.exports = router;