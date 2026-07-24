import { S3 } from '../config/aws.js';
import { ListObjectsCommand } from '@aws-sdk/client-s3';

export class S3Service {
  constructor() {
    this.bucketName = process.env.S3_BUCKET_NAME;
  }

  async listObjects(prefix = '') {
    try {
      const params = {
        Bucket: this.bucketName,
        Prefix: prefix,
      };

      const result = await S3.send(new ListObjectsCommand(params));

      return result.Contents || [];
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
}
