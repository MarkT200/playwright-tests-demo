# Playwright tests for playwright.dev

E2E-тесты на Playwright (TypeScript) для сайта https://playwright.dev.

## Что проверяют тесты
1. **Тексты на странице** — заголовок, title, слоган, кнопка «Get started».
2. **Интерактивные элементы и форма поиска** — открытие окна поиска, ввод запроса, появление результатов.
3. **Переход на другую страницу** — клик «Get started» → `/docs/intro`, проверка URL и заголовка.
4. **Комбинированный сценарий** — поиск → переход по результату.

## Запуск
```bash
npm install
npx playwright install chromium
npm test
npm run report   # HTML-отчёт
```

## Результат прогона
![Результат тестов](screenshots/tests-passed.png)
