import knex from "knex";

const database = knex({
    client: 'mysql2',
    connection: {
        host: '127.0.0.1',
        user: 'root',
        port: 3306,
        password: '2710A',
        database: 'usof_db'
    }
});

export default database;