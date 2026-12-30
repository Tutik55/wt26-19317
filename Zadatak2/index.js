
const Sequelize = require('sequelize');

const sequelize = new Sequelize('lv10', 'root', '', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false
});

const Biljeska = sequelize.define('Biljeska', {
    tekst: {
        type: Sequelize.TEXT,
        allowNull: false
    }
});

function maskirajOznake(tekst, sveCifre) {
    const regex = /\[([A-Z]{3})-([0-9]{2})([0-9]{2})\]/g;

    if (sveCifre) {
        return tekst.replace(regex, '[$1-****]');
    }

    return tekst.replace(regex, '[$1-**$3]');
}

async function pokreni() {
    try {
        await sequelize.sync();

        await Biljeska.findOrCreate({
            where: {
                tekst: 'Oznake su [ABC-1234] i [XYZ-5678].'
            }
        });

        const biljeske = await Biljeska.findAll();

        for (const biljeska of biljeske) {
            console.log('Original:');
            console.log(biljeska.tekst);

            console.log('Maskiranje svih cifara:');
            console.log(maskirajOznake(biljeska.tekst, true));

            console.log('Maskiranje prve dvije cifre:');
            console.log(maskirajOznake(biljeska.tekst, false));
        }

    } catch (greska) {
        console.log('Greska:', greska.message);
    } finally {
        await sequelize.close();
    }
}

pokreni();
