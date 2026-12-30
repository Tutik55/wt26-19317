
const express = require('express');
const Sequelize = require('sequelize');

const app = express();
app.use(express.json());

const sequelize = new Sequelize('lv10', 'root', '', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false
});

const Oprema = sequelize.define('Oprema', {
    naziv: {
        type: Sequelize.STRING,
        allowNull: false
    },
    stanje: {
        type: Sequelize.STRING,
        allowNull: false,
        validate: {
            isIn: {
                args: [['dostupna', 'zauzeta', 'naServisu']],
                msg: 'Nedozvoljeno stanje opreme'
            }
        }
    }
});

const dozvoljenePromjene = {
    dostupna: ['zauzeta', 'naServisu'],
    zauzeta: ['dostupna'],
    naServisu: ['dostupna']
};

app.get('/oprema', async (req, res) => {
    try {
        const oprema = await Oprema.findAll();
        res.json(oprema);
    } catch (greska) {
        res.status(500).json({
            poruka: greska.message
        });
    }
});

app.put('/oprema/:id/stanje', async (req, res) => {
    try {
        const oprema = await Oprema.findByPk(req.params.id);
        const novoStanje = req.body.stanje;

        if (!oprema) {
            return res.status(404).json({
                poruka: 'Oprema nije pronadjena'
            });
        }

        if (!['dostupna', 'zauzeta', 'naServisu'].includes(novoStanje)) {
            return res.status(400).json({
                poruka: 'Nepostojece stanje opreme'
            });
        }

        if (!dozvoljenePromjene[oprema.stanje].includes(novoStanje)) {
            return res.status(400).json({
                poruka: 'Promjena stanja nije dozvoljena'
            });
        }

        oprema.stanje = novoStanje;
        await oprema.save();

        res.status(200).json({
            poruka: 'Stanje je uspjesno promijenjeno',
            oprema: oprema
        });

    } catch (greska) {
        res.status(500).json({
            poruka: greska.message
        });
    }
});

async function pokreni() {
    try {
        await sequelize.sync();

        await Oprema.findOrCreate({
            where: { naziv: 'Laptop' },
            defaults: { stanje: 'dostupna' }
        });

        await Oprema.findOrCreate({
            where: { naziv: 'Projektor' },
            defaults: { stanje: 'zauzeta' }
        });

        await Oprema.findOrCreate({
            where: { naziv: 'Monitor' },
            defaults: { stanje: 'naServisu' }
        });

        app.listen(3000, () => {
            console.log('Server radi na portu 3000');
        });

    } catch (greska) {
        console.log('Greska:', greska.message);
    }
}

pokreni();
