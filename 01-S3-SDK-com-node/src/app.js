import 'dotenv/config';
import express from 'express';
import { routes } from './routes/index.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/bucket-files', routes);

app.get('/credentials', (request, response) => {
  return response.json({
    accessKey: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY_ID,
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
