const express = require('express');
const soap = require('soap');
const fs = require('fs');
const path = require('path');

const app = express();

let users = [
  { id: 1, name: 'Juan Pérez', email: 'juan@example.com' },
  { id: 2, name: 'Ana García', email: 'ana@example.com' }
];

const service = {
  UsersService: {
    UsersPort: {
      GetUser: function(args) {
        const user = users.find(u => u.id == args.id);
        if (!user) {
          throw new Error('User not found');
        }
        return { user: user };
      },
      CreateUser: function(args) {
        const { name, email } = args;
        if (!name || !email) {
          throw new Error('Missing fields');
        }
        const newUser = { id: users.length + 1, name, email };
        users.push(newUser);
        return { user: newUser };
      }
    }
  }
};

const xml = fs.readFileSync(path.join(__dirname, '..', 'wsdl.xml'), 'utf8');

app.listen(3002, function() {
  soap.listen(app, '/wsdl', service, xml);
  console.log('SOAP server running on http://localhost:3002/wsdl');
});