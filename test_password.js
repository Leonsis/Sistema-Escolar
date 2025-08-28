const bcrypt = require('bcryptjs');

const senha = '123456';
const hash = '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi';

console.log('Testando senha:', senha);
console.log('Hash no banco:', hash);

bcrypt.compare(senha, hash).then(result => {
    console.log('Senha válida:', result);
}).catch(err => {
    console.error('Erro:', err);
});