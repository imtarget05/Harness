/**
 * Object storage placeholder.
 * Simulates upload/download to cloud bucket.
 */
import * as fs from 'fs';
import * as path from 'path';

export class ObjectStorage {
  private bucketPath = path.resolve(process.cwd(), 'object-bucket');

  constructor() {
    if (!fs.existsSync(this.bucketPath)) {
      fs.mkdirSync(this.bucketPath);
    }
  }

  async upload(key: string, data: Buffer): Promise<string> {
    const filePath = path.join(this.bucketPath, key);
    fs.writeFileSync(filePath, data);
    return `object://${key}`;
  }

  async download(key: string): Promise<Buffer> {
    const filePath = path.join(this.bucketPath, key);
    return fs.readFileSync(filePath);
  }
}