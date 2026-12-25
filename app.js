fetch('http://api.weatherapi.com/v1/current.json?key=36125309980c4ba387f200525262412&q=Panadura')
    .then(response => response.json())
    .then(data => {
        console.log(data);
    });
