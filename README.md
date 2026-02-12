# setup
cd api
npm install
npm install -D ts-node
npx prisma migrate dev --name init
npx prisma db seed
npx prisma generate
npm run start:dev
