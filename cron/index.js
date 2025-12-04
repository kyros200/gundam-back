const axios = require('axios');
const cron = require('node-cron');
const K = require("../database/KnexConnection");

const getAllCards = cron.schedule('0 0 * * *', async () => {
    actualRequest = 0;
    console.log("Job has started...")
    const response = await axios.get('https://apitcg.com/api/gundam/cards?limit=100&page=1', {headers: {'x-api-key': process.env.API_KEY}})

    totalRequests = Math.ceil(response.data.total / 100);
    console.log(`${response.data.total} cards found, it will need ${totalRequests} requests!`)

    actualRequest = actualRequest + 1;
    console.log(`${actualRequest} de ${totalRequests} done!`)

    await upsertCards(response.data.data);

    for(let i = 2; i <= totalRequests; i++) {
        await new Promise(resolve => setTimeout(resolve, 100));
        const response = await axios.get(`https://apitcg.com/api/gundam/cards?limit=100&page=${i}`, {headers: {'x-api-key': process.env.API_KEY}})
        await upsertCards(response.data.data);  
        actualRequest = actualRequest + 1;
        console.log(`${actualRequest} de ${totalRequests} done!`)
    }
    
    console.log("Success!")
});

const formatCards = (list) => {
    return list.map((card) => {
        return {
            id: card.id,
            rarity: card.rarity.replaceAll(' ', ''),
            name: card.name,
            imageUrl: card.images.large,
            level: card.level,
            cost: card.cost,
            color: card.color,
            cardType: card.cardType,
            trait: card.trait,
            link: card.link,
            ap: card.ap,
            hp: card.hp,
            effect: card.effect,
        }
    })
}

const upsertCards = async (list) => {
    try {
        await K('card').insert(formatCards(list)).onConflict('id').merge();
    } catch (e) {
        console.log("ERROR ON UPSERT CARDS = ", e.sqlMessage)
    }
}

const start = () => {
    getAllCards.start();
}

module.exports = { start };