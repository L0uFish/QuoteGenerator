const RANDOM_API_KEY = "8ouKiDdT9S4xjCWJcP4Uxg==q5rAFPNSaY4firNH";

let quoteField = document.getElementById("quote");
let authorField = document.getElementById("author");
let variants = [
  "your", "my", "his", "her", "their", "our", "your dog's", "the neighbour's",
  "the postman's", "the milkman's", "the pizza guy's", "the teacher's",
  "the plumber's", "the electrician's", "the boss's", "the intern's",
  "the king's", "the queen's", "the president's", "the alien's", "the robot's",
  "the AI's", "the fish's", "the cat's", "the dog's", "the chef's",
  "the pilot's", "the mechanic's", "the barber's", "the gamer’s", "the coder's",
  "the baker's", "the firefighter's", "the policeman's", "the magician's",
  "the neighbour's neighbour's", "the ghost's", "the vampire's",
  "the werewolf's", "the wizard's", "the knight's", "the dragon's",
  "the troll's", "the giant's", "the clown's", "the comedian's", "the actor's",
  "the singer's", "the drummer's", "the guitarist's", "the librarian's",
  "the scientist's", "the astronaut's", "the farmer's", "the surfer's",
  "the skater's", "the hiker's", "the biker's", "the fisherman's",
  "the sailor's", "the diver's", "the cook's", "the bartender's",
  "the waiter’s", "the cashier's", "the banker’s", "the dentist's",
  "the doctor’s", "the nurse’s", "the painter's", "the sculptor's",
  "the photographer's", "the YouTuber's", "the streamer’s", "the influencer's",
  "the carpenter's", "the tailor's", "the soldier's", "the spy's",
  "the detective's", "the superhero's", "the villain's", "the narrator's",
  "the developer's", "the designer's", "the tester's", "the intern’s"
];
async function generalQuote(){
    let response = await fetch("https://api.api-ninjas.com/v2/randomquotes", {
        headers: {
            "X-Api-Key": RANDOM_API_KEY
        }
    });
    let data = await response.json();
    quoteField.innerHTML = data[0].quote;
    if (data[0].author === ""){
        authorField.innerHTML = "Unknown Author";
    } else {
    authorField.innerHTML = "~ " + data[0].author + " ~";
    }
}

async function dadJoke(){
    let response = await fetch("https://icanhazdadjoke.com", {
        headers: {
            "Accept": "application/json"
        }
    });
    let data = await response.json();
    quoteField.innerHTML = data.joke;
    authorField.innerHTML = "~ " + variants[Math.floor(Math.random() * variants.length)] + " dad " + " ~";
}

async function catFact(){
    let response = await fetch("https://meowfacts.herokuapp.com/");
    let data = await response.json();
    quoteField.innerHTML = data.data[0];
    authorField.innerHTML = "~ " + variants[Math.floor(Math.random() * variants.length)] + " cat" + " ~";
}

async function dogFact(){
    let response = await fetch("https://dogapi.dog/api/v2/facts?limit=1");
    let data = await response.json();
    quoteField.innerHTML = data.data[0].attributes.body;
    authorField.innerHTML = "~ " + variants[Math.floor(Math.random() * variants.length)] + " Dog" + " ~";
}

document.querySelector("#generalBtn").addEventListener("click", generalQuote);
document.querySelector("#dadBtn").addEventListener("click", dadJoke);
document.querySelector("#catBtn").addEventListener("click", catFact);
document.querySelector("#dogBtn").addEventListener("click", dogFact);