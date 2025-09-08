// /login --> post = success/fail

async function handleLogin(req, res, db, bcrypt) {
    const { email, login, password } = req.body;
    if (!login || !email || !password) {
        return res.status(400).json('Incorrect form submission');
    }
    db.select('login', 'email', 'password').from('users')
    if (req.body.email === database.users.email 
        && req.body.password === database.users.password) {
            res.json('success'); 
    } else {
        res.status(400).json('error logging in');
    }
}