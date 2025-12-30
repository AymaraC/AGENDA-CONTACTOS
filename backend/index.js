// Importamos las dependencias
import path from 'path';
import express from 'express';
import cors from 'cors';
import contactsRoutes from './routes/contacts.js';
import { fileURLToPath } from 'url';
import { dirname } from 'path'

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());   // Cors se utiliza para que front se pueda comunicar con el servidor
app.use(express.json());      // Para la lectura de datos en formato JSON
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
// Para servir achivos estaticos del frontend
app.use(express.static(path.join(__dirname, '../public')));

// Rutas API
app.use('/api/contacts', contactsRoutes);

// Rutas para manejas
app.use((req, res) => {
    res.sendFile(path.resolve(__dirname, '..', 'public', 'index.html'))
})

// Iniciamos el servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})



