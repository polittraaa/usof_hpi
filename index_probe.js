import  express, { response } from 'express';
import  bodyParser from 'body-parser'; 
import session from 'express-session';
import cookieParser from "cookie-parser";
import  database  from './db.js';
import  cors from 'cors';
//import routes from "./controllers";
import bcrypt from 'bcrypt' 
const saltRounds = 10;

const app = express();
const PORT = 3001;
app.use(bodyParser.json());
app.use(cors());
app.use(cookieParser());
app.use(
    session({
        secret: "try to guess me b",
        saveUninitialized: false,
        resave: false,
        cookie:{
            maxAge: 60000 * 60,
        },
    })
);



// Authentication module
app.post('/api/auth/login', async(req, res) => {
    const {email, login, password} = req.body;
    
    try{
        const user = await database('users')
            .where({ email, login })
            .first();

        if (user) {
            const hash =  await database('users').password.where(user.id) 
            if (bycrypt.compare(password, hash)) {

                req.session.userId = user.id;
                req.session.visited = true;
        
                res.status(200).json({
                    message: 'Login successful',
                    user: { id: user.id, name: user.name, email: user.email, role: user.role }
                });
            }
        } else {
            res.status(400).json({ error: 'Invalid email or password' });
        }
    } catch(err){
        console.error(err);
        res.status(500).json({ error: 'Database error' })
    }
 });

 app.post('/api/auth/register', async(req, res) => { 
    const {email, login, password, name} = req.body;
    
    try{
        const hash = await bcrypt.hash(password, saltRounds);
        
        const [id] = await database('users').insert({
            login,
            password_hash: hash,
            full_name: name,
            email,
            picture: 'default.png',
            rating: 0,
            role: 'user',
            created_at: new Date(),
            is_email_confirmed: false
    });
    const newUser = await database('users').where({ id }).first();
    res.json(newUser);
    } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Registration failed' });
  }
  });

app.post('/api/auth/logout', (req, res) => { 
    req.session.destroy(err => {
        if (err) {
            console.error('Session destruction error:', err);
            return res.status(500).json({ error: 'Failed to log out' });
        }
        res.clearCookie('connect.sid'); // default session cookie name
        res.status(200).json({ message: 'Logout successful' });
    });
});

//app.post('/api/auth/password-reset/:confirm_token', (req, res));

app.listen(PORT, () => {
	console.log(`Listen at http://localhost:${PORT}`)
});