const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("./cloudinary");

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "pie/foods",
        allowed_formats: ["jpg", "jpeg", "png", "webp"]
    }
});

const profileStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "pie/profiles",
        allowed_formats: ["jpg", "jpeg", "png", "webp"]
    }
});

const upload = multer({ storage });
const profileUpload = multer({ storage: profileStorage });

upload.profileUpload = profileUpload;

module.exports = upload;