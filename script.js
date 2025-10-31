let quoteField = document.getElementById("quote");
let authorField = document.getElementById("author");
let dadVariants=["your dad","my dad","his dad","her dad","their dad","our dad","your dog's dad","the neighbour's dad","the postman's dad","the milkman's dad","the pizza guy's dad","the teacher's dad","the plumber's dad","the electrician's dad","the boss's dad","the intern's dad","the king's dad","the queen's dad","the president's dad","the alien's dad","the robot's dad","the AI's dad","the fish's dad","the cat's dad","the dog's dad","the chef's dad","the pilot's dad","the mechanic's dad","the barber's dad","the gamer’s dad","the coder's dad","the baker's dad","the firefighter's dad","the policeman's dad","the magician's dad","the neighbour's neighbour's dad","the ghost's dad","the vampire's dad","the werewolf's dad","the wizard's dad","the knight's dad","the dragon's dad","the troll's dad","the giant's dad","the clown's dad","the comedian's dad","the actor's dad","the singer's dad","the drummer's dad","the guitarist's dad","the librarian's dad","the scientist's dad","the astronaut's dad","the farmer's dad","the surfer's dad","the skater's dad","the hiker's dad","the biker's dad","the fisherman's dad","the sailor's dad","the diver's dad","the cook's dad","the bartender's dad","the waiter’s dad","the cashier's dad","the banker’s dad","the dentist's dad","the doctor’s dad","the nurse’s dad","the painter's dad","the sculptor's dad","the photographer's dad","the YouTuber's dad","the streamer’s dad","the influencer's dad","the carpenter's dad","the tailor's dad","the soldier's dad","the spy's dad","the detective's dad","the superhero's dad","the villain's dad","the narrator's dad","the developer's dad","the designer's dad","the tester's dad","the intern’s dad"];

async function generalQuote(){
    let response = await fetch("http://api.quotable.io/random");
    let data = await response.json();
    quoteField.innerHTML = data.content;
    authorField.innerHTML = data.author;
}

async function dadJoke(){
    let response = await fetch("https://icanhazdadjoke.com", {
        headers: {
            "Accept": "application/json"
        }
    });
    let data = await response.json();
    quoteField.innerHTML = data.joke;
    authorField.innerHTML = dadVariants[Math.floor(Math.random() * dadVariants.length)];
}

document.querySelector("#generalBtn").addEventListener("click", generalQuote);
document.querySelector("#dadBtn").addEventListener("click", dadJoke);