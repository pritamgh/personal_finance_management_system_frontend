## Create App using Next.js:

npx create-next-app@latest
-- provide all details for setup

## Install Chakra UI (for Next.js pages):

npm i @chakra-ui/react @emotion/react
npx @chakra-ui/cli snippet add
-- then add the necessary components

## Run App:

npm run dev

## Format Code:

npm install --save-dev prettier

Create a .prettierrc config file:
{
"semi": true,
"singleQuote": true,
"trailingComma": "es5",
"printWidth": 80,
"tabWidth": 2
}

then run:
npx prettier --write .

---

**For PROD:**

npm run build
npm run start
