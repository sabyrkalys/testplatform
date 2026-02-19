const questionsBank = [
{
question: "Что выведет код?\nint x = 10;\nint y = x++;\nConsole.WriteLine(y);",
options: ["10", "11", "Ошибка", "0"],
correct: 0,
difficulty: 2,
topic: "Operators"
},

{
question: "Какой тип является ссылочным?",
options: ["int", "double", "struct", "class"],
correct: 3,
difficulty: 1,
topic: "Types"
},

{
question: "Что делает оператор ??",
options: [
"Проверяет тип",
"Проверяет на null и возвращает значение по умолчанию",
"Создает nullable тип",
"Оператор сравнения"
],
correct: 1,
difficulty: 2,
topic: "Operators"
},

{
question: "Что произойдет при делении int на int?",
options: [
"Всегда double",
"Целочисленное деление",
"Ошибка компиляции",
"Автоматическое округление вверх"
],
correct: 1,
difficulty: 1,
topic: "Types"
},

{
question: "Что выведет код?\nConsole.WriteLine(5 / 2.0);",
options: ["2", "2.5", "3", "Ошибка"],
correct: 1,
difficulty: 1,
topic: "Types"
},

{
question: "Можно ли наследоваться от нескольких классов?",
options: ["Да", "Нет", "Только через интерфейсы", "Только abstract"],
correct: 2,
difficulty: 2,
topic: "OOP"
},

{
question: "Что означает sealed?",
options: [
"Класс нельзя создать",
"Класс нельзя наследовать",
"Метод обязателен к переопределению",
"Тип становится struct"
],
correct: 1,
difficulty: 2,
topic: "OOP"
},

{
question: "Какой модификатор делает член доступным только внутри сборки?",
options: ["private", "public", "internal", "protected"],
correct: 2,
difficulty: 2,
topic: "OOP"
},

{
question: "Что произойдет?\nList<int> list = new List<int>();\nlist[0] = 5;",
options: [
"Добавится элемент",
"ArgumentOutOfRangeException",
"NullReferenceException",
"Ничего"
],
correct: 1,
difficulty: 2,
topic: "Collections"
},

{
question: "Какой метод добавляет элемент в List?",
options: ["Insert()", "Add()", "Push()", "Append()"],
correct: 1,
difficulty: 1,
topic: "Collections"
},

{
question: "Что выведет код?\nint a = 5;\nvoid Change(int x){ x = 10; }\nChange(a);\nConsole.WriteLine(a);",
options: ["10", "5", "Ошибка", "0"],
correct: 1,
difficulty: 2,
topic: "Methods"
},

{
question: "Что делает ref?",
options: [
"Передает копию",
"Передает по ссылке",
"Создает ссылочный тип",
"Делает параметр необязательным"
],
correct: 1,
difficulty: 2,
topic: "Methods"
},

{
question: "Что произойдет при throw без catch?",
options: [
"Программа продолжит работу",
"Программа завершится",
"Ошибка компиляции",
"Игнорируется"
],
correct: 1,
difficulty: 1,
topic: "Exceptions"
},

{
question: "Что возвращает FirstOrDefault?",
options: [
"Всегда первый элемент",
"Первый элемент или default",
"Последний элемент",
"Коллекцию"
],
correct: 1,
difficulty: 2,
topic: "LINQ"
},

{
question: "Что такое делегат?",
options: [
"Тип, представляющий ссылку на метод",
"Интерфейс",
"Класс коллекции",
"Тип исключения"
],
correct: 0,
difficulty: 2,
topic: "Delegates"
},

{
question: "Что выведет код?\nFunc<int,int> f = x => x * 2;\nConsole.WriteLine(f(3));",
options: ["6", "3", "Ошибка", "0"],
correct: 0,
difficulty: 2,
topic: "Delegates"
},

{
question: "Что делает await?",
options: [
"Создает поток",
"Блокирует поток",
"Ожидает завершения Task",
"Вызывает GC"
],
correct: 2,
difficulty: 2,
topic: "Async"
},

{
question: "Можно ли использовать await вне async?",
options: ["Да", "Нет", "Только в Main", "Только в Task"],
correct: 1,
difficulty: 1,
topic: "Async"
},

{
question: "Что произойдет при обращении к null?",
options: [
"ArgumentException",
"NullReferenceException",
"IndexOutOfRangeException",
"Ничего"
],
correct: 1,
difficulty: 1,
topic: "Exceptions"
},

{
question: "Что делает virtual?",
options: [
"Запрещает переопределение",
"Разрешает переопределение",
"Делает метод статическим",
"Создает интерфейс"
],
correct: 1,
difficulty: 2,
topic: "OOP"
},

    {
question: "Где хранятся значимые типы?",
options: [
"Всегда в heap",
"Всегда в stack",
"В stack при локальном объявлении",
"Только в GC"
],
correct: 2,
difficulty: 2,
topic: "Memory"
},

{
question: "Что произойдет?\nobject obj = 5;\nint x = (int)obj;",
options: [
"Ошибка компиляции",
"InvalidCastException",
"5",
"0"
],
correct: 2,
difficulty: 2,
topic: "Types"
},

{
question: "Что такое boxing?",
options: [
"Преобразование value в object",
"Преобразование object в value",
"Копирование массива",
"Создание класса"
],
correct: 0,
difficulty: 2,
topic: "Types"
},

{
question: "Что произойдет при неправильном unboxing?",
options: [
"NullReferenceException",
"InvalidCastException",
"ArgumentException",
"Ничего"
],
correct: 1,
difficulty: 2,
topic: "Types"
},

{
question: "Что делает ключевое слово this?",
options: [
"Создает объект",
"Ссылается на текущий экземпляр",
"Вызывает базовый конструктор",
"Создает делегат"
],
correct: 1,
difficulty: 1,
topic: "OOP"
},

{
question: "Можно ли переопределить static метод?",
options: [
"Да",
"Нет",
"Только через override",
"Только sealed"
],
correct: 1,
difficulty: 2,
topic: "OOP"
},

{
question: "Что произойдет?\nclass A { public int X = 5; }\nA a = null;\nConsole.WriteLine(a.X);",
options: [
"5",
"0",
"NullReferenceException",
"Ошибка компиляции"
],
correct: 2,
difficulty: 1,
topic: "OOP"
},

{
question: "Что делает base?",
options: [
"Вызывает статический метод",
"Ссылается на родительский класс",
"Запрещает наследование",
"Создает абстрактный метод"
],
correct: 1,
difficulty: 1,
topic: "OOP"
},

{
question: "Что означает where T : class?",
options: [
"T должен быть struct",
"T должен быть ссылочным типом",
"T должен быть числом",
"T должен быть enum"
],
correct: 1,
difficulty: 3,
topic: "Generics"
},

{
question: "Можно ли создать List<int?>?",
options: [
"Нет",
"Да",
"Только через object",
"Только с new()"
],
correct: 1,
difficulty: 2,
topic: "Generics"
},

{
question: "Что вернет Count у пустого списка?",
options: ["-1", "null", "0", "Ошибка"],
correct: 2,
difficulty: 1,
topic: "Collections"
},

{
question: "Что делает Where?",
options: [
"Изменяет коллекцию",
"Фильтрует элементы",
"Сортирует",
"Удаляет элементы"
],
correct: 1,
difficulty: 1,
topic: "LINQ"
},

{
question: "Что вернет First() если коллекция пуста?",
options: [
"default",
"null",
"InvalidOperationException",
"0"
],
correct: 2,
difficulty: 2,
topic: "LINQ"
},

{
question: "Что выведет код?\nvar nums = new List<int>{1,2,3};\nvar result = nums.Select(x=>x*2);\nConsole.WriteLine(result.Count());",
options: ["3", "6", "Ошибка", "0"],
correct: 0,
difficulty: 2,
topic: "LINQ"
},

{
question: "Когда выполняется LINQ-запрос?",
options: [
"При объявлении",
"При переборе",
"При компиляции",
"При создании List"
],
correct: 1,
difficulty: 3,
topic: "LINQ"
},

{
question: "Что произойдет?\ntry { int x = 0; int y = 5/x; }\ncatch(DivideByZeroException){}\nConsole.WriteLine(\"Done\");",
options: ["Ошибка", "Done", "0", "Программа завершится"],
correct: 1,
difficulty: 2,
topic: "Exceptions"
},

{
question: "Что делает finally?",
options: [
"Выполняется только при ошибке",
"Выполняется всегда",
"Выполняется при throw",
"Необязательный блок"
],
correct: 1,
difficulty: 1,
topic: "Exceptions"
},

{
question: "Что произойдет при await Task.Delay(1000)?",
options: [
"Создается новый поток",
"Поток блокируется",
"Метод приостанавливается",
"Task завершается мгновенно"
],
correct: 2,
difficulty: 2,
topic: "Async"
},

{
question: "Что произойдет если вызвать .Result у Task?",
options: [
"Всегда безопасно",
"Может привести к блокировке",
"Создаст поток",
"Ничего"
],
correct: 1,
difficulty: 3,
topic: "Async"
},

{
question: "Можно ли объявить async void?",
options: [
"Нет",
"Да, но только для обработчиков",
"Только в Main",
"Только в Task"
],
correct: 1,
difficulty: 3,
topic: "Async"
},

{
question: "Что делает var?",
options: [
"Создает динамический тип",
"Определяет тип на этапе компиляции",
"Создает object",
"Работает как dynamic"
],
correct: 1,
difficulty: 2,
topic: "Types"
},

{
question: "Что произойдет?\nstring s = null;\nConsole.WriteLine(s?.Length);",
options: ["Ошибка", "0", "null", "Исключение"],
correct: 2,
difficulty: 2,
topic: "Operators"
},

{
question: "Что такое перегрузка метода?",
options: [
"Методы с одинаковым именем и разными параметрами",
"Методы в разных классах",
"Override",
"Абстрактные методы"
],
correct: 0,
difficulty: 1,
topic: "OOP"
},

{
question: "Что произойдет если не реализовать abstract метод?",
options: [
"Ошибка времени выполнения",
"Ошибка компиляции",
"Метод станет virtual",
"Ничего"
],
correct: 1,
difficulty: 1,
topic: "OOP"
},

{
question: "Что выведет код?\nint[] arr = {1,2,3};\nConsole.WriteLine(arr.Length);",
options: ["2", "3", "Ошибка", "0"],
correct: 1,
difficulty: 1,
topic: "Collections"
},

{
question: "Что делает ToList()?",
options: [
"Фильтрует",
"Материализует последовательность",
"Удаляет null",
"Сортирует"
],
correct: 1,
difficulty: 3,
topic: "LINQ"
},

{
question: "Что произойдет если вызвать Remove на несуществующем элементе List?",
options: [
"Ошибка",
"Вернет false",
"Вернет null",
"Удалит первый элемент"
],
correct: 1,
difficulty: 2,
topic: "Collections"
},

{
question: "Можно ли создать экземпляр abstract класса?",
options: ["Да", "Нет", "Только через new()", "Через интерфейс"],
correct: 1,
difficulty: 1,
topic: "OOP"
},

{
question: "Что такое инкапсуляция?",
options: [
"Наследование",
"Скрытие реализации",
"Полиморфизм",
"Абстракция типов"
],
correct: 1,
difficulty: 1,
topic: "OOP"
},

{
question: "Что произойдет?\nint x = 5;\nint y = ++x;\nConsole.WriteLine(y);",
options: ["5", "6", "Ошибка", "0"],
correct: 1,
difficulty: 1,
topic: "Operators"
},

    {
question: "Что выведет код?\nstring s1 = \"abc\";\nstring s2 = \"abc\";\nConsole.WriteLine(s1 == s2);",
options: ["false", "true", "Ошибка", "Зависит от GC"],
correct: 1,
difficulty: 2,
topic: "Types"
},

{
question: "Что делает string immutable?",
options: [
"Его нельзя создать",
"Его нельзя изменить после создания",
"Он хранится в stack",
"Он всегда null"
],
correct: 1,
difficulty: 2,
topic: "Types"
},

{
question: "Что выведет код?\nstring s = \"abc\";\ns += \"d\";\nConsole.WriteLine(s);",
options: ["abc", "abcd", "Ошибка", "null"],
correct: 1,
difficulty: 1,
topic: "Types"
},

{
question: "Что произойдет?\ninterface ITest { void Run(); }\nclass A : ITest {}",
options: [
"Все корректно",
"Ошибка компиляции",
"Runtime ошибка",
"Метод станет virtual"
],
correct: 1,
difficulty: 2,
topic: "OOP"
},

{
question: "Можно ли реализовать несколько интерфейсов?",
options: ["Нет", "Да", "Только 2", "Только abstract"],
correct: 1,
difficulty: 1,
topic: "OOP"
},

{
question: "Что делает оператор is?",
options: [
"Проверяет равенство",
"Проверяет тип",
"Приводит тип",
"Создает объект"
],
correct: 1,
difficulty: 2,
topic: "Types"
},

{
question: "Что делает оператор as?",
options: [
"Бросает исключение при ошибке",
"Безопасно приводит тип",
"Создает копию",
"Проверяет null"
],
correct: 1,
difficulty: 2,
topic: "Types"
},

{
question: "Что произойдет?\nobject o = \"text\";\nint x = o as int;",
options: [
"0",
"Ошибка компиляции",
"InvalidCastException",
"null"
],
correct: 1,
difficulty: 3,
topic: "Types"
},

{
question: "Что вернет Any()?",
options: [
"Первый элемент",
"bool — есть ли элементы",
"Количество",
"null"
],
correct: 1,
difficulty: 1,
topic: "LINQ"
},

{
question: "Что делает SelectMany?",
options: [
"Фильтрует",
"Разворачивает вложенные коллекции",
"Сортирует",
"Удаляет null"
],
correct: 1,
difficulty: 3,
topic: "LINQ"
},

{
question: "Что произойдет при обращении к неинициализированному локальному int?",
options: [
"0",
"null",
"Ошибка компиляции",
"Runtime ошибка"
],
correct: 2,
difficulty: 2,
topic: "Types"
},

{
question: "Чем отличается override от new?",
options: [
"Ничем",
"override переопределяет, new скрывает",
"new быстрее",
"override только для static"
],
correct: 1,
difficulty: 3,
topic: "OOP"
},

{
question: "Что выведет код?\nclass A { public virtual void M(){Console.Write(\"A\");}}\nclass B:A{ public override void M(){Console.Write(\"B\");}}\nA obj=new B(); obj.M();",
options: ["A", "B", "Ошибка", "AB"],
correct: 1,
difficulty: 3,
topic: "OOP"
},

{
question: "Что такое полиморфизм?",
options: [
"Перегрузка методов",
"Способность работать через базовый тип",
"Инкапсуляция",
"Наследование"
],
correct: 1,
difficulty: 2,
topic: "OOP"
},

{
question: "Что произойдет?\nvar list = new List<int>{1,2,3};\nforeach(var x in list){ list.Add(4);} ",
options: [
"Все корректно",
"InvalidOperationException",
"Компиляция ошибка",
"Добавит один элемент"
],
correct: 1,
difficulty: 3,
topic: "Collections"
},

{
question: "Что возвращает OrderBy?",
options: [
"Отсортированную коллекцию",
"Изменяет исходную коллекцию",
"void",
"null"
],
correct: 0,
difficulty: 2,
topic: "LINQ"
},

{
question: "Что делает Distinct?",
options: [
"Удаляет null",
"Удаляет дубликаты",
"Сортирует",
"Фильтрует"
],
correct: 1,
difficulty: 2,
topic: "LINQ"
},

{
question: "Что произойдет при повторном await одного и того же Task?",
options: [
"Ошибка",
"Можно, если Task завершен",
"Создается новый Task",
"Task обнуляется"
],
correct: 1,
difficulty: 3,
topic: "Async"
},

{
question: "Что делает Task.Run()?",
options: [
"Создает Task в пуле потоков",
"Блокирует поток",
"Создает новый процесс",
"Останавливает поток"
],
correct: 0,
difficulty: 2,
topic: "Async"
},

{
question: "Что выведет код?\nint x = 5;\nobject o = x;\nx = 10;\nConsole.WriteLine(o);",
options: ["5", "10", "Ошибка", "null"],
correct: 0,
difficulty: 3,
topic: "Types"
},

{
question: "Что такое GC?",
options: [
"Компилятор",
"Сборщик мусора",
"JIT",
"Интерпретатор"
],
correct: 1,
difficulty: 1,
topic: "Memory"
},

{
question: "Можно ли перегрузить оператор?",
options: ["Нет", "Да", "Только +", "Только == "],
correct: 1,
difficulty: 2,
topic: "OOP"
},

{
question: "Что произойдет при делении double на 0?",
options: [
"Исключение",
"Infinity",
"0",
"NaN всегда"
],
correct: 1,
difficulty: 3,
topic: "Types"
},

{
question: "Что выведет код?\nint? x = null;\nConsole.WriteLine(x ?? 5);",
options: ["null", "5", "0", "Ошибка"],
correct: 1,
difficulty: 1,
topic: "Operators"
},

{
question: "Что делает nameof?",
options: [
"Возвращает имя переменной строкой",
"Создает переменную",
"Проверяет null",
"Переименовывает"
],
correct: 0,
difficulty: 2,
topic: "Basics"
},

{
question: "Что произойдет?\nint[] arr = new int[3];\nConsole.WriteLine(arr[0]);",
options: ["0", "null", "Ошибка", "Неопределено"],
correct: 0,
difficulty: 1,
topic: "Collections"
},

{
question: "Можно ли иметь несколько конструкторов?",
options: ["Нет", "Да", "Только один", "Только static"],
correct: 1,
difficulty: 1,
topic: "OOP"
},

{
question: "Что произойдет если не объявить конструктор?",
options: [
"Ошибка",
"Создастся конструктор по умолчанию",
"Объект нельзя создать",
"Runtime ошибка"
],
correct: 1,
difficulty: 1,
topic: "OOP"
},

{
question: "Что делает using при работе с IDisposable?",
options: [
"Удаляет объект",
"Гарантирует вызов Dispose",
"Очищает GC",
"Блокирует поток"
],
correct: 1,
difficulty: 2,
topic: "Exceptions"
},

{
question: "Что вернет GroupBy?",
options: [
"Один элемент",
"Коллекцию групп",
"bool",
"Dictionary всегда"
],
correct: 1,
difficulty: 3,
topic: "LINQ"
}

];
