import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { AllergyType, PrismaClient } from '../generated/prisma/client.js';
import { Faker, hu } from '@faker-js/faker';
import 'dotenv/config';

const faker = new Faker({locale: hu}); 
 
const adapter = new PrismaMariaDb({
    host: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    port: Number(process.env.DATABASE_PORT),
    database: process.env.DATABASE_DB,
});
const db = new PrismaClient({ adapter });
 
async function main() {
    try {
        console.log('Seeding...');
        await db.category.createMany({
            data: [
                {name: "Tejtermék"},
                {name: "Zöldség"},
                {name: "Gyümölcs"},
                {name: "Konzerv"},
                {name: "Hús"},
                {name: "Elektronikai"}
            ]
        });


        for (let i = 0; i < 50; i++) {
            await db.product.create({
                data: {
                    name: faker.commerce.product(),
                    price: faker.number.int({min: 2000, max: 30000, multipleOf: 500}),
                    saleStart: faker.date.soon(),
                    allergy: faker.helpers.enumValue(AllergyType),
                    categoryId: faker.number.int({min: 1, max: 6})
                }
            })
        }
    } finally {
        db.$disconnect();
    }
}
main()