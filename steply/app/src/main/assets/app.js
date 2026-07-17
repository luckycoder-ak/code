// ============ 数据存储层 ============
const Storage = {
    get(key, defaultValue = null) {
        try {
            const val = localStorage.getItem(key);
            return val ? JSON.parse(val) : defaultValue;
        } catch (e) {
            return defaultValue;
        }
    },
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (e) {
            return false;
        }
    },
    remove(key) {
        localStorage.removeItem(key);
    }
};

// ============ 应用状态 ============
let state = {
    goal: null,
    dailyTasks: {},
    completedTasks: {},
    delayedTasks: {},
    taskNotes: {},
    taskRatings: {},
    settings: {
        apiKey: '',
        reminder: false,
        darkMode: false
    },
    currentTab: 'today',
    currentMonth: new Date()
};

function loadState() {
    const saved = Storage.get('steply_state');
    if (saved) {
        state = { ...state, ...saved };
    } else {
        initMockData();
    }
}

function saveState() {
    Storage.set('steply_state', state);
}

// ============ Mock 数据 ============
function initMockData() {
    const today = new Date();
    const startDate = new Date(today);
    startDate.setDate(startDate.getDate() - 5);
    const endDate = new Date(today);
    endDate.setDate(endDate.getDate() + 25);

    const mockGoal = {
        id: 'goal_1',
        title: '30天学会Python基础',
        deadline: formatDate(endDate),
        dailyTime: 30,
        createdAt: formatDate(startDate),
        stages: [
            {
                id: 'stage_1',
                name: '入门准备',
                tasks: [
                    {
                        id: 'task_1_1',
                        name: 'Python 简介与环境搭建',
                        duration: 25,
                        description: '了解 Python 语言特点，安装 Python 和开发环境',
                        content: `# Python 简介与环境搭建\n\n## 什么是 Python\nPython 是一种解释型、面向对象、动态数据类型的高级程序设计语言。\n\n## Python 的特点\n- 语法简洁清晰\n- 丰富的标准库\n- 跨平台支持\n- 强大的社区支持\n\n## 环境搭建\n\n### 安装 Python\n1. 访问 [Python 官网](https://www.python.org/)\n2. 下载最新版本\n3. 运行安装程序，**注意勾选 "Add Python to PATH"**\n\n### 验证安装\n打开终端，输入：\n\`\`\`bash\npython --version\n\`\`\`\n\n如果显示版本号，说明安装成功。\n\n## 第一个 Python 程序\n创建一个文件 \`hello.py\`：\n\`\`\`python\nprint("Hello, World!")\n\`\`\`\n\n运行：\n\`\`\`bash\npython hello.py\n\`\`\``,
                        checklist: ['下载并安装 Python', '配置环境变量', '运行第一个 Hello World 程序']
                    },
                    {
                        id: 'task_1_2',
                        name: '基础语法与变量',
                        duration: 30,
                        description: '学习 Python 基本语法规则和变量使用',
                        content: `# Python 基础语法与变量\n\n## 语法规则\n\n### 缩进\nPython 使用缩进来表示代码块，通常使用 4 个空格。\n\n### 注释\n- 单行注释：\`# 注释内容\`\n- 多行注释：三引号 \`''' '''\` 或 \`\"\"\" \"\"\"\`\n\n## 变量\n\n### 变量命名规则\n- 由字母、数字、下划线组成\n- 不能以数字开头\n- 区分大小写\n- 不能使用关键字\n\n### 数据类型\n| 类型 | 说明 | 示例 |\n|------|------|------|\n| int | 整数 | \`x = 10\` |\n| float | 浮点数 | \`y = 3.14\` |\n| str | 字符串 | \`name = \"Python\"\` |\n| bool | 布尔值 | \`flag = True\` |\n\n### 类型转换\n\`\`\`python\nint(\"123\")    # 字符串转整数\nfloat(\"3.14\") # 字符串转浮点数\nstr(100)      # 数字转字符串\n\`\`\``,
                        checklist: ['理解 Python 缩进规则', '掌握变量命名规范', '熟悉基本数据类型', '学会类型转换']
                    },
                    {
                        id: 'task_1_3',
                        name: '运算符与表达式',
                        duration: 25,
                        description: '掌握 Python 中各种运算符的使用',
                        content: `# Python 运算符与表达式\n\n## 算术运算符\n| 运算符 | 描述 | 示例 |\n|--------|------|------|\n| + | 加 | \`3 + 2 = 5\` |\n| - | 减 | \`3 - 2 = 1\` |\n| * | 乘 | \`3 * 2 = 6\` |\n| / | 除 | \`3 / 2 = 1.5\` |\n| // | 整除 | \`3 // 2 = 1\` |\n| % | 取余 | \`3 % 2 = 1\` |\n| ** | 幂 | \`3 ** 2 = 9\` |\n\n## 比较运算符\n\`==\`, \`!=\`, \`>\`, \`<\`, \`>=\`, \`<=\`\n\n## 逻辑运算符\n\`and\`, \`or\`, \`not\`\n\n## 赋值运算符\n\`=\`, \`+=\`, \`-=\`, \`*=\`, \`/=\` 等\n\n## 优先级\n括号 > 算术 > 比较 > 逻辑 > 赋值`,
                        checklist: ['掌握算术运算符', '掌握比较运算符', '掌握逻辑运算符', '理解运算符优先级']
                    }
                ]
            },
            {
                id: 'stage_2',
                name: '流程控制',
                tasks: [
                    {
                        id: 'task_2_1',
                        name: '条件判断语句',
                        duration: 25,
                        description: '学习 if-elif-else 条件判断语句',
                        content: `# 条件判断语句\n\n## if 语句\n\`\`\`python\nage = 18\nif age >= 18:\n    print(\"成年人\")\n\`\`\`\n\n## if-else 语句\n\`\`\`python\nage = 16\nif age >= 18:\n    print(\"成年人\")\nelse:\n    print(\"未成年人\")\n\`\`\`\n\n## if-elif-else 语句\n\`\`\`python\nscore = 85\nif score >= 90:\n    grade = \"A\"\nelif score >= 80:\n    grade = \"B\"\nelif score >= 60:\n    grade = \"C\"\nelse:\n    grade = \"D\"\n\`\`\`\n\n## 嵌套条件\nif 语句可以嵌套使用，但注意不要嵌套过深，保持代码清晰。`,
                        checklist: ['掌握 if 语句', '掌握 if-else 语句', '掌握 if-elif-else 语句', '了解嵌套条件']
                    },
                    {
                        id: 'task_2_2',
                        name: '循环语句',
                        duration: 30,
                        description: '学习 for 循环和 while 循环',
                        content: `# 循环语句\n\n## for 循环\n\n### 基本用法\n\`\`\`python\nfor i in range(5):\n    print(i)  # 0, 1, 2, 3, 4\n\`\`\`\n\n### 遍历列表\n\`\`\`python\nfruits = [\"apple\", \"banana\", \"orange\"]\nfor fruit in fruits:\n    print(fruit)\n\`\`\`\n\n### range 函数\n- \`range(n)\`: 0 到 n-1\n- \`range(start, end)\`: start 到 end-1\n- \`range(start, end, step)\`: 带步长\n\n## while 循环\n\`\`\`python\ncount = 0\nwhile count < 5:\n    print(count)\n    count += 1\n\`\`\`\n\n## break 和 continue\n- \`break\`: 跳出整个循环\n- \`continue\`: 跳过当前循环，继续下一次`,
                        checklist: ['掌握 for 循环', '掌握 while 循环', '理解 break 和 continue', '学会使用 range']
                    },
                    {
                        id: 'task_2_3',
                        name: '循环进阶练习',
                        duration: 25,
                        description: '通过实际案例巩固循环知识',
                        content: `# 循环进阶练习\n\n## 练习一：九九乘法表\n\`\`\`python\nfor i in range(1, 10):\n    for j in range(1, i + 1):\n        print(f\"{j}x{i}={i*j}\", end=\"\\t\")\n    print()\n\`\`\`\n\n## 练习二：判断素数\n\`\`\`python\nnum = 17\nis_prime = True\nfor i in range(2, int(num ** 0.5) + 1):\n    if num % i == 0:\n        is_prime = False\n        break\nprint(f\"{num} 是素数吗？{is_prime}\")\n\`\`\`\n\n## 练习三：斐波那契数列\n\`\`\`python\na, b = 0, 1\nfor _ in range(10):\n    print(a, end=\" \")\n    a, b = b, a + b\n\`\`\`\n\n> 提示：多动手写代码，编程是练出来的！`,
                        checklist: ['实现九九乘法表', '编写素数判断程序', '理解斐波那契数列实现']
                    }
                ]
            },
            {
                id: 'stage_3',
                name: '数据结构',
                tasks: [
                    {
                        id: 'task_3_1',
                        name: '列表（List）',
                        duration: 30,
                        description: '学习 Python 中最常用的数据结构——列表',
                        content: `# 列表（List）\n\n## 什么是列表\n列表是有序、可变的数据集合，可以包含不同类型的元素。\n\n## 创建列表\n\`\`\`python\nempty_list = []\nnum_list = [1, 2, 3, 4, 5]\nmix_list = [1, \"hello\", True, 3.14]\n\`\`\`\n\n## 基本操作\n\n### 访问元素\n\`\`\`python\nfruits = [\"apple\", \"banana\", \"orange\"]\nprint(fruits[0])    # apple\nprint(fruits[-1])   # orange (最后一个)\n\`\`\`\n\n### 切片\n\`\`\`python\nnums = [0, 1, 2, 3, 4, 5]\nprint(nums[1:4])    # [1, 2, 3]\nprint(nums[:3])     # [0, 1, 2]\nprint(nums[3:])     # [3, 4, 5]\n\`\`\`\n\n### 常用方法\n- \`append(x)\`: 添加元素到末尾\n- \`insert(i, x)\`: 在指定位置插入\n- \`pop(i)\`: 删除并返回指定位置元素\n- \`remove(x)\`: 删除第一个匹配的元素\n- \`sort()\`: 排序\n- \`reverse()\`: 反转\n- \`len(list)\`: 列表长度`,
                        checklist: ['掌握列表的创建和访问', '掌握切片操作', '熟悉常用列表方法', '理解列表的可变性']
                    },
                    {
                        id: 'task_3_2',
                        name: '字典（Dictionary）',
                        duration: 25,
                        description: '学习键值对数据结构——字典',
                        content: `# 字典（Dictionary）\n\n## 什么是字典\n字典是无序的键值对集合，用 \`{key: value}\` 表示。\n\n## 创建字典\n\`\`\`python\nempty_dict = {}\nperson = {\n    \"name\": \"张三\",\n    \"age\": 20,\n    \"city\": \"北京\"\n}\n\`\`\`\n\n## 基本操作\n\n### 访问值\n\`\`\`python\nprint(person[\"name\"])  # 张三\nprint(person.get(\"age\"))  # 20\n\`\`\`\n\n### 添加/修改\n\`\`\`python\nperson[\"email\"] = \"zhangsan@example.com\"  # 添加\nperson[\"age\"] = 21  # 修改\n\`\`\`\n\n### 删除\n\`\`\`python\ndel person[\"city\"]\nperson.pop(\"age\")\n\`\`\`\n\n### 遍历\n\`\`\`python\nfor key in person:        # 遍历键\nfor value in person.values():  # 遍历值\nfor k, v in person.items():    # 遍历键值对\n\`\`\`\n\n## 字典特点\n- 键必须唯一且不可变（字符串、数字、元组）\n- 查找速度快，O(1) 时间复杂度`,
                        checklist: ['掌握字典的创建和访问', '掌握添加、修改、删除操作', '学会遍历字典', '理解字典的特点']
                    },
                    {
                        id: 'task_3_3',
                        name: '元组与集合',
                        duration: 25,
                        description: '学习元组和集合的使用',
                        content: `# 元组与集合\n\n## 元组（Tuple）\n\n### 特点\n- 不可变（创建后不能修改）\n- 有序\n- 用圆括号 \`()\` 表示\n\n### 基本用法\n\`\`\`python\nt = (1, 2, 3)\nprint(t[0])   # 1\nprint(len(t)) # 3\n\n# 元组解包\na, b, c = t\n\`\`\`\n\n### 何时使用元组\n- 数据不应该被修改时\n- 函数返回多个值时\n- 作为字典的键（因为不可变）\n\n## 集合（Set）\n\n### 特点\n- 无序、不重复\n- 用花括号 \`{}\` 或 \`set()\` 创建\n\n### 基本操作\n\`\`\`python\ns = {1, 2, 3}\ns.add(4)          # 添加\ns.remove(2)       # 删除\nprint(3 in s)     # 判断是否存在\n\`\`\`\n\n### 集合运算\n- 并集：\`s1 | s2\`\n- 交集：\`s1 & s2\`\n- 差集：\`s1 - s2\`\n\n### 典型应用\n- 去重\n- 数学集合运算`,
                        checklist: ['理解元组的不可变性', '掌握元组的基本操作', '掌握集合的基本操作', '理解集合运算']
                    }
                ]
            },
            {
                id: 'stage_4',
                name: '函数与模块',
                tasks: [
                    {
                        id: 'task_4_1',
                        name: '函数定义与调用',
                        duration: 30,
                        description: '学习如何定义和使用函数',
                        content: `# 函数定义与调用\n\n## 什么是函数\n函数是一段可重复使用的代码块，用于执行特定任务。\n\n## 定义函数\n\`\`\`python\ndef 函数名(参数列表):\n    \"\"\"函数文档字符串\"\"\"\n    函数体\n    return 返回值\n\`\`\`\n\n## 示例\n\`\`\`python\ndef greet(name):\n    \"\"\"向某人打招呼\"\"\"\n    return f\"你好，{name}！\"\n\nprint(greet(\"小明\"))\n\`\`\`\n\n## 参数类型\n\n### 位置参数\n按顺序传递参数\n\n### 默认参数\n\`\`\`python\ndef power(x, n=2):\n    return x ** n\n\`\`\`\n\n### 关键字参数\n调用时指定参数名：\`power(x=3, n=3)\`\n\n### 可变参数\n\`\`\`python\ndef sum(*args):\n    total = 0\n    for num in args:\n        total += num\n    return total\n\`\`\`\n\n## return 语句\n- 返回函数结果\n- 没有 return 时返回 \`None\`\n- 可以返回多个值（自动打包成元组）`,
                        checklist: ['掌握函数定义语法', '理解参数的各种类型', '掌握 return 语句', '学会编写文档字符串']
                    },
                    {
                        id: 'task_4_2',
                        name: '函数进阶',
                        duration: 25,
                        description: '学习匿名函数、递归等进阶知识',
                        content: `# 函数进阶\n\n## lambda 匿名函数\n\`\`\`python\nsquare = lambda x: x ** 2\nprint(square(5))  # 25\n\`\`\`\n\n常用于：\n- sorted 的 key 参数\n- filter, map 等高阶函数\n\n## 递归函数\n函数调用自身称为递归。\n\n### 示例：阶乘\n\`\`\`python\ndef factorial(n):\n    if n == 1:\n        return 1\n    return n * factorial(n - 1)\n\`\`\`\n\n### 递归三要素\n1. 终止条件（基准情形）\n2. 递归调用\n3. 趋近终止条件\n\n## 高阶函数\n\n### map\n\`\`\`python\nnums = [1, 2, 3]\nresult = list(map(lambda x: x * 2, nums))\n# [2, 4, 6]\n\`\`\`\n\n### filter\n\`\`\`python\nnums = [1, 2, 3, 4, 5]\nresult = list(filter(lambda x: x % 2 == 0, nums))\n# [2, 4]\n\`\`\`\n\n> 注意：递归要有明确的终止条件，否则会栈溢出！`,
                        checklist: ['掌握 lambda 表达式', '理解递归函数', '了解高阶函数 map/filter']
                    },
                    {
                        id: 'task_4_3',
                        name: '模块与包',
                        duration: 25,
                        description: '学习如何组织代码成模块和包',
                        content: `# 模块与包\n\n## 什么是模块\n一个 \`.py\` 文件就是一个模块。\n\n## 导入模块\n\`\`\`python\nimport math\nprint(math.pi)\nprint(math.sqrt(16))\n\`\`\`\n\n## 导入方式\n\n### 导入整个模块\n\`import module_name\`\n\n### 导入特定内容\n\`from module_name import func1, func2\`\n\n### 导入并取别名\n\`import module_name as alias\`\n\n### 导入所有（不推荐）\`from module_name import *\`\n\n## 常用标准库\n- \`math\`: 数学运算\n- \`random\`: 随机数\n- \`datetime\`: 日期时间\n- \`os\`: 系统操作\n- \`json\`: JSON 处理\n\n## 什么是包\n包含 \`__init__.py\` 的文件夹就是包，用于组织多个模块。\n\n## \\_\\_name\\_\\_ 和 \\_\\_main\\_\\_\n\`\`\`python\nif __name__ == \"__main__\":\n    # 当脚本直接运行时执行\n    pass\n\`\`\`\n\n这是 Python 程序的常用入口写法。`,
                        checklist: ['掌握模块导入方法', '了解常用标准库', '理解 __name__ == \"__main__\"', '了解包的概念']
                    }
                ]
            },
            {
                id: 'stage_5',
                name: '综合实战',
                tasks: [
                    {
                        id: 'task_5_1',
                        name: '项目：待办事项管理器',
                        duration: 40,
                        description: '综合运用所学知识，开发一个命令行待办事项工具',
                        content: `# 项目实战：待办事项管理器\n\n## 项目目标\n开发一个命令行待办事项管理工具，支持添加、查看、完成、删除任务。\n\n## 功能需求\n1. 添加任务\n2. 查看所有任务\n3. 标记任务完成\n4. 删除任务\n5. 数据持久化（保存到文件）\n\n## 实现思路\n\n### 数据结构\n使用列表存储任务，每个任务用字典表示：\n\`\`\`python\n{\n    \"id\": 1,\n    \"title\": \"学习 Python\",\n    \"completed\": False\n}\n\`\`\`\n\n### 核心函数\n- \`load_tasks()\`: 从文件加载任务\n- \`save_tasks()\`: 保存任务到文件\n- \`add_task(title)\`: 添加任务\n- \`list_tasks()\`: 列出所有任务\n- \`complete_task(id)\`: 标记完成\n- \`delete_task(id)\`: 删除任务\n\n### 参考代码框架\n\`\`\`python\nimport json\nimport os\n\nTASKS_FILE = \"tasks.json\"\n\ndef load_tasks():\n    if not os.path.exists(TASKS_FILE):\n        return []\n    with open(TASKS_FILE, \"r\") as f:\n        return json.load(f)\n\ndef save_tasks(tasks):\n    with open(TASKS_FILE, \"w\") as f:\n        json.dump(tasks, f, ensure_ascii=False, indent=2)\n\ndef main():\n    # 主循环，处理用户输入\n    pass\n\nif __name__ == \"__main__\":\n    main()\n\`\`\`\n\n## 扩展功能（可选）\n- 任务优先级\n- 截止日期\n- 任务分类\n- 搜索功能\n\n> 完成这个项目，你就真正入门 Python 了！`,
                        checklist: ['设计数据结构', '实现增删改查功能', '实现数据持久化', '完成主程序循环']
                    },
                    {
                        id: 'task_5_2',
                        name: '项目总结与下一步',
                        duration: 20,
                        description: '回顾学习内容，规划进阶方向',
                        content: `# 项目总结与下一步\n\n## 你学到了什么\n\n### 基础语法\n- Python 环境搭建\n- 变量与数据类型\n- 运算符与表达式\n- 条件判断与循环\n\n### 数据结构\n- 列表 List\n- 字典 Dictionary\n- 元组 Tuple\n- 集合 Set\n\n### 函数与模块\n- 函数定义与调用\n- 递归与 lambda\n- 模块导入\n- 标准库使用\n\n## 恭喜你完成基础学习！\n\n## 下一步学习方向\n\n### 方向一：Web 开发\n- Flask / Django 框架\n- 前端基础（HTML/CSS/JS）\n- 数据库（MySQL/MongoDB）\n\n### 方向二：数据分析\n- NumPy / Pandas\n- Matplotlib 可视化\n- 数据清洗与分析\n\n### 方向三：自动化\n- 文件自动化\n- 网页自动化（Selenium）\n- 办公自动化\n\n### 方向四：机器学习\n- 机器学习基础\n- Scikit-learn\n- 深度学习（PyTorch/TensorFlow）\n\n## 学习建议\n1. 多写代码，实践出真知\n2. 读优质代码，学习好的写法\n3. 做项目，在实战中成长\n4. 保持耐心，持续学习\n\n> 编程是一条漫长的路，但每一步都算数。加油！`,
                        checklist: ['回顾所有学习内容', '选择下一步学习方向', '制定后续学习计划']
                    }
                ]
            }
        ]
    };

    state.goal = mockGoal;

    const allTasks = [];
    mockGoal.stages.forEach(stage => {
        stage.tasks.forEach(task => {
            allTasks.push({
                ...task,
                stageId: stage.id,
                stageName: stage.name
            });
        });
    });

    state.dailyTasks = {};
    state.completedTasks = {};
    state.delayedTasks = {};

    for (let i = 0; i < Math.min(allTasks.length, 30); i++) {
        const taskDate = new Date(startDate);
        taskDate.setDate(taskDate.getDate() + i);
        const dateStr = formatDate(taskDate);
        if (!state.dailyTasks[dateStr]) {
            state.dailyTasks[dateStr] = [];
        }
        state.dailyTasks[dateStr].push(allTasks[i].id);
    }

    for (let i = 0; i < 5; i++) {
        const pastDate = new Date(startDate);
        pastDate.setDate(pastDate.getDate() + i);
        const dateStr = formatDate(pastDate);
        if (state.dailyTasks[dateStr]) {
            state.completedTasks[dateStr] = state.dailyTasks[dateStr];
        }
    }

    const todayStr = formatDate(today);
    if (!state.dailyTasks[todayStr]) {
        state.dailyTasks[todayStr] = [];
    }

    saveState();
}

// ============ 工具函数 ============
function formatDate(date) {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function parseDate(dateStr) {
    const [year, month, day] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day);
}

function getToday() {
    return formatDate(new Date());
}

function addDays(dateStr, days) {
    const d = parseDate(dateStr);
    d.setDate(d.getDate() + days);
    return formatDate(d);
}

function diffDays(date1, date2) {
    const d1 = parseDate(date1);
    const d2 = parseDate(date2);
    return Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24));
}

function formatDuration(minutes) {
    if (minutes < 60) return `${minutes}分钟`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}小时${mins}分钟` : `${hours}小时`;
}

function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 6) return '凌晨好';
    if (hour < 12) return '早上好';
    if (hour < 14) return '中午好';
    if (hour < 18) return '下午好';
    if (hour < 22) return '晚上好';
    return '夜深了';
}

function showToast(message, duration = 2000) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

function showLoading(text = '加载中...') {
    document.getElementById('loading-text').textContent = text;
    document.getElementById('loading-overlay').style.display = 'flex';
}

function hideLoading() {
    document.getElementById('loading-overlay').style.display = 'none';
}

// ============ 导航 ============
function switchTab(tab) {
    state.currentTab = tab;
    
    document.querySelectorAll('.tab-item').forEach(item => {
        item.classList.toggle('active', item.dataset.tab === tab);
    });

    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(`page-${tab}`).classList.add('active');

    if (tab === 'today') renderTodayPage();
    if (tab === 'calendar') renderCalendarPage();
    if (tab === 'stats') renderStatsPage();
    if (tab === 'profile') renderProfilePage();
}

function openStack(name) {
    const stack = document.getElementById(`stack-${name}`);
    if (stack) {
        stack.classList.add('active');
    }
}

function closeStack(name) {
    const stack = document.getElementById(`stack-${name}`);
    if (stack) {
        stack.classList.remove('active');
    }
}

function navigateToCreateGoal() {
    document.getElementById('goal-input').value = '';
    const today = new Date();
    const deadline = new Date(today);
    deadline.setDate(deadline.getDate() + 30);
    document.getElementById('goal-deadline').value = formatDate(deadline);
    
    document.querySelectorAll('.time-option').forEach(opt => {
        opt.classList.toggle('active', opt.dataset.minutes === '30');
    });
    document.getElementById('custom-time').style.display = 'none';
    
    openStack('create');
}

// ============ 今日打卡页 ============
function renderTodayPage() {
    const container = document.getElementById('today-content');
    const today = getToday();

    if (!state.goal) {
        container.innerHTML = `
            <div class="empty-state" style="padding-top: 80px;">
                <div class="empty-icon">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" stroke-width="1.5" stroke-linecap="round">
                        <path d="M12 20h9"></path>
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                    </svg>
                </div>
                <h3>开启你的第一个目标</h3>
                <p>输入一个大目标，AI 帮你拆解为每日小任务</p>
                <button class="btn btn-primary" onclick="navigateToCreateGoal()">创建目标</button>
            </div>
        `;
        return;
    }

    const taskIds = state.dailyTasks[today] || [];
    const completedIds = state.completedTasks[today] || [];
    const delayedIds = state.delayedTasks[today] || [];
    const pendingIds = taskIds.filter(id => !completedIds.includes(id) && !delayedIds.includes(id));

    const allTasks = getAllTasks();
    const pendingTasks = pendingIds.map(id => allTasks.find(t => t.id === id)).filter(Boolean);
    const completedTasks = completedIds.map(id => allTasks.find(t => t.id === id)).filter(Boolean);

    const totalCount = taskIds.length;
    const completedCount = completedIds.length;
    const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    let html = `
        <div class="greeting-section">
            <div class="greeting">${getGreeting()}</div>
            <div class="greeting-sub">${state.goal.title}</div>
            <div class="flex justify-between items-center mb-2">
                <span class="text-sm text-secondary">今日进度</span>
                <span class="text-sm font-medium text-primary-color">${completedCount}/${totalCount} 完成</span>
            </div>
            <div class="progress-bar">
                <div class="fill" style="width: ${progress}%"></div>
            </div>
        </div>
    `;

    if (pendingTasks.length > 0) {
        html += `<div class="section-title">待完成</div>`;
        pendingTasks.forEach(task => {
            html += `
                <div style="padding: 0 16px;">
                    <div class="task-item">
                        <div class="task-header">
                            <div class="task-title">${task.name}</div>
                            <span class="stage-badge">${task.stageName}</span>
                        </div>
                        <div class="task-meta">
                            <span>⏱ ${formatDuration(task.duration)}</span>
                        </div>
                        <div class="task-actions">
                            <button class="btn btn-outline btn-sm flex-1" onclick="skipTask('${task.id}')">跳过</button>
                            <button class="btn btn-success btn-sm flex-1" onclick="completeTask('${task.id}')">完成</button>
                        </div>
                    </div>
                </div>
            `;
        });
    }

    if (completedTasks.length > 0) {
        html += `<div class="section-title">已完成</div>`;
        completedTasks.forEach(task => {
            html += `
                <div style="padding: 0 16px;">
                    <div class="task-item" style="opacity: 0.6;">
                        <div class="task-header">
                            <div class="task-title" style="text-decoration: line-through;">${task.name}</div>
                            <span style="color: var(--success); font-size: 18px;">✓</span>
                        </div>
                        <div class="task-meta">
                            <span>⏱ ${formatDuration(task.duration)}</span>
                            <span style="color: var(--success);">已完成</span>
                        </div>
                    </div>
                </div>
            `;
        });
    }

    if (pendingTasks.length === 0 && completedTasks.length === 0) {
        html += `
            <div class="empty-state">
                <div class="empty-icon">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" stroke-width="1.5" stroke-linecap="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                </div>
                <h3>今日任务已完成</h3>
                <p>休息一下，明天继续加油！</p>
            </div>
        `;
    }

    container.innerHTML = html;
}

function getAllTasks() {
    if (!state.goal) return [];
    const tasks = [];
    state.goal.stages.forEach(stage => {
        stage.tasks.forEach(task => {
            tasks.push({
                ...task,
                stageId: stage.id,
                stageName: stage.name
            });
        });
    });
    return tasks;
}

function completeTask(taskId) {
    const today = getToday();
    if (!state.completedTasks[today]) {
        state.completedTasks[today] = [];
    }
    if (!state.completedTasks[today].includes(taskId)) {
        state.completedTasks[today].push(taskId);
    }
    saveState();
    renderTodayPage();
    showToast('任务已完成 🎉');
}

function skipTask(taskId) {
    const today = getToday();
    const tomorrow = addDays(today, 1);

    if (!state.delayedTasks[today]) {
        state.delayedTasks[today] = [];
    }
    if (!state.delayedTasks[today].includes(taskId)) {
        state.delayedTasks[today].push(taskId);
    }

    if (!state.dailyTasks[tomorrow]) {
        state.dailyTasks[tomorrow] = [];
    }
    if (!state.dailyTasks[tomorrow].includes(taskId)) {
        state.dailyTasks[tomorrow].push(taskId);
    }

    saveState();
    renderTodayPage();
    showToast('已顺延到明天');
}

// ============ 创建目标页 ============
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.time-option').forEach(option => {
        option.addEventListener('click', function() {
            document.querySelectorAll('.time-option').forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            
            const customTimeInput = document.getElementById('custom-time');
            if (this.dataset.minutes === 'custom') {
                customTimeInput.style.display = 'block';
            } else {
                customTimeInput.style.display = 'none';
            }
        });
    });
});

function getSelectedTime() {
    const active = document.querySelector('.time-option.active');
    if (!active) return 30;
    if (active.dataset.minutes === 'custom') {
        const custom = parseInt(document.getElementById('custom-time').value);
        return custom > 0 ? custom : 30;
    }
    return parseInt(active.dataset.minutes);
}

async function generatePlan() {
    const goalTitle = document.getElementById('goal-input').value.trim();
    const deadline = document.getElementById('goal-deadline').value;
    const dailyTime = getSelectedTime();

    if (!goalTitle) {
        showToast('请输入你的目标');
        return;
    }
    if (!deadline) {
        showToast('请选择截止日期');
        return;
    }

    closeStack('create');
    showLoading('AI 正在为你规划学习路径…');

    try {
        const plan = await generatePlanWithAI(goalTitle, deadline, dailyTime);
        
        if (plan && plan.stages && plan.stages.length > 0) {
            renderPreview(plan);
        } else {
            throw new Error('生成失败');
        }
    } catch (error) {
        console.error('生成计划失败:', error);
        showToast('AI 调用失败，使用示例计划');
        const mockPlan = generateMockPlan(goalTitle, deadline, dailyTime);
        renderPreview(mockPlan);
    }

    hideLoading();
    openStack('preview');
}

async function generatePlanWithAI(goal, deadline, dailyMinutes) {
    const apiKey = state.settings.apiKey;
    
    if (!apiKey || !apiKey.startsWith('sk-')) {
        return generateMockPlan(goal, deadline, dailyMinutes);
    }

    try {
        const systemPrompt = `你是一位专业的学习规划师。请根据用户的目标、截止日期和每日可用时间，生成一份结构化的分阶段学习计划。
要求：
1. 将目标拆解为 3-5 个阶段
2. 每个阶段包含 3-7 个具体任务
3. 每个任务包含：任务名称(name)、预估时长(duration，单位分钟)、简要说明(description)、详细学习内容(content，Markdown格式)、学习检查清单(checklist，字符串数组)
4. 任务要具体可执行，避免空泛
5. 难度循序渐进
输出严格的 JSON 格式，不要包含任何其他文字，JSON 结构为 {"stages": [{"name": "阶段名", "tasks": [{"name": "", "duration": 30, "description": "", "content": "", "checklist": []}]}]}`;

        const userPrompt = `目标：${goal}
截止日期：${deadline}
每日可用时间：${dailyMinutes}分钟`;

        const response = await fetch('https://api.deepseek.com/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'deepseek-chat',
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userPrompt }
                ],
                temperature: 0.7,
                response_format: { type: 'json_object' }
            })
        });

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();
        const content = data.choices[0].message.content;
        
        let parsed;
        try {
            parsed = JSON.parse(content);
        } catch (e) {
            const jsonMatch = content.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                parsed = JSON.parse(jsonMatch[0]);
            } else {
                throw e;
            }
        }

        if (parsed && parsed.stages) {
            parsed.stages.forEach((stage, sIdx) => {
                stage.id = `stage_${sIdx + 1}`;
                stage.tasks.forEach((task, tIdx) => {
                    task.id = `task_${sIdx + 1}_${tIdx + 1}`;
                    if (!task.checklist) task.checklist = [];
                    if (!task.duration) task.duration = 30;
                });
            });
        }

        return parsed;
    } catch (error) {
        console.error('DeepSeek API error:', error);
        return generateMockPlan(goal, deadline, dailyMinutes);
    }
}

function generateMockPlan(goal, deadline, dailyMinutes) {
    const baseStages = [
        {
            name: '入门基础',
            tasks: [
                { name: '了解基础知识与概念', duration: Math.min(30, dailyMinutes), description: '建立整体认知，了解核心概念', checklist: ['理解基本概念', '了解整体框架', '明确学习目标'] },
                { name: '环境搭建与第一个练习', duration: Math.min(25, dailyMinutes), description: '准备学习环境，动手做第一个小练习', checklist: ['搭建环境', '完成第一个练习', '验证环境可用'] },
                { name: '核心语法学习', duration: Math.min(30, dailyMinutes), description: '学习最核心的语法规则', checklist: ['掌握基本语法', '理解核心概念', '完成练习'] }
            ]
        },
        {
            name: '进阶学习',
            tasks: [
                { name: '进阶概念一', duration: Math.min(30, dailyMinutes), description: '学习第一个进阶知识点', checklist: ['理解概念', '完成示例练习', '动手实践'] },
                { name: '进阶概念二', duration: Math.min(25, dailyMinutes), description: '学习第二个进阶知识点', checklist: ['理解概念', '完成示例练习', '动手实践'] },
                { name: '综合练习', duration: Math.min(35, dailyMinutes), description: '综合运用所学知识完成练习', checklist: ['完成综合练习', '查漏补缺', '总结回顾'] }
            ]
        },
        {
            name: '实战应用',
            tasks: [
                { name: '小型项目一', duration: Math.min(40, dailyMinutes), description: '完成第一个小项目', checklist: ['项目设计', '代码实现', '测试调试'] },
                { name: '小型项目二', duration: Math.min(40, dailyMinutes), description: '完成第二个小项目', checklist: ['项目设计', '代码实现', '测试调试'] },
                { name: '总结与规划', duration: Math.min(20, dailyMinutes), description: '总结学习成果，规划下一步', checklist: ['回顾总结', '评估成果', '制定后续计划'] }
            ]
        }
    ];

    const stages = baseStages.map((stage, sIdx) => ({
        id: `stage_${sIdx + 1}`,
        name: stage.name,
        tasks: stage.tasks.map((task, tIdx) => ({
            id: `task_${sIdx + 1}_${tIdx + 1}`,
            name: task.name,
            duration: task.duration,
            description: task.description,
            content: `# ${task.name}\n\n## 学习目标\n${task.description}\n\n## 学习内容\n\n### 一、核心概念\n这里是关于${task.name}的核心概念讲解。\n\n### 二、实践步骤\n1. 第一步：理解基本原理\n2. 第二步：动手实践\n3. 第三步：总结反思\n\n### 三、注意事项\n- 注意要点一\n- 注意要点二\n- 常见误区说明\n\n> 学习建议：多动手实践，理论结合实际。`,
            checklist: task.checklist
        }))
    }));

    return { stages };
}

// ============ AI 拆解预览页 ============
let currentPreviewPlan = null;

function renderPreview(plan) {
    currentPreviewPlan = plan;
    const container = document.getElementById('preview-content');
    
    let html = '';
    
    plan.stages.forEach((stage, sIndex) => {
        html += `
            <div class="stage-section">
                <div class="stage-header">
                    <div class="stage-number">${sIndex + 1}</div>
                    <div class="stage-name">${stage.name}</div>
                </div>
        `;
        
        stage.tasks.forEach(task => {
            html += `
                <div class="preview-task" onclick="openTaskDetail('${task.id}', 'preview')">
                    <div class="preview-task-title">${task.name}</div>
                    <div class="preview-task-desc">${task.description}</div>
                    <div class="preview-task-meta">⏱ ${formatDuration(task.duration)}</div>
                </div>
            `;
        });
        
        html += `</div>`;
    });

    const totalTasks = plan.stages.reduce((sum, s) => sum + s.tasks.length, 0);
    const totalDuration = plan.stages.reduce((sum, s) => sum + s.tasks.reduce((ts, t) => ts + t.duration, 0), 0);
    
    html += `
        <div class="card" style="margin-top: 20px; background: var(--primary-light);">
            <div class="flex justify-between items-center">
                <div>
                    <div class="text-sm text-secondary">总任务数</div>
                    <div class="text-lg font-semibold text-primary-color">${totalTasks} 个</div>
                </div>
                <div>
                    <div class="text-sm text-secondary">预计总时长</div>
                    <div class="text-lg font-semibold text-primary-color">${formatDuration(totalDuration)}</div>
                </div>
                <div>
                    <div class="text-sm text-secondary">阶段数</div>
                    <div class="text-lg font-semibold text-primary-color">${plan.stages.length} 个</div>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;
}

async function regeneratePlan() {
    const goalTitle = document.getElementById('goal-input').value.trim() || '学习新技能';
    const deadline = document.getElementById('goal-deadline').value || addDays(getToday(), 30);
    const dailyTime = getSelectedTime();

    showLoading('AI 正在重新规划…');
    
    try {
        const plan = await generatePlanWithAI(goalTitle, deadline, dailyTime);
        if (plan && plan.stages) {
            renderPreview(plan);
        }
    } catch (error) {
        showToast('重新生成失败');
    }
    
    hideLoading();
}

function confirmPlan() {
    if (!currentPreviewPlan) return;

    const goalTitle = document.getElementById('goal-input').value.trim() || '学习新技能';
    const deadline = document.getElementById('goal-deadline').value || addDays(getToday(), 30);
    const dailyTime = getSelectedTime();

    const goal = {
        id: 'goal_' + Date.now(),
        title: goalTitle,
        deadline: deadline,
        dailyTime: dailyTime,
        createdAt: getToday(),
        stages: currentPreviewPlan.stages
    };

    state.goal = goal;

    const allTasks = [];
    goal.stages.forEach(stage => {
        stage.tasks.forEach(task => {
            allTasks.push({ ...task, stageId: stage.id, stageName: stage.name });
        });
    });

    state.dailyTasks = {};
    state.completedTasks = {};
    state.delayedTasks = {};
    state.taskNotes = {};
    state.taskRatings = {};

    const startDate = getToday();
    let taskIndex = 0;
    let currentDate = startDate;

    while (taskIndex < allTasks.length) {
        if (!state.dailyTasks[currentDate]) {
            state.dailyTasks[currentDate] = [];
        }

        let dayMinutes = 0;
        while (taskIndex < allTasks.length && dayMinutes + allTasks[taskIndex].duration <= dailyTime * 1.5) {
            state.dailyTasks[currentDate].push(allTasks[taskIndex].id);
            dayMinutes += allTasks[taskIndex].duration;
            taskIndex++;
        }

        currentDate = addDays(currentDate, 1);
    }

    saveState();
    closeStack('preview');
    switchTab('today');
    showToast('目标创建成功！开始学习吧 🚀');
}

// ============ 日历视图页 ============
function renderCalendarPage() {
    const year = state.currentMonth.getFullYear();
    const month = state.currentMonth.getMonth();

    document.getElementById('calendar-month').textContent = `${year}年${month + 1}月`;

    if (state.goal) {
        document.getElementById('calendar-goal-title').textContent = state.goal.title;
        
        const allTaskIds = Object.values(state.dailyTasks).flat();
        const completedIds = Object.values(state.completedTasks).flat();
        const progress = allTaskIds.length > 0 ? Math.round((completedIds.length / allTaskIds.length) * 100) : 0;
        
        document.getElementById('calendar-progress-text').textContent = `${progress}% 完成`;
        document.getElementById('calendar-days-info').textContent = `截止 ${state.goal.deadline}`;
        document.getElementById('calendar-progress-bar').style.width = `${progress}%`;
    } else {
        document.getElementById('calendar-goal-title').textContent = '暂无目标';
        document.getElementById('calendar-progress-text').textContent = '0%';
        document.getElementById('calendar-days-info').textContent = '--';
        document.getElementById('calendar-progress-bar').style.width = '0%';
    }

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startWeekday = firstDay.getDay();
    const daysInMonth = lastDay.getDate();

    const prevMonthLastDay = new Date(year, month, 0).getDate();

    let html = '';
    const today = getToday();

    for (let i = startWeekday - 1; i >= 0; i--) {
        const day = prevMonthLastDay - i;
        html += `<div class="calendar-day other-month">${day}</div>`;
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const isToday = dateStr === today;
        
        const taskIds = state.dailyTasks[dateStr] || [];
        const completedIds = state.completedTasks[dateStr] || [];
        const delayedIds = state.delayedTasks[dateStr] || [];
        
        let status = '';
        let statusClass = '';
        
        if (taskIds.length > 0) {
            if (completedIds.length === taskIds.length) {
                status = 'completed';
                statusClass = 'completed';
            } else if (delayedIds.length > 0 || (parseDate(dateStr) < parseDate(today) && completedIds.length < taskIds.length)) {
                status = 'delayed';
                statusClass = 'delayed';
            } else {
                status = 'pending';
                statusClass = 'pending';
            }
        }

        const classes = ['calendar-day'];
        if (isToday) classes.push('today');
        
        html += `
            <div class="${classes.join(' ')}" onclick="showDayTasks('${dateStr}')">
                ${day}
                ${status ? `<div class="status-dot ${statusClass}"></div>` : ''}
            </div>
        `;
    }

    const totalCells = startWeekday + daysInMonth;
    const remaining = (7 - (totalCells % 7)) % 7;
    for (let i = 1; i <= remaining; i++) {
        html += `<div class="calendar-day other-month">${i}</div>`;
    }

    document.getElementById('calendar-grid').innerHTML = html;
}

function prevMonth() {
    state.currentMonth.setMonth(state.currentMonth.getMonth() - 1);
    renderCalendarPage();
}

function nextMonth() {
    state.currentMonth.setMonth(state.currentMonth.getMonth() + 1);
    renderCalendarPage();
}

function showDayTasks(dateStr) {
    const taskIds = state.dailyTasks[dateStr] || [];
    const completedIds = state.completedTasks[dateStr] || [];
    const allTasks = getAllTasks();

    document.getElementById('modal-day-date').textContent = dateStr;

    const container = document.getElementById('modal-day-tasks-content');
    
    if (taskIds.length === 0) {
        container.innerHTML = `
            <div class="text-center text-secondary py-6">
                当天没有安排任务
            </div>
        `;
    } else {
        let html = '';
        taskIds.forEach(taskId => {
            const task = allTasks.find(t => t.id === taskId);
            if (!task) return;
            const isCompleted = completedIds.includes(taskId);
            html += `
                <div class="task-item" style="opacity: ${isCompleted ? 0.6 : 1};">
                    <div class="task-header">
                        <div class="task-title" style="${isCompleted ? 'text-decoration: line-through;' : ''}">${task.name}</div>
                        ${isCompleted ? '<span style="color: var(--success);">✓</span>' : ''}
                    </div>
                    <div class="task-meta">
                        <span>⏱ ${formatDuration(task.duration)}</span>
                        <span class="stage-badge">${task.stageName}</span>
                    </div>
                </div>
            `;
        });
        container.innerHTML = html;
    }

    document.getElementById('modal-day-tasks').classList.add('active');
}

function closeDayTasksModal() {
    document.getElementById('modal-day-tasks').classList.remove('active');
}

// ============ 数据看板页 ============
function renderStatsPage() {
    if (state.goal) {
        document.getElementById('stats-goal-title').textContent = state.goal.title;
    }

    const allTaskIds = Object.values(state.dailyTasks).flat();
    const completedIds = Object.values(state.completedTasks).flat();
    const uniqueCompleted = [...new Set(completedIds)];

    const checkinRate = allTaskIds.length > 0 ? Math.round((uniqueCompleted.length / allTaskIds.length) * 100) : 0;
    document.getElementById('stat-checkin-rate').textContent = `${checkinRate}%`;

    const streak = calculateStreak();
    document.getElementById('stat-streak').textContent = streak;

    const totalMinutes = calculateTotalMinutes();
    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    document.getElementById('stat-hours').textContent = hours > 0 ? `${hours}h${mins > 0 ? mins + 'm' : ''}` : `${mins}m`;

    if (state.goal) {
        document.getElementById('stats-goal-name').textContent = state.goal.title;
        const allTasks = getAllTasks();
        const progress = allTasks.length > 0 ? Math.round((uniqueCompleted.length / allTasks.length) * 100) : 0;
        document.getElementById('stats-goal-progress').textContent = `${progress}%`;
        document.getElementById('stats-progress-bar').style.width = `${progress}%`;
        document.getElementById('stats-task-count').textContent = `${uniqueCompleted.length}/${allTasks.length} 任务`;
        document.getElementById('stats-end-date').textContent = `截止 ${state.goal.deadline}`;
    }

    const suggestionText = generateAISuggestion(checkinRate, streak);
    document.getElementById('ai-suggestion-text').textContent = suggestionText;
}

function calculateStreak() {
    if (!state.goal) return 0;
    
    let streak = 0;
    let currentDate = getToday();
    
    while (true) {
        const taskIds = state.dailyTasks[currentDate] || [];
        const completedIds = state.completedTasks[currentDate] || [];
        
        if (taskIds.length > 0 && completedIds.length >= taskIds.length) {
            streak++;
            currentDate = addDays(currentDate, -1);
        } else if (taskIds.length === 0) {
            currentDate = addDays(currentDate, -1);
            if (currentDate < state.goal.createdAt) break;
        } else {
            break;
        }
        
        if (currentDate < state.goal.createdAt) break;
    }
    
    return streak;
}

function calculateTotalMinutes() {
    if (!state.goal) return 0;
    
    const allTasks = getAllTasks();
    const completedIds = Object.values(state.completedTasks).flat();
    const uniqueCompleted = [...new Set(completedIds)];
    
    let total = 0;
    uniqueCompleted.forEach(taskId => {
        const task = allTasks.find(t => t.id === taskId);
        if (task) total += task.duration;
    });
    
    return total;
}

function generateAISuggestion(checkinRate, streak) {
    if (!state.goal) {
        return '开始你的第一个目标，AI 将根据你的学习情况为你提供个性化建议。';
    }
    
    if (checkinRate >= 90) {
        return `太棒了！你的打卡率达到了 ${checkinRate}%，保持得非常好。建议你可以适当增加学习难度，挑战一下自己。连续坚持 ${streak} 天，你已经养成了良好的学习习惯！`;
    } else if (checkinRate >= 70) {
        return `不错的表现！打卡率 ${checkinRate}%，已经很接近优秀了。试着把每天的学习时间固定下来，形成规律后坚持会更容易。`;
    } else if (checkinRate >= 40) {
        return `你的打卡率是 ${checkinRate}%，还有提升空间。建议从每天15分钟开始，先建立习惯，再逐步增加时长。记住，每天进步一点点就好。`;
    } else {
        return `最近打卡率偏低，没关系，重新开始就好。建议先设定一个容易达成的小目标，比如每天只学10分钟，先让自己动起来。`;
    }
}

// ============ 任务详情页 ============
function openTaskDetail(taskId, source) {
    const allTasks = getAllTasks();
    const task = allTasks.find(t => t.id === taskId);
    
    if (!task) return;

    const today = getToday();
    const isCompleted = (state.completedTasks[today] || []).includes(taskId);
    
    const checklistState = Storage.get(`checklist_${taskId}`, []);

    let html = `
        <div class="mb-4">
            <span class="stage-badge">${task.stageName}</span>
        </div>
        <h1 style="font-size: 22px; font-weight: 700; margin-bottom: 8px;">${task.name}</h1>
        <p class="text-secondary mb-4">⏱ 预计 ${formatDuration(task.duration)}</p>
        
        <div class="divider"></div>
        
        <div class="markdown-content">
            ${renderMarkdown(task.content || '')}
        </div>
        
        <div class="divider"></div>
        
        <div class="section-title-sm">学习检查清单</div>
        <div class="card" style="padding: 4px 12px;">
    `;

    (task.checklist || []).forEach((item, idx) => {
        const checked = checklistState[idx] || false;
        html += `
            <div class="checklist-item">
                <div class="checkbox ${checked ? 'checked' : ''}" onclick="toggleChecklistItem('${taskId}', ${idx})"></div>
                <div class="checklist-text ${checked ? 'done' : ''}">${item}</div>
            </div>
        `;
    });

    html += `</div>`;

    html += `
        <div class="divider"></div>
        
        <div class="section-title-sm">效果验证</div>
        <div class="card">
            <p class="text-sm text-secondary mb-2">完成学习后，评价一下效果吧</p>
            <div class="rating-options">
                <div class="rating-option" data-rating="helpful" onclick="selectRating('${taskId}', 'helpful')">很有帮助</div>
                <div class="rating-option" data-rating="normal" onclick="selectRating('${taskId}', 'normal')">一般</div>
                <div class="rating-option" data-rating="none" onclick="selectRating('${taskId}', 'none')">没感觉</div>
            </div>
            <textarea class="note-input mt-3" id="task-note-${taskId}" placeholder="可选：记一下学习笔记或感想...">${state.taskNotes[taskId] || ''}</textarea>
        </div>
        
        <div style="height: 20px;"></div>
        
        <button class="btn ${isCompleted ? 'btn-outline' : 'btn-primary'} w-full" onclick="completeTaskFromDetail('${taskId}')">
            ${isCompleted ? '已完成' : '完成打卡'}
        </button>
        <div style="height: 20px;"></div>
    `;

    document.getElementById('task-detail-content').innerHTML = html;
    openStack('task-detail');

    setTimeout(() => {
        updateRatingUI(taskId);
    }, 50);
}

function toggleChecklistItem(taskId, index) {
    const key = `checklist_${taskId}`;
    let state_arr = Storage.get(key, []);
    state_arr[index] = !state_arr[index];
    Storage.set(key, state_arr);
    
    const allTasks = getAllTasks();
    const task = allTasks.find(t => t.id === taskId);
    if (task) {
        openTaskDetail(taskId, 'detail');
    }
}

function selectRating(taskId, rating) {
    state.taskRatings[taskId] = rating;
    saveState();
    updateRatingUI(taskId);
}

function updateRatingUI(taskId) {
    const rating = state.taskRatings[taskId];
    document.querySelectorAll('.rating-option').forEach(opt => {
        opt.classList.toggle('active', opt.dataset.rating === rating);
    });
}

function completeTaskFromDetail(taskId) {
    const noteEl = document.getElementById(`task-note-${taskId}`);
    if (noteEl) {
        state.taskNotes[taskId] = noteEl.value;
    }
    saveState();
    
    completeTask(taskId);
    closeStack('task-detail');
}

function renderMarkdown(text) {
    if (!text) return '';
    
    let html = text;
    
    html = html.replace(/```(\w*)\n([\s\S]*?)```/g, function(match, lang, code) {
        return `<pre><code>${code.trim()}</code></pre>`;
    });
    
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    
    html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
    html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
    html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');
    
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
    
    html = html.replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>');
    
    html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
    html = html.replace(/^\d+\. (.+)$/gm, '<li>$1</li>');
    
    html = html.replace(/(<li>.*<\/li>\n?)+/g, function(match) {
        if (/<li>\d/.test(match)) {
            return '<ol>' + match + '</ol>';
        }
        return '<ul>' + match + '</ul>';
    });
    
    html = html.replace(/\n{2,}/g, '</p><p>');
    html = html.replace(/^(?!<[huolp])(.+)$/gm, function(match) {
        if (match.trim() === '') return match;
        return '<p>' + match + '</p>';
    });
    
    return html;
}

// ============ 我的/设置页 ============
function renderProfilePage() {
    const apiKey = state.settings.apiKey;
    const statusEl = document.getElementById('api-key-status');
    if (apiKey) {
        statusEl.textContent = maskApiKey(apiKey);
    } else {
        statusEl.textContent = '未配置';
    }

    const reminderSwitch = document.getElementById('switch-reminder');
    if (reminderSwitch) {
        reminderSwitch.classList.toggle('on', state.settings.reminder);
    }
    
    const darkSwitch = document.getElementById('switch-darkmode');
    if (darkSwitch) {
        darkSwitch.classList.toggle('on', state.settings.darkMode);
    }
}

function maskApiKey(key) {
    if (!key || key.length < 6) return key;
    return key.slice(0, 3) + '*'.repeat(key.length - 6) + key.slice(-3);
}

function openApiKeyModal() {
    document.getElementById('apikey-input').value = state.settings.apiKey || '';
    document.getElementById('modal-apikey').classList.add('active');
}

function saveApiKey() {
    const key = document.getElementById('apikey-input').value.trim();
    
    if (key && !key.startsWith('sk-')) {
        showToast('API Key 格式不正确，应以 sk- 开头');
        return;
    }
    
    state.settings.apiKey = key;
    saveState();
    document.getElementById('modal-apikey').classList.remove('active');
    renderProfilePage();
    showToast(key ? '保存成功' : '已清除');
}

function clearApiKey() {
    document.getElementById('apikey-input').value = '';
    state.settings.apiKey = '';
    saveState();
    document.getElementById('modal-apikey').classList.remove('active');
    renderProfilePage();
    showToast('已清除 API Key');
}

function toggleSwitch(setting) {
    const key = setting === 'reminder' ? 'reminder' : 'darkMode';
    state.settings[key] = !state.settings[key];
    saveState();
    renderProfilePage();
    
    if (setting === 'darkmode') {
        applyDarkMode();
    }
}

function applyDarkMode() {
}

function showAbout() {
    document.getElementById('modal-about').classList.add('active');
}

function closeAboutModal() {
    document.getElementById('modal-about').classList.remove('active');
}

document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('active');
        }
    });
});

// ============ 初始化 ============
function init() {
    loadState();
    
    const today = new Date();
    state.currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    
    switchTab('today');
}

document.addEventListener('DOMContentLoaded', init);
