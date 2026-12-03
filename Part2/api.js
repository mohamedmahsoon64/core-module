
const http = require('http');
const fs = require('fs');
const path = require('path');

const usersFilePath = path.join(__dirname, 'users.json');

function readUsers() {
  return JSON.parse(fs.readFileSync(usersFilePath, 'utf-8'));
}

function writeUsers(users) {
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2), 'utf-8');
}

const server = http.createServer((req, res) => {
  const { method } = req;
  const parsedUrl = new URL(req.url, 'http://localhost:3000');
  const parts = parsedUrl.pathname.split('/');
  const userId = parts[2];

  // GET all users
  if (method === 'GET' && parsedUrl.pathname === '/user') {
    try {
      const users = readUsers();

      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      return res.end(JSON.stringify(users));
    } catch (error) {
      res.statusCode = 500;
      return res.end('Server Error');
    }
  }

  // POST new user
  else if (method === 'POST' && parsedUrl.pathname === '/user') {
    let body = '';

    req.on('data', (chunk) => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const newUser = JSON.parse(body);

        if (
          !newUser.name ||
          !newUser.email ||
          typeof newUser.age !== 'number' ||
          newUser.age < 0
        ) {
          res.statusCode = 400;
          return res.end('Please provide valid name, email and age');
        }

        const users = readUsers();
        const email = newUser.email.trim().toLowerCase();

        for (const id in users) {
          if (users[id].email.toLowerCase() === email) {
            res.statusCode = 409;
            return res.end('Email already exists');
          }
        }

        const id = Date.now().toString();

        const user = {
          id,
          name: newUser.name.trim(),
          email,
          age: newUser.age
        };

        users[id] = user;

        writeUsers(users);

        res.statusCode = 201;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(user));

      } catch (error) {
        res.statusCode = 400;
        res.end('Invalid JSON or request data');
      }
    });
  }

  // GET user by ID
  else if (method === 'GET' && parts.length === 3 && parts[1] === 'user' && userId) {
    try {
      const users = readUsers();

      if (!users[userId]) {
        res.statusCode = 404;
        return res.end('User not found');
      }

      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(users[userId]));

    } catch (error) {
      res.statusCode = 500;
      res.end('Server Error');
    }
  }

  // PATCH user
  else if (method === 'PATCH' && parts.length === 3 && parts[1] === 'user' && userId) {
    let body = '';

    req.on('data', (chunk) => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const updates = JSON.parse(body);
        const users = readUsers();

        if (!users[userId]) {
          res.statusCode = 404;
          return res.end('User not found');
        }

        if (
          updates.name === undefined &&
          updates.age === undefined &&
          updates.email === undefined
        ) {
          res.statusCode = 400;
          return res.end('No data to update');
        }

        if (updates.name !== undefined) {
          if (typeof updates.name !== 'string' || !updates.name.trim()) {
            res.statusCode = 400;
            return res.end('Invalid name');
          }
          users[userId].name = updates.name.trim();
        }

        if (updates.age !== undefined) {
          if (typeof updates.age !== 'number' || updates.age < 0) {
            res.statusCode = 400;
            return res.end('Invalid age');
          }
          users[userId].age = updates.age;
        }

        if (updates.email !== undefined) {
          if (typeof updates.email !== 'string' || !updates.email.trim()) {
            res.statusCode = 400;
            return res.end('Invalid email');
          }

          const email = updates.email.trim().toLowerCase();

          for (const id in users) {
            if (id !== userId && users[id].email.toLowerCase() === email) {
              res.statusCode = 409;
              return res.end('Email already exists');
            }
          }

          users[userId].email = email;
        }

        writeUsers(users);

        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(users[userId]));

      } catch (error) {
        res.statusCode = 400;
        res.end('Invalid JSON or request data');
      }
    });
  }

  // DELETE user
  else if (method === 'DELETE' && parts.length === 3 && parts[1] === 'user' && userId) {
    try {
      const users = readUsers();

      if (!users[userId]) {
        res.statusCode = 404;
        return res.end('User not found');
      }

      delete users[userId];
      writeUsers(users);

      res.statusCode = 200;
      res.end(JSON.stringify({
        code: 200,
        message: 'User deleted successfully'
    }));

    } catch (error) {
      res.statusCode = 500;
      res.end('Server Error');
    }
  }

  else {
    res.statusCode = 404;
    res.end('Route not found');
  }
});

server.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
