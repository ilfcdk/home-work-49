# React TypeScript UserProfile Test Project

Цей проєкт демонструє:

- React + TypeScript
- Асинхронні запити до API (`fetch`)
- Тестування компонентів за допомогою **Vitest** та **@testing-library/react**
- Використання кастомних матчерів **jest-dom**

---

## 📁 Структура проєкту
```
my-react-app/
├─ src/
│ └─ components/
│ ├─ UserProfile.tsx
│ └─ UserProfile.test.tsx
├─ vitest.setup.ts
├─ vitest.config.ts
├─ tsconfig.json
└─ package.json
```

## 🧩 Компонент UserProfile
```
Виконує GET-запит до API https://jsonplaceholder.typicode.com/users/1

Відображає:
Індикатор завантаження під час запиту
Дані користувача після успішного запиту
Повідомлення про помилку при невдалому запиті
```

## 🛠 Тести

```
Використовується Vitest + @testing-library/react
Мокування API через vi.spyOn(globalThis, "fetch")

Перевіряються сценарії:
loading (індикатор завантаження)
success (коректне відображення даних)
error (мережеві помилки або статуси API ≠ 200)
```