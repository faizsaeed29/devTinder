# Important Note
## app.use() - prefix based matching 
## app.get(), app.all(), app.post() ..... - use route based matching

# Creating Server using express 
- Create a repository
- Initialize the repo
- node_modules, package.json and package-lock.json
- Install express
- Create a server
- Listen to port 3000
- Write request handlers /test, /hello
- Install nodemon and update script file
- Difference b/w caret(^) and tilde(~)

# Route handlers and http methods

- initialize git 
- .gitignore
- create remote repo on git 
- Push all code to remote repo
- Play with routes 
- order of routes matters a lot
- Postman test call
- Write logic of GET, POST, PATCH, DELETE
- Explore routing and use of ?, *, (), + in the routes
- use of regex in routes /a/ , /.*fly$/
- Reading the query params in routes
- Reading the dynamic routes

# Multiple route handlers

- Multiple Route Handlers - Play with code
- next()
- next function and errors along with res.send()
- app.use("/route", rH, [rH2, rH3, rH4])

# Middlewares

- What is Middleware?
- How Express Js basically handles the requests behind the scene
- Difference b/w app.use() and app.all()
- Write a dummy auth for admin
- Write a dummy auth for user except login

# Error handlers

- Handle errors using app.use("/",(err, req, res, next)=>{})

# Databases and Schema

- Create a free cluster on mongodb
- Install mongoose
- Connect your application to the database clusterUrl/dbName
- call the connectDb function and connect to the database before server listen
- Create User Schema and user Model in model folder
- Create /signup api and post some data

# Diving into APIs

- JS Object vs JSON (difference)
- Add the express.json middleware to your app
- Make your POST /signup api dynamic to receive data from the end user
- Feed api GET /feed - to get all users
- Create a delete user api