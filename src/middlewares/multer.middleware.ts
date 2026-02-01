import multer from "multer";
import { ensureUploadsDir } from "../utils/ensureUploadsDir";

// Set storage engine
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    ensureUploadsDir("uploads");
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});

// File filter for images only
const fileFilter = (req: any, file: any, cb: any) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed!"), false);
  }
};

const upload = multer({ storage, fileFilter });

export default upload;
