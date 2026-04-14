// 导入必要的模块
import express from 'express'; // Express框架，用于创建Web服务器
import multer from 'multer'; // 处理文件上传的中间件
import path from 'path'; // 处理文件路径
import cors from 'cors'; // 处理跨域请求
import fs from 'fs'; // 文件系统操作
import { fileURLToPath } from 'url'; // 获取当前文件路径

// 获取__dirname（当前文件所在目录的绝对路径）
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 创建Express应用实例
const app = express();
// 服务器端口
const PORT = 3002;

// 启用CORS（跨域资源共享），允许前端从不同域名访问
app.use(cors());
// 解析JSON请求体
app.use(express.json());

// 定义上传目录路径
const uploadDir = path.join(__dirname, 'uploads');
// 确保上传目录存在，如果不存在则创建
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// 配置multer存储选项
const storage = multer.diskStorage({
  // 设置文件存储的目标目录
  destination: function (req, file, cb) {
    cb(null, uploadDir); // 第一个参数是错误对象，null表示没有错误
  },
  // 设置文件的命名规则
  filename: function (req, file, cb) {
    // 生成唯一的文件后缀，避免文件名冲突
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    // 构建文件名：字段名-时间戳-随机数.扩展名
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// 创建multer实例，使用上面配置的存储选项
const upload = multer({ storage: storage });

// 模拟数据库存储图片信息（实际项目中应该使用真实的数据库）
let images = [];

// 上传图片接口
app.post('/api/upload', upload.single('image'), (req, res) => {
  try {
    // 检查是否有文件被上传
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // 构建图片信息对象
    const imageInfo = {
      id: Date.now(), // 使用时间戳作为唯一ID
      filename: req.file.filename, // 上传后的文件名
      path: `/uploads/${req.file.filename}`, // 访问路径
      originalname: req.file.originalname, // 原始文件名
      size: req.file.size, // 文件大小（字节）
      mimetype: req.file.mimetype, // 文件类型
      uploadedAt: new Date().toISOString() // 上传时间
    };

    // 将图片信息添加到模拟数据库中
    images.push(imageInfo);
    // 返回图片信息给前端
    res.json(imageInfo);
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 获取所有图片接口
app.get('/api/images', (req, res) => {
  // 返回所有已上传的图片信息
  res.json(images);
});

// 提供静态文件访问，让前端可以直接访问上传的图片
app.use('/uploads', express.static(uploadDir));

// 启动服务器
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});