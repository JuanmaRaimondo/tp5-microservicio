import mongoose from 'mongoose';

const conectarDB = async () => {
  await mongoose.connect('mongodb://127.0.0.1:27017/biblioteca');
  console.log('Conexión exitosa a MongoDB (biblioteca)');
};

export default conectarDB;
