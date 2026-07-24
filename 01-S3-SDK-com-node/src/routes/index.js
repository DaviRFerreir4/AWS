import { Router } from 'express';
import { S3Service } from '../services/s3.js';

const routes = Router();
const s3Service = new S3Service();

routes.get('/', async (request, response) => {
  try {
    const prefix = request.query.prefix || '';

    const files = await s3Service.listObjects(prefix);

    const fileList = files.map((file) => ({
      key: file.Key,
      size: file.Size,
      lastModified: file.LastModified,
      eTag: file.ETag,
    }));

    return response.json({ files: fileList, count: fileList.length });
  } catch (error) {
    console.log(error);
    return response
      .status(500)
      .json({ message: error.message || 'Unexpected error', error });
  }
});

export { routes };
