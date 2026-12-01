
import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';

const PORT = process.env.PORT || 5000;
const CONNECTION_URL = process.env.MONGODB_URI;

if (!CONNECTION_URL) {
    console.error('MONGODB_URI não foi definida.');
    process.exit(1);
}

mongoose.set('useFindAndModify', false);

mongoose.connect(CONNECTION_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => {
    app.listen(PORT, () => {
        console.log(`Servidor rodando na porta ${PORT}`);
    });
})
.catch(error => {
    console.error('Erro ao conectar ao MongoDB:', error.message);
});
