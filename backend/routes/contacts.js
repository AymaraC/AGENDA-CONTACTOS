import express from "express"
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Crear un enrutador
const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Ruta al archivo JSON que funciona como base de datos
const dataPath = path.join(__dirname, '../data/contacts.json');

// RUTAS
// Obtener todos los contactos -> GET
router.get('/', (req, res) => {
    const contacts = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));    // Leemos los datos existentes
    res.json(contacts);
});

// Agregar un nuevo contacto -> POST
router.post('/', (req, res) => {
    const newContact = req.body;   // Obtenemos el nuevo contacto de la solicitud
    const contacts = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
    contacts.push(newContact)
    fs.writeFileSync(dataPath, JSON.stringify(contacts, null, 2));
    res.json({message: 'Contacto agregado: ', newContact})
});

// Actualizar un contacto existente
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const updateContact = req.body;
    let contacts = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
    contacts = contacts.map(contact => contact.id === id ? updateContact : contact)
    fs.writeFileSync(dataPath, JSON.stringify(contacts, null, 2));
    res.json({message: 'Contacto actualizado', contact: updateContact})

})

// Eliminamos un contacto -> DELETE
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    let contacts = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
    contacts = contacts.filter(contact => contact.id !== id);
    fs.writeFileSync(dataPath, JSON.stringify(contacts, null, 2));
    res.json({message: 'Contacto eliminado.'})
})

export default router;











