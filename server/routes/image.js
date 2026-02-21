const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const router = express.Router();

// 업로드 디렉토리 생성
const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        const name = `${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`;
        cb(null, name);
    }
});

const fileFilter = (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new Error('JPG, PNG, WebP 파일만 업로드 가능합니다.'));
};

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 2 * 1024 * 1024 } // 2MB
});

// POST /api/image/upload - 이미지 업로드
router.post('/upload', upload.array('images', 10), (req, res) => {
    try {
        const files = req.files.map(file => ({
            id: path.basename(file.filename, path.extname(file.filename)),
            filename: file.filename,
            url: `/uploads/${file.filename}`,
            size: file.size
        }));
        res.json({ success: true, files });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 1시간 후 파일 자동 삭제 스케줄러
function scheduleDelete(filepath) {
    setTimeout(() => {
        if (fs.existsSync(filepath)) {
            fs.unlink(filepath, (err) => {
                if (!err) console.log(`자동 삭제: ${filepath}`);
            });
        }
    }, 60 * 60 * 1000);
}

module.exports = router;
