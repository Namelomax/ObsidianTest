```python
@Override
protected void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);
    setContentView(R.layout.activity_main);

    EditText et1 = findViewById(R.id.numA);
    et1.requestFocus();

    getWindow().setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_STATE_VISIBLE);
}

```

 Obsidian умеет рендерить **Mermaid** прямо внутри заметок, так что это работает из коробки.

---

### 🔹 Вариант 2: Через плагин **Obsidian Projects**

[Obsidian Projects plugin](https://github.com/marcusolsson/obsidian-projects)  
Позволяет:
- организовывать задачи как в Trello / Notion,
- видеть Гант, канбан и список дел,
- интегрироваться с Dataview и Frontmatter (`.yaml`).

Ты можешь создать таблицу задач вроде:



- [x] Настроить окружение (start: 2025-10-13, end: 2025-10-15) ✅ 2025-10-13
- [ ] Реализовать API (start: 2025-10-16, end: 2025-10-25)
- [ ] UI (start: 2025-10-26, end: 2025-10-30) ^0461a0

onData
Интерфейс(Использование tools в чате, вместе с reasoning)
Добавить создание и редактирование промптов(Есть дефолтный, который нельзя редактировать но можно копировать)
Структурированно выдавать ответ вместо tools, использовать objects

Начать разбивать на систему агентов
Модель понимает разделы и редактирует
Оркестратор возвращает краткий ответ
Добавить базу данных surrealdb

