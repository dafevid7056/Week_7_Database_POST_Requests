// console.log("Hello from the app.js file!");

window.addEventListener('load', function () {
    this.document.getElementById('submitParagraph').addEventListener('click', function () {
        let userInput = document.getElementById('newParagraph').value;
        console.log(userInput);

        // Create a JSON object to send to the server
        let obj = { paragraph: userInput };

        // Convert the JSON object to a string
        let jsonData = JSON.stringify(obj);

        // Respond to the client that the data was successfully stored

        alert("Your paragraph was submitted!");

        //Fetch request to send the info to the server: the paragraph text the user typed in.
        fetch('/newParagraph', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: jsonData
        })
            .then(function (response) {
                return response.json();
            })
            .then(function (data) {
                console.log(data);
            });

        document.getElementById('loadStory').addEventListener('click', function () {
            // get all of the paragraphs to read the whole story
            fetch('/showStory')
                .then(response => response.json())
                .then(data => {
                    document.getElementById('storyContent').innerHTML = '';
                    console.log(data.data);
                    for (let i = 0; i < data.data.length; i++) {
                        let string = data.data[i].date + ': ' + data.data[i].text + '\n\n';
                        let elt = document.createElement('p');
                        elt.innerHTML = string;
                        document.getElementById('storyContent').appendChild(elt);
                    }
                })
        });
    });
});