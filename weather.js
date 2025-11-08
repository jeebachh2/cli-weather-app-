import axios from 'axios';
import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question('enter city name: ', async (city) => {
    const apiKey = 'a9392b88ce27b0be81703de7194945d0';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    try{
        const response = await axios.get(url);
        console.log(`city Name: ${response.data.name}`);
        console.log(`current temperature in : ${response.data.main.temp}`);
        console.log(`Weather description: ${response.data.weather[0].description}`);

    } catch(err) {
        console.error("Error message: ", err.message);
    }finally {
        rl.close();
    }
})