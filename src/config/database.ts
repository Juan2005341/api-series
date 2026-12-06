import mongoose from 'mongoose';

export async function connectDatabase(): Promise<void> {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error('A variável MONGODB_URI não está definida no ficheiro .env');
  }

  try {
    await mongoose.connect(uri);
    console.log('Ligado ao MongoDB Atlas com sucesso!');
  } catch (error) {
    console.error('Erro ao ligar ao MongoDB Atlas:', error);
    process.exit(1);
  }
}