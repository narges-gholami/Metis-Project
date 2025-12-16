//tipy js for herobanner

tippy('#Decentralizationi', {
    content: 'Decentralization or decentralisation is the process by which the activities of an organization, particularly those related to planning and decision-making, are distributed or delegated away from a central, authoritative location or group and given to smaller factions within it',
  });

tippy('#Ethereumi', {
    content: 'Ethereum is a decentralized blockchain with smart contract functionality. Ether is the native cryptocurrency of the platform. Among cryptocurrencies, ether is second only to bitcoin in market capitalization. It is open-source software. Ethereum was conceived in 2013 by programmer Vitalik Buterin',
  });


///////////////////////

// typer js

let app1 = document.getElementById('typer1');

let typewriter1 = new Typewriter(app1, {
    loop: true
});

typewriter1.typeString('cheaper')
    .pauseFor(2500)
    .deleteAll()
    .typeString('faster')
    .pauseFor(2500)
    .deleteAll()
    .typeString('easier')
    .pauseFor(2500)
    .start();



let app2 = document.getElementById('typer2');

let typewriter2 = new Typewriter(app2, {
    loop: true
});

typewriter2.typeString('faster')
    .pauseFor(2500)
    .deleteAll()
    .typeString('cheaper')
    .pauseFor(2500)
    .deleteAll()
    .typeString('easier')
    .pauseFor(2500)
    .start();
    


let app3 = document.getElementById('typer3');

let typewriter3 = new Typewriter(app3, {
    loop: true
});

typewriter3.typeString('easier')
    .pauseFor(2500)
    .deleteAll()
    .typeString('cheaper')
    .pauseFor(2500)
    .deleteAll()
    .typeString('faster')
    .pauseFor(2500)
    .start();
    