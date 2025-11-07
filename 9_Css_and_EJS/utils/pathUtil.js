import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Move up one directory to get the main project directory
const rootDir = path.join(__dirname, '../');

export default rootDir;