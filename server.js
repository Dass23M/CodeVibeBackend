const { validateEnv } = require('./src/config/env');
validateEnv();

const connectDB = require('./src/config/db');
const app = require('./src/app');

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Code Vibe backend running on port ${PORT}`);
  });
});
