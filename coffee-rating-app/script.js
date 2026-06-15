const coffees = [
{
    id:1,
    name:"Cappuccino",
    image:"https://images.unsplash.com/photo-1534778101976-62847782c213?w=600"
},
{
    id:2,
    name:"Latte",
    image:"https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600"
},
{
    id:3,
    name:"Espresso",
    image:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600"
},
{
    id:4,
    name:"Mocha",
    image:"https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600"
}
];

function initializeVotes(){

    if(!localStorage.getItem("coffeeVotes")){

        const votes = {};

        coffees.forEach(coffee=>{
            votes[coffee.id] = 0;
        });

        localStorage.setItem(
            "coffeeVotes",
            JSON.stringify(votes)
        );
    }
}

function getVotes(){
    return JSON.parse(
        localStorage.getItem("coffeeVotes")
    );
}

function vote(id){

    const votes = getVotes();

    votes[id]++;

    localStorage.setItem(
        "coffeeVotes",
        JSON.stringify(votes)
    );

    renderCards();
}

function renderCards(){

    const votes = getVotes();

    const container =
        document.getElementById("coffeeGrid");

    container.innerHTML = "";

    coffees.forEach(coffee=>{

        container.innerHTML += `
        <div class="card">

            <img src="${coffee.image}" alt="coffee">

            <div class="card-content">

                <h2>${coffee.name}</h2>

                <div class="badge">
                    Popular Drink
                </div>

                <div class="vote-count">
                    👍 ${votes[coffee.id]} Votes
                </div>

                <button
                    class="vote-btn"
                    onclick="vote(${coffee.id})">

                    Vote Now
                </button>

            </div>

        </div>
        `;
    });
}

initializeVotes();
renderCards();