const bcrypt = require('bcryptjs');

const senha = '123456';

bcrypt.hash(senha, 10).then(hash => {
    console.log('Senha:', senha);
    console.log('Hash correto:', hash);

    // Testar se funciona
    return bcrypt.compare(senha, hash);
}).then(result => {
    console.log('Teste da senha:', result);
}).catch(err => {
    console.error('Erro:', err);
});