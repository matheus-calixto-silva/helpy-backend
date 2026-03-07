import 'dotenv/config';

const PORT = process.env.PORT;
const SECRET_KEY = process.env.SECRET!;

export const env = {
  port: PORT,
  secretKey: SECRET_KEY,
};
