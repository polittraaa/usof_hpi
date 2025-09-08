export default {
  development: {
    client: 'mysql2',
    connection: {
      host: '127.0.0.1',
      user: 'root',
      password: '2710A',
      database: 'usof_db',
      port: 3306,
    },
    migrations: {
      directory: './migrations'
    }
  }
};
