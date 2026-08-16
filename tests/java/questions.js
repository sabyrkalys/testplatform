const questionsBank = [
{
question: "Что выведет код?\nint x = 10;\nint y = x++;\nSystem.out.println(y);",
options: ["10", "11", "Ошибка", "0"],
correct: 0,
difficulty: 2,
topic: "Operators"
},

{
question: "Какой тип является ссылочным?",
options: ["int", "double", "boolean", "String"],
correct: 3,
difficulty: 1,
topic: "Types"
},

{
question: "Что делает оператор ?:",
options: [
"Проверяет тип",
"Тернарный оператор — выбирает значение по условию",
"Создает Optional",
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
question: "Что выведет код?\nSystem.out.println(5 / 2.0);",
options: ["2", "2.5", "3", "Ошибка"],
correct: 1,
difficulty: 1,
topic: "Types"
},

{
question: "Можно ли наследоваться от нескольких классов в Java?",
options: ["Да", "Нет", "Только через интерфейсы", "Только abstract"],
correct: 2,
difficulty: 2,
topic: "OOP"
},

{
question: "Что означает final у класса?",
options: [
"Класс нельзя создать",
"Класс нельзя наследовать",
"Метод обязателен к переопределению",
"Класс становится интерфейсом"
],
correct: 1,
difficulty: 2,
topic: "OOP"
},

{
question: "Какой модификатор делает член доступным только внутри пакета?",
options: ["private", "public", "package-private (по умолчанию)", "protected"],
correct: 2,
difficulty: 2,
topic: "OOP"
},

{
question: "Что произойдет?\nList<Integer> list = new ArrayList<>();\nlist.get(0);",
options: [
"Добавится элемент",
"IndexOutOfBoundsException",
"NullPointerException",
"Ничего"
],
correct: 1,
difficulty: 2,
topic: "Collections"
},

{
question: "Какой метод добавляет элемент в ArrayList?",
options: ["insert()", "add()", "push()", "append()"],
correct: 1,
difficulty: 1,
topic: "Collections"
},

{
question: "Что выведет код?\nint a = 5;\nvoid change(int x){ x = 10; }\nchange(a);\nSystem.out.println(a);",
options: ["10", "5", "Ошибка", "0"],
correct: 1,
difficulty: 2,
topic: "Methods"
},

{
question: "Как Java передает объекты в методы?",
options: [
"По ссылке",
"По значению ссылки (copy of reference)",
"По значению всегда",
"Зависит от типа"
],
correct: 1,
difficulty: 2,
topic: "Methods"
},

{
question: "Что произойдет при throw без catch?",
options: [
"Программа продолжит работу",
"Программа завершится (если исключение не обработано)",
"Ошибка компиляции",
"Игнорируется"
],
correct: 1,
difficulty: 1,
topic: "Exceptions"
},

{
question: "Что возвращает Optional.orElse()?",
options: [
"Всегда значение из Optional",
"Значение из Optional или значение по умолчанию",
"Последний элемент",
"Коллекцию"
],
correct: 1,
difficulty: 2,
topic: "Streams"
},

{
question: "Что такое функциональный интерфейс?",
options: [
"Интерфейс с ровно одним абстрактным методом",
"Любой интерфейс",
"Класс с одним методом",
"Тип исключения"
],
correct: 0,
difficulty: 2,
topic: "Lambdas"
},

{
question: "Что выведет код?\nFunction<Integer,Integer> f = x -> x * 2;\nSystem.out.println(f.apply(3));",
options: ["6", "3", "Ошибка", "0"],
correct: 0,
difficulty: 2,
topic: "Lambdas"
},

{
question: "Что делает ключевое слово synchronized?",
options: [
"Создает поток",
"Обеспечивает взаимное исключение доступа к блоку/методу",
"Ожидает завершения потока",
"Вызывает GC"
],
correct: 1,
difficulty: 2,
topic: "Multithreading"
},

{
question: "Можно ли вызвать start() у Thread повторно?",
options: ["Да", "Нет, будет IllegalThreadStateException", "Только в main", "Только у Runnable"],
correct: 1,
difficulty: 3,
topic: "Multithreading"
},

{
question: "Что произойдет при обращении к методу null-объекта?",
options: [
"ArgumentException",
"NullPointerException",
"IndexOutOfBoundsException",
"Ничего"
],
correct: 1,
difficulty: 1,
topic: "Exceptions"
},

{
question: "Что делает ключевое слово abstract у метода?",
options: [
"Запрещает переопределение",
"Метод без реализации, обязателен к переопределению в наследнике",
"Делает метод статическим",
"Создает интерфейс"
],
correct: 1,
difficulty: 2,
topic: "OOP"
},

{
question: "Где хранятся примитивные локальные переменные?",
options: [
"Всегда в heap",
"Всегда в методной области",
"В stack",
"Только в GC"
],
correct: 2,
difficulty: 2,
topic: "Memory"
},

{
question: "Что произойдет?\nObject obj = \"text\";\nInteger x = (Integer) obj;",
options: [
"Ошибка компиляции",
"ClassCastException",
"0",
"null"
],
correct: 1,
difficulty: 2,
topic: "Types"
},

{
question: "Что такое autoboxing?",
options: [
"Преобразование примитива в объект-обертку",
"Преобразование объекта в примитив",
"Копирование массива",
"Создание класса"
],
correct: 0,
difficulty: 2,
topic: "Types"
},

{
question: "Что произойдет при unboxing null Integer в int?",
options: [
"NullPointerException",
"ClassCastException",
"ArithmeticException",
"Ничего, будет 0"
],
correct: 0,
difficulty: 2,
topic: "Types"
},

{
question: "Что делает ключевое слово this?",
options: [
"Создает объект",
"Ссылается на текущий экземпляр",
"Вызывает конструктор родителя",
"Создает лямбду"
],
correct: 1,
difficulty: 1,
topic: "OOP"
},

{
question: "Можно ли переопределить static метод?",
options: [
"Да",
"Нет, static методы скрываются (hiding), а не переопределяются",
"Только через override",
"Только final"
],
correct: 1,
difficulty: 2,
topic: "OOP"
},

{
question: "Что произойдет?\nclass A { int x = 5; }\nA a = null;\nSystem.out.println(a.x);",
options: [
"5",
"0",
"NullPointerException",
"Ошибка компиляции"
],
correct: 2,
difficulty: 1,
topic: "OOP"
},

{
question: "Что делает super?",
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
question: "Что означает <T extends Comparable<T>>?",
options: [
"T должен быть примитивом",
"T должен реализовывать интерфейс Comparable",
"T должен быть числом",
"T должен быть enum"
],
correct: 1,
difficulty: 3,
topic: "Generics"
},

{
question: "Можно ли создать List<int>?",
options: [
"Да",
"Нет, только List<Integer> (обертки)",
"Только через Object",
"Только с new()"
],
correct: 1,
difficulty: 2,
topic: "Generics"
},

{
question: "Что вернет size() у пустого списка?",
options: ["-1", "null", "0", "Ошибка"],
correct: 2,
difficulty: 1,
topic: "Collections"
},

{
question: "Что делает Stream.filter?",
options: [
"Изменяет коллекцию",
"Фильтрует элементы по условию",
"Сортирует",
"Удаляет элементы из исходной коллекции"
],
correct: 1,
difficulty: 1,
topic: "Streams"
},

{
question: "Что вернет findFirst() если поток пуст?",
options: [
"null",
"Пустой Optional",
"Исключение",
"0"
],
correct: 1,
difficulty: 2,
topic: "Streams"
},

{
question: "Что выведет код?\nList<Integer> nums = List.of(1,2,3);\nlong count = nums.stream().map(x -> x*2).count();\nSystem.out.println(count);",
options: ["3", "6", "Ошибка", "0"],
correct: 0,
difficulty: 2,
topic: "Streams"
},

{
question: "Когда выполняется stream-конвейер (промежуточные операции)?",
options: [
"При объявлении",
"При вызове терминальной операции (лениво)",
"При компиляции",
"При создании коллекции"
],
correct: 1,
difficulty: 3,
topic: "Streams"
},

{
question: "Что произойдет?\ntry { int x = 5/0; }\ncatch(ArithmeticException e){}\nSystem.out.println(\"Done\");",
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
"Выполняется только при throw",
"Необязательный блок, влияющий на компиляцию"
],
correct: 1,
difficulty: 1,
topic: "Exceptions"
},

{
question: "Что произойдет при вызове thread.sleep()?",
options: [
"Создается новый поток",
"Текущий поток приостанавливается на заданное время",
"Поток завершается",
"Task завершается мгновенно"
],
correct: 1,
difficulty: 2,
topic: "Multithreading"
},

{
question: "Что произойдет если вызвать .get() у Future до завершения задачи?",
options: [
"Всегда безопасно, вернет null",
"Поток заблокируется до завершения",
"Создаст новый поток",
"Бросит исключение сразу"
],
correct: 1,
difficulty: 3,
topic: "Multithreading"
},

{
question: "Чем отличаются checked и unchecked исключения?",
options: [
"Ничем",
"Checked требуют обработки/декларации, unchecked (RuntimeException) — нет",
"Unchecked быстрее",
"Checked только для Error"
],
correct: 1,
difficulty: 3,
topic: "Exceptions"
},

{
question: "Что делает var (Java 10+)?",
options: [
"Создает динамический тип",
"Выводит тип на этапе компиляции (локальный вывод типов)",
"Создает Object",
"Работает как dynamic в рантайме"
],
correct: 1,
difficulty: 2,
topic: "Types"
},

{
question: "Что произойдет?\nString s = null;\nSystem.out.println(s == null ? \"null\" : s.length());",
options: ["Ошибка", "0", "null", "Исключение"],
correct: 2,
difficulty: 2,
topic: "Operators"
},

{
question: "Что такое перегрузка метода (overloading)?",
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
question: "Что произойдет если не реализовать абстрактный метод в конкретном классе-наследнике?",
options: [
"Ошибка времени выполнения",
"Ошибка компиляции",
"Метод станет виртуальным по умолчанию",
"Ничего"
],
correct: 1,
difficulty: 1,
topic: "OOP"
},

{
question: "Что выведет код?\nint[] arr = {1,2,3};\nSystem.out.println(arr.length);",
options: ["2", "3", "Ошибка", "0"],
correct: 1,
difficulty: 1,
topic: "Collections"
},

{
question: "Что делает Collectors.toList()?",
options: [
"Фильтрует",
"Собирает элементы Stream в List",
"Удаляет null",
"Сортирует"
],
correct: 1,
difficulty: 2,
topic: "Streams"
},

{
question: "Что произойдет если вызвать remove() на несуществующем элементе ArrayList?",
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
question: "Можно ли создать экземпляр абстрактного класса?",
options: ["Да", "Нет", "Только через new()", "Через интерфейс"],
correct: 1,
difficulty: 1,
topic: "OOP"
},

{
question: "Что такое инкапсуляция?",
options: [
"Наследование",
"Скрытие реализации через модификаторы доступа",
"Полиморфизм",
"Абстракция типов"
],
correct: 1,
difficulty: 1,
topic: "OOP"
},

{
question: "Что произойдет?\nint x = 5;\nint y = ++x;\nSystem.out.println(y);",
options: ["5", "6", "Ошибка", "0"],
correct: 1,
difficulty: 1,
topic: "Operators"
},

{
question: "Что выведет код?\nString s1 = \"abc\";\nString s2 = \"abc\";\nSystem.out.println(s1 == s2);",
options: ["false", "true (строковый пул)", "Ошибка", "Зависит от GC"],
correct: 1,
difficulty: 2,
topic: "Types"
},

{
question: "Что делает String immutable?",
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
question: "Что выведет код?\nString s = \"abc\";\ns += \"d\";\nSystem.out.println(s);",
options: ["abc", "abcd", "Ошибка", "null"],
correct: 1,
difficulty: 1,
topic: "Types"
},

{
question: "Что произойдет?\ninterface ITest { void run(); }\nclass A implements ITest {}",
options: [
"Все корректно",
"Ошибка компиляции — не реализован метод run()",
"Runtime ошибка",
"Метод станет default"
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
question: "Что делает оператор instanceof?",
options: [
"Проверяет равенство",
"Проверяет тип объекта",
"Приводит тип",
"Создает объект"
],
correct: 1,
difficulty: 2,
topic: "Types"
},

{
question: "Как безопасно привести тип без исключения?",
options: [
"Оператор as, как в C#",
"Проверить instanceof перед приведением",
"Всегда безопасно приводить напрямую",
"Использовать null"
],
correct: 1,
difficulty: 2,
topic: "Types"
},

{
question: "Что произойдет?\nObject o = \"text\";\nInteger x = (Integer) o;",
options: [
"0",
"Ошибка компиляции",
"ClassCastException",
"null"
],
correct: 2,
difficulty: 3,
topic: "Types"
},

{
question: "Что вернет anyMatch()?",
options: [
"Первый элемент",
"boolean — есть ли подходящие элементы",
"Количество",
"null"
],
correct: 1,
difficulty: 1,
topic: "Streams"
},

{
question: "Что делает flatMap?",
options: [
"Фильтрует",
"Разворачивает вложенные потоки/коллекции в один поток",
"Сортирует",
"Удаляет null"
],
correct: 1,
difficulty: 3,
topic: "Streams"
},

{
question: "Что произойдет при обращении к неинициализированной локальной переменной?",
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
question: "Чем отличается override от hiding у static методов?",
options: [
"Ничем",
"override работает полиморфно, hiding определяется типом ссылки на этапе компиляции",
"hiding быстрее",
"override только для static"
],
correct: 1,
difficulty: 3,
topic: "OOP"
},

{
question: "Что выведет код?\nclass A { void m(){System.out.print(\"A\");}}\nclass B extends A{ void m(){System.out.print(\"B\");}}\nA obj = new B(); obj.m();",
options: ["A", "B", "Ошибка", "AB"],
correct: 1,
difficulty: 3,
topic: "OOP"
},

{
question: "Что такое полиморфизм?",
options: [
"Перегрузка методов",
"Способность объекта вести себя как объект базового типа/интерфейса",
"Инкапсуляция",
"Наследование"
],
correct: 1,
difficulty: 2,
topic: "OOP"
},

{
question: "Что произойдет?\nList<Integer> list = new ArrayList<>(List.of(1,2,3));\nfor (int x : list) { list.add(4); }",
options: [
"Все корректно",
"ConcurrentModificationException",
"Ошибка компиляции",
"Добавит один элемент"
],
correct: 1,
difficulty: 3,
topic: "Collections"
},

{
question: "Что возвращает Collections.sort()?",
options: [
"Отсортированную новую коллекцию",
"void, сортирует исходный список на месте",
"boolean",
"null"
],
correct: 1,
difficulty: 2,
topic: "Collections"
},

{
question: "Что делает Stream.distinct()?",
options: [
"Удаляет null",
"Удаляет дубликаты",
"Сортирует",
"Фильтрует по условию"
],
correct: 1,
difficulty: 2,
topic: "Streams"
},

{
question: "Что произойдет при повторном использовании одного и того же Stream?",
options: [
"Можно использовать многократно",
"IllegalStateException — stream уже был использован",
"Создается новый Stream автоматически",
"Stream обнуляется"
],
correct: 1,
difficulty: 3,
topic: "Streams"
},

{
question: "Что делает ExecutorService.submit()?",
options: [
"Создает задачу и выполняет её в пуле потоков",
"Блокирует текущий поток",
"Создает новый процесс",
"Останавливает поток"
],
correct: 0,
difficulty: 2,
topic: "Multithreading"
},

{
question: "Что такое сборщик мусора (Garbage Collector)?",
options: [
"Компилятор",
"Механизм автоматического освобождения памяти неиспользуемых объектов",
"JIT",
"Интерпретатор байткода"
],
correct: 1,
difficulty: 1,
topic: "Memory"
},

{
question: "Можно ли перегрузить оператор в Java?",
options: ["Нет, Java не поддерживает перегрузку операторов", "Да", "Только +", "Только =="],
correct: 0,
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
question: "Что выведет код?\nInteger x = null;\nint y = (x != null) ? x : 5;\nSystem.out.println(y);",
options: ["null", "5", "0", "Ошибка"],
correct: 1,
difficulty: 1,
topic: "Operators"
},

{
question: "Что такое JVM?",
options: [
"Компилятор Java в байткод",
"Виртуальная машина, исполняющая байткод Java",
"Среда разработки",
"Библиотека классов"
],
correct: 1,
difficulty: 1,
topic: "Basics"
},

{
question: "Что произойдет?\nint[] arr = new int[3];\nSystem.out.println(arr[0]);",
options: ["0", "null", "Ошибка", "Неопределено"],
correct: 0,
difficulty: 1,
topic: "Collections"
},

{
question: "Можно ли иметь несколько конструкторов?",
options: ["Нет", "Да, через перегрузку конструкторов", "Только один", "Только static"],
correct: 1,
difficulty: 1,
topic: "OOP"
},

{
question: "Что произойдет если не объявить конструктор?",
options: [
"Ошибка",
"Компилятор создаст конструктор по умолчанию",
"Объект нельзя создать",
"Runtime ошибка"
],
correct: 1,
difficulty: 1,
topic: "OOP"
},

{
question: "Что делает try-with-resources?",
options: [
"Удаляет объект",
"Гарантирует автоматический вызов close() у AutoCloseable-ресурсов",
"Очищает GC",
"Блокирует поток"
],
correct: 1,
difficulty: 2,
topic: "Exceptions"
},

{
question: "Что вернет Collectors.groupingBy?",
options: [
"Один элемент",
"Map, группирующую элементы по ключу",
"boolean",
"List всегда"
],
correct: 1,
difficulty: 3,
topic: "Streams"
}

];
