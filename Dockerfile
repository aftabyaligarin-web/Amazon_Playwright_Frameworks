FROM mcr.microsoft.com/playwright:focal:v1.49.0

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npx playwright install --with-deps chromium

ENV BASE_URL=https://www.amazon.in
ENV HEADLESS=true
ENV CI=true

CMD ["npm", "run", "test"]
