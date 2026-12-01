const path = require('path');
const fs = require('fs');
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');

const UPLOAD_DIR = path.join(__dirname, '..', 'uploads');
const PHOTOS_DIR = path.join(UPLOAD_DIR, 'photos');
const LOGOS_DIR = path.join(UPLOAD_DIR, 'logos');

[UPLOAD_DIR, PHOTOS_DIR, LOGOS_DIR].forEach((dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

const ALLOWED_MIME_TYPES = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

function createImageUpload(targetSubdir) {
  const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
      cb(null, path.join(UPLOAD_DIR, targetSubdir));
    },
    filename: (_req, file, cb) => {
      const ext = ALLOWED_MIME_TYPES[file.mimetype];
      if (!ext) {
        return cb(new Error('Unsupported file format.'));
      }
      cb(null, `${targetSubdir}-${uuidv4()}${ext}`);
    },
  });

  return multer({
    storage,
    limits: {
      fileSize: 2 * 1024 * 1024, // 2 MB strict limit
      files: 1,
    },
    fileFilter: (_req, file, cb) => {
      if (!ALLOWED_MIME_TYPES[file.mimetype]) {
        return cb(new Error('Only JPG, PNG, and WEBP image files are allowed.'));
      }
      cb(null, true);
    },
  });
}

module.exports = {
  uploadPhoto: createImageUpload('photos'),
  uploadLogo: createImageUpload('logos'),
  UPLOAD_DIR,
};
