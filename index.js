//DB - 0 . Install and load lowDB

// let express = require('express');
//require vs import
import express from 'express';
import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node'

let app = express();
app.use('/', express.static('public'));

//DB - 1 - connect to lowdb
const defaultData = { paragraphs: [] };
const adapter = new JSONFile('db.json');
const db = new Low(adapter, defaultData);

await db.read();
// to parse json info from request body
app.use(express.json());

// let bodyParser = require('body-parser');
// app.use(bodyParser.json());

// app.get('/', function (request, response) {
//   response.send('This is the home page');
// });

// Add a route on the server to listen for POST requests
app.post('/newParagraph', function (request, response) {
    console.log(request.body);

    let currentDate = Date();
    let obj = {
        date: currentDate,
        text: request.body.paragraph
    }

    // DB - 2 - write value to the db
    db.data.paragraphs.push(obj);
    db.write()
        .then(() => {
            response.json({ task: "success uploading the paragraph to the DB" });
        });
});

// allParagraphs.push(obj);
// response.json({ task: "success" });

// add route to get the whole story
app.get('/showStory', function (request, response) {

    //DB - 3 - fetch value from the db
    db.read()
    .then(() => {
        let obj = { data: db.data.paragraphs };
        response.json(obj);
    });
});

app.listen(3000, function () {
    console.log('Listening at local host:3000');
});