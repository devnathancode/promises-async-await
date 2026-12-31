// gerenciamento de usuarios;

const users = [
  { id: 1, name: 'nathan', age: 14 },
  { id: 2, name: 'carol', age: 12 },
  { id: 3, name: 'joao', age: 16 },
  { id: 4, name: 'pedro', age: 15 },
];

const buscarUsuario = (name) => {
  return new Promise((resolve, reject) => {
    let user;
    setTimeout(() => {
      user = users.find((u) => u.name === name);

      if (user) {
        resolve(user);
      } else {
        reject('usuario não encontrado');
      }
    }, 2000);
  });
};

// executando todas as promises;

const executar = async () => {
  try {
    const resultados = await Promise.allSettled([
      buscarUsuario('nathan'),
      buscarUsuario('carol'),
      buscarUsuario('marcos'),
    ]);

    for (const resultado of resultados) {
        if(resultado.status === 'fulfilled') {
            console.log(resultado);
        } else {
            throw new Error('usuario nao encontrado!')
        }
    }
  } catch (error) {
    console.log(`Erro encontrado: ${error.message}`);
  }
};

executar();
