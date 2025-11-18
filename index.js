function classifyHero(name, xp) {
    let level;

    if (xp < 1000) {
        level = "Ferro"; 
    } else if (xp >= 1001 && xp <= 2000) {
        level = "Bronze";
    } else if (xp >= 2001 && xp <= 5000) {
        level = "Prata"; 
    } else if (xp >= 5001 && xp <= 7000) {
        level = "Ouro"; 
    } else if (xp >= 7001 && xp <= 8000) {
        level = "Platina"; 
    } else if (xp >= 8001 && xp <= 9000) {
        level = "Ascendente"; 
    } else if (xp >= 9001 && xp <= 10000) {
        level = "Imortal";
    } else { 
        level = "Radiante"; 
    }

    //  Output
    console.log(`The Hero named **${name}** is at the level of **${level}**`);
}


const heroesToTest = [
    { name: "Aragorn", xp: 550 },    
    { name: "Legolas", xp: 1500 },    
    { name: "Gandalf", xp: 6200 },    
    { name: "Elara", xp: 10500 },     
    { name: "Thorin", xp: 9500 },    
    { name: "Kael", xp: 7500 } 
];


for (let i = 0; i < heroesToTest.length; i++) {
    const hero = heroesToTest[i];
    classifyHero(hero.name, hero.xp);
}
