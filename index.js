// import AdminJS from 'adminjs'
// import express from 'express'
// import Plugin from '@adminjs/express'
// import { Adapter, Database, Resource } from '@adminjs/sql'

// import bodyParser from 'body-parser'
// import bcrypt from 'bcrypt' 
// import cors from 'cors'
// import knex from 'knex'
// import session from 'express-session';

// // database
// import db from "./db.js";

// // import controllers
// // Authentication 
// import handleRegister from "./controllers/auth/register.js";
// import handleLogin from "./controllers/auth/login.js";
// import handleLogout from "./controllers/auth/logout.js";
// import handlePasswordReset from "./controllers/auth/password_reset.js";
// import handlePasswordResetConfirm from "./controllers/auth/password_reset_confirm.js";

// AdminJS.registerAdapter({
//   	Database,
// 	Resource,
// })

// async function start() {
// 	const app = express();
//   	const PORT = 3001;

//   	const database = await new Adapter('mysql2', {
// 		host: '127.0.0.1',
// 		port: 3306,
// 		user: 'root',
// 		password: '2710A',
// 		database: 'usof_db',
//   	}).init();

//   	const admin = new AdminJS({
//       	resources: [
// 			{ resource: database.table('users') },
// 			{ resource: database.table('posts') },
// 			{ resource: database.table('categories') },
// 			{ resource: database.table('post_categories') },
// 			{ resource: database.table('comments') },
// 			{ resource: database.table('likes') },
// 			{ resource: database.table('password_resets') },
//       	],
//     });

//     admin.watch();

// 	const router = Plugin.buildRouter(admin);

//     app.use(admin.options.rootPath, router);
//     app.use(bodyParser.json());
//     app.use(session({
//         secret: process.env.SESSION_SECRET,
//         resave: false,                        // не сохранять сессию, если она не изменена
//         saveUninitialized: false,             // не создавать сессию до первого использования
//         cookie: { secure: false }             // для разработки secure: false, в проде с HTTPS нужно secure: true
//     }));

//     app.use(express.urlencoded({ extended: true }))
//     app.use(express.json())
//     app.use(cors())

//   	//get
//   	app.get('/', cors(), async(req, res) => {
//       	res.send('getting root')
//  	})

//   	//post
// 	app.post('/api/auth/login', (req, res) => { login.handleLogin(req, res, db, bcrypt) });
// 	app.post('/api/auth/register', (req, res) => { register.handleRegister(req, res, db, bcrypt) });
// 	app.post('/api/auth/logout', (req, res) => { handleLogout(req, res) });
// 	app.post('/api/auth/password-reset/:confirm_token', (req, res));
	
// 	app.listen(PORT, () => {
// 		console.log(`Listen at http://localhost:${PORT}`)
// 	});
// }

// start()