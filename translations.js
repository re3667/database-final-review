window.PAGE_TRANSLATIONS = {
  "1-1": {
    "en": "The Relational Model",
    "zh": "关系模型"
  },
  "1-2": {
    "en": "Statement\n· Most of the course materials (including this\nslide) are derived from the module\nSCC.201 given at Lancaster University by\nProf. John Mariani and Prof. Andrew Scott.\n· Great thanks to Prof. John Mariani and\nProf. Andrew Scott for their contributions\nto this module.",
    "zh": "声明\n· 大部分课程材料（包括这个\n幻灯片）源自模块\nSCC.201 在兰卡斯特大学由\n约翰·马里亚尼教授和安德鲁·斯科特教授。\n· 非常感谢 John Mariani 教授和\nAndrew Scott 教授的贡献\n到这个模块。"
  },
  "1-3": {
    "en": "The Relational Model\nProposed by E. F. Codd 1 in 1970\nMathematical foundation\n-Uses concept of a mathematical relation\n- like a table of values as its basic building block\nTheoretical basis in set theory and first order predicate logic\nImplementedinalargenumberofcommercialsystemsoverlast\ntwenty years or so\nAn attempt to describe data by its natural structure only\n- i.e. without imposing any additional structure for machine\nrepresentation purposes\nSee earlier database data models: hierarchic, network\n1 http://en.wikipedia.org/wiki/Edgar_F._Codd",
    "zh": "关系模型\n由E. F. Codd 1于1970年提出\n数学基础\n-使用数学关系的概念\n- 就像价值表一样作为其基本构建块\n集合论和一阶谓词逻辑的理论基础\n过去在大量商业系统中实施\n二十年左右\n尝试仅通过数据的自然结构来描述数据\n- 即无需为机器强加任何附加结构\n代表目的\n查看早期的数据库数据模型：层次结构、网络\n1 http://en.wikipedia.org/wiki/Edgar_F._Codd"
  },
  "1-4": {
    "en": "Relations (1)\nMay be thought of as table of values\nMerely for discussion purposes\nExistence of a relation\ndoes not imply any particular representation\nEach row in table represents collection of related data\nvalues (e.g. an entity or relationship)\nTable name and column names are used to help\ninterpret meaning of values in each row\ne.g. a Little Student table with columns\nName, Age, RegNum (Registration Number), Major",
    "zh": "关系 (1)\n可以被认为是值表\n仅供讨论之用\n关系的存在\n并不暗示任何特定的表示\n表中的每一行代表相关数据的集合\n值（例如实体或关系）\n表名和列名用于帮助\n解释每行中值的含义\n例如一个带有列的小学生表\n姓名、年龄、RegNum（注册号）、专业"
  },
  "1-5": {
    "en": "Relations (2)\nattributes\nLittle Student\nName\nAge\nRegNum\nMajor\nJohn\n23\n123456\nCSc\nJack\n22\n456789\nCSc\ntuples\nJoe\n22\nPhy\n663345\nJane\n24\n765489\nChem\nA row is called a tuple.\nA column header is called an attribute.\nThe data type describing the types of values that can appear\nin each column is called a domain",
    "zh": "关系 (2)\n属性\n小学生\n名称\n年龄\n注册号\n专业\n约翰\n23\n123456\nCSc\n杰克\n22\n456789\nCSc\n元组\n乔\n22\n物理层\n663345\n简\n24\n765489\n化学\n一行称为元组。\n列标题称为属性。\n描述可以出现的值类型的数据类型\n每列称为一个域"
  },
  "1-6": {
    "en": "Domain\nAsetofatomicvalues\nAtomicmeanseachvalueindomainisindivisibleasfarasrelationalmodelis\nconcerned (e.g. values that are strings, integers, etc.)\nThe domain of an attribute A is denoted by dom ( A ). For example,\ndom (Major) ={ CSc, Phy, Chem, Bio, Env }\ndom(Age)={N}where 16≤n≤80 and n ∈ N\nLittle Student\nName\nAge\nRegNum\nMajor\nJohn\n23\n123456\nCSc\nJack\n22\n456789\nCSc\nJoe\n22\n663345\nPhy\nJane\n24\n765489\nChem",
    "zh": "域名\n原子值集合\n就关系模型而言，原子意味着域中的每个值是不可整除的\n相关（例如字符串、整数等值）\n属性 A 的域用 dom ( A ) 表示。例如，\ndom (专业) ={ CSc, Phy, Chem, Bio, Env }\ndom(年龄)={N}其中 16≤n≤80 且 n ∈ N\n小学生\n名称\n年龄\n注册号\n专业\n约翰\n23\n123456\nCSc\n杰克\n22\n456789\nCSc\n乔\n22\n663345\n物理层\n简\n24\n765489\n化学"
  },
  "1-7": {
    "en": "Data Types for Domains (1)\nA domain has a data type associated with it, e.g.\n- Student age must be an Integer\n- Student name must be a String\nA format can also be specified for a domain e.g.\nUK post codes must be in the format $$nn n$$\n(where $ represents characters and n integer numbers) 1\nStandard numeric data types\n- Integers: short integer, integer, long integer\n- Real numbers: float, double-precision float\n1 A little more complex in reality",
    "zh": "域的数据类型 (1)\n域具有与其关联的数据类型，例如\n- 学生年龄必须是整数\n- 学生姓名必须是字符串\n还可以为域指定格式，例如\n英国邮政编码的格式必须为 $$nn n$$\n（其中$代表字符和n个整数）1\n标准数值数据类型\n- 整数：短整数、整数、长整数\n- 实数：浮点型、双精度浮点型\n1 实际情况稍微复杂一些"
  },
  "1-8": {
    "en": "Data Types for Domains (2)\nCharacters\nStrings: fixed length, variable length\nDate, time, timestamp and money\nOthers may be described as:\n- a sub range of values from a data type\n- an enumerated type where all possible values are\nexplicitly listed",
    "zh": "域的数据类型 (2)\n人物\n字符串：固定长度、可变长度\n日期、时间、时间戳和金钱\n其他的可以描述为：\n- 数据类型的值的子范围\n- 一个枚举类型，其中所有可能的值都是\n明确列出"
  },
  "1-9": {
    "en": "Relations and Attributes\nA relation schema is used to describe a relation\nA relation schema R denoted by R (A, A2, ., A, )\n- A relation name R\n- A list of attributes A1, A2, .., A,\nEach attribute A; is name of role played by some\ndomain Din relation schema R\n- i.e. subset of integers used as domain for Age;\nrole being played is age of student in question\nSo we have...\nLittle Student ( Name, Age, RegNum, Major )\nLittle Student\nName\nAge\nRegNum\nMajor",
    "zh": "关系和属性\n关系模式用于描述关系\n关系模式 R 表示为 R (A, A2, ., A, )\n- 关系名称 R\n- 属性列表 A1、A2、..、A、\n每个属性A；是某些人扮演的角色的名称\n域 Din 关系模式 R\n- 即用作年龄域的整数子集；\n所扮演的角色是相关学生的年龄\n所以我们有...\n小学生（姓名、年龄、注册号、专业）\n小学生\n名称\n年龄\n注册号\n专业"
  },
  "1-10": {
    "en": "Degree\nThe degree of a relation is the number of attributes n\nof its relation schema\n- A relation schema for a relation of degree 4\n(describing university students) is:\nLITTLE STUDENT ( Name, Age, RegNum, Major )",
    "zh": "学位\n关系的程度是属性的数量 n\n其关系模式\n- 4 级关系的关系模式\n（描述大学生）是：\n小学生（姓名、年龄、注册号、专业）"
  },
  "1-11": {
    "en": "Tuples (1)\nA relation instance r of the relation schema\nR ( A1, A2, .., An ), also denoted by r(R),\nis a set of n-tuples: r = { t1, t2, .., tm }\n- For example, in LITTLE_STUDENT t, might be\n( John, 23, 123456, CSc ), which is a quadruple",
    "zh": "元组 (1)\n关系模式的关系实例 r\nR ( A1, A2, .., An )，也表示为 r(R)，\n是一组 n 元组： r = { t1, t2, .., tm }\n- 例如，在 LITTLE_STUDENT t 中，可能是\n( John, 23, 123456, CSc )，这是一个四元组"
  },
  "1-12": {
    "en": "This is a relation instance r of LITTLE STUDENT\n(Jane, 24, 765489, Chem )\n(John, 23, 123456, CSc )\n( Joe, 22, 663345, Phy )\n(Jack, 22, 456789, CSc )\nA set containing four quadruples",
    "zh": "这是 LITTLE STUDENT 的关系实例 r\n（简，24，765489，化学）\n（约翰，23，123456，CSc）\n（乔，22岁，663345，物理）\n（杰克，22岁，456789，CSc）\n包含四个四元组的集合"
  },
  "1-13": {
    "en": "Tuples\nOrdering of tuples is immaterial\n- May be logically ordered\ne.g. by Name, Age, RegNum, etc.\n- Could be randomly ordered\n- In practice, when using a relational DBMS, do not\nmake any assumption about order of tuples in relation\n- In mathematical sets, ordering is irrelevant",
    "zh": "元组\n元组的顺序并不重要\n- 可以按逻辑顺序排列\n例如按姓名、年龄、RegNum 等\n- 可以随机订购\n- 在实践中，当使用关系型 DBMS 时，不要\n对关系中元组的顺序做出任何假设\n- 在数学集合中，排序是无关紧要的"
  },
  "1-14": {
    "en": "Tuples: this never happens...\nNote: each tuple is distinct (unique)\nLittle Student\nName\nAge\nRegNum\nMajor\nJohn\n23\n12345\nCSc\nJack\n22\n89\nCSc\nJoe\n22\n663345\nPhy\nJack\n6789\nCSc\nNODUPLICATES!!!\nJane\n24\n765489\nChem",
    "zh": "元组：这永远不会发生......\n注意：每个元组都是不同的（唯一的）\n小学生\n名称\n年龄\n注册号\n专业\n约翰\n23\n12345\nCSc\n杰克\n22\n89\nCSc\n乔\n22\n663345\n物理层\n杰克\n6789\nCSc\n不重复！！！\n简\n24\n765489\n化学"
  },
  "1-15": {
    "en": "Tuples (2)\nOrdering of values in tuple (or columns in relation) is\nsignificant\n(position under correct column heading clearly important)\n- Each n-tuple tis an ordered list of n values\nt = <V1, V2, ..., Vn>\nwhere each value v;, 1≤i≤n, is an element of dom(A;) or\nis a special null value\nThe jth value in tuple t, which corresponds to attribute Aj,\nis referred to as t [ A; ]\nLittleStudent\nName\nAge\nRegNum\nMajor\nJohn\n23\n123456\nCSc\nt[Age]= 23",
    "zh": "元组 (2)\n元组（或关系中的列）中值的顺序是\n重要的\n（正确的列标题下的位置显然很重要）\n- 每个n元组都是n个值的有序列表\nt = <V1, V2, ..., Vn>\n其中每个值 v;, 1≤i≤n，是 dom(A;) 的元素或\n是一个特殊的空值\n元组t中的第j个值，对应属性Aj，\n被称为 t [ A; ]\n小学生\n名称\n年龄\n注册号\n专业\n约翰\n23\n123456\nCSc\nt[年龄]= 23"
  },
  "1-16": {
    "en": "LittleStudent\nName\nAge\nRegNum\nMajor\nTuples (3)\nJohn\n23\n123456\nCSc\nA tuple could alternatively be considered\nas a set of (<attribute>, <value>) pairs,\nwhere each pair gives mapping from an\nattribute A, to a value v; from dom(A;)\n( RegNum, 123456\n- In this case, ordering of attributes within\n(Age, 23 )\ntuplesisnotimportantasattributename\nappears with its value in the pair\n( Major, CSc )\n(Name, John )\nMakes sense as there is no reason to prefer\nhaving one attribute value appear before\nanother in a tuple\nAN ALTERNATIVE\nBut please don'tget confused between this\nN O M\nATUPLE\nslide and the previous one!",
    "zh": "小学生\n名称\n年龄\n注册号\n专业\n元组 (3)\n约翰\n23\n123456\nCSc\n也可以考虑使用元组\n作为一组 (<attribute>, <value>) 对，\n其中每对给出来自一个的映射\n属性 A，为值 v；来自 dom(A;)\n（注册号，123456\n- 在这种情况下，属性的排序\n（年龄，23 岁）\n元组属性名称不重要\n与其值一起出现在对中\n（专业，CSc）\n（名字，约翰）\n有道理，因为没有理由更喜欢\n前面出现一个属性值\n元组中的另一个\n另一种选择\n但请不要混淆这两者\n正常值\n阿图普\n幻灯片和上一张！"
  },
  "1-17": {
    "en": "Summary of notation so far (1)\n· A relation schema R of degree n is denoted by\nR ( A1, A2, .., An )\n· An n-tuple t in a relation is denoted by\nt = < V1, V2, .., Vn >\nwhere v, is value corresponding to attribute A\n-- t [ A, ］ refers to the value v, in t for attribute Aj",
    "zh": "迄今为止的符号总结 (1)\n· 度为 n 的关系模式 R 表示为\nR（A1、A2、..、An）\n· 关系中的 n 元组 t 表示为\nt = < V1, V2, .., Vn >\n其中 v, 是对应于属性 A 的值\n-- t [ A, ］ refers to the value v, in t for attribute Aj"
  },
  "1-18": {
    "en": "Summary of notation so far (2)\n- t [Au, Aw, ., Az ], where Au, Aw, .., A, is a list of\nattributes from R, refers to the sub-tuple of values\n<Vu, Vw, .., V> from t corresponding to the\nattributes specified in the list\nLittleStudent\nName\nAge\nRegNum\nMajor\nJohn\n23\n123456\nCSc\nt [Major, Age ]=<CSc, 23 >",
    "zh": "迄今为止的符号总结 (2)\n- t [Au, Aw, ., Az ]，其中 Au, Aw, .., A 是列表\nR 中的属性，指的是值的子元组\n<Vu, Vw, .., V> 从 t 对应\n列表中指定的属性\n小学生\n名称\n年龄\n注册号\n专业\n约翰\n23\n123456\nCSc\nt [专业，年龄]=<CSc, 23 >"
  },
  "1-19": {
    "en": "Superkey\nRemember: all tuples in a relation are distinct\n-Notwo tuplescanhave thesamecombination ofvaluesfor all\ntheir attributes\nWhat defines this uniqueness?\nUsually there are subsets of attributes of a relation schema\nR with the property that no two tuples in any relation state\nr of R can have the same combination of values for these\nattributes\n- Such a subset of attributes is called a superkey\nA relation state r of R can be thought of as an instance of R",
    "zh": "超级键\n请记住：关系中的所有元组都是不同的\n- 没有两个元组可以具有相同的值组合\n他们的属性\n是什么定义了这种独特性？\n通常存在关系模式的属性子集\nR 具有以下性质：任何关系状态下都没有两个元组\nR 的 r 可以具有相同的值组合\n属性\n- 这样的属性子集称为超键\nR 的关系状态 r 可以被认为是 R 的一个实例"
  },
  "1-20": {
    "en": "Superkey (2)\nMore formally, a superkey SK of a relation\nany two distinct tuples t and t2 in a relation\nstate r of R\nt[SK]≠t2[SK]\nTHIS IS BECAUSE\nEvery relation has at least one\nALL TUPLES MUST\nBE UNIQUE\ndefault superkey: the set of all its attributes\nThe set of attribute values within a superkey uniquely identifies a tuple",
    "zh": "超级钥匙 (2)\n更正式地说，关系的超级密钥 SK\n关系中任意两个不同的元组 t 和 t2\nR 的状态 r\nt[SK]≠t2[SK]\n这是因为\n每个关系至少有一个\n所有元组必须\n独一无二\n默认超级键：其所有属性的集合\n超键中的属性值集唯一标识一个元组"
  },
  "1-21": {
    "en": "Querying a Relation\n...In its broadest sense, if we know both:\nThe domains (and their ordering) of a relation\n(i.e., the generic field names at the top of the columns\n- the \"schema\" for the table)\nThe values of the domains (or fields) for a specific tuple\n(or set of tuples) then we can examine the relation for\nany tuples which have those specific values in those\ndomains. Let us take as our example an extended\nversion of the (Little) Student relation",
    "zh": "查询关系\n...从最广泛的意义上来说，如果我们知道两者：\n关系的域（及其顺序）\n（即列顶部的通用字段名称\n- 表的“模式”）\n特定元组的域（或字段）的值\n（或元组集）然后我们可以检查关系\n任何具有这些特定值的元组\n域。让我们以一个扩展的例子为例\n（小）学生关系的版本"
  },
  "1-22": {
    "en": "(Little)Student relation\nFName\nLname\nRegNum\nGender\nDname\nBart\nSimpson\n1111\nM\nComputerScience\nLisa\nSimpson\n2222\nF\nPhysics\nMilhouse\nVanHouten\n3333\nM\nHistory\nRalph\nWiggum\n4444\nM\nHistory\nTodd\nFlanders\n5555\nM\nReligious Studies\nRod\nFlanders\n6666\nM\nReligious Studies\nApu\nNahasapeema..\n7777\nM\nComputerScience\nMontgomery\nBurns\n8888\nM\nPhysics\nFirst Name (FName), Last Name (LName), Department Name (DName)",
    "zh": "（小）学生关系\n名称\n名称\n注册号\n性别\n域名\n巴特\n辛普森\n1111\n中号\n计算机科学\n丽莎\n辛普森\n2222\nF\n物理学\n米尔豪斯\n范豪顿\n3333\n中号\n历史\n拉尔夫\n维古姆\n4444\n中号\n历史\n托德\n佛兰德斯\n5555\n中号\n宗教研究\n杆\n佛兰德斯\n6666\n中号\n宗教研究\n阿普\n纳哈萨皮玛..\n7777\n中号\n计算机科学\n蒙哥马利\n伯恩斯\n8888\n中号\n物理学\n名字 (FName)、姓氏 (LName)、部门名称 (DName)"
  },
  "1-23": {
    "en": "Query Template\nIf we know the last name of a student (say Burns) we\ncan find out his associated Dname\nWe can write down the values we know\n(and don't know!) as a Query Template\nWe use question marks to represent the values we do not\nknow (and may wish to find out)\nFName\nLname\nRegNum\nGender\nDname\n？\nBurns\nA possible text representation: (Lname = \"Burns\")",
    "zh": "查询模板\n如果我们知道学生的姓氏（比如伯恩斯），我们\n可以找到他相关的 Dname\n我们可以写下我们知道的值\n（并且不知道！）作为查询模板\n我们用问号来代表我们不认同的价值观\n知道（并且可能希望了解）\n名称\n名称\n注册号\n性别\n域名\n？\n伯恩斯\n可能的文本表示形式：(Lname = \"Burns\")"
  },
  "1-24": {
    "en": "FName\nLname\nRegNum\nGender\nDname\nExample One\n？\nBurns\n？\n？\n？\nWeexaminethe\nFName\nLname\nRegNum\nGender\nDname\ntable for any tuple\nComputer\nBart\nSimpson\n1111\nM\nhaving\"Burns\" as\nScience\nits Lname and read\nLisa\nSimpson\n2222\nF\nPhysics\nthe values for\nMilhouse\nVan Houten\n3333\nM\nHistory\nFname, ..., Dname\nRalph\nWiggum\n4444\nM\nHistory\nReligious\nppoi\nFlanders\n5555\nM\nWe see the eighth\nStudies\ntuple has \"Burns\"\nReligious\nRod\nFlanders\n6666\nM\nin the appropriate\nStudies\ndomain and the\nComputer\nApu\nNahasapee...\n7777\nM\nassociated Dname\nScience\nis Physics.\nMontgomery\nBurns\n8888\nM\nPhysics",
    "zh": "名称\n名称\n注册号\n性别\n域名\n实例一\n？\n伯恩斯\n？\n？\n？\n我们检查\n名称\n名称\n注册号\n性别\n域名\n任何元组的表\n电脑\n巴特\n辛普森\n1111\n中号\n有“烧伤”作为\n科学\n它的 Lname 并读取\n丽莎\n辛普森\n2222\nF\n物理学\n的值\n米尔豪斯\n范豪顿\n3333\n中号\n历史\nFname、...、Dname\n拉尔夫\n维古姆\n4444\n中号\n历史\n宗教\n波伊\n佛兰德斯\n5555\n中号\n我们看到第八个\n研究\n元组有“烧伤”\n宗教\n杆\n佛兰德斯\n6666\n中号\n在适当的\n研究\n域和\n电脑\n阿普\n纳哈萨皮...\n7777\n中号\n关联的域名\n科学\n是物理学。\n蒙哥马利\n伯恩斯\n8888\n中号\n物理学"
  },
  "1-25": {
    "en": "FName\nLname\nRegNum\nGender\nDname\n？\nBurns\n？\n？\n?\nWetalk about the\nFName\nLname\nRegNum\nGender\nDname\nquery template\nComputer\nBart\nSimpson\n1111\nM\nmatching a tuple;\nScience\nwhere question\nLisa\nSimpson\n2222\nF\nPhysics\nmarks match any\nMilhouse\nVan Houten\n3333\nM\nHistory\nvalue in a field\nRalph\nWiggum\n4444\nM\nHistory\n(act as a wild card)\nReligious\nppoi\nFlanders\n5555\nM\nStudies\nWhen the fields in\nReligious\nRod\nFlanders\n6666\nM\nthe template\nStudies\nmatch the tuple's\nComputer\nApu\nNahasapee...\n7777\nM\nfields, we have a\nScience\nmatch or a hit\nMontgomery\nBurns\n8888\nM\nPhysics",
    "zh": "名称\n名称\n注册号\n性别\n域名\n？\n伯恩斯\n？\n？\n？\n我们谈论\n名称\n名称\n注册号\n性别\n域名\n查询模板\n电脑\n巴特\n辛普森\n1111\n中号\n匹配一个元组；\n科学\n哪里的问题\n丽莎\n辛普森\n2222\nF\n物理学\n标记匹配任何\n米尔豪斯\n范豪顿\n3333\n中号\n历史\n某个字段中的值\n拉尔夫\n维古姆\n4444\n中号\n历史\n（充当通配符）\n宗教\n波伊\n佛兰德斯\n5555\n中号\n研究\n当字段在\n宗教\n杆\n佛兰德斯\n6666\n中号\n模板\n研究\n匹配元组的\n电脑\n阿普\n纳哈萨皮...\n7777\n中号\n领域，我们有一个\n科学\n匹配或命中\n蒙哥马利\n伯恩斯\n8888\n中号\n物理学"
  },
  "1-26": {
    "en": "Tuple Matching\nAll fields must match to be a tuple match\n- Taking each row (tuple) in turn..\nFName\nLname\nRegNum\nGender\nDname\nBart\nSimpson\n1111\nM\nComputerScience\n?\nBurns\n？\n？\nYES\nNO\nYES\nYES\nYES\nFName\nLname\nRegNum\nGender\nDname\nMontgomery\nBurns\n8888\nM\nPhysics\n?\nBurns\n？\n?\n?\nYES\nYES\nYES\nYES\nYES",
    "zh": "元组匹配\n所有字段必须匹配才能成为元组匹配\n- 依次获取每一行（元组）..\n名称\n名称\n注册号\n性别\n域名\n巴特\n辛普森\n1111\n中号\n计算机科学\n？\n伯恩斯\n？\n？\n是的\n否\n是的\n是的\n是的\n名称\n名称\n注册号\n性别\n域名\n蒙哥马利\n伯恩斯\n8888\n中号\n物理学\n？\n伯恩斯\n？\n？\n？\n是的\n是的\n是的\n是的\n是的"
  },
  "1-27": {
    "en": "FName\nLname\nRegNum\nGender\nDname\n？\nSimpson\n？\n？\n？\nTheresultofourquestion\n\"What Dname does Simpson have?\"involves two tuples\nTherefore two answers:Computer Science andPhysics.\nFName\nLname\nRegNum\nGender\nDname\nComputer\nAnotherquestion\nBart\nSimpson\n1111\nM\nScience\nwithmultiple\nLisa\nSimpson\n2222\nF\nPhysics\nanswerswouldbe\nMilhouse\nVan Houten\n3333\nM\nHistory\n\"What students\nRalph\nWiggum\n4444\nM\nHistory\nare male?\"\nReligious\nppoi\nFlanders\n5555\nM\nStudies\nQuerytemplate\nReligious\n(?,?,?,M,?)\nRod\nFlanders\n6666\nM\nStudies\nComputer\nApu\nNahasapee...\n7777\nM\nScience\nMontgomery\nBurns\n8888\nM\nPhysics",
    "zh": "名称\n名称\n注册号\n性别\n域名\n？\n辛普森\n？\n？\n？\n结果是四个问题\n“Simpson 有什么 Dname？”涉及两个元组\n因此有两个答案：计算机科学和物理学。\n名称\n名称\n注册号\n性别\n域名\n电脑\n另一个问题\n巴特\n辛普森\n1111\n中号\n科学\n与多个\n丽莎\n辛普森\n2222\nF\n物理学\n答案可能是\n米尔豪斯\n范豪顿\n3333\n中号\n历史\n“什么学生\n拉尔夫\n维古姆\n4444\n中号\n历史\n是男的吗？”\n宗教\n波伊\n佛兰德斯\n5555\n中号\n研究\n查询模板\n宗教\n(?,?,?,M,?)\n杆\n佛兰德斯\n6666\n中号\n研究\n电脑\n阿普\n纳哈萨皮...\n7777\n中号\n科学\n蒙哥马利\n伯恩斯\n8888\n中号\n物理学"
  },
  "1-28": {
    "en": "Looking for Superkeys\nRemember,asuperkeyidentifiesa singletuple\nLet'stry“Lname\".Thequery(Lname=“Simpson\")wehittwotuples\nSimilarly,(Lname=“Flanders\")willhit two tuples\nFName\nLname\nRegNum\nGender\nDname\nSo“Lname\"\nComputer\nBart\nSimpson\n1111\nM\nScience\nisnot\na superkey\nLisa\nSimpson\n2222\nF\nPhysics\nMilhouse\nVanHouten\n3333\nM\nHistory\nRalph\nWiggum\n4444\nM\nHistory\nReligious\nTodd\nFlanders\n5555\nM\nStudies\nReligious\nRod\nFlanders\n6666\nM\nStudies\nComputer\nApu\nNahasapee...\n7777\nM\nScience\nMontgomery\nBurns\n8888\nM\nPhysics",
    "zh": "寻找超级钥匙\n请记住，超级键标识单个元组\n让我们尝试“Lname”.Thequery(Lname=“Simpson”)wehittuples\n类似地，(Lname=“Flanders”)将命中两个元组\n名称\n名称\n注册号\n性别\n域名\n所以“Lname”\n电脑\n巴特\n辛普森\n1111\n中号\n科学\n不是\n超级键\n丽莎\n辛普森\n2222\nF\n物理学\n米尔豪斯\n范豪顿\n3333\n中号\n历史\n拉尔夫\n维古姆\n4444\n中号\n历史\n宗教\n托德\n佛兰德斯\n5555\n中号\n研究\n宗教\n杆\n佛兰德斯\n6666\n中号\n研究\n电脑\n阿普\n纳哈萨皮...\n7777\n中号\n科学\n蒙哥马利\n伯恩斯\n8888\n中号\n物理学"
  },
  "1-29": {
    "en": "LookingforSuperkeys\nLet's try“Fname”\".The query (Fname=“Bart\") hits one tuple\n(Fname =“Rod\"),again one tuple\n-Thisislookinggood,fortheexampledatawehave\nFName\nLname\nRegNum\nGender\nDname\nComputer\nBEWARE:\nBart\nSimpson\n1111\nM\nScience\nHowlikelyisitthat\nLisa\nSimpson\n2222\nF\nPhysics\narealisticdatabase\nMilhouse\nVan Houten\n3333\nM\nHistory\nwouldcontainonly\nRalph\nWiggum\n4444\nM\nHistory\nstudentswith\nuniquefirstnames?\nReligious\nppo\nFlanders\n5555\nM\nStudies\n-i.e.“John\"\nReligious\nRod\nFlanders\n6666\nM\nStudies\nComputer\nApu\nNahasapee...\n7777\nM\nScience\nMontgomery\nBurns\n8888\nM\nPhysics",
    "zh": "寻找超级钥匙\n让我们试试“Fname””。查询 (Fname=“Bart”) 命中一个元组\n(Fname =“Rod”)，又是一个元组\n-这看起来不错，对于我们拥有的示例数据\n名称\n名称\n注册号\n性别\n域名\n电脑\n当心：\n巴特\n辛普森\n1111\n中号\n科学\n有多大可能是这样\n丽莎\n辛普森\n2222\nF\n物理学\n现实数据库\n米尔豪斯\n范豪顿\n3333\n中号\n历史\n只会包含\n拉尔夫\n维古姆\n4444\n中号\n历史\n学生与\n独特的名字？\n宗教\n聚氧化酶\n佛兰德斯\n5555\n中号\n研究\n-即“约翰”\n宗教\n杆\n佛兰德斯\n6666\n中号\n研究\n电脑\n阿普\n纳哈萨皮...\n7777\n中号\n科学\n蒙哥马利\n伯恩斯\n8888\n中号\n物理学"
  },
  "1-30": {
    "en": "Looking for Superkeys\nLet'stry“Fname\"and\"Lname\".The queries\n（Fname=“Bart\"Lname=“Simpson\")willhitone tuple\n(Fname =“Rod\",Lname =“Flanders\"),again one tuple\nFName\nLname\nRegNum\nGender\nDname\nLooksgood,forthe\nComputer\nBart\nSimpson\n1111\nM\nScience\nexampledatahere.\nButwillthisbetrue\nLisa\nSimpson\n2222\nF\nPhysics\nforalltimeandfor\nMilhouse\nVanHouten\n3333\nM\nHistory\nallpossible data?\nRalph\nWiggum\n4444\nM\nHistory\nReligious\nFlanders\n5555\nM\n...atonepointthere\nStudies\nwere5AndrewScotts\nReligious\nRod\nFlanders\n6666\nM\natLancasterUniversity\nStudies\nComputer\nApu\nNahasapee...\n7777\nM\nScience\nMontgomery\nBurns\n8888\nM\nPhysics",
    "zh": "寻找超级钥匙\n让我们尝试“Fname”和“Lname”。查询\n（Fname=“Bart”Lname=“Simpson”）willhitone 元组\n(Fname =“Rod”,Lname =“Flanders”)，又是一个元组\n名称\n名称\n注册号\n性别\n域名\n看起来不错，对于\n电脑\n巴特\n辛普森\n1111\n中号\n科学\n示例数据在这里。\n但这是真的吗\n丽莎\n辛普森\n2222\nF\n物理学\n永远和永远\n米尔豪斯\n范豪顿\n3333\n中号\n历史\n所有可能的数据？\n拉尔夫\n维古姆\n4444\n中号\n历史\n宗教\n佛兰德斯\n5555\n中号\n...那里的一个点\n研究\n安德鲁·斯科特\n宗教\n杆\n佛兰德斯\n6666\n中号\n在兰卡斯特大学\n研究\n电脑\n阿普\n纳哈萨皮...\n7777\n中号\n科学\n蒙哥马利\n伯恩斯\n8888\n中号\n物理学"
  },
  "1-31": {
    "en": "LookingforSuperkeys\n(Lname=“Simpson\",RegNum=1111)thatwillhitone tuple\n(Lname=“Flanders\",RegNum=6666),againone tuple\nFName\nLname\nRegNum\nGender\nDname\nLooksgoodforthe\nComputer\nBart\nSimpson\n1111\nM\nScience\nexampledatahere.\nLisa\nSimpson\n2222\nF\nPhysics\nButwillthisbetrue\nforalltimeandall\nMilhouse\nVanHouten\n3333\nM\nHistory\nRalph\nWiggum\npossible data?\n4444\nM\nHistory\nReligious\nFlanders\n5555\nM\nStudies\nReligious\nRod\nFlanders\n6666\nM\nStudies\nComputer\nApu\nNahasapee...\n7777\nM\nScience\nMontgomery\nBurns\n8888\nM\nPhysics",
    "zh": "寻找超级钥匙\n(Lname=“Simpson”,RegNum=1111)thatwillhitone 元组\n(Lname=“Flanders”,RegNum=6666)，又是一个元组\n名称\n名称\n注册号\n性别\n域名\n看起来不错\n电脑\n巴特\n辛普森\n1111\n中号\n科学\n示例数据在这里。\n丽莎\n辛普森\n2222\nF\n物理学\n但这是真的吗\n永远\n米尔豪斯\n范豪顿\n3333\n中号\n历史\n拉尔夫\n维古姆\n可能的数据？\n4444\n中号\n历史\n宗教\n佛兰德斯\n5555\n中号\n研究\n宗教\n杆\n佛兰德斯\n6666\n中号\n研究\n电脑\n阿普\n纳哈萨皮...\n7777\n中号\n科学\n蒙哥马利\n伯恩斯\n8888\n中号\n物理学"
  },
  "1-32": {
    "en": "Key\nA superkey can have redundant attributes; attributes that do not\ncontribute to the property of unique identification\nA key K of a relation schema R is a superkey of R with the additional\nproperty that removing any attribute A from K leaves a set of\nattributes K' that is not a superkey of R\n- A key is a minimal superkey, for example\nThe attribute set { RegNum }is a key of STUDENT\nWhile the attribute set{ FName, RegNum, Dname }is a superkey but\nnot a key\n...if we get rid of either \"Fname\" or \"Dname\" or both,\nwhat's left will still act as a superkey",
    "zh": "钥匙\n超级密钥可以具有冗余属性；不具有的属性\n有助于独特识别的属性\n关系模式 R 的键 K 是 R 的超键，带有附加的\n从 K 中删除任何属性 A 留下一组\n属性 K' 不是 R 的超键\n- 例如，密钥是最小的超级密钥\n属性集 { RegNum } 是 STUDENT 的键\n虽然属性集{ FName, RegNum, Dname }是一个超级键，但是\n不是钥匙\n...如果我们去掉“Fname”或“Dname”或两者，\n剩下的仍将充当超级密钥"
  },
  "1-33": {
    "en": "Candidate Key\nIf a relation schema has more than one key,\neach of the keys is called a candidate key\n- If relation schema for STUDENT had additional attribute\nNl_Num then both { RegNum }and {Nl_Num }would be\ncandidate keys of STUDENT\n·Nl Num: UK National Insurance Number\nThink of it as:\nRegNum and Nl_Num are “artificial\" or",
    "zh": "候选键\n如果关系模式有多个键，\n每个键称为候选键\n- 如果学生的关系模式有附加属性\nNl_Num 那么 { RegNum } 和 {Nl_Num } 都是\nSTUDENT 的候选键\n·Nl Num：英国国民保险号码\n将其视为：\nRegNum 和 Nl_Num 是“人工的”或"
  },
  "1-34": {
    "en": "Primary Key\nOne of the candidate keys of a relation is designated as the\nprimarykey\nThis is the candidate key whose values are used to identify\ntuples in a relation\nAttributes that define the primary key of a relation schema\nare underlined, for example\nLITTLE STUDENT ( Name, Age, RegNum, Major )\nNo primary key value can be NULL\n- The value is used to identify individual tuples in a relation",
    "zh": "主键\n关系的候选键之一被指定为\n主键\n这是候选键，其值用于识别\n关系中的元组\n定义关系模式主键的属性\n带有下划线，例如\n小学生（姓名、年龄、注册号、专业）\n主键值不能为 NULL\n- 该值用于标识关系中的各个元组"
  },
  "1-35": {
    "en": "Relational Database Schema (1)\n· So far we have discussed single relations and\nsingle relation schemas\nA relational database schema is a set of\nrelation schemas\nS={ R, R2, ..., Rm }\nand a set of integrity constraints\n- We will come back to integrity constraints later",
    "zh": "关系数据库架构（一）\n· 到目前为止我们已经讨论了单身关系和\n单一关系模式\n关系数据库模式是一组\n关系模式\nS={R,R2,...,Rm}\n和一组完整性约束\n- 我们稍后会回到完整性约束"
  },
  "1-36": {
    "en": "Relational Database Schema (2)\nSTUDENT\nFName\nMinit\nLName\nRegNum\nBDate\nAddress\nGender\nDName\nDEPARTMENT\nDName\nHoD\nNoOfEmps\nNote two\nattributes\ninKey\nDEPTLOCATIONS\nDName\nDLocation\nWeunderline all\nPrimaryKey\nattributes",
    "zh": "关系数据库架构（2）\n学生\n名称\n迷你特\nL名称\n注册号\nBD日期\n地址\n性别\nD 名称\n部门\nD 名称\n霍德\n雇员人数\n注意事项二\n属性\n内键\n部署地点\nD 名称\nD位置\n我们强调所有\n主键\n属性"
  },
  "1-37": {
    "en": "Foreign Key (1)\nSometimesatupleinonerelationreferstoa tuplein another\nrelation. Such references are maintained using the concept of a\nForeignKey\nA set of attributes FK in relation schema R, is a foreign key of R1\nreferencing relation R2 if it satisfies the following two rules:\nRule 1: Attributes in FK have same domain(s) as primary key attributes\nPK of R2\nRule 2: A value of FK in tuple t, of current state r,(R,) either occurs as\na value of PK for some tuple t2 in current state r2(R2) or is NULL\n· In former case t [ FK] = t2 [ PK]\nThe tuple t references tuple t2\nRisreferencingrelation and Risreferencedrelation",
    "zh": "外键 (1)\n有时，元组中的一个关系指的是另一个元组中的一个元组\n关系。此类引用是使用以下概念来维护的：\n外键\n关系模式 R 中的一组属性 FK 是 R1 的外键\n如果满足以下两个规则，则引用关系 R2：\n规则 1：FK 中的属性与主键属性具有相同的域\nR2的PK\n规则 2：当前状态 r,(R,) 的元组 t 中的 FK 值要么出现为\n当前状态 r2(R2) 下某个元组 t2 的 PK 值或者为 NULL\n· 在前一种情况下 t [ FK] = t2 [ PK]\n元组 t 引用元组 t2\nRisreferencedrelation 和 Risreferencedrelation"
  },
  "1-38": {
    "en": "Foreign Key (2)\nDName is foreign key for relation STUDENT\nDname is foreign key for relation\nDEPTLOCATIONS\nRule 2 on previous slide ensures\nreferential integrity\nEnsuring a tuple in one relation that refers to another\nrelation must refer to an existing tuple in that relation",
    "zh": "外键 (2)\nDName 是关系 STUDENT 的外键\nDname 是关系的外键\n部署地点\n上一张幻灯片中的规则 2 确保\n参照完整性\n确保一个关系中的元组引用另一个关系\n关系必须引用该关系中的现有元组"
  },
  "1-39": {
    "en": "Symbolic Links\nBill (Student)\nComputing (Dept.)\nMary(Student)\n\"Computing\",\n\"Bill\",\n\"Mary\",\n\"Prof. Jones\",\nM\nF\n48\nJim (Student)\nEnglish (Dept.)\nFred (Student)\n\"English\",\n\"Jim\",\n\"Fred\",\n\"Prof. Bloggs\",\nM\nM\n60\nThere is no object instance for Fred's department;\n...inJava thiswouldbeNuLL\n??",
    "zh": "符号链接\n比尔（学生）\n计算机（系）\n玛丽（学生）\n“计算”，\n“比尔”，\n“玛丽”，\n“琼斯教授”，\n中号\nF\n48\n吉姆（学生）\n英语（系）\n弗雷德（学生）\n“英语”，\n“吉姆”，\n“弗雷德”，\n“博格斯教授”，\n中号\n中号\n60\nFred 所在部门没有对象实例；\n...在Java中这将是NuLL\n??"
  },
  "1-40": {
    "en": "Stud.Name\nGender\nDName\nBill\nM\nComputing\nMary\nF\nComputing\nThis never happens!\nJim\nM\nEnglish\nCan't have a\nFred\nMaths\nreference to a\nnon-existent\nforeign key value\nDept.Name\nHoD\nNoOfStaff\nEnglish\nProf. Bloggs\n60\nComputing\nProf. Jones\n48",
    "zh": "螺柱名称\n性别\nD 名称\n比尔\n中号\n计算\n玛丽\nF\n计算\n这永远不会发生！\n吉姆\n中号\n英语\n不能有一个\n弗雷德\n数学\n参考一个\n不存在的\n外键值\n部门名称\n霍德\n员工人数\n英语\n博格斯教授\n60\n计算\n琼斯教授\n48"
  },
  "1-41": {
    "en": "Integrity Constraints\nYou might have noticed we have already been discussing integrity\nconstraints; we have seen a number...\nDomain constraints\nData types\nData Formats\nRange of values\nKeys\nUniqueness\nNon-null primary keys\nForeign Keys\n-Referential integrity",
    "zh": "完整性约束\n您可能已经注意到我们已经在讨论诚信问题\n限制；我们看到了一些...\n领域限制\n数据类型\n数据格式\n数值范围\n按键\n独特性\n非空主键\n外键\n-参照完整性"
  },
  "2-1": {
    "en": "Relational Algebra",
    "zh": "关系代数"
  },
  "2-2": {
    "en": "Statement\n· Most of the course materials (including this\nslide) are derived from the module\nSCC.201 given at Lancaster University by\nProf. John Mariani and Prof. Andrew Scott.\n· Great thanks to Prof. John Mariani and\nProf. Andrew Scott for their contributions\nto this module.",
    "zh": "声明\n· 大部分课程材料（包括这个\n幻灯片）源自模块\nSCC.201 在兰卡斯特大学由\n约翰·马里亚尼教授和安德鲁·斯科特教授。\n· 非常感谢 John Mariani 教授和\nAndrew Scott 教授的贡献\n到这个模块。"
  },
  "2-3": {
    "en": "Relational Algebra\nNot used as a query language in DBMS\n- Language to describe operations in relational DBMS\nRelational algebra helps understanding of\nQuery execution, and particularly\nQuery optimisation\nSQL is declarative\n- Tells DBMS what you want, not how to determine it\nRelational Algebra is (more) procedural\nStates step by step how to determine result",
    "zh": "关系代数\n不用作 DBMS 中的查询语言\n- 描述关系 DBMS 中操作的语言\n关系代数有助于理解\n查询执行，特别是\n查询优化\nSQL 是声明式的\n- 告诉 DBMS 你想要什么，而不是如何确定它\n关系代数（更多）是过程性的\n逐步说明如何确定结果"
  },
  "2-4": {
    "en": "Relational Algebra\nBasic set of relational operations to retrieve,\nfilter and restructure relations\n·A relation is a set of tuples\n- No duplicates\n· Result of operations is always a new relation *\n- Sequence of operations referred to as a\nrelationalalgebra expression",
    "zh": "关系代数\n要检索的基本关系操作集，\n过滤和重组关系\n·关系是一组元组\n- 没有重复项\n· 运算的结果总是一个新的关系*\n- 称为a的操作序列\n关系代数表达式"
  },
  "2-5": {
    "en": "Example Database\nSTUDENT\nFName\nLName\nRegNum\nBDate\nAddress\nGender\nDName\n10Evergreen\nComputer\nBart\nSimpson\n1111\n1991-10-10\nM\nTerrace, Springfield\nScience\n10Evergreen\nLisa\nSimpson\n2222\n1993-06-14\nF\nPhysics\nTerrace,Springfield\nVan\nMill House,\nMilhouse\n3333\n1991-09-07\nM\nHistory\nHouten\nSpringfield\nRalph\nWiggum\nWiggumHouse,\n4444\n1993-12-22\nM\nHistory\nSpringfield\n9Evergreen\nReligious\nppol\nFlanders\n5555\n1992-06-28\nM\nTerrace,Springfield\nStudies\n9Evergreen\nReligious\nRod\nFlanders\n6666\n1994-02-27\nM\nTerrace,Springfield\nStudies\nKwikEMart,\nComputer\nApu\nNaha...\n7777\n1968-03-17\nM\nSpringfield\nScience\nNuclearPower\nMonty\nBurns\n8888\n1898-11-11\nM\nPhysics\nPlant,Springfield",
    "zh": "示例数据库\n学生\n名称\nL名称\n注册号\nBD日期\n地址\n性别\nD 名称\n10长青\n电脑\n巴特\n辛普森\n1111\n1991-10-10\n中号\n露台, 斯普林菲尔德\n科学\n10长青\n丽莎\n辛普森\n2222\n1993-06-14\nF\n物理学\n露台，斯普林菲尔德\n货车\n米尔之家，\n米尔豪斯\n3333\n1991-09-07\n中号\n历史\n豪登\n斯普林菲尔德\n拉尔夫\n维古姆\n维古姆之家，\n4444\n1993年12月22日\n中号\n历史\n斯普林菲尔德\n9长青\n宗教\n普波尔\n佛兰德斯\n5555\n1992年6月28日\n中号\n露台，斯普林菲尔德\n研究\n9长青\n宗教\n杆\n佛兰德斯\n6666\n1994-02-27\n中号\n露台，斯普林菲尔德\n研究\n奎克易玛特,\n电脑\n阿普\n那霸...\n7777\n1968年3月17日\n中号\n斯普林菲尔德\n科学\n核电\n蒙蒂\n伯恩斯\n8888\n1898-11-11\n中号\n物理学\n斯普林菲尔德工厂"
  },
  "2-6": {
    "en": "Example Database\n(2)\nDEPARTMENT\nDName\nHoD\nNoOfEmps\nPhysics\nHomer Simpson\n22\nComputerScience\nEdna Krabappel\n34\nReligious Studies\nRev. Lovejoy\n12\nHistory\nAbe Simpson\n18\nDEPT_LOCATIONS\nDName\nDLocation\nPhysics\nScience Building\nComputer Science\nScience Building\nComputer Science\nComputer Centre\nReligious Studies\nMain Building\nHistory\nMain Building",
    "zh": "示例数据库\n(2)\n部门\nD 名称\n霍德\n雇员人数\n物理学\n荷马·辛普森\n22\n计算机科学\n埃德娜·克拉巴佩尔\n34\n宗教研究\n洛夫乔伊牧师\n12\n历史\n阿贝·辛普森\n18\nDEPT_LOCATIONS\nD 名称\nD位置\n物理学\n科学楼\n计算机科学\n科学楼\n计算机科学\n电脑中心\n宗教研究\n主楼\n历史\n主楼"
  },
  "2-7": {
    "en": "The SELECT Operation (1)\nSelects subset of tuples from relation on basis of\na selection condition\nSelection condition is a boolean expression made up of a\nnumber of clauses of form:\n<attribute name> <comparison op> <constant value>\nor\n<attribute name> <comparison op> <attribute name>\n<comparison op> is normally one of { =, ≠, <, >, ≤, ≥}\nSelection condition is formed by arbitrarily connecting\nclauses using boolean operators AND, OR and NOT",
    "zh": "选择操作（1）\n根据以下关系从关系中选择元组子集\n选择条件\n选择条件是一个布尔表达式，由\n形式的子句数量：\n<属性名称> <比较操作> <常数值>\n或\n<属性名称> <比较操作> <属性名称>\n<比较操作> 通常是 { =, ≠, <, >, ≤, ≥} 之一\n选择条件由任意连接构成\n使用布尔运算符 AND、OR 和 NOT 的子句"
  },
  "2-8": {
    "en": "The SELECT Operation (2)\nDenoted by o (sigma)\n· Takes the form o<selection condition>(R)\n- Where R is a relational algebra expression\n(whose result is a relation)\n· In simplest case R is just name of a database relation",
    "zh": "选择操作（2）\n用 o (sigma) 表示\n· 形式为o<选择条件>(R)\n- 其中 R 是关系代数表达式\n（其结果是关系）\n· 在最简单的情况下，R 只是数据库关系的名称"
  },
  "2-9": {
    "en": "SELECT Examples (1)\noNoOfEmps > 20 (DEPARTMENT)\nDEPARTMENT\nDName\nHoD\nNoOfEmps\nPhysics\nHomer Simpson\n22\nComputerScience\nEdnaKrabappel\n34\nReligious Studies\nRev. Lovejoy\n12\nHistory\nAbe Simpson\n18\nRESULT\nDName\nHoD\nNoOfEmps\nPhysics\nHomer Simpson\n22\nComputerScience\nEdnaKrabappel\n34",
    "zh": "选择示例 (1)\no员工数量 > 20（部门）\n部门\nD 名称\n霍德\n雇员人数\n物理学\n荷马·辛普森\n22\n计算机科学\n埃德娜·克拉帕佩尔\n34\n宗教研究\n洛夫乔伊牧师\n12\n历史\n阿贝·辛普森\n18\n结果\nD 名称\n霍德\n雇员人数\n物理学\n荷马·辛普森\n22\n计算机科学\n埃德娜·克拉帕佩尔\n34"
  },
  "2-10": {
    "en": "SELECT Examples (2)\nODLocation = 'Computer Centre (DEPT_LOCATIONS)\nDEPTLOCATIONS\nDName\nDLocation\nPhysics\nScience Building\nComputer Science\nScience Building\nComputerScience\nComputerCentre\nReligious Studies\nMain Building\nHistory\nMain Building\nDEPTLOCATIONS\nDName\nDLocation\nComputerScience\nComputer Centre",
    "zh": "选择示例 (2)\nODLocation = '计算机中心 (DEPT_LOCATIONS)\n部署地点\nD 名称\nD位置\n物理学\n科学楼\n计算机科学\n科学楼\n计算机科学\n计算机中心\n宗教研究\n主楼\n历史\n主楼\n部署地点\nD 名称\nD位置\n计算机科学\n电脑中心"
  },
  "2-11": {
    "en": "SELECT Examples (3)\nFName\nLName\nRegNum\nBDate\nAddress\nGender\nDName\n10 Evergreen Terrace,\nComputer\nBart\nSimpson\n1111\n1991-10-10\nM\nSpringfield\nScience\n10 Evergreen Terrace,\nLisa\nSimpson\n2222\n1993-06-14\nF\nPhysics\nSpringfield\nMilhouse\nVan Houten\n3333\n1991-09-07\nMillHouseringfie\nM\nHistory\nWiggum House,\nRalph\nWiggum\n4444\n1993-12-22\nM\nHistory\nSpringfield\n9EvergreenTerrace,\nReligious\nFlanders\n5555\n1992-06-28\nM\nSpringfield\nStudies\n9 EvergreenTerrace,\nReligious\nRod\nFlanders\n6666\n1994-02-27\nM\nSpringfield\nStudies\nNahasapeem\nKwikEMart,\nComputer\nApu\n7777\n1968-03-17\nM\napetilon\nSpringfield\nScience\nNuclear Power Plant,\nMontgomery\nBurns\n8888\n1898-11-11\nM\nPhysics\nSpringfield",
    "zh": "选择示例 (3)\n名称\nL名称\n注册号\nBD日期\n地址\n性别\nD 名称\n10 长青台,\n电脑\n巴特\n辛普森\n1111\n1991-10-10\n中号\n斯普林菲尔德\n科学\n10 长青台,\n丽莎\n辛普森\n2222\n1993-06-14\nF\n物理学\n斯普林菲尔德\n米尔豪斯\n范豪顿\n3333\n1991-09-07\n米尔豪斯林菲\n中号\n历史\n维古姆之家，\n拉尔夫\n维古姆\n4444\n1993年12月22日\n中号\n历史\n斯普林菲尔德\n9常青露台，\n宗教\n佛兰德斯\n5555\n1992年6月28日\n中号\n斯普林菲尔德\n研究\n9 常青露台，\n宗教\n杆\n佛兰德斯\n6666\n1994-02-27\n中号\n斯普林菲尔德\n研究\n纳哈萨皮姆\n奎克易玛特,\n电脑\n阿普\n7777\n1968年3月17日\n中号\n阿佩蒂隆\n斯普林菲尔德\n科学\n核电站、\n蒙哥马利\n伯恩斯\n8888\n1898-11-11\n中号\n物理学\n斯普林菲尔德"
  },
  "2-12": {
    "en": "SELECT Examples (3)\nFName\nLName\nRegNum\nBDate\nAddress\nGender\nDName\n10EvergreenTerrace,\nComputer\nBart\nSimpson\n1111\n1991-10-10\nM\nSpringfield\nScience\nSimpson\n10 Evergreen Terrace,\nLisa\n2222\n1993-06-14\nF\nPhysics\nSpringfield\nMilhouse\nVan Houten\n3333\n1991-09-07\nMill House,Springfield\nM\nHistory\nWiggum\nWiggum House,\nRalph\n4444\n1993-12-22\nM\nHistory\nSpringfield\n9Evergreen Terrace,\nReligious\nFlanders\n5555\n1992-06-28\nM\nSpringfield\nStudies\n9 Evergreen Terrace,\nReligious\nRod\nFlanders\n6666\n1994-02-27\nM\nSpringfield\nStudies\nNahasapeem\nKwikEMart,\nComputer\nApu\n7777\n1968-03-17\nM\napetilon\nSpringfield\nScience\nNuclearPower Plant,\nMontgomery\nBurns\n8888\n1898-11-11\nM\nPhysics\nSpringfield",
    "zh": "选择示例 (3)\n名称\nL名称\n注册号\nBD日期\n地址\n性别\nD 名称\n10长青露台，\n电脑\n巴特\n辛普森\n1111\n1991-10-10\n中号\n斯普林菲尔德\n科学\n辛普森\n10 长青台,\n丽莎\n2222\n1993-06-14\nF\n物理学\n斯普林菲尔德\n米尔豪斯\n范豪顿\n3333\n1991-09-07\n米尔屋，斯普林菲尔德\n中号\n历史\n维古姆\n维古姆之家，\n拉尔夫\n4444\n1993年12月22日\n中号\n历史\n斯普林菲尔德\n9长青台，\n宗教\n佛兰德斯\n5555\n1992年6月28日\n中号\n斯普林菲尔德\n研究\n9 长青台,\n宗教\n杆\n佛兰德斯\n6666\n1994-02-27\n中号\n斯普林菲尔德\n研究\n纳哈萨皮姆\n奎克易玛特,\n电脑\n阿普\n7777\n1968年3月17日\n中号\n阿佩蒂隆\n斯普林菲尔德\n科学\n核电站、\n蒙哥马利\n伯恩斯\n8888\n1898-11-11\n中号\n物理学\n斯普林菲尔德"
  },
  "2-13": {
    "en": "SELECT Examples (3)\nFName\nLName\nRegNum\nBDate\nAddress\nGender\nDName\n10EvergreenTerrace,\nComputer\nBart\nSimpson\n1111\n1991-10-10\nM\nSpringfield\nScience\nSimpson\n10 EvergreenTerrace,\nLisa\n2222\n1993-06-14\nF\nPhysics\nSpringfield\nMilhouse\nVan Houten\n3333\n1991-09-07\nMillHouse,pringfild\nM\nHistory\nWiggum\nWiggum House,\nRalph\n4444\n1993-12-22\nM\nHistory\nSpringfield\n9EvergreenTerrace,\nReligious\no\nFlanders\n5555\n1992-06-28\nM\nSpringfield\nStudies\n9EvergreenTerrace,\nReligious\nRod\nFlanders\n6666\n1994-02-27\nM\nSpringfield\nStudies\nNahasapeem\nKwikEMart,\nComputer\nApu\n7777\n1968-03-17\nM\napetilon\nSpringfield\nScience\nNuclearPowerPlant,\nMontgomery\nBurns\n8888\n1898-11-11\nM\nPhysics\nSpringfield",
    "zh": "选择示例 (3)\n名称\nL名称\n注册号\nBD日期\n地址\n性别\nD 名称\n10长青露台，\n电脑\n巴特\n辛普森\n1111\n1991-10-10\n中号\n斯普林菲尔德\n科学\n辛普森\n10 长青露台，\n丽莎\n2222\n1993-06-14\nF\n物理学\n斯普林菲尔德\n米尔豪斯\n范豪顿\n3333\n1991-09-07\n米尔豪斯，普林菲尔德\n中号\n历史\n维古姆\n维古姆之家，\n拉尔夫\n4444\n1993年12月22日\n中号\n历史\n斯普林菲尔德\n9常青露台，\n宗教\n哦\n佛兰德斯\n5555\n1992年6月28日\n中号\n斯普林菲尔德\n研究\n9常青露台，\n宗教\n杆\n佛兰德斯\n6666\n1994-02-27\n中号\n斯普林菲尔德\n研究\n纳哈萨皮姆\n奎克易玛特,\n电脑\n阿普\n7777\n1968年3月17日\n中号\n阿佩蒂隆\n斯普林菲尔德\n科学\n核电站、\n蒙哥马利\n伯恩斯\n8888\n1898-11-11\n中号\n物理学\n斯普林菲尔德"
  },
  "2-14": {
    "en": "SELECT Examples (3): result\nFName\nLName\nRegNum\nBDate\nAddress\nGender\nDName\n10EvergreenTerrace,\nComputer\nBart\nSimpson\n1111\n1991-10-10\nM\nSpringfield\nScience\n9EvergreenTerrace,\nReligious\npo\nFlanders\n5555\n1992-06-28\nM\nSpringfield\nStudies\n9EvergreenTerrace,\nReligious\nRod\nFlanders\n6666\n1994-02-27\nM\nSpringfield\nStudies",
    "zh": "SELECT 示例（3）：结果\n名称\nL名称\n注册号\nBD日期\n地址\n性别\nD 名称\n10长青露台，\n电脑\n巴特\n辛普森\n1111\n1991-10-10\n中号\n斯普林菲尔德\n科学\n9常青露台，\n宗教\n婆\n佛兰德斯\n5555\n1992年6月28日\n中号\n斯普林菲尔德\n研究\n9常青露台，\n宗教\n杆\n佛兰德斯\n6666\n1994-02-27\n中号\n斯普林菲尔德\n研究"
  },
  "2-15": {
    "en": "More about SELECT (1)\nResult of SELECT operation is always a relation\n(as with all other relational algebra operations)\nRelation resulting from SELECT\nhas same attributes as R\nNumber of tuples in resulting relation always\nless than or equal to number of tuples in R",
    "zh": "有关选择的更多信息 (1)\nSELECT 操作的结果始终是一个关系\n（与所有其他关系代数运算一样）\nSELECT 产生的关系\n与 R 具有相同的属性\n结果关系中的元组数量始终\n小于或等于 R 中的元组数"
  },
  "2-16": {
    "en": "More about SELECT (2)\nSELECT operation is commutative\n((y)<puo>)<puo> = ((y) <puo>)<puo>\n- A sequence of SELECTs can be applied in any order or,\ncan be converted to a single SELECT operation as\n<cond1> AND <cond2> (R)\n- Try this out for yourself on \"Student\" relation\n<cond1>: gender = “M\"\n<cond2> : dname = \"Physics\"",
    "zh": "有关选择 (2) 的更多信息\nSELECT 操作是可交换的\n((y)<puo>)<puo> = ((y) <puo>)<puo>\n- 一系列 SELECT 可以按任何顺序应用，或者，\n可以转换为单个 SELECT 操作，如下所示\n<条件 1> 和 <条件 2> (R)\n- 在“学生”关系中亲自尝试一下\n<条件1>：性别=“M”\n<cond2> : dname = \"物理\""
  },
  "2-17": {
    "en": "The PROJECT Operation (1)\nSELEcT selects some of rows from a relation\nPROJEcT selects some of columns on basis of an\nattribute list from attributes of a relation R\n- Projects relation over attributes in list\nUseful if interested only in certain attributes of a\nrelation, for example,\nFName and LName attributes of STUDENT relation",
    "zh": "项目运作（1）\nSELEcT 从关系中选择一些行\nPROJEcT 根据以下条件选择一些列\n关系 R 的属性的属性列表\n- 项目列表中属性的关系\n如果仅对某个属性的某些属性感兴趣，则很有用\n关系，例如\nSTUDENT关系的FName和LName属性"
  },
  "2-18": {
    "en": "The PROJECT Operation (2)\nDenoted by π\n(pi)\nTakes the form π<attribute list>(R)\nWhere R is a relational algebra expression\n(whose result is a relation)\n- In simplest case R is just name of database relation",
    "zh": "项目运作（2）\n用π表示\n（圆周率）\n采用形式 π<属性列表>(R)\n其中 R 是关系代数表达式\n（其结果是关系）\n- 在最简单的情况下，R 只是数据库关系的名称"
  },
  "2-19": {
    "en": "PROJECTExample\nπ<FName, LName>(STUDENT)\nFName\nLName\nRegNum\nBDate\nAddress\nGender\nDName\n10 Evergreen Terrace,\nComputer\nBart\nSimpson\n1111\n1991-10-10\nM\nSpringfield\nScience\nSimpson\n10 EvergreenTerrace,\nLisa\n2222\n1993-06-14\nF\nPhysics\nSpringfield\nMilhouse\nVanHouten\n3333\n1991-09-07\nMill House,Springfield\nM\nHistory\nRalph\nWiggum\nWiggumHouse,\n4444\n1993-12-22\nM\nHistory\nSpringfield\n9 Evergreen Terrace,\nReligious\npo\nFlanders\n5555\n1992-06-28\nM\nSpringfield\nStudies\n9 EvergreenTerrace,\nReligious\nRod\nFlanders\n6666\n1994-02-27\nM\nSpringfield\nStudies\nNahasapeem\nKwikEMart,\nComputer\nApu\n7777\n1968-03-17\nM\napetilon\nSpringfield\nScience\nMontgomery\nNuclearPowerPlant,\nBurns\n8888\n1898-11-11\nM\nPhysics\nSpringfield",
    "zh": "PROJECT示例\nπ<FName, LName>（学生）\n名称\nL名称\n注册号\nBD日期\n地址\n性别\nD 名称\n10 长青台,\n电脑\n巴特\n辛普森\n1111\n1991-10-10\n中号\n斯普林菲尔德\n科学\n辛普森\n10 长青露台，\n丽莎\n2222\n1993-06-14\nF\n物理学\n斯普林菲尔德\n米尔豪斯\n范豪顿\n3333\n1991-09-07\n米尔屋，斯普林菲尔德\n中号\n历史\n拉尔夫\n维古姆\n维古姆之家，\n4444\n1993年12月22日\n中号\n历史\n斯普林菲尔德\n9 长青台,\n宗教\n婆\n佛兰德斯\n5555\n1992年6月28日\n中号\n斯普林菲尔德\n研究\n9 常青露台，\n宗教\n杆\n佛兰德斯\n6666\n1994-02-27\n中号\n斯普林菲尔德\n研究\n纳哈萨皮姆\n奎克易玛特,\n电脑\n阿普\n7777\n1968年3月17日\n中号\n阿佩蒂隆\n斯普林菲尔德\n科学\n蒙哥马利\n核电站、\n伯恩斯\n8888\n1898-11-11\n中号\n物理学\n斯普林菲尔德"
  },
  "2-20": {
    "en": "PROJECT Example: result\nπ<FName, LName>(STUDENT)\nFName\nLName\nBart\nSimpson\nLisa\nSimpson\nMilhouse\nVan Houten\nRalph\nWiggum\nTodd\nFlanders\nRod\nFlanders\nApu\nNahasapeemapetilon\nMontgomery\nBurns",
    "zh": "项目示例：结果\nπ<FName, LName>（学生）\n名称\nL名称\n巴特\n辛普森\n丽莎\n辛普森\n米尔豪斯\n范豪顿\n拉尔夫\n维古姆\n托德\n佛兰德斯\n杆\n佛兰德斯\n阿普\n纳哈萨皮马蒂隆\n蒙哥马利\n伯恩斯"
  },
  "2-21": {
    "en": "More about PROJECT (1)\nResult of PROJECT operation is always a relation\n(as with all other relational algebra operations)\nRelation resulting from PROJECT has:\n- Only attributes specified in <attribute list> and\n- Attributes in same order as in list",
    "zh": "更多关于项目 (1)\nPROJECT操作的结果始终是一个关系\n（与所有其他关系代数运算一样）\nPROJECT 产生的关系有：\n- 仅在<属性列表>中指定的属性和\n- 属性的顺序与列表中的顺序相同"
  },
  "2-22": {
    "en": "More about PROJECT (2)\nPROJECT operation is not commutative\nπ<list1>(π<list2>(R)）=π<list1>(R)\n- Provided <list2> contains all attributes in <list1>\n...otherwise left hand side is an invalid expression\nTry this out for yourself. In \"Student\" relation,\n<list1> : Lname\n<list2> : Fname, Lname, Gender\nπ<list1>(π<list2>(R)） and π<list2>(π<list1>(R))",
    "zh": "更多关于项目 (2)\nPROJECT 运算不可交换\nπ<列表1>(π<列表2>(R)）=π<列表1>(R)\n- 假设<list2>包含<list1>中的所有属性\n...否则左侧是无效表达式\n亲自尝试一下。在“学生”关系中，\n<列表1>：L名称\n<list2>：Fname、Lname、性别\nπ<list1>(π<list2>(R)）和 π<list2>(π<list1>(R))"
  },
  "2-23": {
    "en": "More about PROJECT (3)\nNumber of tuples in resulting relation is always\nless than or equal to number of tuples in R\n- If projection list is a superkey of R,\nresulting relation has same number of tuples as R\nRemember: result is a relation so no duplicates",
    "zh": "更多关于项目 (3)\n结果关系中的元组数量始终为\n小于或等于 R 中的元组数\n- 如果投影列表是 R 的超键，\n结果关系与 R 具有相同数量的元组\n请记住：结果是一个关系，因此不能重复"
  },
  "2-24": {
    "en": "More about PROJECT (4)\nNumber of tuples in resulting relation is always\nless than or equal to number of tuples in R\n- If projection list includes only non-key attributes\nThen number of tuples in resulting relation\nis less than or equal to those in R\nDuplicate tuples are removed to ensure result is a relation:\na set of tuples\nTry this out for yourself; In \"Student\" relation,\nproject out <fname, Iname, gender>, and <gender, Address>\nand see what happens",
    "zh": "更多关于项目 (4)\n结果关系中的元组数量始终为\n小于或等于 R 中的元组数\n- 如果投影列表仅包含非关键属性\n然后结果关系中的元组数量\n小于或等于 R 中的值\n删除重复的元组以确保结果是一个关系：\n一组元组\n亲自尝试一下；在“学生”关系中，\n投影出 <fname、Iname、gender> 和 <gender、Address>\n看看会发生什么"
  },
  "2-25": {
    "en": "Another PROJECT Example\n(Duplication Elimination)\nπ<Gender, DName>(STUDENT)\nRESULT\nGender\nDName\nGender\nDName\nM\nComputerScience\nM\nComputerScience\nF\nPhysics\nF\nPhysics\nM\nHistory\nM\nHistory\nM\nHistory\nM\nReligious Studies\nM\nReligious Studies\nM\nPhysics\nM\nReligious Studies\nM\nComputerScience\n\"intermediate\"step needed\nPhysics\ntoremove duplicates\nM",
    "zh": "另一个项目示例\n（重复消除）\nπ<性别，D姓名>（学生）\n结果\n性别\nD 名称\n性别\nD 名称\n中号\n计算机科学\n中号\n计算机科学\nF\n物理学\nF\n物理学\n中号\n历史\n中号\n历史\n中号\n历史\n中号\n宗教研究\n中号\n宗教研究\n中号\n物理学\n中号\n宗教研究\n中号\n计算机科学\n需要“中间”步骤\n物理学\n删除重复项\n中号"
  },
  "2-26": {
    "en": "Nested Operations\nAs mentioned earlier we can nest relational algebra\noperations. For example:\nπ<FName, LName>(oDName ='Computer Science'(STUDENT))\nFName\nLName\nRegNum\nBDate\nAddress\nGender\nDName\n10EvergreenTerrace,\nComputer\nBart\nSimpson\n1111\n1991-10-10\nM\nSpringfield\nScience\nNahasapeema\nKwikEMart,\nComputer\nApu\n7777\n1968-03-17\nM\npetilon\nSpringfield\nScience\n\"intermediate\"result of select operation",
    "zh": "嵌套操作\n正如前面提到的，我们可以嵌套关系代数\n操作。例如：\nπ<FName, LName>(oDName ='计算机科学'(学生))\n名称\nL名称\n注册号\nBD日期\n地址\n性别\nD 名称\n10长青露台，\n电脑\n巴特\n辛普森\n1111\n1991-10-10\n中号\n斯普林菲尔德\n科学\n纳哈萨皮玛\n奎克易玛特,\n电脑\n阿普\n7777\n1968年3月17日\n中号\n佩蒂隆\n斯普林菲尔德\n科学\n选择操作的“中间”结果"
  },
  "2-27": {
    "en": "Nested Operations\nAs mentioned earlier we can nest relational algebra\noperations. For example:\nπ<FName, LName>(oDName ='Computer Science'(STUDENT))\nFName\nLName\nRegNum\nBDate\nAddress\nGender\nDName\n10EvergreenTerrace,\nComputer\nBart\nSimpson\n1111\n1991-10-10\nM\nSpringfield\nScience\nNahasapeema\nKwikEMart,\nComputer\nApu\n7777\n1968-03-17\nM\npetilon\nSpringfield\nScience\n\"intermediate\"resultofselectoperation\nRESULT\nFName\nLName\nBart\nSimpson\nNahasapeema\nApu\npetilon",
    "zh": "嵌套操作\n正如前面提到的，我们可以嵌套关系代数\n操作。例如：\nπ<FName, LName>(oDName ='计算机科学'(学生))\n名称\nL名称\n注册号\nBD日期\n地址\n性别\nD 名称\n10长青露台，\n电脑\n巴特\n辛普森\n1111\n1991-10-10\n中号\n斯普林菲尔德\n科学\n纳哈萨皮玛\n奎克易玛特,\n电脑\n阿普\n7777\n1968年3月17日\n中号\n佩蒂隆\n斯普林菲尔德\n科学\nselect 操作的“中间”结果\n结果\n名称\nL名称\n巴特\n辛普森\n纳哈萨皮玛\n阿普\n佩蒂隆"
  },
  "2-28": {
    "en": "The RENAME Operation (1)\nSo far relations resulting from a relational algebra\noperation have been unnamed\nRENAME operation makes it possible to:\n- Name relation resulting from relational algebra operation\nRename attributes in relation\nresulting from relational algebra operation\nUsed to explicitly 'show' sequence of operations by\ngiving name to each intermediate relation in an\notherwise nested relational algebra expression",
    "zh": "RENAME 操作 (1)\n到目前为止，关系是由关系代数产生的\n操作未命名\nRENAME 操作可以：\n- 关系代数运算产生的名称关系\n重命名关系中的属性\n由关系代数运算得出\n用于显式“显示”操作顺序\n为每个中间关系命名\n否则嵌套关系代数表达式"
  },
  "2-29": {
    "en": "The RENAME Operation (2)\nDenoted by p   (rho)\nR(A,A2,..)\nbecomes\nS(B,B2，..)\nTakesforms:\n1.\npS(B, B2,., B)(R)\nrenamesrelationandattributes\n2.\npS(R)\nrenamesrelationonly\n3.\np(B,B2,.…,B)(R)\nrenamesattributesonly\n-WhereRisarelationofdegreen\n·Rcanberelationresultingfromrelational algebraexpression\n-Alternativenotation:\nS(B,B2，,...,Bn)←——(R)",
    "zh": "RENAME操作（2）\n用 p (rho) 表示\nR(A,A2,..)\n变成\nS(B,B2，..)\n采取形式：\n1.\npS(B, B2,., B)(R)\n重命名关系和属性\n2.\npS(R)\n仅重命名关系\n3.\np(B,B2,…,B)(R)\n仅重命名属性\n- 度数关系\n·关系代数表达式产生的关系\n-替代符号：\nS(B,B2，,...,Bn)←——(R)"
  },
  "2-30": {
    "en": "RENAME Example (1)\nDEPT_CSoDName ='Computer Science'(STUDENT)\nRESULT<π<FName, LName>(DEPT_CS)\nDEPT_CS\nFName\nLName\nRegNum\nBDate\nAddress\nGender\nDName\nComputer\nBart\nSimpson\n1991-10-10\n10EvergreenTerrace,\n1111\nM\nSpringfield\nScience\nComputer\nNaha...\n7777\nKwikEMart,\nApu\n1968-03-17\nM\nSpringfield\nScience\nRESULT\nFName\nLName\nBart\nSimpson\nApu\nNahasapeemapetilon",
    "zh": "重命名示例 (1)\nDEPT_CSoDName ='计算机科学'（学生）\n结果 <π<FName, LName>(DEPT_CS)\nDEPT_CS\n名称\nL名称\n注册号\nBD日期\n地址\n性别\nD 名称\n电脑\n巴特\n辛普森\n1991-10-10\n10长青露台，\n1111\n中号\n斯普林菲尔德\n科学\n电脑\n那霸...\n7777\n奎克易玛特,\n阿普\n1968年3月17日\n中号\n斯普林菲尔德\n科学\n结果\n名称\nL名称\n巴特\n辛普森\n阿普\n纳哈萨皮马蒂隆"
  },
  "2-31": {
    "en": "RENAME Example (2)\nDEPT CS<oDName ='Computer Science'(STUDENT)\nRESULT(FirstName, LastName)<—π<FName, LName>(DEPT_CS)\nDEPT_CS\nFName\nLName\nRegNum\nBDate\nAddress\nGender\nDName\n10EvergreenTerrace,\nComputer\nBart\nSimpson\n1111\n1991-10-10\nM\nSpringfield\nScience\nComputer\nNaha...\n7777\nKwikEMart,\nApu\n1968-03-17\nM\nSpringfield\nScience\nRESULT\nFirstName\nLastName\nBart\nSimpson\nApu\nNahasapeemapetilon",
    "zh": "重命名示例 (2)\nDEPT CS<oDName ='计算机科学'（学生）\n结果（名字，姓氏）<—π<FName，LName>(DEPT_CS)\nDEPT_CS\n名称\nL名称\n注册号\nBD日期\n地址\n性别\nD 名称\n10长青露台，\n电脑\n巴特\n辛普森\n1111\n1991-10-10\n中号\n斯普林菲尔德\n科学\n电脑\n那霸...\n7777\n奎克易玛特,\n阿普\n1968年3月17日\n中号\n斯普林菲尔德\n科学\n结果\n名字\n姓氏\n巴特\n辛普森\n阿普\n纳哈萨皮马蒂隆"
  },
  "2-32": {
    "en": "UNION, INTERSECTION and\nDIFFERENCE Operations (1)\nStandard binary set operations\nCan only be applied to two relations that are\nunion compatible\n- Two relations must have same type of tuples\nFormally, two relations R(A, A2, ..., A,) and S(B1, B2, ..., B)\nare union compatible if\nThey have same degree n and\ndom(A;) = dom(B;) for all i, 1 ≤i ≤n",
    "zh": "并集、交集和\n差分运算 (1)\n标准二进制集运算\n只能应用于两个关系\n联合兼容\n- 两个关系必须具有相同类型的元组\n形式上，两个关系 R(A, A2, ..., A,) 和 S(B1, B2, ..., B)\n联合兼容如果\n他们有相同的度n并且\ndom(A;) = dom(B;) 对于所有 i，1 ≤i ≤n"
  },
  "2-33": {
    "en": "UNION, INTERSECTION and\nDIFFERENCE Operations (2)\nUNION\nDenoted by RU S\nResultsinrelation thatincludesall tuplesthatareeither\ninR,orinS,orinbothRandS\n(Duplicatetuples are eliminated)\nINTERSECTION\nDenoted by R S\nResults in a relation that includes all tuples that are in both R and S\nDIFFERENCE\nDenoted by R-S\nResults in a relation that includes all tuples that are in R but not in S\nUNIONandINTERSECTIONarecommutativebutDIFFERENCEisnot",
    "zh": "并集、交集和\n差分运算 (2)\n联盟\n用 RU S 表示\n包含所有元组的关系结果\n在 R、orinS、或在两个 RandS 中\n（重复的元组被消除）\n交叉口\n记为RS\n产生包含 R 和 S 中所有元组的关系\n差异\n记为R-S\n生成包含 R 中但 S 中不包含的所有元组的关系\nUNION 和 INTERSECTION 是可交换的，但 DIFFERENCE 不是"
  },
  "2-34": {
    "en": "Union, Difference, Intersection\nOperations : examples\nR1\nS2\nJones\nExeter\nR4 = R1 U R2\nS5\nJones\nYork\nR5 = R1 - R3 = (S5, Jones, York)\nR2\nS1\nSmith\nLondon\n- Tuples that appear in R1 but not in R3\nS4\nClark\nLeeds\nR6 = R3 - R1 = (S3, Adams, London)\nR3\nS2\nJones\nExeter\n- Tuples that appear in R3 but not in R1\nS3\nAdams\nLondon\nR4\nS2\nJones\nExeter\nR7 = R1  R3 = (S2, Jones, Exeter)\n-Tuples that appear in both R1 and R3\nS5\nJones\nYork\nS1\nSmith\nLondon\nS4\nClark\nLeeds",
    "zh": "并集、差集、交集\n操作：示例\nR1\nS2\n琼斯\n埃克塞特\nR4 = R1 U R2\nS5\n琼斯\n约克\nR5 = R1 - R3 = (S5, 琼斯, 约克)\nR2\nS1\n史密斯\n伦敦\n- 出现在 R1 中但未出现在 R3 中的元组\nS4\n克拉克\n利兹\nR6 = R3 - R1 =（S3，亚当斯，伦敦）\nR3\nS2\n琼斯\n埃克塞特\n- 出现在 R3 中但未出现在 R1 中的元组\nS3\n亚当斯\n伦敦\nR4\nS2\n琼斯\n埃克塞特\nR7 = R1 R3 = (S2, 琼斯, 埃克塞特)\n-R1和R3中都出现的元组\nS5\n琼斯\n约克\nS1\n史密斯\n伦敦\nS4\n克拉克\n利兹"
  },
  "2-35": {
    "en": "Concatenation\nNot so formal for the next couple of slides ...\nSuppose we have tuples\n- r = (r1, r2, .. rm)\nand\n- s = (s1, S2, ... Sn)\nConcatenation of r with s is (m + n) tuple defined by\n(\"'s …s s \", . ) = (s ) INO -\nconcat\nS1\nS2\nS\nm\nS\nSn",
    "zh": "连接\n接下来的几张幻灯片不太正式......\n假设我们有元组\n- r = (r1, r2, .. rm)\n和\n- s = (s1, S2, ... Sn)\nr 与 s 的串联是 (m + n) 元组，定义为\n(\"'s …s s \", . ) = (s ) INO -\n连接\nS1\nS2\nS\n米\nS\n锡"
  },
  "2-36": {
    "en": "Concatenation (2)\nSo, employee1 = (Smith, 1) and project1 = (1, Beta),\nwhere “employee1\" is a tuple from “Employee\",\nand “project1\" is a tuple from the \"Project\" relation\nCONCAT (employee1, project1) = (Smith, 1, 1, Beta)\nemployee1\nproject1\nSmith\n1\nconcat\n1\nBeta\nSmith\n1\n1\nBeta",
    "zh": "连接 (2)\n因此，员工 1 = (Smith, 1) 且项目 1 = (1, Beta)，\n其中“employee1”是“Employee”的元组，\n“project1”是“Project”关系中的一个元组\nCONCAT (员工1, 项目1) = (史密斯, 1, 1, Beta)\n员工1\n项目1\n史密斯\n1\n连接\n1\n贝塔\n史密斯\n1\n1\n贝塔"
  },
  "2-37": {
    "en": "Cartesian Product\nOf relation R (degree m) and relation S (degree n)\nis a relation degree (m+n) defined by\n- R x S ={ CONCAT (r, s): r m.s. R AND s m.s. S}\n\"...set of tuples of type r concatenate with s such that\nr is a member of the set of tuples in R AND\ns is a member of the set of tuples in S \"\nNotice also this is the first operation that works\non a pair of relations rather than just a single one",
    "zh": "笛卡尔积\n关系R（m度）和关系S（n度）\n是关系度 (m+n)，定义为\n- R x S ={ CONCAT (r, s): r m.s.兰德 s 毫秒S}\n“...r 类型的元组集合与 s 连接，使得\nr 是 R AND 中元组集合的成员\ns 是 S 中元组集合的成员”\n另请注意，这是第一个有效的操作\n在一对关系上而不是在一个关系上"
  },
  "2-38": {
    "en": "E\nEmployee Name\n扫\nM\nM#\nPlan\nSmith\n1\n1\nBeta\nJones\n2\nL\nGamma\nMcGregor\n3\n2\nDelta\nAdams\n4\n3\nAlpha\n3\nBeta\nEXM\n4\nAlpha\nEmpname\nM.M#\nPlan\n4\nDelta\nSmith\n1\n1\nBeta\n(E.1 + M.1)\n4\nEpsilon\nSmith\n1\n1\nGamma\n(E.1 + M.2)\nSmith\n1\n2\nDelta\n(E.1 + M.3)\nEXM\ncontains 32\nSmith\n(E.1 + M.8)\n(4 * 8) tuples\n1\n4\nEpsilon\nJones\n2\n1\nBeta\n(E.2 + M.1)\nJones\n2\n1\nGamma\n(E.2 + M.2)",
    "zh": "乙\n员工姓名\n扫\n中号\nM#\n计划\n史密斯\n1\n1\n贝塔\n琼斯\n2\nL\n伽玛\n麦格雷戈\n3\n2\n达美\n亚当斯\n4\n3\n阿尔法\n3\n贝塔\nEXM\n4\n阿尔法\n员工姓名\nMM#\n计划\n4\n达美\n史密斯\n1\n1\n贝塔\n（E.1 + M.1）\n4\n厄普西隆\n史密斯\n1\n1\n伽玛\n（E.1 + M.2）\n史密斯\n1\n2\n达美\n（E.1 + M.3）\nEXM\n包含 32\n史密斯\n（E.1 + M.8）\n(4 * 8) 元组\n1\n4\n厄普西隆\n琼斯\n2\n1\n贝塔\n（E.2 + M.1）\n琼斯\n2\n1\n伽玛\n（E.2 + M.2）"
  },
  "2-39": {
    "en": "E\nEmployeeName\nE#\nM\nM#\nPlan\nSmith\n1\n1\nBeta\nJones\n2\n1\nGamma\nMcGregor\n3\n2\nDelta\nAdams\n4\n3\nAlpha\n3\nBeta\nEXM\n4\nAlpha\nEmp name\nM.M#\nPlan\n4\nDelta\nSmith\n1\n1\nBeta\n(E.1+M.1)\n4\nEpsilon\nSmith\n1\n1\nGamma\n(E.1+M.2)\nEXM\nJones\n2\n3\nBeta\n(E.2+M.5)\ncontains32\n(4*8)tuples\nMcGregor\n3\n1\nBeta\n(E.3+M.1)\nAdams\n4\n4\nEpsilon\n(E.4 +M.8)\nNotethatwenowhave4attributes,and8tuplesforeachemployee",
    "zh": "乙\n员工姓名\nE#\n中号\nM#\n计划\n史密斯\n1\n1\n贝塔\n琼斯\n2\n1\n伽玛\n麦格雷戈\n3\n2\n达美\n亚当斯\n4\n3\n阿尔法\n3\n贝塔\nEXM\n4\n阿尔法\n员工姓名\nMM#\n计划\n4\n达美\n史密斯\n1\n1\n贝塔\n(E.1+M.1)\n4\n厄普西隆\n史密斯\n1\n1\n伽玛\n(E.1+M.2)\nEXM\n琼斯\n2\n3\n贝塔\n(E.2+M.5)\n包含32\n(4*8)元组\n麦格雷戈\n3\n1\n贝塔\n(E.3+M.1)\n亚当斯\n4\n4\n厄普西隆\n(E.4 +M.8)\n请注意，我们现在有 4 个属性，并且每个员工有 8 个元组"
  },
  "2-40": {
    "en": "CARTESIAN PRODUCT\nOperation (1)\nBack to the formality!\nAlso a standard binary set operation\nDenoted by x\nAlso known as\n-CROSS PRODUCT\nor\n- CROSS JOIN operation\nRelations on which it is applied\ndo not have to be union compatible",
    "zh": "笛卡尔积\n操作(1)\n回到正题！\n也是标准的二进制集合运算\n用x表示\n也称为\n-叉积\n或\n- 交叉连接操作\n应用它的关系\n不必与联合兼容"
  },
  "2-41": {
    "en": "CARTESIAN PRODUCT\nOperation (2)\nResult of R(A, A2, ., An) × S(B1, B2, ..., Bm) is\nrelation Q with n + m attributes in that order\ni.e. Q(A1, A2, .., An, B1, B2, .., Bm)\n- Q has one tuple for each combination of tuples:\none from R and one from S\n- Hence, if R has nR tuples and S has mS tuples then\nR x S will have nR*mS tuples.\nE\nM\nNEW\nEmpName\nE#\nM#\nPlan\nEmpName\nE#\nM#\nPlan",
    "zh": "笛卡尔积\n操作（2）\nR(A, A2, ., An) × S(B1, B2, ..., Bm) 的结果为\n按顺序具有 n + m 个属性的关系 Q\n即 Q(A1, A2, .., An, B1, B2, .., Bm)\n- Q 对于每个元组组合都有一个元组：\n一份来自 R，一份来自 S\n- 因此，如果 R 有 nR 个元组并且 S 有 mS 个元组，那么\nR x S 将有 nR*mS 个元组。\n乙\n中号\n新\n员工姓名\nE#\nM#\n计划\n员工姓名\nE#\nM#\n计划"
  },
  "2-42": {
    "en": "CARTESIAN PRODUCT\nOperation (3)\n· The operation is generally meaningless by\nitself unless followed by an appropriate\nSELECT (and PROJECT) operation",
    "zh": "笛卡尔积\n操作（3）\n· 该操作一般无意义\n本身，除非后面有适当的\n选择（和项目）操作"
  },
  "2-43": {
    "en": "CARTESIAN PRODUCT\nExample (1)\nWe want to retrieve the name of HoD for each\nfemale student\nWe could do this as follows:\nFirst,\nfind the female students and their departments...\nFEM_STUDS (FirstName, LastName, StudDept )\n← π<FName, LName, DName> ( oGender ='F'(STUDENT))",
    "zh": "笛卡尔积\n示例（1）\n我们想要检索每个 HoD 的名称\n女学生\n我们可以这样做：\n首先，\n找到女学生和她们的院系...\nFEM_STUDS（名字、姓氏、学生部门）\n← π<FName, LName, DName> ( oGender ='F'(学生))"
  },
  "2-44": {
    "en": "CARTESIAN PRODUCT Example (1)\nIntermediate result of Gender = p(STUDENT)\nFName\nLName\nRegNum\nBDate\nAddress\nGender\nDName\nLisa\nSimpson\n2222\n10EvergreenTerrace,\n1993-06-14\nF\nPhysics\nSpringfield\nFEMSTUDS\nFirstName\nLastName\nStudDept\nLisa\nSimpson\nPhysics",
    "zh": "笛卡尔积示例 (1)\n性别的中间结果 = p(STUDENT)\n名称\nL名称\n注册号\nBD日期\n地址\n性别\nD 名称\n丽莎\n辛普森\n2222\n10长青露台，\n1993-06-14\nF\n物理学\n斯普林菲尔德\nFEMS研究中心\n名字\n姓氏\n学生部\n丽莎\n辛普森\n物理学"
  },
  "2-45": {
    "en": "CARTESIAN PRODUCT Example (2)\nForm cartesian product of\nFEM_STUDSand DEPARTMENT\nFEM_STUD_HODSFEM_STUDS× DEPARTMENT\nFirstName\nLastName\nStudDept\nDName\nHoD\nNoOfEmps",
    "zh": "笛卡尔积示例 (2)\n形成笛卡尔积\nFEM_STUDS 和 DEPARTMENT\nFEM_STUD_HODSFEM_STUDS× 部门\n名字\n姓氏\n学生部\nD 名称\n霍德\n雇员人数"
  },
  "2-46": {
    "en": "FEMSTUDS\nDEPARTMENT\nFirstName\nLastName\nStudDept\nDName\nHoD\nNoOfEmps\nLisa\nSimpson\nPhysics\nPhysics\nH. Simpson\n22\nComp. Sci.\nE.Krabappel\n34\nRelig. St.\nRev.Lovejoy\n12\nHistory\nAbeSimpson\n18\nFEM STUD HODS<FEM STUDS×DEPARTMENT\nFirstName\nLastName\nStudDept\nDName\nHoD\nNoOfEmps\nLisa\nSimpson\nPhysics\nPhysics\nH. Simpson\n22",
    "zh": "FEMS研究中心\n部门\n名字\n姓氏\n学生部\nD 名称\n霍德\n雇员人数\n丽莎\n辛普森\n物理学\n物理学\nH·辛普森\n22\n比较。科学。\n克拉巴佩尔\n34\n宗教。圣。\n洛夫乔伊牧师\n12\n历史\n亚伯·辛普森\n18\nFEM 螺柱 HODS<FEM 螺柱×部门\n名字\n姓氏\n学生部\nD 名称\n霍德\n雇员人数\n丽莎\n辛普森\n物理学\n物理学\nH·辛普森\n22"
  },
  "2-47": {
    "en": "FEMSTUDS\nDEPARTMENT\nFirstName\nLastName\nStudDept\nDName\nHoD\nNoOfEmps\nLisa\nSimpson\nPhysics\nPhysics\nH. Simpson\n22\nComp. Sci.\nE. Krabappel\n34\nRelig. St.\nRev. Lovejoy\n12\nHistory\nAbeSimpson\n18\nFEMSTUDHODS-FEMSTUDSXDEPARTMENT\nFirstName\nLastName\nStudDept\nDName\nHoD\nNoOfEmps\nLisa\nSimpson\nPhysics\nPhysics\nH.Simpson\n22\nLisa\nSimpson\nPhysics\nComp. Sci.\nE. Krabappel\n34",
    "zh": "FEMS研究中心\n部门\n名字\n姓氏\n学生部\nD 名称\n霍德\n雇员人数\n丽莎\n辛普森\n物理学\n物理学\nH·辛普森\n22\n比较。科学。\nE·克拉巴佩尔\n34\n宗教。圣。\n洛夫乔伊牧师\n12\n历史\n亚伯·辛普森\n18\nFEMSTUDSX部门\n名字\n姓氏\n学生部\nD 名称\n霍德\n雇员人数\n丽莎\n辛普森\n物理学\n物理学\n辛普森\n22\n丽莎\n辛普森\n物理学\n比较。科学。\nE·克拉巴佩尔\n34"
  },
  "2-48": {
    "en": "FEMSTUDS\nDEPARTMENT\nFirstName\nLastName\nStudDept\nDName\nHoD\nNoOfEmps\nLisa\nSimpson\nPhysics\nPhysics\nH. Simpson\n22\nComp. Sci.\nE. Krabappel\n34\nRelig. St.\nRev. Lovejoy\n12\nHistory\nAbeSimpson\n18\nFEM STUD\nHODS<FEMSTUDS×DEPARTMENT\nFirstName\nLastName\nStudDept\nDName\nHoD\nNoOfEmps\nLisa\nSimpson\nPhysics\nPhysics\nH.Simpson\n22\nLisa\nSimpson\nPhysics\nComp. Sci.\nE. Krabappel\n34\nLisa\nSimpson\nPhysics\nRelig. St.\nRev. Lovejoy\n12",
    "zh": "FEMS研究中心\n部门\n名字\n姓氏\n学生部\nD 名称\n霍德\n雇员人数\n丽莎\n辛普森\n物理学\n物理学\nH·辛普森\n22\n比较。科学。\nE·克拉巴佩尔\n34\n宗教。圣。\n洛夫乔伊牧师\n12\n历史\n亚伯·辛普森\n18\n有限元螺柱\nHODS<FEMSTUDS×部门\n名字\n姓氏\n学生部\nD 名称\n霍德\n雇员人数\n丽莎\n辛普森\n物理学\n物理学\n辛普森\n22\n丽莎\n辛普森\n物理学\n比较。科学。\nE·克拉巴佩尔\n34\n丽莎\n辛普森\n物理学\n宗教。圣。\n洛夫乔伊牧师\n12"
  },
  "2-49": {
    "en": "FEMSTUDS\nDEPARTMENT\nFirstName\nLastName\nStudDept\nDName\nHoD\nNoOfEmps\nLisa\nSimpson\nPhysics\nPhysics\nH. Simpson\n22\nComp. Sci.\nE. Krabappel\n34\nRelig. St.\nRev. Lovejoy\n12\nHistory\nAbe Simpson\n18\nFEMSTUD\n）HODSFEMSTUDS×DEPARTMENT\nFirstName\nLastName\nStudDept\nDName\nHoD\nNoOfEmps\nLisa\nSimpson\nPhysics\nPhysics\nH. Simpson\n22\nLisa\nSimpson\nPhysics\nComp. Sci.\nE. Krabappel\n34\nLisa\nSimpson\nPhysics\nRelig. St.\nRev. Lovejoy\n12\nLisa\nSimpson\nPhysics\nHistory\nAbe Simpson\n18",
    "zh": "FEMS研究中心\n部门\n名字\n姓氏\n学生部\nD 名称\n霍德\n雇员人数\n丽莎\n辛普森\n物理学\n物理学\nH·辛普森\n22\n比较。科学。\nE·克拉巴佩尔\n34\n宗教。圣。\n洛夫乔伊牧师\n12\n历史\n阿贝·辛普森\n18\nFEMS研究中心\n）HODSFEMSTUDS×部门\n名字\n姓氏\n学生部\nD 名称\n霍德\n雇员人数\n丽莎\n辛普森\n物理学\n物理学\nH·辛普森\n22\n丽莎\n辛普森\n物理学\n比较。科学。\nE·克拉巴佩尔\n34\n丽莎\n辛普森\n物理学\n宗教。圣。\n洛夫乔伊牧师\n12\n丽莎\n辛普森\n物理学\n历史\n阿贝·辛普森\n18"
  },
  "2-50": {
    "en": "CARTESIAN PRODUCT Example (2)\nFEMSTUDHODSFEM STUDS× DEPARTMENT\nNotice we now have two attributes we can compare\nFEMSTUDHODS\nFirstName\nLastName\nStudDept\nDName\nHoD\nNoOfEmps\nLisa\nSimpson\nPhysics\nPhysics\nH. Simpson\n22\nLisa\nSimpson\nPhysics\nComp. Sci.\nE. Krabappel\n34\nLisa\nSimpson\nPhysics\nRelig. St.\nRev. Lovejoy\n12\nLisa\nSimpson\nPhysics\nHistory\nAbe Simpson\n18",
    "zh": "笛卡尔积示例 (2)\nFEMSTUDHODSFEM STUDS× 部门\n请注意，我们现在有两个可以比较的属性\n女性研究会\n名字\n姓氏\n学生部\nD 名称\n霍德\n雇员人数\n丽莎\n辛普森\n物理学\n物理学\nH·辛普森\n22\n丽莎\n辛普森\n物理学\n比较。科学。\nE·克拉巴佩尔\n34\n丽莎\n辛普森\n物理学\n宗教。圣。\n洛夫乔伊牧师\n12\n丽莎\n辛普森\n物理学\n历史\n阿贝·辛普森\n18"
  },
  "2-51": {
    "en": "CARTESIAN PRODUCT Example (3)\nNext project out where departments match...\nACTUALHODS←\nT<FirstName, LastName, HoD>\n(oStudDept= Dname(FEM_STUD_HODS))",
    "zh": "笛卡尔积示例 (3)\n下一个项目是部门匹配的地方......\n实际情况←\nT<名字、姓氏、HoD>\n(oStudDept= Dname(FEM_STUD_HODS))"
  },
  "2-52": {
    "en": "CARTESIAN PRODUCT Example (3)\nFEMSTUDHODS\nFirstName\nLastName\nStudDept\nDName\nHoD\nNoOfEmps\nLisa\nSimpson\nPhysics\nPhysics\nH. Simpson\n22\nLisa\nSimpson\nPhysics\nComp. Sci.\nE. Krabappel\n34\nLisa\nSimpson\nPhysics\nRelig. St.\nRev. Lovejoy\n12\nLisa\nSimpson\nPhysics\nHistory\nAbe Simpson\n18\nACTUALHODS\nFirstName\nLastName\nHoD\nLisa\nSimpson\nH. Simpson",
    "zh": "笛卡尔积示例 (3)\n女性研究会\n名字\n姓氏\n学生部\nD 名称\n霍德\n雇员人数\n丽莎\n辛普森\n物理学\n物理学\nH·辛普森\n22\n丽莎\n辛普森\n物理学\n比较。科学。\nE·克拉巴佩尔\n34\n丽莎\n辛普森\n物理学\n宗教。圣。\n洛夫乔伊牧师\n12\n丽莎\n辛普森\n物理学\n历史\n阿贝·辛普森\n18\n实际情况\n名字\n姓氏\n霍德\n丽莎\n辛普森\nH·辛普森"
  },
  "2-53": {
    "en": "The JOiN Operation\nUsed to combine related tuples from\ntwo relations into single tuples\n·Denoted by α\n· Takes the form RM <join condition>S\n- where R(A1, A2, ...,A,) and S(B1, B2, ., Bm)\nare two relations",
    "zh": "JOiN 操作\n用于组合相关元组\n将两个关系转化为单个元组\n·记为α\n· 采用 RM <连接条件>S 的形式\n- 其中 R(A1, A2, ...,A,) 和 S(B1, B2, ., Bm)\n是两种关系"
  },
  "2-54": {
    "en": "The JOiN Operation\nResult of the JOiN is a relation Q with n + m\nattributes in that order\ni.e. Q(A, A2, ., An, B1, B2, .., Bm)\nHowever, unlike CARTESIAN PRODUCT,\nresulting relation Q in a JOiN has\none tuple for each combination of tuples\nwhenever combination satisfies join condition\none from R and\n- one from S",
    "zh": "JOiN 操作\nJOiN 的结果是 Q 与 n + m 的关系\n属性按此顺序\n即 Q(A, A2, ., An, B1, B2, .., Bm)\n然而，与笛卡尔积不同，\nJOiN 中的结果关系 Q 有\n每个元组组合对应一个元组\n每当组合满足连接条件时\n一个来自 R 和\n- S 之一"
  },
  "2-55": {
    "en": "JOIN Example (1)\nTheexampleused for CARTESIANPRODUCTcanbewritten\nusing a JOiN operation as follows:\nFirst, find students again...\nFEM_STUDS(FirstName, LastName, StudDept) <\nT<FName, LName, DName>( Gender = f(STUDENT) )\nFEM_STUDS\nFirstName\nLastName\nStudDept\nLisa\nSimpson\nPhysics",
    "zh": "连接示例 (1)\n用于 CARTESIANProduct 的示例可以写成\n使用 JOiN 操作如下：\n首先，再次找到学生……\nFEM_STUDS(名字、姓氏、学生部门) <\nT<FName, LName, DName>( 性别 = f(学生) )\nFEM_STUDS\n名字\n姓氏\n学生部\n丽莎\n辛普森\n物理学"
  },
  "2-56": {
    "en": "JOIN Example (2)\nFEM STUD HODS\nFEM_STUDS M StudDept = Dname DEPARTMENT\nFEM STUD_HODS\nFirstName\nLastName\nStudDept\nDName\nHoD\nNoOfEmps\nLisa\nSimpson\nPhysics\nPhysics\nH. Simpson\n22\nFirstName\nLastName\nHoD\nLisa\nSimpson\nH. Simpson",
    "zh": "连接示例（2）\nFEM 螺柱帽\nFEM_STUDS M StudDept = Dname DEPARTMENT\n有限元螺柱_HODS\n名字\n姓氏\n学生部\nD 名称\n霍德\n雇员人数\n丽莎\n辛普森\n物理学\n物理学\nH·辛普森\n22\n名字\n姓氏\n霍德\n丽莎\n辛普森\nH·辛普森"
  },
  "2-57": {
    "en": "FEMSTUDS\nDEPARTMENT\nFirstName\nLastName\nStudDept\nDName\nHoD\nNoOfEmps\nLisa\nSimpson\nPhysics\nPhysics\nH. Simpson\n22\nComp. Sci.\nE. Krabappel\n34\nRelig. St.\nRev. Lovejoy\n12\nHistory\nAbe Simpson\n18\nFirstName\nLastName\nStudDept\nDName\nHoD\nNoOfEmps\nLisa\nSimpson\nPhysics\nPhysics\nH. Simpson\n22",
    "zh": "FEMS研究中心\n部门\n名字\n姓氏\n学生部\nD 名称\n霍德\n雇员人数\n丽莎\n辛普森\n物理学\n物理学\nH·辛普森\n22\n比较。科学。\nE·克拉巴佩尔\n34\n宗教。圣。\n洛夫乔伊牧师\n12\n历史\n阿贝·辛普森\n18\n名字\n姓氏\n学生部\nD 名称\n霍德\n雇员人数\n丽莎\n辛普森\n物理学\n物理学\nH·辛普森\n22"
  },
  "2-58": {
    "en": "FEMSTUDS\nDEPARTMENT\nFirstName\nLastName\nStudDept\nDName\nHoD\nNoOfEmps\nLisa\nSimpson\nPhysics\nPhysics\nH. Simpson\n22\nComp. Sci.\nE. Krabappel\n34\nRelig. St.\nRev. Lovejoy\n12\nHistory\nAbe Simpson\n18\nFirstName\nLastName\nStudDept\nDName\nHoD\nNoOfEmps\nLisa\nSimpson\nPhysics\nPhysics\nH. Simpson\n22\nLisa\nSimpson\nPhysics\nComp. Sci.\nE. Krabappel\n34",
    "zh": "FEMS研究中心\n部门\n名字\n姓氏\n学生部\nD 名称\n霍德\n雇员人数\n丽莎\n辛普森\n物理学\n物理学\nH·辛普森\n22\n比较。科学。\nE·克拉巴佩尔\n34\n宗教。圣。\n洛夫乔伊牧师\n12\n历史\n阿贝·辛普森\n18\n名字\n姓氏\n学生部\nD 名称\n霍德\n雇员人数\n丽莎\n辛普森\n物理学\n物理学\nH·辛普森\n22\n丽莎\n辛普森\n物理学\n比较。科学。\nE·克拉巴佩尔\n34"
  },
  "2-59": {
    "en": "FEMSTUDS\nDEPARTMENT\nFirstName\nLastName\nStudDept\nDName\nHoD\nNoOfEmps\nLisa\nSimpson\nPhysics\nPhysics\nH. Simpson\n22\nComp. Sci.\nE. Krabappel\n34\nRelig. St.\nRev. Lovejoy\n12\nHistory\nAbe Simpson\n18\nFirstName\nLastName\nStudDept\nDName\nHoD\nNoOfEmps\nLisa\nSimpson\nPhysics\nPhysics\nH. Simpson\n22\nLisa\nSimpson\nPhysics\nComp. Sci.\nE. Krabappel\n34\nLisa\nSimpson\nPhysics\nRelig. St.\nRev. Lovejoy\n12",
    "zh": "FEMS研究中心\n部门\n名字\n姓氏\n学生部\nD 名称\n霍德\n雇员人数\n丽莎\n辛普森\n物理学\n物理学\nH·辛普森\n22\n比较。科学。\nE·克拉巴佩尔\n34\n宗教。圣。\n洛夫乔伊牧师\n12\n历史\n阿贝·辛普森\n18\n名字\n姓氏\n学生部\nD 名称\n霍德\n雇员人数\n丽莎\n辛普森\n物理学\n物理学\nH·辛普森\n22\n丽莎\n辛普森\n物理学\n比较。科学。\nE·克拉巴佩尔\n34\n丽莎\n辛普森\n物理学\n宗教。圣。\n洛夫乔伊牧师\n12"
  },
  "2-60": {
    "en": "FEMSTUDS\nDEPARTMENT\nFirstName\nLastName\nStudDept\nDName\nHoD\nNoOfEmps\nLisa\nSimpson\nPhysics\nPhysics\nH. Simpson\n22\nComp. Sci.\nE. Krabappel\n34\nRelig. St.\nRev. Lovejoy\n12\nHistory\nAbe Simpson\n18\nFirstName\nLastName\nStudDept\nDName\nHoD\nNoOfEmps\nLisa\nSimpson\nPhysics\nPhysics\nH. Simpson\n22\nLisa\nSimpson\nPhysics\nComp. Sci.\nE. Krabappel\n34\nLisa\nSimpson\nPhysics\nRelig. St.\nRev. Lovejoy\n12\nLisa\nSimpson\nPhysics\nHistory\nAbe Simpson\n18",
    "zh": "FEMS研究中心\n部门\n名字\n姓氏\n学生部\nD 名称\n霍德\n雇员人数\n丽莎\n辛普森\n物理学\n物理学\nH·辛普森\n22\n比较。科学。\nE·克拉巴佩尔\n34\n宗教。圣。\n洛夫乔伊牧师\n12\n历史\n阿贝·辛普森\n18\n名字\n姓氏\n学生部\nD 名称\n霍德\n雇员人数\n丽莎\n辛普森\n物理学\n物理学\nH·辛普森\n22\n丽莎\n辛普森\n物理学\n比较。科学。\nE·克拉巴佩尔\n34\n丽莎\n辛普森\n物理学\n宗教。圣。\n洛夫乔伊牧师\n12\n丽莎\n辛普森\n物理学\n历史\n阿贝·辛普森\n18"
  },
  "2-61": {
    "en": "EQUIJOIN\nA join condition can be made up of a number of\nclauses combined by boolean operators in a\nfashion similar to the selection condition\nSimilarly each clause can use same comparison\noperators i.e. {=, ≠,<, >, ≤, ≥}\nMost common join involves join conditions with\nequality comparisons only\ni.e. using comparison operator =\n- Such a join is called an EQUIJOIN",
    "zh": "等连接\n连接条件可以由多个组成\n由布尔运算符组合的子句\n时尚与选择条件相似\n类似地，每个子句都可以使用相同的比较\n运算符，即 {=、≠、<、>、≤、≥}\n最常见的连接涉及连接条件\n仅相等比较\n即使用比较运算符=\n- 这样的连接称为 EQUIJOIN"
  },
  "2-62": {
    "en": "NATURALJOIN\nTwo attibutes in a relation resulting from an EQUIJOIN will always\nbe identical in every tuple\nIn our example: StudDept and DName\nNATURALJOINwascreatedto\nget rid of the additional redundant attribute in EQUIJOIN\nDenoted by *\nRequires that the two join attributes or each pair of\njoin attributes have thesame name in both relations\n- If not, the RENAME operation is applied first\n·This canbe a sourceof errorsinpractical applications",
    "zh": "自然连接\n由 EQUIJOIN 产生的关系中的两个属性将始终\n每个元组都相同\n在我们的示例中：StudDept 和 DName\nNATURAL JOIN 的创建目的是\n去掉 EQUIJOIN 中额外的冗余属性\n用*表示\n要求两个连接属性或每对\n连接属性在两个关系中具有相同的名称\n- 如果没有，则首先应用 RENAME 操作\n·这可能是实际应用中的错误来源"
  },
  "2-63": {
    "en": "NATURAL JOIN Example\nUsing the same asfor a JOiN operation but without renaming the\nattributesa NATURALJOINcanbeperformed asfollows:\nFEM_STUDS<π<FName, LName, DName>(oGender ='F'(STUDENT))\nFEM_STUDS\nFName\nLName\nDName\nLisa\nSimpson\nPhysics\nFEM_STUD_HODS\nFName\nLName\nDName\nHoD\nNoOfEmps\nLisa\nSimpson\nPhysics\nH. Simpson\n22",
    "zh": "自然连接示例\n使用与 JOiN 操作相同的方法，但不重命名\n属性a NATURAL JOIN可以按如下方式执行：\nFEM_STUDS<π<FName, LName, DName>(oGender ='F'(STUDENT))\nFEM_STUDS\n名称\nL名称\nD 名称\n丽莎\n辛普森\n物理学\nFEM_STUD_HODS\n名称\nL名称\nD 名称\n霍德\n雇员人数\n丽莎\n辛普森\n物理学\nH·辛普森\n22"
  },
  "2-64": {
    "en": "CompleteSetof\nRelational Algebra Operations\nThe set of relational algebra operations {o, π, U, -, x} is a\ncompleteset\n- Any basic relational algebra operations (discussed so far) can be\nexpressed as a sequence of operations from this set\nWe have already seen an example of this.\n· A NATURAL JOIN can expressed as a CARTESIAN PRODUCT\n(preceded by a RENAME) followed by SELECT and PROJECT operations\nNext we discuss some additional relational algebra\noperations needed to provide a formal basis for database\nquerylanguages\n- These operations are essential in database systems but cannot\nbe performed by the basic relational algebra operations",
    "zh": "完整集\n关系代数运算\n关系代数运算集合 {o, π, U, -, x} 是\n全套\n- 任何基本的关系代数运算（到目前为止讨论的）都可以\n表示为该集合中的一系列操作\n我们已经看到过这样的例子。\n· NATURAL JOIN 可以表示为笛卡尔积\n（前面是 RENAME），然后是 SELECT 和 PROJECT 操作\n接下来我们讨论一些额外的关系代数\n为数据库提供正式基础所需的操作\n查询语言\n- 这些操作在数据库系统中是必需的，但不能\n由基本关系代数运算执行"
  },
  "2-65": {
    "en": "AGGREGATE FUNCTION\nOperation (1)\nBasic relational algebra operations cannot specify\naggregate functions on collections of values from\nthe database. For example:\n- Count the number of employees, or\nretrieve the average salary of an employee\n- Group the tuples in a relation by value of some\nattributes and then apply an aggregate function\nindependently to each group\ne.g. average salaries of employees according to departments",
    "zh": "聚合函数\n操作(1)\n基本关系代数运算无法指定\n值集合的聚合函数\n数据库。例如：\n- 计算员工人数，或\n检索员工的平均工资\n- 按某些值对关系中的元组进行分组\n属性，然后应用聚合函数\n每个组独立\n例如按部门划分的员工平均工资"
  },
  "2-66": {
    "en": "AGGREGATE FUNCTION\nOperation (2)\nDenoted by  (pronounced \"script F\")\nTakes the form\n<grouping attributes><function list> (R) where\n<grouping attributes> is a list of attributes of R\n- <function list> is a list of (<function> <attribute>) pairs\n<function> is one of allowed functions\nsuch aS SUM,AVERAGE, MINIMUM,MAXIMUM, COUNT\n<attribute>is anattributeofR\nResulting relation has grouping attributes plus\none attribute for each element in <function list>",
    "zh": "聚合函数\n操作（2）\n表示为（发音为“script F”）\n采取以下形式\n<分组属性><函数列表> (R) 其中\n<分组属性>是R的属性列表\n- <function list> 是 (<function> <attribute>) 对的列表\n<function> 是允许的函数之一\n例如求和、平均、最小值、最大值、计数\n<attribute>是R的一个属性\n生成的关系具有分组属性加上\n<function list> 中的每个元素都有一个属性"
  },
  "2-67": {
    "en": "AGGREGATE FUNCTION\nExample (1)\nFind total number of students in each department\nDNameSCOUNT RegNum(STUDENTS)\n-ForeachDName,countRegNum\nDName\nCOUNT_RegNum\nPhysics\n2\nComputer Science\n2\nReligiousStudies\n2\nHistory\n2",
    "zh": "聚合函数\n示例（1）\n查找每个部门的学生总数\nDNameSCOUNT RegNum（学生）\n-ForeachDName,countRegNum\nD 名称\nCOUNT_RegNum\n物理学\n2\n计算机科学\n2\n宗教研究\n2\n历史\n2"
  },
  "2-68": {
    "en": "AGGREGATE FUNCTION\nExample (2)\nFind total number of departments and\naverage number of employees in each department\nSCOUNT DName, AVERAGE NoOfEmps(DEPARTMENT)\nCOUNT_DName\nAVERAGE_NoOfEmps\n4\n21.5",
    "zh": "聚合函数\n示例（2）\nFind total number of departments and\naverage number of employees in each department\nSCOUNT DName, AVERAGE NoOfEmps(DEPARTMENT)\nCOUNT_D姓名\nAVERAGE_NoOfEmps\n4\n21.5"
  },
  "2-69": {
    "en": "OUTER JOIN Operation (1)\nJOiN operation matches tuples satisfying join condition\n- In a NATURAL JOIN R * S only tuples from R that have\nmatching tuples in S (and vice versa) appear in result\n- Tuples without a related tuple are eliminated from result\n- Tuples with null values in join attributes are eliminated\nSometimes we might want to keep all tuples in R or S\nor both in results of JoiN regardless of whether they\nsatisfy join condition or not",
    "zh": "外连接操作 (1)\nJOiN 操作匹配满足连接条件的元组\n- 在 NATURAL JOIN R * S 中，只有来自 R 的元组具有\nS 中的匹配元组（反之亦然）出现在结果中\n- 没有相关元组的元组将从结果中消除\n- 连接属性中具有空值的元组被消除\n有时我们可能想将所有元组保留在 R 或 S 中\n或两者都出现在 JoinN 的结果中，无论它们是否\n是否满足加入条件"
  },
  "2-70": {
    "en": "OUTER JOIN Operation (2)\n· Three types of OUTER JOIN operation\n-LEFT OUTER JOIN\n-RIGHT OUTERJOIN\n-FULLOUTERJOIN",
    "zh": "外连接操作（2）\n· 三种OUTER JOIN操作\n-左外连接\n-右外连接\n-全连接"
  },
  "2-71": {
    "en": "OUTER JOIN Operation (2)\nLEFT OUTER JOIN\n- Denoted by M\n- Takes the form R M S\n- Keeps every tuple in R\n- If no matching tuples are found in S,\nattributes of Sin result are padded with null values",
    "zh": "外连接操作（2）\n左外连接\n- 用M表示\n- 采用 R M S 形式\n- 保留 R 中的每个元组\n- 如果在S中没有找到匹配的元组，\nSin 结果的属性用空值填充"
  },
  "2-72": {
    "en": "OUTER JOIN Operation (2)\nRIGHT OUTER JOIN\n- Denoted by α\n- Takes the form R M S\n- Keep every tuple in S\n- If no matching tuples are found in R,\nattributes of R in result are padded with nul/ values",
    "zh": "外连接操作（2）\n右外连接\n- 用α表示\n- 采用 R M S 形式\n- 将每个元组保留在S中\n- 如果在 R 中没有找到匹配的元组，\n结果中 R 的属性用 null/ 值填充"
  },
  "2-73": {
    "en": "OUTER JOIN Operation (2)\nFULL OUTER JOIN\nDenoted by M\nTakes the form R M S\nKeeps every tuple in both R and S,\npadding with null values as required",
    "zh": "外连接操作（2）\n全外连接\n用M表示\n采用 R M S 形式\n将每个元组保留在 R 和 S 中，\n根据需要用空值填充"
  },
  "2-74": {
    "en": "Outer Join (3)\nConventional join,\ndept_name\nM#\ndiscards tuples from participating relations if\nFurniture\n1\n- join field in R has no matching value\nin join field in S\nHardware\n3\n- join field has a null value\nCanteen\n4\nresult = join (E# = M#) [emp, dept]\nElectrical\n5\nE#\nemp_name\n1\nRichards\nE#\nemp_name\ndept_name\nM#\n2\nStorm\n1\nRichards\nFurniture\n1\n3\nGrimm\n3\nGrimm\nHardware\n3\n4\nStark\n4\nStark\nCanteen\n4",
    "zh": "外连接 (3)\n常规连接，\n部门名称\nM#\n丢弃参与关系中的元组，如果\n家具\n1\n- R 中的连接字段没有匹配值\n在 S 的连接字段中\n硬件\n3\n- 连接字段有空值\n食堂\n4\n结果 = join (E# = M#) [emp, 部门]\n电气\n5\nE#\n员工姓名\n1\n理查兹\nE#\n员工姓名\n部门名称\nM#\n2\n风暴\n1\n理查兹\n家具\n1\n3\n格林\n3\n格林\n硬件\n3\n4\n斯塔克\n4\n斯塔克\n食堂\n4"
  },
  "2-75": {
    "en": "Outer Join (4)\nNotice we lost information about employee Storm and\ndepartment Electrical\nTry to recreate original relations by projection and we get\nemp1 = project (E#, emp_name) [result]\ndept1 = project (dept_name, M#) [result]\nE#\nemp_name\ndept_name\nM#\n1\nRichards\nFurniture\n1\n3\nGrimm\nHardware\n3\n4\nStark\nCanteen\n4",
    "zh": "外连接 (4)\n请注意，我们丢失了有关员工 Storm 的信息，并且\n电气部\n尝试通过投影重新创建原始关系，我们得到\nemp1 = 项目 (E#, emp_name) [结果]\ndept1 = 项目 (dept_name, M#) [结果]\nE#\n员工姓名\n部门名称\nM#\n1\n理查兹\n家具\n1\n3\n格林\n硬件\n3\n4\n斯塔克\n食堂\n4"
  },
  "2-76": {
    "en": "Left outer join\nOuter join is used if we require every tuple in R and S\nto appear in the result, whether they matched or not\nConsider the following\n- result = left outer join (E# = M#) [emp, dept]\nThis keeps every tuple in left relation (emp) even if\nthere is no match in right relation (dept)\nNow, projection of emp1 will be exactly the same\nas original emp\nWe do not lose data about employee Storm\nNote that project of dept1 will still only have three tuples",
    "zh": "左外连接\n如果我们需要 R 和 S 中的每个元组，则使用外连接\n出现在结果中，无论它们是否匹配\n考虑以下几点\n- 结果 = 左外连接 (E# = M#) [emp, dept]\n这使得每个元组都处于左关系（emp）中，即使\n正确关系（部门）不匹配\n现在，emp1 的投影将完全相同\n作为原雇员\n我们不会丢失有关员工 Storm 的数据\n请注意，dept1 的项目仍然只有三个元组"
  },
  "2-77": {
    "en": "Join onE#=M#\nLeft Outer Join\nE#\nemp_name\ndept_name\nM#\n1\nRichards\nFurniture\n1\n2\nStorm\nHardware\n3\n3\nGrimm\nCanteen\n4\n4\nStark\nElectrical\n5\nE#\nemp_name\ndept_name\nM#\n1\nRichards\nFurniture\n1\n2\nStorm\nNULL\nNULL\n3\nGrimm\nHardware\n3\n4\nStark\nCanteen\n4",
    "zh": "加入 onE#=M#\n左外连接\nE#\n员工姓名\n部门名称\nM#\n1\n理查兹\n家具\n1\n2\n风暴\n硬件\n3\n3\n格林\n食堂\n4\n4\n斯塔克\n电气\n5\nE#\n员工姓名\n部门名称\nM#\n1\n理查兹\n家具\n1\n2\n风暴\n空值\n空值\n3\n格林\n硬件\n3\n4\n斯塔克\n食堂\n4"
  },
  "2-78": {
    "en": "Right Outer Join\nKeeps all tuples from right relation (dept) even\nif there is no match in left relation (emp)\n- result = left outer join (E# = M#) [emp, dept]\nNow, projection of dept1 will be exactly the\nsame as original dept\n· However, emp1 will be one tuple short",
    "zh": "右外连接\n保持所有元组的正确关系（部门）均匀\n如果左关系 (emp) 中没有匹配项\n- 结果 = 左外连接 (E# = M#) [emp, dept]\n现在， dept1 的投影将恰好是\n与原部门相同\n· 然而，emp1 会少一个元组"
  },
  "2-79": {
    "en": "Join onE#=M#\nRight Outer Join\nE#\nemp_name\ndept_name\nM#\n1\nRichards\nFurniture\n1\n2\nStorm\nHardware\n3\n3\nGrimm\nCanteen\n4\n4\nStark\nElectrical\n5\nE#\nemp_name\ndept_name\nM#\n1\nRichards\nFurniture\n1\n3\nGrimm\nHardware\n3\n4\nStark\nCanteen\n4\nNULL\nNULL\nElectrical\n5",
    "zh": "加入 onE#=M#\n右外连接\nE#\n员工姓名\n部门名称\nM#\n1\n理查兹\n家具\n1\n2\n风暴\n硬件\n3\n3\n格林\n食堂\n4\n4\n斯塔克\n电气\n5\nE#\n员工姓名\n部门名称\nM#\n1\n理查兹\n家具\n1\n3\n格林\n硬件\n3\n4\n斯塔克\n食堂\n4\n空值\n空值\n电气\n5"
  },
  "2-80": {
    "en": "Full outer join\nKeeps all of tuples in both left and right relations\nresult = full outer join (E# = M#) [emp, dept]\nNow, projections of emp1 and dept1 will both be\nexactly the same as original two relations",
    "zh": "全外连接\n保持所有元组的左右关系\n结果 = 完全外连接 (E# = M#) [emp, dept]\n现在，emp1 和 dept1 的投影都将是\n和原来的两个关系一模一样"
  },
  "2-81": {
    "en": "Join on E# = M#\nFull Outer Join\nE#\nemp_name\ndept_name\nM#\n1\nRichards\nFurniture\n1\n2\nStorm\nHardware\n3\n3\nGrimm\nCanteen\n4\n4\nStark\nElectrical\n5\nE#\nemp_name\ndept_name\nM#\n1\nRichards\nFurniture\n1\n2\nStorm\nNULL\nNULL\n3\nGrimm\nHardware\n3\n4\nStark\nCanteen\n4\nNULL\nNULL\nElectrical\n5",
    "zh": "加入 E# = M#\n全外连接\nE#\n员工姓名\n部门名称\nM#\n1\n理查兹\n家具\n1\n2\n风暴\n硬件\n3\n3\n格林\n食堂\n4\n4\n斯塔克\n电气\n5\nE#\n员工姓名\n部门名称\nM#\n1\n理查兹\n家具\n1\n2\n风暴\n空值\n空值\n3\n格林\n硬件\n3\n4\n斯塔克\n食堂\n4\n空值\n空值\n电气\n5"
  },
  "3-1": {
    "en": "Structured Query Language\n(SQL)",
    "zh": "结构化查询语言\n（SQL）"
  },
  "3-2": {
    "en": "Statement\n· Most of the course materials (including this\nslide) are derived from the module\nSCC.201 given at Lancaster University by\nProf. John Mariani and Prof. Andrew Scott.\n· Great thanks to Prof. John Mariani and\nProf. Andrew Scott for their contributions\nto this module.",
    "zh": "声明\n· 大部分课程材料（包括这个\n幻灯片）源自模块\nSCC.201 在兰卡斯特大学由\n约翰·马里亚尼教授和安德鲁·斯科特教授。\n· 非常感谢 John Mariani 教授和\nAndrew Scott 教授的贡献\n到这个模块。"
  },
  "3-3": {
    "en": "Querying with SQL\nStandard for relational databases\n- Application portability\nFacilities for\n-data definition\ndata manipulation\nview definition\nThis unit focuses on data manipulation.\nData definition and view definition will be discussed later",
    "zh": "使用 SQL 查询\n关系数据库标准\n- 应用程序的可移植性\n设施\n-数据定义\n数据操纵\n查看定义\n本单元侧重于数据操作。\n数据定义和视图定义稍后讨论"
  },
  "3-4": {
    "en": "Brief History of SQL\nA joint effort by ANSl and ISO\nSQL 1 released in 1986\n-Also calledSQL86\nSQL 2 released in 1992\n- Also called SQL92\n-Willbetheversionusedinthiscourse\nSQL 3 released recently\n- Contains object-relational extensions",
    "zh": "SQL简史\nANSl 和 ISO 的共同努力\nSQL 1 于 1986 年发布\n-也称为SQL86\nSQL 2 于 1992 年发布\n- 也称为 SQL92\n-将是本课程中使用的版本\nSQL 3 最近发布\n- 包含对象关系扩展"
  },
  "3-5": {
    "en": "Structure of an SQL Statement\nSELECT <attribute list>\nFROM <table list>\nWHERE<cOndition>\nwhere\n<attribute list>\nislistof attributeswhosevalues aretoberetrieved\n<table list>\nis list of relation names needed to process query\n<condition>\nis a conditional, boolean expression acting as filter\nNote that:\nSELECT in SQL not directly related to SELECT in relational algebra",
    "zh": "SQL语句的结构\n选择<属性列表>\nFROM <表列表>\nWHERE<条件>\n哪里\n<属性列表>\n是要检索其值的属性列表\n<表列表>\n是处理查询所需的关系名称列表\n<条件>\n是一个充当过滤器的条件布尔表达式\n请注意：\nSQL 中的 SELECT 与关系代数中的 SELECT 没有直接关系"
  },
  "3-6": {
    "en": "SQL Statements Well Defined\nINSERT\nINTO\nwith-clause\nREPLACE\nINSERT\nOR\nREPLACE\nINSERT\nOR\nROLLBACK\nINSERT\nOR\nABORT\nINSERT\nOR\nFAIL\nINSERT\nOR\nIGNORE\ndatabase-name\ntable-name\ncolumn-name\nVALUES\nselect-stmt\nDEFAULT\nVALUES",
    "zh": "SQL 语句定义明确\n插入\nINTO\nwith 子句\n更换\n插入\n或\n更换\n插入\n或\n回滚\n插入\n或\n中止\n插入\n或\n失败\n插入\n或\n忽略\n数据库名称\n表名\n列名\n价值观\n选择-stmt\n默认值\n价值观"
  },
  "3-7": {
    "en": "Canonical Query Tree\nSQL statements map onto underlying\nrelational algebraic operations\nπ<attribute list>\nSELECT <attribute list>\no<condition>\nFROM <table list>\nWHERE<condition>\nX\nπ<attributelist>(o<condition>(table1Xtable2))\ntable1\ntable2",
    "zh": "规范查询树\nSQL 语句映射到底层\n关系代数运算\nπ<属性列表>\n选择<属性列表>\no<条件>\nFROM <表列表>\n哪里<条件>\nX\nπ<属性列表>(o<条件>(表1X表2))\n表1\n表2"
  },
  "3-8": {
    "en": "Canonical Query\n/Tree\nSQL SELECT clause specifies projection\nattributes in relational algebra\nSQL WHERE clause specifies selection\nπ<attributelist>\ncondition in relational algebra\n<condition>\nSELECT<attributelist>\nFROM<tablelist>\nWHERE<condition>\nX\ntable1\ntable2",
    "zh": "规范查询\n/树\nSQL SELECT 子句指定投影\n关系代数中的属性\nSQL WHERE 子句指定选择\nπ<属性列表>\n关系代数中的条件\n<条件>\nSELECT<属性列表>\nFROM<表列表>\n哪里<条件>\nX\n表1\n表2"
  },
  "3-9": {
    "en": "Example Database\n(1)\nSTUDENT\nFName\nLName\nRegNum\nBDate\nAddress\nGender\nDName\nComputer\nSimpson\n10EvergreenTerrace,\nBart\n1111\n1991-10-10\nM\nSpringfield\nScience\nLisa\nSimpson\n2222\n10EvergreenTerrace,\n1993-06-14\nF\nPhysics\nSpringfield\nVan\nMilhouse\n3333\n1991-09-07\nMill House,Springfield\nM\nHistory\nHouten\nRalph\nWiggum\nWiggumHouse,\n4444\n1993-12-22\nM\nHistory\nSpringfield\nReligious\nppoi\nFlanders\n5555\n9EvergreenTerrace,\n1992-06-28\nM\nSpringfield\nStudies\nReligious\nRod\nFlanders\n6666\n9EvergreenTerrace,\n1994-02-27\nM\nSpringfield\nStudies\nComputer\nApu\nNahasa..\n7777\nKwikEMart,\n1968-03-17\nM\nSpringfield\nScience\nMontgo...\nBurns\n8888\nNuclearPowerPlant,\n1898-11-11\nM\nPhysics\nSpringfield",
    "zh": "示例数据库\n(1)\n学生\n名称\nL名称\n注册号\nBD日期\n地址\n性别\nD 名称\n电脑\n辛普森\n10长青露台，\n巴特\n1111\n1991-10-10\n中号\n斯普林菲尔德\n科学\n丽莎\n辛普森\n2222\n10长青露台，\n1993-06-14\nF\n物理学\n斯普林菲尔德\n货车\n米尔豪斯\n3333\n1991-09-07\n米尔屋，斯普林菲尔德\n中号\n历史\n豪登\n拉尔夫\n维古姆\n维古姆之家，\n4444\n1993年12月22日\n中号\n历史\n斯普林菲尔德\n宗教\n波伊\n佛兰德斯\n5555\n9常青露台，\n1992年6月28日\n中号\n斯普林菲尔德\n研究\n宗教\n杆\n佛兰德斯\n6666\n9常青露台，\n1994-02-27\n中号\n斯普林菲尔德\n研究\n电脑\n阿普\n那霸..\n7777\n奎克易玛特,\n1968年3月17日\n中号\n斯普林菲尔德\n科学\n蒙哥...\n伯恩斯\n8888\n核电站、\n1898-11-11\n中号\n物理学\n斯普林菲尔德"
  },
  "3-10": {
    "en": "Example Database\ne (2)\nDEPARTMENT\nDName\nHoD\nNoOfEmps\nPhysics\nHomer Simpson\n22\nComputer Science\nEdna Krabappel\n34\nReligious Studies\nRev. Lovejoy\n12\nHistory\nAbeSimpson\n18\nDEPT_LOCATIONS\nDName\nDLocation\nPhysics\nScience Building\nComputerScience\nScience Building\nComputer Science\nComputer Centre\nReligious Studies\nMain Building\nHistory\nMain Building",
    "zh": "示例数据库\n乙 (2)\n部门\nD 名称\n霍德\n雇员人数\n物理学\n荷马·辛普森\n22\n计算机科学\n埃德娜·克拉巴佩尔\n34\n宗教研究\n洛夫乔伊牧师\n12\n历史\n亚伯·辛普森\n18\nDEPT_LOCATIONS\nD 名称\nD位置\n物理学\n科学楼\n计算机科学\n科学楼\n计算机科学\n电脑中心\n宗教研究\n主楼\n历史\n主楼"
  },
  "3-11": {
    "en": "SQL Examples (1)\nFName\nLName\nSELECTFName,LName\nBart\nSimpson\nApu\nNahasapeemapetilon\nFROMSTUDENT\nWHEREDName='ComputerScience\nThe same query in relational algebra will be:\nT<FName, LName>(DName = Computer sience<(STUDENT))\nπ<FName,LName>\nDName=‘ComputerScience\nSTUDENT",
    "zh": "SQL 示例 (1)\n名称\nL名称\nSELECTF 名称,L 名称\n巴特\n辛普森\n阿普\n纳哈萨皮马蒂隆\n来自学生\nWHEREDName='计算机科学\n关系代数中的相同查询将是：\nT<FName, LName>(DName = 计算机科学<(学生))\nπ<F名称,L名称>\nDName='计算机科学\n学生"
  },
  "3-12": {
    "en": "SQL Examples (2)\nSELECT FName, LName\nFROMSTUDENT\nWHERE (LName = 'Simpson' AND Gender = 'M')\nOR (DName = ‘Religious Studies')\nOR (DName = Religious Studies)(STUDENT) )",
    "zh": "SQL 示例 (2)\n选择 F 名称、L 名称\n来自学生\nWHERE (LName = 'Simpson' AND Gender = 'M')\nOR（DName =“宗教研究”）\n或（DName = 宗教研究）（学生））"
  },
  "3-13": {
    "en": "SQL Examples (2)\nT<FName, LName>((LName = \"Simpson' AND Gender = 'M\")\nOR (DName = Religious Studies)(STUDENT))\nEquivalent QueryTree is:\nπ<FName,LName>\no（LName=‘Simpson'AND Gender=‘M')\nOR(DName=‘ReligiousStudies')\nSTUDENT",
    "zh": "SQL 示例 (2)\nT<FName, LName>((LName =“辛普森”AND 性别 =“M”)\n或（DName = 宗教研究）（学生））\n等效的查询树是：\nπ<F名称,L名称>\no（LName=‘Simpson’AND Gender=‘M’)\nOR(DName=‘宗教研究’)\n学生"
  },
  "3-14": {
    "en": "SQL Examples (2)\nFName\nLName\nBart\nSimpson\nTodd\nFlanders\nSELECT FName, LName\nRod\nFlanders\nFROMSTUDENT\nWHERE (LName = 'Simpson' AND Gender = ‘M')\nOR (DName = ‘Religious Studies')\nT<FName, LName>((LName = Simpson' AND Gender = 'M\")\nOR (DName = Religious Studies)(STUDENT))",
    "zh": "SQL 示例 (2)\n名称\nL名称\n巴特\n辛普森\n托德\n佛兰德斯\n选择 F 名称、L 名称\n杆\n佛兰德斯\n来自学生\nWHERE (LName = 'Simpson' AND Gender = 'M')\nOR（DName =“宗教研究”）\nT<FName, LName>((LName = Simpson' AND 性别 = 'M\")\n或（DName = 宗教研究）（学生））"
  },
  "3-15": {
    "en": "Dealing with\nAmbiguous Attribute Names\nSame attribute names can appear in\ndifferent relations, for example,\n- DName appears in both Student and Department\nIf query refers to two or more attributes\nwith same name,\nattribute name is qualified with relation name\n- Prefix attribute name by relation name\nand separate the two by a period",
    "zh": "处理\n不明确的属性名称\n相同的属性名称可以出现在\n不同的关系，例如\n- DName 同时出现在学生和部门中\n如果查询引用两个或多个属性\n同名，\n属性名称由关系名称限定\n- 通过关系名称为属性名称添加前缀\n并将两者用句点分开"
  },
  "3-16": {
    "en": "Another SQL Example\nSELECT FName, LName, HoD\nFROMSTUDENT,DEPARTMENT\nWHEREGender=‘F'AND\nSTUDENT.Dname=DEPARTMENT.DName\nNotetheprefixingofDNamewithrelationnames\nFName\nLName\nHoD\nLisa\nSimpson\nHomer Simpson",
    "zh": "另一个 SQL 示例\n选择 F 名称、L 名称、HoD\n来自学生、部门\nWHEREGender=‘F’AND\nSTUDENT.Dname=部门.DName\n注意 DName 与关系名称的前缀\n名称\nL名称\n霍德\n丽莎\n辛普森\n荷马·辛普森"
  },
  "3-17": {
    "en": "Canonical Version\nπ<Fname,Lname,HoD>\nThis is the canonical\noGender='F'AND\nquerytree.\nSTUDENT.Dname=DEPARTMENT.DName\nAsyouwillseelaterin\nthis course,it is possible\nX\ntoapplyqueryoptimisation\ntechniquesandconvert\nthe canonical form into\nSTUDENT\nDEPARTMENT\nanequivalent,more\nefficientversion.\nSELECT FName, LName, HoD\nFROMSTUDENT,DEPARTMENT\nWHERE Gender=‘F'AND\nSTUDENT.Dname=DEPARTMENT.DName",
    "zh": "规范版本\nπ<Fname,Lname,HoD>\n这是规范的\no性别='F'AND\n查询树。\nSTUDENT.Dname=部门.DName\n正如你稍后会看到的\n这个课程，是可能的\nX\n应用查询优化\n技术与转换\n规范形式为\n学生\n部门\n相当于，更多\n高效版本。\n选择 F 名称、L 名称、HoD\n来自学生、部门\n其中性别=‘F’AND\nSTUDENT.Dname=部门.DName"
  },
  "3-18": {
    "en": "Intermediate stage of optimisation\nπ<Fname, Lname,HoD>\nA Cartesianproduct\nfollowedbyaselectcanbe\noSTUDENT.Dname=DEPARTMENT.DName\nmerged into a single join.\nIn thiscase,becausewe're\n+\njoining on a common\ndomain,wecanusea\nnatural join.\nGender = ‘F'\nDEPARTMENT\nSTUDENT",
    "zh": "优化中期阶段\nπ<Fname, Lname,HoD>\n笛卡尔积\n接下来是选择可以\noSTUDENT.Dname=部门.DName\n合并为单个连接。\n在这种情况下，因为我们\n+\n加入共同的\n域名，我们可以使用\n自然加入。\n性别=‘F’\n部门\n学生"
  },
  "3-19": {
    "en": "Optimised Tree\nπ<Fname,Lname,HoD>\nFName\nLName\nHoD\nLisa\nSimpson\nHomer Simpson\n*\nGender=‘F'\nDEPARTMENT\nSTUDENT\nT<FName, LName, HoD>((Gender = 'p(STUDENT)\n*DEPARTMENT)\nA natural join\n(coupled with relational algebra select and project operations)",
    "zh": "优化树\nπ<Fname,Lname,HoD>\n名称\nL名称\n霍德\n丽莎\n辛普森\n荷马·辛普森\n*\n性别=‘F’\n部门\n学生\nT<FName, LName, HoD>((性别 = 'p(学生)\n*部门）\n自然的结合\n（加上关系代数选择和项目操作）"
  },
  "3-20": {
    "en": "INNER JOIN vs. Implicit Join\nSELECTattributes\nFROMt1INNERJOINt2\nThekeywordINNERis\noftenoptionalasthisisthe\nON t1.attr = t2.attr\ndefaultformofJOINinSQL\nWHERE condition;\n...is equivalent to:\nSELECT attributes\nFROM t1,t2\nActuallyanimplicitCrossJoin\nwitha(WHERE)filter\nWHERE t1.attr = t2.attr\nAND condition;",
    "zh": "INNER JOIN 与隐式连接\n选择属性\nFROMt1INNERJOINt2\n关键字INNER是\n通常是可选的，就像这样\n开启 t1.attr = t2.attr\nSQL 中 JOIN 的默认形式\nWHERE 条件；\n...相当于：\n选择属性\n从 t1,t2\n实际上是隐式交叉连接\n带（WHERE）过滤器\n其中 t1.attr = t2.attr\n与条件；"
  },
  "3-21": {
    "en": "...taIking of CROSS JOIN\nSELECT\n*\nFROM t1 CROSS JOIN t2;\n...is equivalent to:\nSELECT\n*\nFROM t1, t2;\nGives all pairings of rows from both tables",
    "zh": "...谈论交叉连接\n选择\n*\n从 t1 交叉连接 t2；\n...相当于：\n选择\n*\n从 t1，t2；\n给出两个表中的所有行配对"
  },
  "3-22": {
    "en": "Outer Joins\nSELECT attributes\nAllrowsfromlefttable\nFROMt1LEFTOUTERJOINt2\nON t1.attr = t2.attr\nWHERE condition;\nSELECTattributes\nAll rows from right table\nFROMt1RIGHTOUTERJOINt2\nON t1.attr = t2.attr\nWHERE condition;\nSELECT attributes\nAllrowsfrombothtables\nFROMt1FULLOUTERJOINt2\nON t1.attr = t2.attr\nWHERE condition;\nNote OUTER keyword may sometimes be omitted",
    "zh": "外连接\n选择属性\n左表中的所有行\nFROMt1LEFTOUTERJOINt2\n开启 t1.attr = t2.attr\nWHERE 条件；\n选择属性\n右表中的所有行\nFROMt1RIGHTOUTERJOINT2\n开启 t1.attr = t2.attr\nWHERE 条件；\n选择属性\n两个表中的所有行\nFROMt1FULLOUTERJOINT2\n开启 t1.attr = t2.attr\nWHERE 条件；\n注意 OUTER 关键字有时可能被省略"
  },
  "3-23": {
    "en": "Unspecified WHERE Clause\nIndicates there is no condition on tuple selection\n- If FROM clause contains only one relation,\nall tuples are selected for query result\n- If FROM clause contains more than one relation,\naCARTESIANPRODUCTofrelationsisselectedforresult",
    "zh": "未指定的 WHERE 子句\n表示元组选择没有条件\n- 如果 FROM 子句仅包含一个关系，\n查询结果中选择所有元组\n- 如果 FROM 子句包含多个关系，\n为结果选择关系的笛卡尔乘积"
  },
  "3-24": {
    "en": "Unspecified WHERE Clause\nExamples (1)\nSELECT FName, LName FROM STUDENT\nFName\nLName\nBart\nSimpson\nLisa\nSimpson\nπ<FName,LName>\nMilhouse\nVan Houten\nRalph\nWiggum\nSTUDENT\nTodd\nFlanders\nRod\nFlanders\nApu\nNahasapeemapetilon\nMontgomery\nBurns",
    "zh": "未指定的 WHERE 子句\n示例 (1)\n从学生中选择 FName、LName\n名称\nL名称\n巴特\n辛普森\n丽莎\n辛普森\nπ<F名称,L名称>\n米尔豪斯\n范豪顿\n拉尔夫\n维古姆\n学生\n托德\n佛兰德斯\n杆\n佛兰德斯\n阿普\n纳哈萨皮马蒂隆\n蒙哥马利\n伯恩斯"
  },
  "3-25": {
    "en": "Unspecified WHERE Clause\nExamples (2)\nSELECT RegNum, HoD\nFROM STUDENT, DEPARTMENT\nπ<RegNum,HoD>\nResult:Valuesof\nRegNum and HoD attributes\ninCROSSPRODUCTof\nSTUDENTandDEPARTMENT\nSTUDENT\nDEPARTMENT",
    "zh": "未指定的 WHERE 子句\n示例（2）\n选择RegNum，HoD\n来自学生、部门\nπ<RegNum,HoD>\n结果：值\nRegNum 和 HoD 属性\n的叉积\n学生和部门\n学生\n部门"
  },
  "3-26": {
    "en": "Cross Product of\nSTUDENT and DEPARTMENT\nSELECTRegNum,HoDFROMSTUDENT,DEPARTMENT;\nRegNum\nHoD\n1111\nHomerSimpson\n1111\nEdna Krabappel\n1111\nRev.Lovejoy\n1111\nAbe Simpson\n2222\nHomerSimpson\n2222\nEdnaKrabappel\n2222\nRev.Lovejoy\n2222\nAbe Simpson\n3333\nHomerSimpson\n888\nAbe Simpson",
    "zh": "的叉积\n学生和部门\nSELECTRegNum,HoDFROMSTUDENT,DEPARTMENT;\n注册号\n霍德\n1111\n荷马·辛普森\n1111\n埃德娜·克拉巴佩尔\n1111\n洛夫乔伊牧师\n1111\n阿贝·辛普森\n2222\n荷马·辛普森\n2222\n埃德娜·克拉帕佩尔\n2222\n洛夫乔伊牧师\n2222\n阿贝·辛普森\n3333\n荷马·辛普森\n第888章\n阿贝·辛普森"
  },
  "3-27": {
    "en": "Use of *\nDifferent from * in relational algebra\nIn SQL it is used as a wild card character\n- Used to retrieve all attribute values\nofselected tuples\n- No need to specify all attribute names\nin SELECT clause explicitly",
    "zh": "使用*\n与关系代数中的 * 不同\n在 SQL 中它用作通配符\n- 用于检索所有属性值\n选定的元组\n- 无需指定所有属性名称\n在 SELECT 子句中明确"
  },
  "3-28": {
    "en": "Example using\nSELECT\n*\nFROMSTUDENT\nWHERE LName = 'Simpson'\nFName\nLName\nRegNum\nBDate\nAddress\nGender\nDName\n10Evergreen\nComputer\nBart\nSimpson\n1111\n1991-10-10\nM\nTerrace,Springfield\nScience\nLisa\nSimpson\n2222\n10Evergreen\n1993-06-14\nF\nPhysics\nTerrace,Springfield",
    "zh": "使用示例\n选择\n*\n来自学生\nWHERE LName = '辛普森'\n名称\nL名称\n注册号\nBD日期\n地址\n性别\nD 名称\n10长青\n电脑\n巴特\n辛普森\n1111\n1991-10-10\n中号\n露台，斯普林菲尔德\n科学\n丽莎\n辛普森\n2222\n10长青\n1993-06-14\nF\n物理学\n露台，斯普林菲尔德"
  },
  "3-29": {
    "en": "Substring Comparison\nThe LiKE operator is used for this purpose\nDuring comparison\n- Percent % used to match arbitrary number of characters\n- Underscore _ used to match a single character",
    "zh": "子串比较\nLiKE 运算符就是用于此目的\n比较时\n- 百分比 % 用于匹配任意数量的字符\n- 下划线_用于匹配单个字符"
  },
  "3-30": {
    "en": "Substring Comparison Examples (1)\nSELECT FName, LName\nFROMSTUDENT\nWHERE Address LIKE '%Terrace%\nFName\nLName\nAddress\nBart\nSimpson\n10EvergreenTerrace,Springfield\nLisa\nSimpson\n10EvergreenTerrace,Springfield\nFName\nLName\nMilhouse\nVanHouten\nMillHouse,ringfid\nBart\nSimpson\nRalph\nWiggum\nWiggumHouse,Springfield\nLisa\nSimpson\nppoi\nFlanders\n9EvergreenTerrace,Springfield\nppoi\nFlanders\nRod\nFlanders\n9EvergreenTerrace,Springfield\nRod\nFlanders\nApu\nNaha..\nKwikEMart,Springfield\nMontgomery\nBurns\nNuclearPowerPlant,Springfield",
    "zh": "子串比较示例 (1)\n选择 F 名称、L 名称\n来自学生\n地址如“%Terrace%”\n名称\nL名称\n地址\n巴特\n辛普森\n10EvergreenTerrace, 斯普林菲尔德\n丽莎\n辛普森\n10EvergreenTerrace, 斯普林菲尔德\n名称\nL名称\n米尔豪斯\n范豪顿\n米尔豪斯，ringfid\n巴特\n辛普森\n拉尔夫\n维古姆\n斯普林菲尔德 WiggumHouse\n丽莎\n辛普森\n波伊\n佛兰德斯\n9EvergreenTerrace, 斯普林菲尔德\n波伊\n佛兰德斯\n杆\n佛兰德斯\n9EvergreenTerrace, 斯普林菲尔德\n杆\n佛兰德斯\n阿普\n那霸..\nKwikEMart，斯普林菲尔德\n蒙哥马利\n伯恩斯\n斯普林菲尔德核电站"
  },
  "3-31": {
    "en": "Substring Comparison Examples (2)\nSELECTFName,LName\nFROMSTUDENT\nWHERE BDateLIKE‘__93\nFName\nLName\nBDate\nBart\nSimpson\n1991-10-10\nLisa\nSimpson\n1993-06-14\nFName\nLName\nMilhouse\nVan..\n1991-09-07\nRalph\nWiggum\nLisa\n1993-12-22\nSimpson\nFlanders\n1992-06-28\nRalph\nWiggum\nRod\nFlanders\n1994-02-27\nApu\nNah..\n1968-03-17\nMont..\nBurns\n1898-11-11",
    "zh": "子串比较示例（2）\nSELECTF 名称,L 名称\n来自学生\n哪里 BDateLIKE‘__93\n名称\nL名称\nBD日期\n巴特\n辛普森\n1991-10-10\n丽莎\n辛普森\n1993-06-14\n名称\nL名称\n米尔豪斯\n范..\n1991-09-07\n拉尔夫\n维古姆\n丽莎\n1993年12月22日\n辛普森\n佛兰德斯\n1992年6月28日\n拉尔夫\n维古姆\n杆\n佛兰德斯\n1994-02-27\n阿普\n呐..\n1968年3月17日\n蒙..\n伯恩斯\n1898-11-11"
  },
  "3-32": {
    "en": "Other Operators\nStandard arithmetic operators { +, -, *, / }\ncan be applied to numeric values\nor attributes with numeric domains\n{=, <>, <, >,<=, >=} can be used for comparison\nConcatenate operator\ncan be used to append\none stringvalue to another\n+ and - can be used to increment or decrement\ndata, time, timestamp and interval values\n- An interval value can be specified as a difference between\ntwo date,time,or timestamp values",
    "zh": "其他运营商\n标准算术运算符 { +, -, *, / }\n可以应用于数值\n或具有数字域的属性\n可以使用 {=, <>, <, >,<=, >=} 进行比较\n连接运算符\n可以用来附加\n一个字符串值到另一个字符串值\n+ 和 - 可用于递增或递减\n数据、时间、时间戳和间隔值\n- 间隔值可以指定为之间的差异\n两个日期、时间或时间戳值"
  },
  "3-33": {
    "en": "TheBETWEENOperator\nA comparison operator\n- Alternative for conditions such as 1 ≤x≤5\nDName\nHoD\nNoOfEmps\nPhysics\nHomerSimpson\n22\nComputerScience\nEdna Krabappel\n34\nReligious Studies\nRev. Lovejoy\n12\nHistory\nAbe Simpson\n18\nDName\nHoD\nSELECT DName, HoD\nPhysics\nHomerSimpson\nFROMDEPARTMENT\nHistory\nAbe Simpson\nWHERE NoOfEmpsBETWEEN 15 AND30",
    "zh": "TheBETWEEN 运算符\n比较运算符\n- 1 ≤x≤5 等条件的替代方案\nD 名称\n霍德\n雇员人数\n物理学\n荷马·辛普森\n22\n计算机科学\n埃德娜·克拉巴佩尔\n34\n宗教研究\n洛夫乔伊牧师\n12\n历史\n阿贝·辛普森\n18\nD 名称\n霍德\n选择 DName、HoD\n物理学\n荷马·辛普森\n来自部门\n历史\n阿贝·辛普森\n其中 NoOfEmpsBETWEEN 15 AND30"
  },
  "3-34": {
    "en": "Ordering\n· ORDER BY clause is used for this purpose\n·Default order is ascending\nKeywords AsC and DEsC\nused to explicitly specify the ordering",
    "zh": "订购\n· ORDER BY 子句就是用于此目的\n·默认顺序为升序\n关键字 AsC 和 DEsC\n用于明确指定顺序"
  },
  "3-35": {
    "en": "Ordering Examples (1)\nSELECT DName, FName, LName\nFROMSTUDENT\nWHERE Gender ='M'\nORDER BY DName, LName, FName",
    "zh": "订购示例 (1)\n选择 D 名称、F 名称、L 名称\n来自学生\n其中性别='M'\n按 DName、LName、FName 排序"
  },
  "3-36": {
    "en": "Ordering Examples (2)\nDName\nLName\nFName\nComputer Science\nNahasapeem...\nApu\nComputer Science\nSimpson\nBart\nHistory\nVan Houten\nMilhouse\nHistory\nWiggum\nRalph\nPhysics\nBurns\nMontgomery\nReligiousStudies\nFlanders\nRod\nReligious Studies\nFlanders\nTodd",
    "zh": "订购示例 (2)\nD 名称\nL名称\n名称\n计算机科学\n纳哈萨皮姆...\n阿普\n计算机科学\n辛普森\n巴特\n历史\n范豪顿\n米尔豪斯\n历史\n维古姆\n拉尔夫\n物理学\n伯恩斯\n蒙哥马利\n宗教研究\n佛兰德斯\n杆\n宗教研究\n佛兰德斯\n托德"
  },
  "3-37": {
    "en": "Ordering Examples (2)\nORDERBYDName,LName,FName\nDName\nLName\nFName\nComputer Science\nNahasapeem...\nApu\nComputer Science\nSimpson\nBart\nHistory\nVan Houten\nMilhouse\nHistory\nWiggum\nRalph\nPhysics\nBurns\nMontgomery\nReligious Studies\nFlanders\nRod\nReligious Studies\nFlanders\nppol",
    "zh": "订购示例 (2)\nORDERBYD 名称、L 名称、F 名称\nD 名称\nL名称\n名称\n计算机科学\n纳哈萨皮姆...\n阿普\n计算机科学\n辛普森\n巴特\n历史\n范豪顿\n米尔豪斯\n历史\n维古姆\n拉尔夫\n物理学\n伯恩斯\n蒙哥马利\n宗教研究\n佛兰德斯\n杆\n宗教研究\n佛兰德斯\n普波尔"
  },
  "3-38": {
    "en": "Ordering Examples (2)\nORDER BY DName,LName,FName\nDName\nLName\nFName\nComputerScience\nNahasapeem...\nApu\nComputer Science\nSimpson\nBart\nHistory\nVan Houten\nMilhouse\nHistory\nWiggum\nRalph\nPhysics\nBurns\nMontgomery\nReligious Studies\nFlanders\nRod\nReligious Studies\nFlanders\nTodd",
    "zh": "订购示例 (2)\n按 D 名称、L 名称、F 名称排序\nD 名称\nL名称\n名称\n计算机科学\n纳哈萨皮姆...\n阿普\n计算机科学\n辛普森\n巴特\n历史\n范豪顿\n米尔豪斯\n历史\n维古姆\n拉尔夫\n物理学\n伯恩斯\n蒙哥马利\n宗教研究\n佛兰德斯\n杆\n宗教研究\n佛兰德斯\n托德"
  },
  "3-39": {
    "en": "Ordering Examples (2)\nORDERBYDName,LName,FName\nDName\nLName\nFName\nComputer Science\nNahasapeem...\nApu\nComputer Science\nSimpson\nBart\nHistory\nVan Houten\nMilhouse\nHistory\nWiggum\nRalph\nPhysics\nBurns\nMontgomery\nReligious Studies\nFlanders\nRod\nReligious Studies\nFlanders\nTodd",
    "zh": "订购示例 (2)\nORDERBYD 名称、L 名称、F 名称\nD 名称\nL名称\n名称\n计算机科学\n纳哈萨皮姆...\n阿普\n计算机科学\n辛普森\n巴特\n历史\n范豪顿\n米尔豪斯\n历史\n维古姆\n拉尔夫\n物理学\n伯恩斯\n蒙哥马利\n宗教研究\n佛兰德斯\n杆\n宗教研究\n佛兰德斯\n托德"
  },
  "3-40": {
    "en": "Ordering Examples (3)\nSELECT DName, FName, LName\nFROMSTUDENT\nWHERE Gender =‘M'\nORDER BY DName DESC, LName ASC, FName DESC",
    "zh": "订购示例 (3)\n选择 D 名称、F 名称、L 名称\n来自学生\n其中性别 =‘M’\n按 DName DESC、LName ASC、FName DESC 排序"
  },
  "3-41": {
    "en": "Ordering Examples (4)\nORDER BY DName DESC, LName ASC, FName DESC\nDName\nLName\nFName\nReligious Studies\nFlanders\nTodd\nReligious Studies\nFlanders\nRod\nPhysics\nBurns\nMontgomery\nHistory\nVan Houten\nMilhouse\nHistory\nWiggum\nRalph\nComputerScience\nNahasapeemapetilon\nApu\nComputer Science\nSimpson\nBart",
    "zh": "订购示例 (4)\n按 DName DESC、LName ASC、FName DESC 排序\nD 名称\nL名称\n名称\n宗教研究\n佛兰德斯\n托德\n宗教研究\n佛兰德斯\n杆\n物理学\n伯恩斯\n蒙哥马利\n历史\n范豪顿\n米尔豪斯\n历史\n维古姆\n拉尔夫\n计算机科学\n纳哈萨皮马蒂隆\n阿普\n计算机科学\n辛普森\n巴特"
  },
  "3-42": {
    "en": "Ordering Examples (4)\nORDER BY DName DESC, LName ASC, FName DESC\nDName\nLName\nFName\nReligious Studies\nFlanders\nTodd\nReligious Studies\nFlanders\nRod\nPhysics\nBurns\nMontgomery\nHistory\nVan Houten\nMilhouse\nHistory\nWiggum\nRalph\nComputer Science\nNahasapeemapetilon\nApu\nComputer Science\nSimpson\nBart",
    "zh": "订购示例 (4)\n按 DName DESC、LName ASC、FName DESC 排序\nD 名称\nL名称\n名称\n宗教研究\n佛兰德斯\n托德\n宗教研究\n佛兰德斯\n杆\n物理学\n伯恩斯\n蒙哥马利\n历史\n范豪顿\n米尔豪斯\n历史\n维古姆\n拉尔夫\n计算机科学\n纳哈萨皮马蒂隆\n阿普\n计算机科学\n辛普森\n巴特"
  },
  "3-43": {
    "en": "Ordering Examples (4)\nORDER BY DName DESC, LName ASC, FName DESC\nDName\nLName\nFName\nReligious Studies\nFlanders\nTodd\nReligious Studies\nFlanders\nRod\nPhysics\nBurns\nMontgomery\nHistory\nVan Houten\nMilhouse\nHistory\nWiggum\nRalph\nComputerScience\nNahasapeemapetilon\nApu\nComputer Science\nSimpson\nBart",
    "zh": "订购示例 (4)\n按 DName DESC、LName ASC、FName DESC 排序\nD 名称\nL名称\n名称\n宗教研究\n佛兰德斯\n托德\n宗教研究\n佛兰德斯\n杆\n物理学\n伯恩斯\n蒙哥马利\n历史\n范豪顿\n米尔豪斯\n历史\n维古姆\n拉尔夫\n计算机科学\n纳哈萨皮马蒂隆\n阿普\n计算机科学\n辛普森\n巴特"
  },
  "3-44": {
    "en": "Ordering Examples (4)\nORDER BY DName DESC, LName ASC, FName DESC\nDName\nLName\nFName\nReligious Studies\nFlanders\nTodd\nReligious Studies\nFlanders\nRod\nPhysics\nBurns\nMontgomery\nHistory\nVan Houten\nMilhouse\nHistory\nWiggum\nRalph\nComputerScience\nNahasapeemapetilon\nApu\nComputerScience\nSimpson\nBart",
    "zh": "订购示例 (4)\n按 DName DESC、LName ASC、FName DESC 排序\nD 名称\nL名称\n名称\n宗教研究\n佛兰德斯\n托德\n宗教研究\n佛兰德斯\n杆\n物理学\n伯恩斯\n蒙哥马利\n历史\n范豪顿\n米尔豪斯\n历史\n维古姆\n拉尔夫\n计算机科学\n纳哈萨皮马蒂隆\n阿普\n计算机科学\n辛普森\n巴特"
  },
  "3-45": {
    "en": "Renaming\nAs keyword used to rename\nboth attributes and relations\nNote that nested queries are possible in SQL\n- As keyword used to rename intermediate\nrelations when using nested queries",
    "zh": "重命名\n作为用于重命名的关键字\n属性和关系\n请注意，SQL 中可以进行嵌套查询\n- 作为用于重命名中间体的关键字\n使用嵌套查询时的关系"
  },
  "3-46": {
    "en": "Renaming Examples\nUtilising renaming in our natural join example earlier:\nSELECT S.FName, S.LName, D.HoD\nFROMSTUDENTASS,DEPARTMENTASD\nWHERE S.Gender ='F' AND S.DName = D.DName\nSELECT S.FName AS FirstName, S.LName AS LastName, D.HoD\nFROMSTUDENTASS,DEPARTMENTASD\nWHERES.Gender='F'ANDS.DName=D.DName\nSo, basically,\nwe don't have to type “DEPARTMENT\" and \"STUDENT\" everywhere,\nwe can just use “\"D\" and “s\"",
    "zh": "重命名示例\n在之前的自然连接示例中使用重命名：\n选择 S.FName、S.LName、D.HoD\n来自学生代表，部门 ASD\n其中 S.Gender ='F' AND S.DName = D.DName\nSELECT S.FName AS 名字、S.LName AS 姓氏、D.HoD\n来自学生代表，部门 ASD\nWHERES.Gender='F'ANDS.DName=D.DName\n所以，基本上，\n我们不必到处输入“DEPARTMENT”和“STUDENT”，\n我们可以只使用“D”和“s”"
  },
  "3-47": {
    "en": "DISTINCT\n· SQL does not treat tables as sets!\nTables are treated as multi-sets or bags of tuples\nDuplicate tuples can appear more than once in a table\nand in result of query\nDuplicate tuples are not automatically eliminated\n·It is expensive\nUser may want to see duplicate tuples in result\nAggregate functions need duplicate tuples\n(in most cases) to perform correct calculations\nDISTINCT keyword is used in SELECT clause to\neliminate duplicate tuples",
    "zh": "独特\n· SQL 不将表视为集合！\n表被视为多集或元组袋\n重复的元组可以在表中出现多次\n并在查询结果中\n重复的元组不会自动消除\n·价格昂贵\n用户可能希望在结果中看到重复的元组\n聚合函数需要重复的元组\n（在大多数情况下）执行正确的计算\nDISTINCT 关键字在 SELECT 子句中使用\n消除重复的元组"
  },
  "3-48": {
    "en": "DISTINCT Examples (1)\nGender\nDName\nM\nComputer Science\nF\nPhysics\nM\nHistory\nSELECT Gender, DName\nM\nHistory\nFROMSTUDENT\nM\nReligious Studies\nM\nReligious Studies\nM\nComputer Science\nM\nPhysics",
    "zh": "独特的例子 (1)\n性别\nD 名称\n中号\n计算机科学\nF\n物理学\n中号\n历史\n选择性别、DName\n中号\n历史\n来自学生\n中号\n宗教研究\n中号\n宗教研究\n中号\n计算机科学\n中号\n物理学"
  },
  "3-49": {
    "en": "DISTINCT Examples (2)\nSELECT DISTINCT Gender, DName\nFROMSTUDENT\nGender\nDName\nM\nComputer Science\n\"DISTINCT\"\nF\nPhysics\ngets rid of duplicates\nand behaves more like\nM\nHistory\nRelationalModel\nM\nReligious Studies\nM\nPhysics",
    "zh": "独特的例子 (2)\n选择不同的性别、DName\n来自学生\n性别\nD 名称\n中号\n计算机科学\n“独特”\nF\n物理学\n摆脱重复项\n并且表现得更像\n中号\n历史\n关系模型\n中号\n宗教研究\n中号\n物理学"
  },
  "3-50": {
    "en": "Aggregate Functions\nBuilt-in functions:\nCOUNT\nSUM\nMAX\nMIN\nAVG\nroughly equivalent to SUM(attr)/ cOUNT(attr)\nAVGlikelymoreaccurate:bewareintegerdivision\nCan be used in SELECT clause,\ne.g. find average price of something...\nSELECT SUM(Price)/ COUNT(Price)\nFROM ...",
    "zh": "聚合函数\n内置函数：\n计数\n总和\n最大\n最小\n平均电压\n大致相当于 SUM(attr)/ count(attr)\nAVG 可能更准确：小心整数除法\n可以在 SELECT 子句中使用，\n例如找出某物的平均价格...\n选择总和（价格）/计数（价格）\n从..."
  },
  "3-51": {
    "en": "Aggregate Functions Examples\nSELECT SUM(NoOfEmps), MAX(NoOfEmps),\nMIN(NoOfEmps), AVG(NoOfEmps)\nFROM DEPARTMENT\nSUM(NoOfEmps)\nMAX(NoOfEmps)\nMIN(NoOfEmps)\nAVG(NoOfEmps)\n86\n34\n12\n21.5\nSELECT COUNT(*)\nCOUNT(*)\nFROMSTUDENT\n8",
    "zh": "聚合函数示例\n选择 SUM(NoOfEmps), MAX(NoOfEmps),\nMIN(NoOfEmps), AVG(NoOfEmps)\n来自部门\nSUM(员工数)\n最大（员工数）\n最小值（员工数）\n平均（NoOfEmps）\n86\n34\n12\n21.5\n选择计数(*)\n计数(*)\n来自学生\n8"
  },
  "3-52": {
    "en": "Grouping\nGROUP BY clause used to group tuples in a relation\nby value of some attributes so we can apply an\naggregate function independently to each group\n- For example, average salaries of employees by department\nGrouping attributes specified in GROUP BY clause\nshould also appear in SELECT clause\n- Values resulting from applying each function\nto group of tuples will then appear along side\nvalues of grouping attributes",
    "zh": "分组\nGROUP BY 子句用于对关系中的元组进行分组\n通过某些属性的值，我们可以应用\n聚合函数独立于每个组\n- 例如，按部门划分的员工平均工资\nGROUP BY 子句中指定的分组属性\n也应该出现在 SELECT 子句中\n- 应用每个函数产生的值\n然后元组组将出现在旁边\n分组属性的值"
  },
  "3-53": {
    "en": "Grouping example:\nCount Registrations by Department\nSELECT DName, COUNT(RegNum)\nFROMSTUDENT\nGROUP BY DName\nDName\nCOUNT(RegNum)\nPhysics\n2\nComputer Science\n2\nReligious Studies\n2\nHistory\n2",
    "zh": "分组示例：\n按部门统计注册人数\n选择 DName, COUNT(RegNum)\n来自学生\n按 DName 分组\nD 名称\n计数（RegNum）\n物理学\n2\n计算机科学\n2\n宗教研究\n2\n历史\n2"
  },
  "3-54": {
    "en": "Database Modification using SQL\n· Three commands available to modify database\n-INSERT\n-DELETE\n-UPDATE\nWe will discuss these briefly next with the\nhelp of some examples",
    "zh": "使用SQL修改数据库\n· 可用于修改数据库的三个命令\n-插入\n-删除\n-更新\n接下来我们将与\n一些例子的帮助"
  },
  "3-55": {
    "en": "INSERT (\n(1)\nIn its simplest form,\nused to add a single tuple to a relation\nINSERTINTOSTUDENT\nVALUES ('Waylon', 'Smithers', 9998, ‘1971-03-24',\n'Burns Office, Springfield', ‘M', ‘Physics')\nFName\nLName\nRegNum\nBDate\nAddress\nGender\nDName\nNuclearPower\nMontgo...\nBurns\n8888\n1898-11-11\nM\nPhysics\nPlant,Springfield\nBurns Office,\nWaylon\nSmithers\n9998\n1971-03-24\nM\nPhysics\nSpringfield",
    "zh": "插入（\n(1)\n以最简单的形式，\n用于将单个元组添加到关系中\n插入学生\n值（'韦伦'，'史密瑟斯'，9998，'1971-03-24'，\n“伯恩斯办公室，斯普林菲尔德”，“M”，“物理”）\n名称\nL名称\n注册号\nBD日期\n地址\n性别\nD 名称\n核电\n蒙哥...\n伯恩斯\n8888\n1898-11-11\n中号\n物理学\n斯普林菲尔德工厂\n伯恩斯办公室，\n韦伦\n史密瑟斯\n9998\n1971年3月24日\n中号\n物理学\n斯普林菲尔德"
  },
  "3-56": {
    "en": "INSERT (2)\nDepending on database design,\nunspecified attributes will take null or default values\nINSERT INTO STUDENT (FName, RegNum, Gender, DName)\nVALUES ('Willie', 9999, ‘M', ‘Computer Science')\nFName\nLName\nRegNum\nBDate\nAddress\nGender\nDName\nNuclearPower\nMontgo...\nBurns\n8888\n1898-11-11\nM\nPhysics\nPlant,Springfield\nBurns' Office,\nWaylon\nSmithers\n9998\n1971-03-24\nM\nPhysics\nSpringfield\nComputer\nWillie\nNULL\n9999\nNULL\nNULL\nM\nScience",
    "zh": "插入 (2)\n根据数据库设计，\n未指定的属性将采用 null 或默认值\n插入学生（FName、RegNum、性别、DName）\n值（“威利”、9999、“M”、“计算机科学”）\n名称\nL名称\n注册号\nBD日期\n地址\n性别\nD 名称\n核电\n蒙哥...\n伯恩斯\n8888\n1898-11-11\n中号\n物理学\n斯普林菲尔德工厂\n伯恩斯办公室，\n韦伦\n史密瑟斯\n9998\n1971年3月24日\n中号\n物理学\n斯普林菲尔德\n电脑\n威利\n空值\n9999\n空值\n空值\n中号\n科学"
  },
  "3-57": {
    "en": "DELETE\nUsed to remove tuples from a relation\n- Removal based on WHERE clause similar to SQL queries\nDeleting single\nDELETEFROMSTUDENT\nSTUDENTtuple\nWHERE RegNum = 9999\nwhereconditionholds\nDeleting all\nmale Physics students\nDELETEFROMSTUDENT\nWHERE Gender = 'M' AND DName = 'Physics'\nDeletingall students!\nDELETEFROMSTUDENT\nBe careful!",
    "zh": "删除\n用于从关系中删除元组\n- 基于WHERE子句的删除类似于SQL查询\n删除单曲\n从学生中删除\nSTUDENT元组\n其中 RegNum = 9999\n条件成立的地方\n全部删除\n男物理系学生\n从学生中删除\nWHERE Gender = 'M' AND DName = 'Physics'\n删除所有学生！\n从学生中删除\n小心！"
  },
  "3-58": {
    "en": "UPDATE\nUsed to modify values of one or more tuples\n-BasedonWHEREclauseasinDELETE\nFName\nLName\nRegNum\nDName\nppol\nFlanders\n5555\nReligious Studies\nUPDATESTUDENT\nSET DName =‘History'\nWHERERegNum=5555\nFName\nLName\nRe\nm\nDName\nppol\nFlanders\n5555\nHistory",
    "zh": "更新\n用于修改一个或多个元组的值\n-基于 DELETE 中的 WHERE 子句\n名称\nL名称\n注册号\nD 名称\n普波尔\n佛兰德斯\n5555\n宗教研究\n更新学生\nSET DName =‘历史记录’\nWHERERegNum=5555\n名称\nL名称\n重新\n米\nD 名称\n普波尔\n佛兰德斯\n5555\n历史"
  },
  "3-59": {
    "en": "1.7GB and a Java RegEx later..\nSOME SAMPLE QUERIES...",
    "zh": "1.7GB 和 Java RegEx 之后..\n一些示例查询..."
  },
  "3-60": {
    "en": "How Many Entries in the\nInternet Movie Database?\nsqlite>\n.open imdb.db\nsqlite>\nselect count (*) from roles;\n23486899\nsqlite>",
    "zh": "有多少条目\n互联网电影数据库？\nsqlite>\n.打开imdb.db\nsqlite>\n从角色中选择计数 (*)；\n23486899\nsqlite>"
  },
  "3-61": {
    "en": "How Many Actors in the IMDB?\nsqlite> select count(*), gender\nfrom roles (\ngroup by gender;\n87762841F\n14710615|M\nsqlite>\nHmmm... not sure on that..\nBEWARE!...whatwe counting?",
    "zh": "IMDB 有多少演员？\nsqlite> 选择计数(*)、性别\n从角色（\n按性别分组；\n87762841F\n14710615|男\nsqlite>\n嗯...不确定这一点..\n当心！...我们在数什么？"
  },
  "3-62": {
    "en": "How Many Actors in the IMDB?\nGender only makes sense per actor\n- And, let's have some column headings\nsqlite>\n.headers on\nsqlite> select count(DISTINCT\nactor), gender\nfrom roles\ngroup by gender;\ncOunt(DISTINCT\nactOr）IGENDER\n11402891F\n2091984|M\nsqlite>",
    "zh": "IMDB 有多少演员？\n性别只对演员有意义\n- 而且，我们有一些列标题\nsqlite>\n.headers 打开\nsqlite> 选择计数（不同\n演员），性别\n从角色\n按性别分组；\n计数（不同\n演员）IGENDER\n11402891F\n2091984|米\nsqlite>"
  },
  "3-63": {
    "en": "SQLite: Better Output\nsqlite>.modecolumns\nSqlite>\n.width10[，10..]\nsqlite>.headers on\n-vewidthsrightjustifyoutputvalues",
    "zh": "SQLite：更好的输出\nsqlite>.modecolumns\nsqlite>\n.宽度10[，10..]\nsqlite>.headers 上\n-vewidthsrightjustify 输出值"
  },
  "3-64": {
    "en": "How Many Actors in the IMDB?\nTidy that up...\nselect count(DISTINCT actor)\nas NUMBER, gender\nfrom roles group by gender;\nNUMBERIGENDER\n11402891F\n20919841M",
    "zh": "IMDB 有多少演员？\n整理一下...\n选择计数（不同演员）\n作为 NUMBER、性别\n按性别划分的角色；\n数字性别\n11402891F\n20919841M"
  },
  "3-65": {
    "en": "Checking Performance\nsqlite> .timer on\nsqlite> select\n: episode from roles\nwhere actor = 'Laurie, Hugh'\nand role = 'Bertie Wooster'\nlimit 6;\nArrested in a Night Club (or, the Delayed Arriva\nAunt Dahlia, Cornelia and Madeline (or, Comrade\nBertie Ensures Bicky Can Continue to Live in Man\nBertie Is in Love (or, Golf Tournament)\n(#1.2)\nBertie Takes Gussie's Place at Deverill Hall (or\nChuffy (or, Jeeves in the Country)\n(#2.4)\nRun Time: real 5.204 user 3.171875 sys 2.031250\nsqlite>",
    "zh": "检查性能\nsqlite> .timer 开启\nsqlite> 选择\n: 角色情节\n其中 actor = 'Laurie, Hugh'\n和角色=“伯蒂·伍斯特”\n限制 6；\n在夜总会被捕（或延迟抵达）\n达莉亚阿姨、科妮莉亚和玛德琳（或者，同志\n伯蒂确保比基可以继续在人类体内生活\n伯蒂恋爱了（或高尔夫锦标赛）\n(#1.2)\n伯蒂在德弗里尔大厅取代了格西的位置（或\nChuffy（或乡村吉夫斯）\n(#2.4)\n运行时间：真实5.204用户3.171875系统2.031250\nsqlite>"
  },
  "3-66": {
    "en": "Who Starred in The Blues Brothers\nsqlite> select billing, actor from roles\nwhere title = 'The Blues Brothers'\norder by billing limit 10;\n1lBelushi,\nJohn\n2lAykroyd, Dan\n3|Brown, James\n(I)\n4lCalloway, Cab\n5lCharles, Ray\n(I)\n6lFranklin, Aretha\n7lCropper, Steve\n8|Dunn, Donald\n9|Dunne, Murphy\n10|Hall,\nWillie\n(I)\nsqlite>",
    "zh": "布鲁斯兄弟是谁主演的\nsqlite> 从角色中选择计费、演员\n其中 title = '布鲁斯兄弟'\n按计费限额 10 订购；\n1l贝鲁什，\n约翰\n2l艾克罗伊德，丹\n3|詹姆斯·布朗\n（一）\n4l卡洛韦，驾驶室\n5l 查尔斯·雷\n（一）\n6l 艾瑞莎·富兰克林\n7l史蒂夫·克罗珀\n8|唐纳德·邓恩\n9|墨菲·邓恩\n10|大厅，\n威利\n（一）\nsqlite>"
  },
  "3-67": {
    "en": "Series with the Most Episodes...\nselect count(DISTINCT\nepisode)\nas n, title\nfrom roles\ngroup by title\norder by\nn\ndesc limit 10;\n758ll\"The New Price Is Right\"\n7207l\"Coronation Street\"\n6960|\"Jeopardy!\"\n6462|\"Neighbours\"\n6170l\"wheel of Fortune\"\n5782l\"Days of Our Lives\"\n5365l\"The Bold and the Beautiful\"\n5317|\"Countdown\"\n5294l\"Home and Away\"\n4999|\"Telediario\"",
    "zh": "剧集数最多的系列...\n选择计数（不同\n剧集）\n作为 n，标题\n从角色\n按标题分组\n订购依据\nn\n降序限制 10；\n758ll《新价格合适》\n7207l“加冕街”\n6960|“危险！”\n6462|“邻居”\n6170l“命运之轮”\n5782l《我们的日子》\n5365l《大胆而美丽》\n5317|“倒计时”\n5294l《家与客》\n4999|“电视广播”"
  },
  "3-68": {
    "en": "Projecting Out a New Table\nsqlite>\ncreate table films\nfid\nINTEGER PRIMARY KEY,\nTITLE\nVARCHAR(50) ,\nEPISODE\nVARCHAR(50) ,\nDATE\nVARCHAR (10)\n）;\nsqlite> insert into films\n(title, episode, date)\nselect distinct title, episode, date\nfrom roles;\nsqlite>\nNoteweallowDBMStogenerateincrementingprimarykey",
    "zh": "投影出一个新表\nsqlite>\n创建表膜\nFIID\n整数主键，\n标题\nVARCHAR(50) ,\n剧集\nVARCHAR(50) ,\n日期\nVARCHAR (10)\n）；\nsqlite> 插入影片\n（标题、剧集、日期）\n选择不同的标题、剧集、日期\n来自角色；\nsqlite>\n注意我们允许DBMS生成递增主键"
  },
  "3-69": {
    "en": "Another Example\nsqlite>\ncreate table actor\naid\nINTEGER PRIMARY KEY,\nACTOR\nVARCHAR(30) ,\nGENDER\nCHAR (1)\nsqlite>\ninsert into actor\n(actor, gender)\nselect distinct actor, gender\nfrom roles;\nsqlite>",
    "zh": "另一个例子\nsqlite>\n创建表演员\n援助\n整数主键，\n演员\nVARCHAR(30) ,\n性别\n字符 (1)\nsqlite>\n插入演员\n（演员、性别）\n选择不同的演员、性别\n来自角色；\nsqlite>"
  },
  "4-1": {
    "en": "Why Databases?",
    "zh": "为什么选择数据库？"
  },
  "4-2": {
    "en": "Statement\n· Most of the course materials (including this\nslide) are derived from the module\nSCC.201 given at Lancaster University by\nProf. John Mariani and Prof. Andrew Scott.\n· Great thanks to Prof. John Mariani and\nProf. Andrew Scott for their contributions\nto this module.",
    "zh": "声明\n· 大部分课程材料（包括这个\n幻灯片）源自模块\nSCC.201 在兰卡斯特大学由\n约翰·马里亚尼教授和安德鲁·斯科特教授。\n· 非常感谢 John Mariani 教授和\nAndrew Scott 教授的贡献\n到这个模块。"
  },
  "4-3": {
    "en": "Enter...\nTHE EMPLOYEE RECORD SYSTEM\n..becauseeveryDatabase coursemust have one",
    "zh": "输入...\n员工记录系统\n..因为每门数据库课程都必须有一个"
  },
  "4-4": {
    "en": "Simple Employee Record System\nName\nAge\nGender\nSmith\n32\nM\nAssumed layout\nEmployee {\nS\nM\nD\nchar\nName[10];\nint\n32\nAge;\n0\n0\nchar\nGender;\nM\nYes,Agecould be a onebyte unsigned integer\nrather than a 32 bit int (one machine word)",
    "zh": "简单的员工记录系统\n名称\n年龄\n性别\n史密斯\n32\n中号\n假设布局\n员工{\nS\n中号\nD\n字符\n姓名[10]；\n整数\n32\n年龄；\n0\n0\n字符\n性别；\n中号\n是的，Age可能是一个单字节无符号整数\n而不是 32 位 int（一个机器字）"
  },
  "4-5": {
    "en": "Simple Employee Record System\nName\nAge\nGender\nSmith\n32\nM\nAssumedlayout\nEmployee{\nS\nM\nH\nchar\nName[10];\nint\n32\nAge;\n0\n0\n0\nchar\nGender;\nM\nReal systems may require the 32 bit integer Age\nwordaligning-startamultipleof4bytes\n(the size of a machine word) into memory.\nLinear file/ memory\nS\nM\nH\n32\n0\n0\n0\nM",
    "zh": "简单的员工记录系统\n名称\n年龄\n性别\n史密斯\n32\n中号\n假设布局\n员工{\nS\n中号\nH\n字符\n姓名[10]；\n整数\n32\n年龄；\n0\n0\n0\n字符\n性别；\n中号\n真实系统可能需要 32 位整数 Age\n字对齐-startamultipleof4bytes\n（机器字的大小）存入内存。\n线性文件/内存\nS\n中号\nH\n32\n0\n0\n0\n中号"
  },
  "4-6": {
    "en": "Simple Employee Record System\nName\nAge\nGender\nSmith\n32\nM\nTanenbaum\n57\nM\nEmployee\nS\nM\nT\nH\nD\nD\nchar\nName[10];\n32\nint\nAge;\n0\n0\nchar\nGender;\nM\nT\nA\nN\nE\nN\nB\nA\nU\nM\nD\n57\n0\n0\n0\nM\nS\nM\nT\nH\n32\n0\n0\n0\nM\nT\nA\nN\nSinglerecord(15bytes)",
    "zh": "简单的员工记录系统\n名称\n年龄\n性别\n史密斯\n32\n中号\n塔南鲍姆\n57\n中号\n员工\nS\n中号\n时间\nH\nD\nD\n字符\n姓名[10]；\n32\n整数\n年龄；\n0\n0\n字符\n性别；\n中号\n时间\n一个\n氮\n乙\n氮\n乙\n一个\nU\n中号\nD\n57\n0\n0\n0\n中号\nS\n中号\n时间\nH\n32\n0\n0\n0\n中号\n时间\n一个\n氮\n单条记录(15字节)"
  },
  "4-7": {
    "en": "Simple Employee Record System\nWehave a Relational file\n-Number of records\n- Each record has a defined set of related attributes\nEmployee\nName\nAge\nC\n0\nD\nD\n79\n0\n0\n0\nM\n0\nN\nE\nS\nD\n24\n0\n0\n0\nF\nS\nM\n1\nT\nH\n32\n0\n0\n0\nM\nT\nA\nN\nE\nN\nB\nA\nU\nM\n57\n0\n0\n0\nM\nSinglerecord(15bytes)",
    "zh": "简单的员工记录系统\n我们有一个关系文件\n- 记录数\n- 每条记录都有一组已定义的相关属性\n员工\n名称\n年龄\nC\n0\nD\nD\n79\n0\n0\n0\n中号\n0\n氮\n乙\nS\nD\n24\n0\n0\n0\nF\nS\n中号\n1\n时间\nH\n32\n0\n0\n0\n中号\n时间\n一个\n氮\n乙\n氮\n乙\n一个\nU\n中号\n57\n0\n0\n0\n中号\n单条记录(15字节)"
  },
  "4-8": {
    "en": "Using the Relational File\n· What would happen if someone comes with:\n1. A name having more than 10 characters?\n· We'll worry about this one later!\n2. An idea for a data processing task...\n(e\nUsing the data as it stands?\nb\nNeeding additional employee data\nnot currently stored?",
    "zh": "使用关系文件\n· 如果有人携带以下物品，会发生什么情况：\n1. 名字超过10个字符？\n· 这个问题我们以后再担心吧！\n2. 数据处理任务的想法...\n（e\n使用现有数据？\n乙\n需要额外的员工数据\n当前未存储？"
  },
  "4-9": {
    "en": "Using the Relational File,problem 2a:\n... A DATA PROCESSING TASK USING\nTHE DATAASIT STANDS",
    "zh": "使用关系文件，问题 2a：\n...数据处理任务使用\nDATAASIT 的立场"
  },
  "4-10": {
    "en": "Accessing the Relational File\nProgrammer must\n- Understand format of employee file, and...\n- Either\na)\nObtain file access routines from exiting program\n- Understand what code does\n- Include code in new design\nb)\nWrite ownroutinesthatcorrectlyhandlefileaccess",
    "zh": "访问关系文件\n程序员必须\n- 了解员工档案的格式，以及...\n- 要么\n一）\n从退出程序获取文件访问例程\n- 了解代码的作用\n- 在新设计中包含代码\nb)\n编写自己的正确处理文件访问的例程"
  },
  "4-11": {
    "en": "Accessing the Relational File\nRemember each record is of known length, so\n- We can easily calculate the position of each\nemployee's record in the file\nPayroll Number:n\nPayrollNumber:n+1\nM\n32\nM\nA\nN\nSinglerecord(15bytes)",
    "zh": "访问关系文件\n请记住，每条记录的长度都是已知的，因此\n- 我们可以轻松计算出每个的位置\n员工在档案中的记录\n工资单编号：n\n工资数量：n+1\n中号\n32\n中号\n一个\n氮\n单条记录(15字节)"
  },
  "4-12": {
    "en": "Accessing the Relational File\nUsing existing code\nWriting new code\nsizeOf(Employee)\n→15Bytes\nconst int REcoRD_SIZE = sizeOf ( Employee\nDBfile.moveto （ payrollNumber * RECORD_SIZE ）;\nreturn\n(Employee) DBfile.readBytes （ RECORD_SIZE );\nPseudocode,converttoyourpreferredlanguage",
    "zh": "访问关系文件\n使用现有代码\n编写新代码\n大小（员工）\n→15字节\nconst int REcoRD_SIZE = sizeOf ( 员工\nDBfile.moveto （工资编号 * RECORD_SIZE ）;\n返回\n（员工）DBfile.readBytes（RECORD_SIZE）；\n伪代码，转换为您首选的语言"
  },
  "4-13": {
    "en": "Accessing the Relational File\n· The more application(s) that are required, the\nmore times this will be done\nMore than likely, file access routines will\n(eventually) be abstracted out\nUnfortunately, by this time multiple versions\nwill likely exist in/ for each application",
    "zh": "访问关系文件\n· 需要的申请越多，\n将会进行更多次\n文件访问例程很可能会\n（最终）被抽象出来\n不幸的是，此时已经有多个版本了\n可能会存在于每个应用程序中/对于每个应用程序"
  },
  "4-14": {
    "en": "Using the Relational File, problem 2b:\n... A DATA PROCESSING TASK NEEDING\nADDITIONAL EMPLOYEE DATA NOT\nCURRENTLY STORED",
    "zh": "使用关系文件，问题 2b：\n...需要的数据处理任务\n额外的员工数据不\n当前存储"
  },
  "4-15": {
    "en": "Adding Employee Marital Status\n· Alter main file to include new information\n- This means the format of the file - as known to\nevery other application - will change\n- All existing applications will now fail!",
    "zh": "添加员工婚姻状况\n· 更改主文件以包含新信息\n- 这意味着文件的格式 - 众所周知\n所有其他应用程序 - 都会改变\n- 所有现有的应用程序现在都将失败！"
  },
  "4-16": {
    "en": "Adding Employee Marital Status\nEmployee\nName\nAge\nG\nS\nC\n0\nD\nD\n79\n0\n0\n0\nM\nM\nJ\n0\nN\nE\nS\n24\n0\n0\n0\nF\nS\nS\nM\n一\nT\nH\n32\n0\n0\n0\nM\nS\nT\nA\nN\nE\nN\nB\nA\nU\nM\n57\n0\n0\n0\nM\nD\nSinglerecord(16bytes)",
    "zh": "添加员工婚姻状况\n员工\n名称\n年龄\nG\nS\nC\n0\nD\nD\n79\n0\n0\n0\n中号\n中号\nJ\n0\n氮\n乙\nS\n24\n0\n0\n0\nF\nS\nS\n中号\n一\n时间\nH\n32\n0\n0\n0\n中号\nS\n时间\n一个\n氮\n乙\n氮\n乙\n一个\nU\n中号\n57\n0\n0\n0\n中号\nD\n单条记录(16字节)"
  },
  "4-17": {
    "en": "Adding Employee Marital Status\nEmployee\nName\nAge\nG\nS\nC\n0\nD\nD\n79\n0\n0\n0\nM\nM\nJ\n0\nN\nE\nS\n24\n0\n0\n0\nF\nS\nS\nM\n一\nT\nH\n32\n0\n0\n0\nM\nS\nT\nA\nN\nE\nN\nB\nA\nU\nM\n57\n0\n0\n0\nM\nD\nSinglerecord(16bytes)\nEmployee\n(asreadbyoldcode)\nName\nAge\nG\nC\n0\nD\nD\n79\n0\n0\n0\nM\nM\nJ\n0\nN\nE\nS\n24\n0\n0\n0\nF\nS\nS\nM\nT\nH\n32\n0\n0\n0\nM\nS\nT\nA\nN\nE\nN\nB\nA\nU\nM\n57\n0\nSinglerecord(expect15bytes)",
    "zh": "添加员工婚姻状况\n员工\n名称\n年龄\nG\nS\nC\n0\nD\nD\n79\n0\n0\n0\n中号\n中号\nJ\n0\n氮\n乙\nS\n24\n0\n0\n0\nF\nS\nS\n中号\n一\n时间\nH\n32\n0\n0\n0\n中号\nS\n时间\n一个\n氮\n乙\n氮\n乙\n一个\nU\n中号\n57\n0\n0\n0\n中号\nD\n单条记录(16字节)\n员工\n（如旧代码所示）\n名称\n年龄\nG\nC\n0\nD\nD\n79\n0\n0\n0\n中号\n中号\nJ\n0\n氮\n乙\nS\n24\n0\n0\n0\nF\nS\nS\n中号\n时间\nH\n32\n0\n0\n0\n中号\nS\n时间\n一个\n氮\n乙\n氮\n乙\n一个\nU\n中号\n57\n0\n单条记录(预计15字节)"
  },
  "4-18": {
    "en": "Adding Employee Marital Status\nEmployee\nName\nAge\nG\nS\n79\nD\n0\n0\n0\nM\nM\n24\n0\n0\n0\nF\nS\nName:\nMJONES\nD\n32\n0\n0\n0\nAge:\n6,144 years (24 *256)\nM\nS\nGender: 0 (Not defined)\nM\n57\n0\n0\n0\nM\nD\nName:\nFSSMITH\nAge:\n2,097,152 years (32 * 256 * 256)\nGender: 0 (Not defined)\nName\nAge\nG\n0\nD\n79\n0\n0\n0\nD\nM\nM\nJ\n0\nN\nE\nS\n24\n0\n0\n0\nF\nS\nS\nM\n一\nT\nH\n32\n0\n0\n0\nM\nS\nT\nA\nN\nE\nN\nB\nA\nU\nM\n57\n0\nSinglerecord(expect15bytes)",
    "zh": "添加员工婚姻状况\n员工\n名称\n年龄\nG\nS\n79\nD\n0\n0\n0\n中号\n中号\n24\n0\n0\n0\nF\nS\n姓名：\n米琼斯\nD\n32\n0\n0\n0\n年龄：\n6,144年（24*256）\n中号\nS\n性别：0（未定义）\n中号\n57\n0\n0\n0\n中号\nD\n姓名：\nFSS史密斯\n年龄：\n2,097,152 年（32 * 256 * 256）\n性别：0（未定义）\n名称\n年龄\nG\n0\nD\n79\n0\n0\n0\nD\n中号\n中号\nJ\n0\n氮\n乙\nS\n24\n0\n0\n0\nF\nS\nS\n中号\n一\n时间\nH\n32\n0\n0\n0\n中号\nS\n时间\n一个\n氮\n乙\n氮\n乙\n一个\nU\n中号\n57\n0\n单条记录(预计15字节)"
  },
  "4-19": {
    "en": "Thatdidn'tworktoowell..\nAN ALTERNATIVE APPROACH",
    "zh": "那效果不太好..\n另一种方法"
  },
  "4-20": {
    "en": "Adding Marital Status\nAn alternative approach would be to create a\nnew file for the new data\n- Marital Status, Number of Dependent Children\nEmployee\nStatus\nName\nAge\nG\nS\nD\nC\n0\nD\nD\n79\n0\n0\n0\nM\nM\n2\nJ\n0\nN\nE\nS\n24\n0\n0\n0\nF\nS\n1\nS\nM\n1\nT\nH\nP\n32\n0\n0\n0\nM\nS\n0\nT\nA\nN\nE\nN\nB\nA\nU\nM\n57\n0\n0\n0\nM\nD\n1",
    "zh": "添加婚姻状况\n另一种方法是创建一个\n新数据的新文件\n- 婚姻状况、受抚养子女人数\n员工\n状态\n名称\n年龄\nG\nS\nD\nC\n0\nD\nD\n79\n0\n0\n0\n中号\n中号\n2\nJ\n0\n氮\n乙\nS\n24\n0\n0\n0\nF\nS\n1\nS\n中号\n1\n时间\nH\n磷\n32\n0\n0\n0\n中号\nS\n0\n时间\n一个\n氮\n乙\n氮\n乙\n一个\nU\n中号\n57\n0\n0\n0\n中号\nD\n1"
  },
  "4-21": {
    "en": "Problem with Multiple Files\n·Two files to maintain\nPerformance penalty accessing multiple files\nOld code has no knowledge of new file\n- Not a problem for reading/ simple updates\n- Danger of data duplication\nDifferent programmers may independently create their\nown‘marital status' file\n- Adding/ deleting records is a problem",
    "zh": "多个文件的问题\n·需要维护两个文件\n访问多个文件的性能损失\n旧代码不知道新文件\n- 阅读/简单更新不是问题\n- 数据重复的危险\n不同的程序员可以独立创建他们的\n自己的“婚姻状况”档案\n- 添加/删除记录是一个问题"
  },
  "4-22": {
    "en": "Major Updates Across Relational Files\nCodd has no further involvement with the company\nHis record is deleted using the original application\n- For that read: old code\nMay be ok until we compact the files...\nEmployee\nStatus\nName\nAge\nG\nS\nD\nD\n中\n中\n79\n0\nM\nM\n2\nJ\n0\nN\nE\nS\n24\n0\n0\n0\nF\nS\n1\nS\nM\n一\nT\nH\n32\n0\n0\n0\nM\nS\n0\nT\nA\nN\nE\nN\nB\nA\nU\nM\n57\n0\n0\n0\nM\nD\n1",
    "zh": "关系文件的主要更新\nCodd 不再参与该公司\n使用原始应用程序删除了他的记录\n- 阅读：旧代码\n在我们压缩文件之前可能没问题......\n员工\n状态\n名称\n年龄\nG\nS\nD\nD\n中\n中\n79\n0\n中号\n中号\n2\nJ\n0\n氮\n乙\nS\n24\n0\n0\n0\nF\nS\n1\nS\n中号\n一\n时间\nH\n32\n0\n0\n0\n中号\nS\n0\n时间\n一个\n氮\n乙\n氮\n乙\n一个\nU\n中号\n57\n0\n0\n0\n中号\nD\n1"
  },
  "4-23": {
    "en": "...there'll be trouble!\nJones now finds herself married with an extra child\nSmith is still single but discovers he has a child\nTanenbaum goes from being divorced with one child\nto single with no children\n...and we believe someone is divorced with one child\nEmployee\nStatus\nName\nAge\nG\nS\nD\n0\nN\nE\nS\n24\n0\n0\n0\nF\nM\n2\nS\nM\nT\nH\n32\n0\n0\n0\nM\nS\n1\nT\nA\nN\nE\nN\nB\nA\nU\nM\n57\n0\n0\n0\nM\nS\n0\nD\nD\n0\n0\n0\n0\nD\n1",
    "zh": "……会有麻烦的！\n琼斯现在发现自己已婚并多了一个孩子\n史密斯仍然单身，但发现他有一个孩子\n塔南鲍姆 (Tanenbaum) 离婚后带着一个孩子\n单身无子女\n...我们相信有人离婚并带着一个孩子\n员工\n状态\n名称\n年龄\nG\nS\nD\n0\n氮\n乙\nS\n24\n0\n0\n0\nF\n中号\n2\nS\n中号\n时间\nH\n32\n0\n0\n0\n中号\nS\n1\n时间\n一个\n氮\n乙\n氮\n乙\n一个\nU\n中号\n57\n0\n0\n0\n中号\nS\n0\nD\nD\n0\n0\n0\n0\nD\n1"
  },
  "4-24": {
    "en": "Enter the Database\nWe need to abstract\n- Data structure\n- Data values\n- Data access\nfrom the application software",
    "zh": "输入数据库\n我们需要抽象\n- 数据结构\n- 数据值\n- 数据访问\n从应用软件"
  },
  "4-25": {
    "en": "Database Management System\nApplication Program\nQueries\nResults\nLogicalInterface\nCode to Process Queries\nDatabaseManagement\nDataAccess\nSystem (DBMS)\nSoftware\nCode toHandleDataAccess\nData Definition\nPhysical Data\nDatabase\nMetaData\non Backing Store\nData",
    "zh": "数据库管理系统\n应用程序\n查询\n结果\n逻辑接口\n处理查询的代码\n数据库管理\n数据存取\n系统（数据库管理系统）\n软件\n处理数据访问的代码\n数据定义\n物理数据\n数据库\n元数据\n在后备存储上\n数据"
  },
  "4-26": {
    "en": "Data Independence\nWith DBMS, we have two views of data\n-Logical view, as presented to applications\n-Physical layout on backing store, as manipulated by the DBMS\nIf someone wishes to add new information to a data set,\nthis can be added to the physical layout with no ill effects to\nexisting applications\n(as long as the logical view remains consistent)\nThe logical level has to be able to access the new information\nwithout upsetting existing applications\n- This can be done by allowing applications to define the subset of the\nlogical view they wish to see",
    "zh": "数据独立性\n通过 DBMS，我们有两种数据视图\n-逻辑视图，呈现给应用程序\n-后备存储上的物理布局，由 DBMS 操纵\n如果有人希望向数据集中添加新信息，\n这可以添加到物理布局中，不会对\n现有的应用程序\n（只要逻辑视图保持一致）\n逻辑层必须能够访问新信息\n不影响现有应用程序\n- 这可以通过允许应用程序定义的子集来完成\n他们希望看到的逻辑视图"
  },
  "4-27": {
    "en": "Another question to think about...\nIn what we've sketched out so far,\nusing simple relational files, we can access\ninformation about an employee if we know\ntheir payroll number\nWhat happens if we don't?\nWhat happens if we want to find information\nabout Zidane?",
    "zh": "另一个需要思考的问题...\n到目前为止我们已经勾勒出的草图，\n使用简单的关系文件，我们可以访问\n如果我们知道有关员工的信息\n他们的工资单号码\n如果我们不这样做会怎样？\n如果我们想查找信息会发生什么\n关于齐达内？"
  },
  "4-28": {
    "en": "If this is the only file set-up, only\nname\nage\ngender\nreally have \"brute force\" option:\n· Start with first record,\nJones\n26\nM\ncheck for \"Zidane\", if not...\n· Get second record,\nBroom\n32\nF\ncheck for \"Zidane\", if not...\n43\n·Get third record ..\nBrown\nM\nBloggs\n54\nF\nImagine having hundreds of\nSmith\n23\nM\nthousands of records...\nHow long might it take?\nZidane\n19\nM\nThere are much smarter ways\nSome organisations have gigabytes\nof storing/ organising these records\nof data... 1,073,741,824 bytes,\nSo we can access them much faster.\nequal to 10243, or 2^30 bytes\nWe will study these methods in the\n...a thousand million bytes\n\"Physical Models\" part of this course.",
    "zh": "如果这是唯一的文件设置，则仅\n姓名\n年龄\n性别\n确实有“暴力”选项：\n· 从第一条记录开始，\n琼斯\n26\n中号\n检查“齐达内”，如果没有......\n· 获得第二记录，\n扫帚\n32\nF\n检查“齐达内”，如果没有......\n43\n·获得第三个记录..\n棕色\n中号\n博客\n54\nF\n想象一下有数百个\n史密斯\n23\n中号\n数千条记录...\n可能需要多长时间？\n齐达内\n19\n中号\n有很多更聪明的方法\n有些组织有千兆字节\n存储/组织这些记录\n数据... 1,073,741,824 字节，\n这样我们就可以更快地访问它们。\n等于 10243，即 2^30 字节\n我们将在以下内容中研究这些方法\n...一千亿字节\n本课程的“物理模型”部分。"
  },
  "4-29": {
    "en": "Data Independence\nThe \"subtle\" point of Data Independence is that we can\norganise and reorganise both...\nthe contents and the structure of the data\nAs long as the logical view presented to the application\nprogrammer and end-user remains consistent\nThis is one of our arguments as to why we should use\ndatabases instead of files\nData independence\n\"Clever\" access methods/ physical models that speed up access\ntimes even over very large amounts of data",
    "zh": "数据独立性\n数据独立的“微妙”点是我们可以\n组织和重组两者...\n数据的内容和结构\n只要将逻辑视图呈现给应用程序\n程序员和最终用户保持一致\n这是我们为什么应该使用的论点之一\n数据库而不是文件\n数据独立性\n“聪明”的访问方法/加速访问的物理模型\n甚至对于大量数据来说也是如此"
  },
  "4-30": {
    "en": "Data Abstraction\nDatabase systems provide data independence\nthrough data abstraction. Data abstraction:\n- is a conceptual representation of the data\ndoes not include any details of how data is stored\nuses logical concepts such as objects, their properties and\ninter-relationships\nhides storage and implementation details of no interest to\nmost database users\n- offers application software a consistent (logical) interface\nData Access Software in the DBMSuses the‘most efficient' access\nmechanisms to manipulate the physical data",
    "zh": "数据抽象\n数据库系统提供数据独立性\n通过数据抽象。数据抽象：\n- 是数据的概念表示\n不包括数据存储方式的任何细节\n使用逻辑概念，例如对象、它们的属性和\n相互关系\n隐藏人们不感兴趣的存储和实现细节\n大多数数据库用户\n- 为应用软件提供一致的（逻辑）接口\nDBMS中的数据访问软件使用“最有效”的访问\n操纵物理数据的机制"
  },
  "4-31": {
    "en": "Data Abstraction 2\nData abstraction in database systems presents a\nlogical view of data to applications. The physical\nlayout on the store is manipulated by the DBMS\n- If someone wishes to add new information,\nthis can be added to the physical layout with no ill effects\ntoexistingapplications\n(as long as the logical view remains consistent)\nDatabase systems are self-describing\nUnlike traditional file processing,\ndata definition is not part of the application program\n- The data definitions, storage structure of data items, and\nconstraints are stored in the system catalogue\n1 Note this relates back to Data Independence",
    "zh": "数据抽象2\n数据库系统中的数据抽象提出了\n数据到应用程序的逻辑视图。物理方面\n商店的布局由 DBMS 操纵\n- 如果有人想添加新信息，\n这可以添加到物理布局中，不会产生不良影响\n现有应用程序\n（只要逻辑视图保持一致）\n数据库系统是自描述的\n与传统的文件处理不同，\n数据定义不是应用程序的一部分\n- 数据定义、数据项的存储结构以及\n约束存储在系统目录中\n1 注意这与数据独立性有关"
  },
  "4-32": {
    "en": "Data Abstraction\nIn traditional file processing users define and implement the files\nneeded for each specific application\n:The examination office application keeps a file on\nstudentsandtheirgrades\nThe cashier's office application keeps a file on\nstudents, their fees and payments\nBoth offices are interested in data about (the same) students\nMaintain separate files (and programs to manipulate them)\nas each office requires data not available from the other user's files\nWasted storage space\n-Redundantefforttokeepcommondataconsistent",
    "zh": "数据抽象\n在传统的文件处理中，用户定义并实现文件\n每个特定应用程序都需要\n：考试办公室申请存档\n学生和他们的成绩\n出纳办公室应用程序保存文件\n学生、他们的费用和付款\n两个办公室都对（同一）学生的数据感兴趣\n维护单独的文件（以及操作它们的程序）\n因为每个办公室都需要其他用户文件中无法提供的数据\n浪费存储空间\n- 保持公共数据一致的冗余工作"
  },
  "4-33": {
    "en": "Multi-Office Example\nWe have multiple copies of the same information\n- And the same update consistency problem as before\nExamofficeRecord\nAccofficeRecord {\nint\nstudent_id;\nint\nstudent_id;\nString student_name;\nString student_name;\nint\nage;\nint\nage;\nString location;\nString location;\nint grades[10];\nfloat fees[10];\nfloat paid[10];",
    "zh": "多办公室示例\n我们有相同信息的多份副本\n- 和之前一样的更新一致性问题\n考试办公室记录\nAccofficeRecord {\n整数\n学生号；\n整数\n学生号；\n字符串学生姓名；\n字符串学生姓名；\n整数\n年龄；\n整数\n年龄；\n字符串位置；\n字符串位置；\n综合成绩[10]；\n浮动费用[10]；\n浮动支付[10]；"
  },
  "4-34": {
    "en": "Introducing Views\nStudentRecord\nAccOffice View\nstudent_id\nstudent_id\nEach view contains\nonlywhateach\nstudent_name\nstudent_name\napplication wants to\nage\nage\nsee; and\nlocation\nlocation\nonly what it needs to\nfees\nfees\nsee, keeping rest hidden\n(security/ privacy)\npaid\npaid\nViewsmaybevirtual\ngrades\ni.e. not actually stored\nExamOffice View\nNo wasted space\nstudent_id\nNoredundanteffort\nstudentname\nmaintaining common\ndata\nage\nlocation\nMoredetailonviews\nlaterin the course...\ngrades",
    "zh": "引入视图\n学生档案\nAccOffice 视图\n学生号\n学生号\n每个视图包含\n只做任何事\n学生姓名\n学生姓名\n应用程序想要\n年龄\n年龄\n看到；和\n位置\n位置\n只做它需要的\n费用\n费用\n瞧，把休息隐藏起来\n（安全/隐私）\n付费的\n付费的\n虚拟视图\n成绩\n即没有实际存储\n考试办公室视图\n没有浪费的空间\n学生号\n没有多余的努力\n学生姓名\n维持共同\n数据\n年龄\n位置\n更多详情查看\n在课程后期...\n成绩"
  },
  "4-35": {
    "en": "Multiple Concurrent Access\nIn traditional file processing, support for multiple\nusers accessing the same data needs to be built into\nthe application\nA DBMS offers concurrency control mechanisms:\n- To ensure that several users trying to update the same\ndata do so in a controlled fashion so that the results of the\nupdates are correct (e.g. several reservation clerks trying\nto reserve the same seat)\nSystems requiring concurrent transactions are\nknown as on-line transaction processing (OLTP)\nsystems",
    "zh": "多个并发访问\n在传统的文件处理中，支持多种\n访问相同数据的用户需要内置\n应用程序\nDBMS 提供并发控制机制：\n- 确保多个用户尝试更新相同的内容\n数据以受控方式进行，以便结果\nupdates are correct (e.g. several reservation clerks trying\n预订同一座位）\n需要并发事务的系统是\n称为联机事务处理 (OLTP)\n系统"
  },
  "4-36": {
    "en": "Other Features of a DBMS\nRestricting unauthorised access\nMultiple user interfaces\nQuery languages\nApplication programming interfaces (APls)\nGUIs\nNatural language interfaces\nWwWaccess\nRepresenting complex relationships among data\nEnforcing integrity constraints\ne.g. a uniqueness constraint for course codes or student registration\nnumbers\nBackup and recovery",
    "zh": "DBMS 的其他功能\n限制未经授权的访问\n多个用户界面\n查询语言\n应用程序编程接口 (APls)\n图形用户界面\n自然语言界面\n万维网访问\n表示数据之间的复杂关系\n实施完整性约束\n例如课程代码或学生注册的唯一性约束\n数字\n备份与恢复"
  },
  "4-37": {
    "en": "Terminology\nEntity\na specific object, real or abstract, about which we need to store\nattributes and relationships:\n·For example, a person, car, company, etc.\nAttributes\n- Properties describing an entity\nForexample,astudentmaybedescribedby\nname, age, registration number, major, etc.\nRelationships\n- Associations among entities, for example, ...\n·PersonX-ismarried to-personY\nPerson P - works for - company C\netc.",
    "zh": "术语\n实体\n我们需要存储的特定对象，无论是真实的还是抽象的\n属性和关系：\n·例如人、车、公司等。\n属性\n- 描述实体的属性\n例如，学生可能被描述为\n姓名、年龄、注册号、专业等\n人际关系\n- 实体之间的关联，例如......\n·X人与Y人结婚\n人 P - 为 - 公司 C 工作\n等等"
  },
  "4-38": {
    "en": "Record\nMost common data aggregation mechanism\nA collection of related data values or items\n- Usually describes entities and their attributes\na record type is a collection of field names and their\ncorresponding data types\nFor example, record Person:\nstring name, integer age, string Nl_Number\nlm - uosad jo aousi ue - pona uosad e\n(\"J. Smith\", 42, “AA665544X\")",
    "zh": "记录\n最常见的数据聚合机制\n相关数据值或项目的集合\n- 通常描述实体及其属性\n记录类型是字段名称及其值的集合\n对应的数据类型\n例如，记录人员：\n字符串名称、整数年龄、字符串 Nl_Number\nLM - uosad jo aousi ue - 波纳 uosad e\n（“J.史密斯”，42，“AA665544X”）"
  },
  "4-39": {
    "en": "Schema\nA database will hold many different kinds of records, some of\nwhich will be related in some way. Most DBMSs support the\ndefinition of a schema, which allows a user to:\n- declare the types of records required (e.g. Person, Company, etc.)\ndeclare the types of relationships among records\n(e.g. person works for a company, company employs a person, etc.)\nA schema is a \"roadmap\" for the data eventually stored\n(sometimes referred to as meta-data: information about data;\nalthough this terminology is not so common now)\nWe will examine the ANSl-SPARC Three Layer Schema\nArchitecture later in this course",
    "zh": "模式\n数据库将保存许多不同类型的记录，其中一些\n这将以某种方式相关。大多数 DBMS 支持\n模式的定义，允许用户：\n- 声明所需记录的类型（例如个人、公司等）\n声明记录之间的关系类型\n（例如，某人为公司工作、公司雇用某人等）\n模式是最终存储的数据的“路线图”\n（有时称为元数据：有关数据的信息；\n虽然这个术语现在不太常见）\n我们将研究 ANSl-SPARC 三层架构\n本课程后面的建筑学"
  },
  "4-40": {
    "en": "Overhead costs of a DBMS\nHigh initial investment in\n- Hardware, Software, Training\nGeneral approach for defining and processing data\nOverhead for providing\n- Security, Concurrency control,\nRecovery and Integrity functions",
    "zh": "DBMS 的管理费用\n初期投资高\n- 硬件、软件、培训\n定义和处理数据的通用方法\n提供开销\n- 安全性、并发控制、\n恢复和完整性功能"
  },
  "4-41": {
    "en": "When not to use a DBMS?\nMay be more desirable to use traditional files\nif :\n- The database and applications are simple,\nwell-defined and not expected to change\n- There are stringent real-time requirements for\nsome programs that may not be met because of\nDBMSoverheads\n- Multiple-user access to data is not required",
    "zh": "什么时候不应该使用 DBMS？\n可能更适合使用传统文件\n如果：\n- 数据库和应用程序简单，\n定义明确且预计不会改变\n- 对实时性有严格要求\n一些计划可能无法满足，因为\nDBMS 开销\n- 不需要多用户访问数据"
  },
  "4-42": {
    "en": "What is a Database?\nRepresents some aspect of real- or mini- world\n...also called the Universe of Discourse\n- Changes to mini-world are reflected in database\n· For example: a university database,\nan airline reservation database\nLogically coherent collection of data with\nsome inherent meaning\n- No need for storing courses taken by a student in an\nairline reservation system",
    "zh": "什么是数据库？\n代表现实或迷你世界的某些方面\n...也称为话语宇宙\n- 迷你世界的变化反映在数据库中\n· 例如：大学数据库，\n航班预订数据库\n逻辑连贯的数据收集\n一些内在的意义\n- 无需将学生所修的课程存储在\n机票预订系统"
  },
  "4-43": {
    "en": "What is a Database Management\nSystem (DBMS)?\nA DBMS is a collection of programs facilitating:\n- Definition of a database\nSpecifying data types, structures and constraints for the data\nto be stored in the database\n- Construction of a database\n·Storing data on storage medium controlled by the DBMS\n- Manipulation of a database\nQuerying database to retrieve specific data,\nupdating database to reflect changes in the mini-world,\nand generating reports from the data",
    "zh": "什么是数据库管理\n系统（数据库管理系统）？\nDBMS 是一系列程序的集合，可促进：\n- 数据库的定义\n指定数据的数据类型、结构和约束\n存储在数据库中\n- 数据库建设\n·将数据存储在DBMS控制的存储介质上\n- 数据库的操作\n查询数据库以检索特定数据，\n更新数据库以反映迷你世界的变化，\n并根据数据生成报告"
  },
  "4-44": {
    "en": "Actors in a database system\nenvironment (1)\nYO\nDatabase\nDatabase\nDesigners\nAdministrator\nDatabase\nSystem\nYTO\nSoftware\nEnd\nEngineers\nUsers",
    "zh": "数据库系统中的参与者\n环境 (1)\n哟\n数据库\n数据库\n设计师\n管理员\n数据库\n系统\n一拖\n软件\n结束\n工程师\n用户"
  },
  "4-45": {
    "en": "Actors in a database system\nenvironment (2)\nDatabase Administrator\nAuthorises access to the database\nCoordinates and monitors its use\n- Acquires software and hardware resources as required\nDatabase Designers\nIdentify the data to be stored in the database\nChoose appropriate structures and constraints to represent and store\nthis data\nSoftware Engineers\n- Identify end user requirements (e.g. standard types of queries and\nupdates-also called canned transactions)\n-Implement, test, debug, documentand maintain",
    "zh": "数据库系统中的参与者\nenvironment (2)\n数据库管理员\nAuthorises access to the database\nCoordinates and monitors its use\n- 根据需要获取软硬件资源\nDatabase Designers\nIdentify the data to be stored in the database\n选择适当的结构和约束来表示和存储\n这个数据\n软件工程师\n- 确定最终用户的需求（例如标准类型的查询和\nupdates-also called canned transactions)\n-Implement, test, debug, documentand maintain"
  },
  "4-46": {
    "en": "Actors in a database system\nenvironment (3): End Users\nCasual end users\nOccasionally access database but may need different information each time\nUse a sophisticated database query language\nNaive or parametric end users\nMake up a sizable potion of database end users\nUse canned transactions\ne.g. bank tellers, airline/ hotel reservation systems\nSophisticated end users\nImplementtheirown applications\ne.g. engineers, scientists, business analysts\nStand-alone end users\nMaintain personal databases using off-the-shelf systems e.g. Microsoft Money",
    "zh": "数据库系统中的参与者\n环境 (3)：最终用户\n休闲最终用户\n偶尔访问数据库但每次可能需要不同的信息\n使用复杂的数据库查询语言\n幼稚或参数化的最终用户\n构成相当大一部分数据库最终用户\n使用预设交易\n例如银行出纳员、航空公司/酒店预订系统\n复杂的最终用户\n实施自己的应用程序\n例如工程师、科学家、商业分析师\n独立最终用户\n使用现成的系统维护个人数据库，例如微软金钱"
  },
  "5-1": {
    "en": "Schemas and Views",
    "zh": "模式和视图"
  },
  "5-2": {
    "en": "Statement\n· Most of the course materials (including this\nslide) are derived from the module\nSCC.201 given at Lancaster University by\nProf. John Mariani and Prof. Andrew Scott.\n· Great thanks to Prof. John Mariani and\nProf. Andrew Scott for their contributions\nto this module.",
    "zh": "声明\n· 大部分课程材料（包括这个\n幻灯片）源自模块\nSCC.201 在兰卡斯特大学由\n约翰·马里亚尼教授和安德鲁·斯科特教授。\n· 非常感谢 John Mariani 教授和\nAndrew Scott 教授的贡献\n到这个模块。"
  },
  "5-3": {
    "en": "Schemas\nA database holds many different kinds of records,\nsome of which are related in some way. Most DBMSs\nsupport definition of a schema, which allows user to:\n- Declare types of records required, for example,\nPerson, Company, etc.\nDeclare types of relationships among records, for example,\nPerson works for company, company employs person, etc.\nA schema is a“roadmap\"of data tobe eventually stored\nIt usedtosometimesbereferred toasmeta-data:information\naboutdata;thistermisnowmorecommoninmultimediaDBMS",
    "zh": "模式\n数据库保存许多不同类型的记录，\n其中一些以某种方式相关。大多数 DBMS\n支持模式定义，允许用户：\n- 声明所需记录的类型，例如，\n个人、公司等\n声明记录之间的关系类型，例如，\n人为公司工作、公司雇用人等。\n模式是最终存储的数据的“路线图”\n它有时被称为元数据：信息\n关于数据；这个术语现在在多媒体 DBMS 中更常见"
  },
  "5-4": {
    "en": "Levels (or Schemas) of Data\nThree levels of abstraction that allow various users to\nview physical database in different ways\nThe description of a particular view is generally\ncalled a schema\nLevelsdefined by\nStandardsPlanning and RequirementsCommittee(SPARC)\nof American National Standards Institute(ANSI)\nand arecollectivelyknown astheANSl/SPARCmodel",
    "zh": "数据级别（或模式）\n三个抽象级别允许不同的用户\n以不同方式查看物理数据库\nThe description of a particular view is generally\n称为模式\n级别定义为\n标准规划和要求委员会(SPARC)\n美国国家标准协会（ANSI）\n统称为 ANSl/SPARC 模型"
  },
  "5-5": {
    "en": "Three Schema Architecture (1)\nExternal View 1\nExternalViewn\nConceptualSchema\nInternalSchema",
    "zh": "三种模式架构（一）\n外观1\n外部视图n\n概念图式\n内部模式"
  },
  "5-6": {
    "en": "Internal Level\nHas an internal schema that defines physical implementation\nof database (storage files that contain actual data records)\nIt defines database as a collection of logical records\ncalled \"internal\" or \"stored\" records. i.e.,\nInternal names of fields, and\nNumber of bytes they occupy\nThe internal schema usesa physical data model and describes\ncompletedetailsofdatastorage and accesspathsfor database",
    "zh": "内部水平\n具有定义物理实现的内部架构\n数据库（包含实际数据记录的存储文件）\n它将数据库定义为逻辑记录的集合\n称为“内部”或“存储”记录。即\n字段的内部名称，以及\n它们占用的字节数\n内部模式使用物理数据模型并描述\n完成数据库的数据存储和访问路径的详细信息"
  },
  "5-7": {
    "en": "Conceptual Level\nHas conceptual schema that defines entire information resource at\nan abstract level, for a community of users\nHides details of physical storage structures, concentrating on\nEntities represented in the database,\nRelationshipsbetweenthoseentities\nData types\n..andotherfeaturessuchas\nSecurity restrictions\nAudit controls\nConstraints\nValidationprocedures\nA high level data model (such as relational model) used at this level",
    "zh": "概念层面\n具有定义整个信息资源的概念架构\n针对用户社区的抽象级别\n隐藏物理存储结构的细节，集中于\n数据库中表示的实体，\n这些实体之间的关系\n数据类型\n..以及其他功能，例如\n安全限制\n审计控制\n约束条件\n验证程序\n此级别使用的高级数据模型（例如关系模型）"
  },
  "5-8": {
    "en": "ExternalView\nIncludes a number of external schemas or user views\nEach external schema describes database view of\none group of database users\nEach view is subset of conceptual level, defined and\nformatted according to user requirements\nIt alsohidesrestof database from user\nbecause they arenot interested in it,or arenot allowed to access it\nA highlevel datamodel canbeused atthislevel",
    "zh": "外部视图\n包括许多外部模式或用户视图\n每个外部模式描述了数据库视图\n一组数据库用户\n每个视图都是概念级别的子集，已定义和\n根据用户要求格式化\n它还对用户隐藏数据库的其余部分\n因为他们对此不感兴趣，或者不被允许访问它\n可以在这个级别使用高级数据模型"
  },
  "5-9": {
    "en": "Some points to note\n· Some DBMS do not apply separations cleanly\n- i.e. some will include details of physical level in\nconceptual schema, for example,\nhow many bytes can appear in a string field\nIn most DBMS that support user/ external\nviews, external schemas are expressed in\nsame model as conceptual schema\n- Others allow different data models to be used",
    "zh": "一些注意事项\n· 一些 DBMS 没有干净地应用分离\n- 即有些将包括物理级别的详细信息\n概念模式，例如，\n字符串字段中可以出现多少个字节\n在大多数支持用户/外部的 DBMS 中\n视图，外部模式表达为\n与概念模式相同的模型\n- 其他允许使用不同的数据模型"
  },
  "5-10": {
    "en": "Physical Data Independence\nCapacity to change internal schema without having to\nchange conceptual or external schemas\nChanges to internal schema, may be needed due to\n- Physical file reorganisation\nIntroduction, removal or modification of access paths to\nimprove performance of retrieval on update\nIntroduction of an access path should not require any\nchanges to queries although they will be executed\nmore efficiently by DBMS utilising new access path",
    "zh": "物理数据独立性\n无需更改内部架构的能力\n改变概念或外部模式\n由于以下原因，可能需要更改内部架构\n- 物理文件重组\n引入、删除或修改访问路径\n提高更新检索的性能\n引入访问路径不应需要任何\n更改查询，尽管它们将被执行\nDBMS 利用新的访问路径更高效"
  },
  "5-11": {
    "en": "Three-Schema Architecture\nExternalLevel\nExternalView1\nExternal View n\nExternal/Conceptualmapping\nConceptual Level\nConceptualSchema\nConceptual/Internalmapping\nInternalLevel\nInternal Schema\nStoredDatabase",
    "zh": "三模式架构\n外部电平\n外部视图1\n外部视图\n外部/概念图\n概念层面\n概念图式\n概念/内部映射\n内部电平\n内部架构\n存储数据库"
  },
  "5-12": {
    "en": "Three-Schema Architecture\nWhile there are three different schema levels,\nthere is only ever one actual data set stored at physical/\ninternal level\nWhen user makes request for data at external level\nIt must be transformed into equivalent request for conceptual level\n2.\nThis, in turn, must be mapped to request suitable for physical level\nSimilarly, results of such a request at internal, stored data\nlevel must be transformed into a result that matches user's\nexternal view before itcan be presented to them\nProcess of transformation between levels is called mapping",
    "zh": "三模式架构\n虽然存在三种不同的架构级别，\n只有一个实际数据集存储在物理/\n内部水平\n当用户在外部请求数据时\n必须转化为概念层面的等效要求\n2.\n反过来，这必须映射到适合物理级别的请求\n同样，此类请求在内部存储的数据的结果\nlevel 必须转换为与用户匹配的结果\n在向他们展示之前的外部视图\n层次之间的转换过程称为映射"
  },
  "5-13": {
    "en": "Overhead of\nThree Schema Architecture\nMappings between three schema levels\nRequest specified on an external schema is mapped\n1.\nTo request against conceptual schema, and\n2.\nThen to request on internal schema for processing over stored\ndatabase\n...and vice versa\nMappings time-consuming and resource intensive\n- DBMSs supporting small databases do not, therefore,\nsupport external views\n· Mapping overhead between conceptual/ internal schemas exists",
    "zh": "开销\n三种模式架构\n三个模式级别之间的映射\n映射外部架构上指定的请求\n1.\n针对概念模式提出请求，并且\n2.\nThen to request on internal schema for processing over stored\n数据库\n...反之亦然\n映射耗时且资源密集\n- 因此，支持小型数据库的 DBMS 不支持\n支持外部观点\n· 存在概念/内部模式之间的映射开销"
  },
  "5-14": {
    "en": "DefinitionsfromC&B\nExternal Views\nBase relation\n- Named relation corresponding to entity in\nconceptual schema, whose tuples are physically\nstored in database\nView\n- Dynamic result of one or more relational operations\noperating on base relations to produce another\nrelation\n- Virtual relation that does not necessarily exist in\ndatabase but can be produced upon request for a\nparticular user, at time of request",
    "zh": "C&B 的定义\n外部景观\n基础关系\n- 对应于实体的命名关系\n概念模式，其元组在物理上\n存储在数据库中\n查看\n- 一个或多个关系运算的动态结果\n在基础关系上进行操作以产生另一个\n关系\n- 不一定存在的虚拟关系\n数据库，但可以根据要求生成\n特定用户，在请求时"
  },
  "5-15": {
    "en": "Using Views : a simple example\nGivenrelationEMPLOYEE\n- (E#, name, age, num_children, salary, tax_code, birthplace , ...)\nFor an application requiring person's age, salary and tax code to\ncalculate his annual increment\n- We need only relevant fields (E#, age, salary, tax_code)\nFor an application to analyse howmany children people of a certain\nage from a certain place have\n- We only require fields (age, num_children, birthplace)\nSo, we can generate two external views for these two applications\n-Onlyseewhatweneedorwhatweareallowedtosee(needtoknow)\n...asimpleformofsecurity",
    "zh": "使用视图：一个简单的例子\n给定关系EMPLOYEE\n-（E#、姓名、年龄、子女数、工资、税码、出生地，...）\n对于需要个人年龄、工资和税码的申请\n计算他的年增量\n- 我们只需要相关字段（E#、年龄、薪水、税码）\n用于分析某个人有多少孩子的应用程序\n来自某个地方的年龄有\n- 我们只需要字段（年龄、孩子数、出生地）\n因此，我们可以为这两个应用程序生成两个外部视图\n-仅查看我们需要或允许查看的内容（需要知道）\n...简单的安全形式"
  },
  "5-16": {
    "en": "Using Views : a simple example\nEMPLOYEE\nINCREMENT\nemp_no\nemp.\n_no\nname\nage\nsalary\nage\nnum\nchildren\ncode\nsalary\nANALYSIS\ntax_code\nage\nbirthplace\nnum\nchildren\netc.\nbirthplace",
    "zh": "使用视图：一个简单的例子\n员工\n增量\n雇员编号\n员工。\n_没有\n姓名\n年龄\n工资\n年龄\n编号\n儿童\n代码\n工资\n分析\n税码\n年龄\n出生地\n编号\n儿童\n等等\n出生地"
  },
  "5-17": {
    "en": "Possible view definitions in SQL\nAnnual Increment\n一 πemp_no, age, salary, tax_code ,(EMPLOYEE)\nCREATEVIEWANNUALINCREMENTAS\nSELECT\nEMP_NO, AGE, SALARY, TAX_CODE\nFROM\nEMPLOYEE\nAnalysis\n- π<age, num_children, birthplace ,(EMPLOYEE)\nCREATEVIEWANALYSISAS\nSELECT\nAGE,NUMCHILDREN,BIRTHPLACE\nFROM\nEMPLOYEE",
    "zh": "SQL 中可能的视图定义\n年增量\n一 πemp_no, 年龄, 工资, 税码,(EMPLOYEE)\n创建视图年度增量\n选择\nEMP_NO、年龄、工资、税码\n从\n员工\n分析\n- π<年龄，子女数，出生地，（雇员）\n创建视图分析\n选择\n年龄、子女数量、出生地\n从\n员工"
  },
  "5-18": {
    "en": "Logical Data Independence\nCapacity to change conceptual schema\nwithout having to change\n- External schemas, or\n- Application programs\nWorks well when change is additive\ne.g. adding an attribute to a relation\n- External views are not aware of new attribute\nand can keep on working without problems",
    "zh": "逻辑数据独立性\n改变概念图式的能力\n无需改变\n- 外部模式，或\n- 应用程序\n当变化具有累加性时效果很好\n例如向关系添加属性\n- 外部视图不知道新属性\n并且可以毫无问题地继续工作"
  },
  "5-19": {
    "en": "Logical Data Independence\nEMPLOYEE\nANALYSIS\nemp_no\nage\nname\nnum\nchildren\nage\nbirthplace\nnum\nchildren\nsalary\nAdding‘maritalstatus'\ntax_code\nmakes no differenceto\nbirthplace\nANALYSISview\nmarital status\netc.",
    "zh": "逻辑数据独立性\n员工\n分析\n雇员编号\n年龄\n姓名\n编号\n儿童\n年龄\n出生地\n编号\n儿童\n工资\n添加“婚姻状况”\n税码\n没有什么区别\n出生地\n分析视图\n婚姻状况\n等等"
  },
  "5-20": {
    "en": "Logical Data Independence\nMore difficult to achieve when change is subtractive\ne.g. Removing attribute from a relation\n- Only external views not referring to removed attribute will\nnot be affected\n- View definitions and mappings to conceptual schema will\nneed to be changed",
    "zh": "逻辑数据独立性\nMore difficult to achieve when change is subtractive\n例如Removing attribute from a relation\n- 只有不引用已删除属性的外部视图才会\n不受影响\n- 视图定义和到概念模式的映射将\n需要改变"
  },
  "5-21": {
    "en": "Logical Data Independence\nEMPLOYEE\nANALYSIS\nemp_no\nage\nname\nnum\nchildren\nage\nbirthplace\nnum\nchildren\nsalary\nRemoving‘birthplace'\ntax_code\nrequires changes to\nbirthplace\nANALYSISview\nmarital status\netc.",
    "zh": "逻辑数据独立性\n员工\n分析\n雇员编号\n年龄\n姓名\n编号\n儿童\n年龄\n出生地\n编号\n儿童\n工资\n删除“出生地”\n税码\n需要改变\n出生地\n分析视图\n婚姻状况\n等等"
  },
  "6-1": {
    "en": "JDBC",
    "zh": "数据库连接"
  },
  "6-2": {
    "en": "Statement\n· Most of the course materials (including this\nslide) are derived from the module\nSCC.201 given at Lancaster University by\nProf. John Mariani and Prof. Andrew Scott.\n· Great thanks to Prof. John Mariani and\nProf. Andrew Scott for their contributions\nto this module.",
    "zh": "声明\n· 大部分课程材料（包括这个\n幻灯片）源自模块\nSCC.201 在兰卡斯特大学由\n约翰·马里亚尼教授和安德鲁·斯科特教授。\n· 非常感谢 John Mariani 教授和\nAndrew Scott 教授的贡献\n到这个模块。"
  },
  "6-3": {
    "en": "Microsoft\nOpen DataBase Connectivity\nODBC\n- Common interface for accessing heterogeneous SQL\ndatabases\nInterface defines the following\n- A library of function calls that allow an application to\nconnect to a DBMS, execute SQL statements, and\nretrieve results\n- A standard way to connect and log on to a DBMS\n- A standard representation of data types",
    "zh": "微软\n开放数据库连接\nODBC\n- 访问异构SQL的通用接口\n数据库\n接口定义如下\n- 函数调用库，允许应用程序\n连接到 DBMS，执行 SQL 语句，以及\n检索结果\n- 连接和登录 DBMS 的标准方法\n- 数据类型的标准表示"
  },
  "6-4": {
    "en": "ODBC architecture\n(1)\nC&B3rdEd.pp678\nApplication :\nApplication\n-Performsprocessing and calls ODBC\nDriverManager\nfunctionstosubmitSQLstatements\nDriver\nDriver\nandretrieveresultsfromDBMS\nDriver\nDriver Manager :\nData\nData\nData\n-Loadsandunloadsdrivers\nSource\nSource\nSource\non behalf of application\nCanprocessODBCfunction callsor\npass themto driver",
    "zh": "ODBC架构\n(1)\nC&B3rdEd.pp678\n应用：\n应用\n-执行处理并调用 ODBC\n驱动管理器\n提交SQL语句的函数\n司机\n司机\n并从 DBMS 检索结果\n司机\n司机经理：\n数据\n数据\n数据\n-加载和卸载驱动程序\n来源\n来源\n来源\n代表申请\n可以处理ODBC函数调用者\n将它们传递给司机"
  },
  "6-5": {
    "en": "ODBC architecture\n(2)\nC&B3rdEd.pp678\nDriver and Database Agent :\nApplication\n-ProcessODBCfunction calls,submit\nDriver Manager\nSQL requests to specific data source,\nDriver\nDriver\nDriver\nandreturnresults to application\nData\nData\nData\nData Source :\nSource\nSource\nSource\nDatauserwantstoaccess,its\nassociated DBMS,its host operating\nsystem and network platform, if any",
    "zh": "ODBC架构\n(2)\nC&B3rdEd.pp678\n驱动程序和数据库代理：\n应用\n-处理ODBC函数调用、提交\n司机经理\n对特定数据源的 SQL 请求，\n司机\n司机\n司机\n并将结果返回给应用程序\n数据\n数据\n数据\n数据来源：\n来源\n来源\n来源\n数据用户想要访问，其\n关联的DBMS，其主机操作\n系统和网络平台（如有）"
  },
  "6-6": {
    "en": "Whatis JDBC ?\nJava database connectivity\n- Developed in 1996\nModelled after\nOpen Database Connectivity (ODBC) specification\nIts tasks:\nJDBCisoften thoughttostandfor\n- Establish connection\n\"Java DataBase Connectivity\",\nbutin fact JDBCis a trademark name,\n- Send SQL statements\nnotan acronym\n- Process the results",
    "zh": "什么是 JDBC？\nJava 数据库连接\n- 1996年开发\n仿照\n开放数据库连接 (ODBC) 规范\n其任务：\nJDBC 通常被认为代表\n- 建立连接\n“Java 数据库连接”，\n但事实上 JDBC 是一个商标名，\n- 发送SQL语句\n诺坦缩写\n- 处理结果"
  },
  "6-7": {
    "en": "General jDBC Structure\nJDBCAPIconsistsoftwomain\nJava Application\ninterfaces :\nJDBCDriverManager\nJDBC\nJDBC\nJDBC\n-AnAPlforapplicationwriters\nDriver\nDriver\nDriver\n-Alower-levelAPlfordriverwriters,\nData\nData\nData\nexample drivers being...\nSource\nSource\nSource\nSQLitedriver\nMySQLdriver\nPostgres\netc.",
    "zh": "jDBC 的一般结构\nJDBCAPI由softwomain组成\nJava应用程序\n接口：\nJDBC驱动管理器\n数据库连接\n数据库连接\n数据库连接\n-适用于应用程序编写者的 APl\n司机\n司机\n司机\n- 供驱动程序编写者使用的较低级别的 API，\n数据\n数据\n数据\n示例驱动程序是...\n来源\n来源\n来源\nSQLite驱动程序\nMySQL驱动程序\nPostgres\n等等"
  },
  "6-8": {
    "en": "JDBC interfaces, classes and exceptions\nNow look at some of these classes\nand interfaces in more detail\nInterfaces\nConnection\nSee pp 978-981, C&B 3rd Ed.\nStatement\nJDBC APl available in packages\nPreparedStatement\njava.sql and\nClasses\nCallableStatement\njavax.sql\nDriverManager\nResultSet\nSQLException\nDatabaseMetaData\nSQLWarning\nResultSetMetaData",
    "zh": "JDBC 接口、类和异常\n现在看看其中一些类\n以及更详细的接口\n接口\n连接方式\n参见第 978-981 页，C&B 第三版。\n声明\n包中提供 JDBC API\n准备好的声明\njava.sql 和\n课程\n可调用语句\njavax.sql\n驱动管理器\n结果集\nSQL异常\n数据库元数据\nSQL警告\n结果集元数据"
  },
  "6-9": {
    "en": "Establishing a Connection\nThe first thing you need to do is establish a\nconnection with the DBMS you want to use\nThis involves two steps:\n- loading the driver* and\nmaking the connection\n* Latest versions of JDBC do this implicitly",
    "zh": "建立连接\n您需要做的第一件事是建立一个\n与您要使用的 DBMS 的连接\n这涉及两个步骤：\n- 加载驱动程序* 和\n建立连接\n* 最新版本的 JDBC 隐式执行此操作"
  },
  "6-10": {
    "en": "Loading Drivers (1)\nLoading driver or drivers you want is simple\n- For example,\nif you want Sun JDBC-ODBC Bridge driver\nClass.forName ( \"sun.jdbc.odbc.JdbcOdbcDriver\");\nDriver documentation will give class name\n- For instance, if class name is org.sql.someDriver,\nload driver:\nClass.forName( \"org.sql.someDriver\" );",
    "zh": "加载驱动程序 (1)\n加载您想要的一个或多个驱动程序非常简单\n- 例如，\n如果您需要 Sun JDBC-ODBC Bridge 驱动程序\nClass.forName(\"sun.jdbc.odbc.JdbcOdbcDriver\");\n驱动程序文档将给出类名\n- 例如，如果类名为 org.sql.someDriver，\n加载驱动程序：\nClass.forName(“org.sql.someDriver”);"
  },
  "6-11": {
    "en": "Loading Drivers (2)\n·SQLite\n- org.sqlite.JDBC\nMySQL\n- com.mysql.jdbc.Driver",
    "zh": "加载驱动程序 (2)\n·SQLite\n- org.sqlite.JDBC\nMySQL\n- com.mysql.jdbc.Driver"
  },
  "6-12": {
    "en": "Making a Connection (1)\nSecond step is to have appropriate driver connect to DBMS\nWe use \"getConnection\" method of \"DriverManager\" class\nThis method takes as one of its parameters a URL that specifies\nwhichserver and database touse\nThe URL's general form :\n<protocol>:<subprotocol>:<subname>\nIn this case, the protocol is 'jdbc'",
    "zh": "建立连接 (1)\n第二步是让适当的驱动程序连接到 DBMS\n我们使用“DriverManager”类的“getConnection”方法\n此方法将指定的 URL 作为其参数之一\n使用哪个服务器和数据库\nURL 的一般形式：\n<协议>:<子协议>:<子名称>\n在本例中，协议是“jdbc”"
  },
  "6-13": {
    "en": "Making a Connection (2)\nSubprotocol identifies name of driver or name of\ndatabase connectivity mechanism\n- A prominent example is 'odbc'\nSubname identifies particular data source and is\nspecific to JDBC driver\nHere URL refers to ODBC data source called\nmyDatabase, using JDBC-ODBC bridge protocol\njdbc:odbc:myDatabase",
    "zh": "建立联系 (2)\n子协议标识驱动程序的名称或名称\n数据库连接机制\n- 一个突出的例子是“odbc”\n子名称标识特定的数据源，并且是\n特定于 JDBC 驱动程序\n这里的 URL 指的是 ODBC 数据源，称为\nmyDatabase，使用 JDBC-ODBC 桥接协议\njdbc:odbc:myDatabase"
  },
  "6-14": {
    "en": "Connecting to a remote node\nIf database resides on remote node, subname is more usual URL\n//<hostname>:[<port>]/subsubname\nFor example, following URL refers to 'thin' JDBC Oracle driver\noncs-labserver\njdbc:oracle:thin://cs-lab.uk/myDdatabase\ngetConnection\" method also requires user name and password\nDriverManager.getConnection (\n\"jdbc:oracle:thin://cs-lab.uk/myDatabase\",\nadminuser\", \"dbapass\");",
    "zh": "连接到远程节点\n如果数据库驻留在远程节点上，则子名称是更常见的 URL\n//<主机名>:[<端口>]/subsubname\n例如，以下 URL 引用“瘦”JDBC Oracle 驱动程序\nOncs实验室服务器\njdbc:oracle:thin://cs-lab.uk/myDdatabase\ngetConnection”方法还需要用户名和密码\nDriverManager.getConnection(\n“jdbc:oracle:thin://cs-lab.uk/myDatabase”,\n管理员用户”，“dbapass”）；"
  },
  "6-15": {
    "en": "Connection examples\nIn this case we use JDBC to connect to mysql\non host cs-lab.uk, port 3306\nConnection con = DriverManager.getConnection(\n\"jdbc:mysql://cs-lab.uk:3306/test\",\n\"myLogin\", \"myPassword\");\nMicrosoft SQL Server, with single URI string\nConnection con = DriverManager.getConnection(\n'jdbc:sqlserver://cs-lab.uk:1433;\" +\n\"databaseName=testDB; \" +\n\",*****=pomssedawensasnA=asn.,.",
    "zh": "连接示例\n本例中我们使用JDBC连接mysql\n在主机 cs-lab.uk 上，端口 3306\n连接 con = DriverManager.getConnection(\n“jdbc:mysql://cs-lab.uk:3306/test”,\n“我的登录名”，“我的密码”）；\nMicrosoft SQL Server，具有单个 URI 字符串\n连接 con = DriverManager.getConnection(\n'jdbc:sqlserver://cs-lab.uk:1433;\" +\n“数据库名称=testDB;” +\n“,*****=pomssedawensasnA=asn.,."
  },
  "6-16": {
    "en": "Creating Statements, Updates\nStatement object is what sends SQL statement to DBMS.\nSimply create Statement object and then execute it\nStatementscanbeusedtoupdatethedatabase:\nStatement stmt = con.createStatement( );\nstmt.executeUpdate(\n\"CREATETABLECOFFEES\n\"(NAME VARCHAR(32)，SUP_ID INTEGER，PRICE FLOAT，\"+\n\"SALES INTEGER，TOTAL INTEGER)\"）;\nIt's same SQL command you would type at user interface,\npresented as Java string\nVARCHAR\nINT\nFLOAT\nINT\nINT\nCOFFEES\nNAME\nSUP_ID\nPRICE\nSALES\nTOTAL",
    "zh": "创建报表、更新\nStatement 对象是将 SQL 语句发送到 DBMS 的对象。\n只需创建Statement对象然后执行它\n语句可用于更新数据库：\n语句 stmt = con.createStatement( );\nstmt.executeUpdate(\n“创造餐桌咖啡\n\"(名称 VARCHAR(32)，SUP_ID 整数，价格浮动，\"+\n\"销售整数，总整数)\"）；\n这与您在用户界面上键入的 SQL 命令相同，\n呈现为 Java 字符串\nVARCHAR\nINT\n浮动\nINT\nINT\n咖啡\n姓名\nSUP_ID\n价格\n销售\n总计"
  },
  "6-17": {
    "en": "Creating Statements, Updates\nRemember spaceswhen\nStatementobjectiswhatsendsS\nsplitting statements into\nSimply createStatementobjectar\nmultiple strings\nStatements canbe used to updatcthe database:\nStatement stmt = con.createStateme\nstmt.eXecuteUpdate( \"CREATE TABLE COFFES\n\"(NAME VARCHAR(32），SUP ID INTEGER，PRIE\n√LOAT，\"+\n\"SALES INTEGER，TOTAL INTEGER）\"）;\nIt's same SQL command you would type at user interface,\npresented as Java string\nVARCHAR\nINT\nFLOAT\nINT\nINT\nCOFFEES\nNAME\nSUP_ID\nPRICE\nSALES\nTOTAL",
    "zh": "创建报表、更新\n记住空格\n声明对象是发送的内容\n将语句拆分为\n简单地创建Statementobjectar\n多个字符串\n语句可用于更新数据库：\n语句 stmt = con.createStateme\nstmt.eXecuteUpdate(“创建表咖啡\n\"(NAME VARCHAR(32），SUP ID INTEGER，PRIE\n√LOAT，\"+\n“销售额整数，总整数）”）；\n这与您在用户界面上键入的 SQL 命令相同，\n呈现为 Java 字符串\nVARCHAR\nINT\n浮动\nINT\nINT\n咖啡\n姓名\nSUP_ID\n价格\n销售\n总计"
  },
  "6-18": {
    "en": "Creating Statements, Queries\nStatements are also used to query database:\n- ResultSet rs = stmt.executeQuery(\n\"SELECT NAME， PRICE FROM COFFEES\"）;\nVARCHAR\nINT\nFLOAT\nINT\nINT\nCOFFEES\nNAME\nSUPID\nPRICE\nSALES\nTOTAL",
    "zh": "创建语句、查询\n语句也用于查询数据库：\n- 结果集 rs = stmt.executeQuery(\n“选择咖啡名称、价格”）；\nVARCHAR\nINT\n浮动\nINT\nINT\n咖啡\n姓名\n超级PID\n价格\n销售\n总计"
  },
  "6-19": {
    "en": "Result Sets\nJDBC returns results in ResultSet object, so must\ndeclare instance of class ResultSet to hold results\nString query =\n\"SELECTNAME，PRICEFROMCOFFEES\"；\nResultSet rs = stmt.executeQuery( query );\nwhile（rs.next（））{\nString s = rs.getString\n\"NAME\"\nfloat\nn = rs.getFloat\n\"PRICE\"\n）；\nSystem.out.println ( s\n+\n+n);\nVARCHAR\nINT\nFLOAT\nINT\nINT\nCOFFEES\nNAME\nSUP_ID\nPRICE\nSALES\nTOTAL",
    "zh": "结果集\nJDBC 在 ResultSet 对象中返回结果，因此必须\n声明 ResultSet 类的实例来保存结果\n字符串查询 =\n“选择名称，咖啡价格”；\nResultSet rs = stmt.executeQuery( 查询 );\nwhile（rs.next（））{\n字符串 s = rs.getString\n“姓名”\n浮动\nn = rs.getFloat\n“价格”\n）；\nSystem.out.println ( s\n+\n+n);\nVARCHAR\nINT\n浮动\nINT\nINT\n咖啡\n姓名\nSUP_ID\n价格\n销售\n总计"
  },
  "6-20": {
    "en": "Result Sets, methods\ngetXxX method used to retrieve data by column name:\n- String\n一\ns = rs.getString （ \"NAME\"\nWe may also use a column index to access the data:\nString\ns = rs.getString ( 0 );\nfloat\nn = rs.getFloat\n（2);\nnext () method used to iterate through resultset:\nwhile（ rs.next（））{/*get current row */}\nVARCHAR\nINT\nFLOAT\nINT\nINT\nCOFFEES\nNAME/ 0\n1\n2\n3\n4",
    "zh": "结果集、方法\ngetXxX 方法用于按列名检索数据：\n- 字符串\n一\ns = rs.getString （ \"NAME\"\n我们还可以使用列索引来访问数据：\n字符串\ns = rs.getString(0);\n浮动\nn = rs.getFloat\n（2）；\nnext() 方法用于迭代结果集：\nwhile（ rs.next（））{/*获取当前行*/}\nVARCHAR\nINT\n浮动\nINT\nINT\n咖啡\n姓名/0\n1\n2\n3\n4"
  },
  "6-21": {
    "en": "Callable and Prepared Statements\nPrepared Statement\n- Pre-compiled query\n- Reduces execution time\n- Given SQL query when it is created\n- Used for queries that are used many times\nCallable Statement\n- An SQL stored procedure inside the DBMS\nCan be created and accessed by JDBC\nUsed to encapsulate set of operations or queries to\nexecute on database server",
    "zh": "可调用和准备好的语句\n准备好的声明\n- 预编译查询\n- 减少执行时间\n- 创建时给出 SQL 查询\n- 用于多次使用的查询\n可调用语句\n- DBMS 内的 SQL 存储过程\n可以通过 JDBC 创建和访问\n用于封装一组操作或查询\n在数据库服务器上执行"
  },
  "6-22": {
    "en": "Prepared Statement Example\nPreparedstatementupdateSales=\ncon.prepareStatement(\n\"UPDATE\nCOFFEESETSALES=?WHERENAME\nLIKE ？\"）;\nupdateSales.setInt\n（1，75）;\nupdateSales.setString( 2, \"Columbian\"\n）\nupdateSales.executeUpdate( );\nIt's a bit like parameterisation\n75\n`Columbian'\nUPDATE COFFEE SETSALES =?WHERE NAME LIKE?\nUPDATE COFFEE SET SALES =75 WHERE NAME LIKE\n'Columbian'",
    "zh": "准备好的语句示例\n准备好的报表更新销售=\ncon.prepareStatement(\n“更新\nCOFFEESETSALES=？WHERENAME\n喜欢？”）;\nupdateSales.setInt\n（1，75）；\nupdateSales.setString( 2, \"哥伦比亚\"\n）\nupdateSales.executeUpdate();\n这有点像参数化\n75\n“哥伦比亚”\n更新咖啡集销售=？名称在哪里？\n更新咖啡套装销售额 = 75，其中名称类似\n“哥伦比亚”"
  },
  "6-23": {
    "en": "Callable Statement Example (1)\nSyntax for defining stored procedure different for each DBMS\nSeleCt SUPPLIERS.SUP NAME，COFFEES.NAME\nfrom\nSUPPLIERS，COFFEES\nwhere\nSUPPLIERS.SUP ID = COFFEES.SUP ID\norder by SUP NAME\n-StringcreateProcedure:\n\"create procedure SHOW_SUPPLIERS as \" +\n\"seleCt SUPPLIERS.SUP NAME，COFFEES.NAME \"+\n\"from\nSUPPLIERS,COFFEES\"+\n\"where\nSUPPLIERS.SUP ID =COFFEES.SUP ID \"+\n\"order by SUP NAME\";",
    "zh": "可调用语句示例（1）\n为每个 DBMS 定义不同的存储过程的语法\n选择供应商.SUP NAME，COFFEES.NAME\n来自\n供应商，咖啡\n哪里\n供应商.SUP ID = 咖啡.SUP ID\n按 SUP 名称订购\n-String创建过程：\n“创建过程 SHOW_SUPPLIERS 为” +\n\"选择供应商.SUP名称，咖啡.名称\"+\n“从\n供应商，咖啡”+\n“哪里\n供应商.SUP ID =咖啡.SUP ID“+\n“按 SUP 名称订购”；"
  },
  "6-24": {
    "en": "Callable Statement Example (2)\nString createProcedure =\n\"create procedure SHOW_SUPPLIERS\nas\nStatement stmt = con.createStatement( );\nstmt.executeUpdate( createProcedure );\nCallableStatement cs = con.prepareCall(\nCaIl SHOW SUPPLIERS\n!(={\nResultSet rs = cs.executeQuery( );",
    "zh": "可调用语句示例（2）\n字符串创建过程 =\n“创建过程SHOW_SUPPLIERS\n作为\n语句 stmt = con.createStatement( );\nstmt.executeUpdate( createProcedure );\nCallableStatement cs = con.prepareCall(\n卡尔展会供应商\n!(={\n结果集 rs = cs.executeQuery( );"
  },
  "6-25": {
    "en": "Four possible architectures for\nJDBC\nApplications can access databases in two ways\n- Using ODBC drivers\nand existing database client libraries\n- Using JDBC API with pure Java JDBC drivers\nThere are four options\n- JDBC-ODBC Bridge plus ODBC Driver\n- A native-APl partly Java technology-enabled driver\n- Pure Java Driver for Database Middleware\n- Direct-to-Database Pure Java Driver",
    "zh": "四种可能的架构\n数据库连接\n应用程序可以通过两种方式访问数据库\n- 使用 ODBC 驱动程序\n和现有的数据库客户端库\n- 将 JDBC API 与纯 Java JDBC 驱动程序一起使用\n有四个选项\n- JDBC-ODBC 桥加上 ODBC 驱动程序\n- 本地 API 部分支持 Java 技术的驱动程序\n- 数据库中间件的纯Java驱动程序\n- 直接到数据库的纯Java驱动程序"
  },
  "6-26": {
    "en": "The JDBC-ODBCBridge\nProvides JDBC access using ODBC drivers\nODBC acts as mediating layer between\nJDBC driver and vendor's client library\n- ODBC binary code (and also sometimes database\nclient software) must be loaded onto client machine\nSome performance overheads :\ntranslation between JDBC and ODBC",
    "zh": "JDBC-ODBC 桥\n使用 ODBC 驱动程序提供 JDBC 访问\nODBC 充当中间层\nJDBC 驱动程序和供应商的客户端库\n- ODBC 二进制代码（有时还有数据库\n客户端软件）必须加载到客户端计算机上\n一些性能开销：\nJDBC 和 ODBC 之间的转换"
  },
  "6-27": {
    "en": "TheJDBC-ODBCBridge\nArchitecture\nProvides JDBC access via most ODBC drivers\nApplication\nJDBCAPI\nJDBCManager\nJDBC-ODBC Bridge\nODBCManager\nODBCDriver\nODBCDriver\nDatabase\nDatabase\nServer\nServer",
    "zh": "JDBC-ODBC桥\n建筑\n通过大多数 ODBC 驱动程序提供 JDBC 访问\n应用\n数据库接口\nJDBC管理器\nJDBC-ODBC 桥\nODBC管理器\nODBC驱动程序\nODBC驱动程序\n数据库\n数据库\n服务器\n服务器"
  },
  "6-28": {
    "en": "http://java.sun.com/products/jdbc/datasheet.html\nThe Four Drivers\nJava Application\nJDBCAPI\nJDBCDriverManager\nUsing existing\norDataSourceObject\nPureJDBC\nODBC/clientlibraries\nplatform\n个\nJDBC-ODBC\nNative API,\nPure Java\nPure Java\nBridge Driver\nJavabased\nJDBCDriver\nJDBCDriver\nODBC\nJDBCDriver\nDBClientLib\nDBClientLib\nDBMiddleware\nDatabase\nDatabase\nDatabase\nDatabase\nServer\nServer\nServer\nServer",
    "zh": "http://java.sun.com/products/jdbc/datasheet.html\n四大司机\nJava应用程序\n数据库接口\nJDBC驱动管理器\n使用现有的\n或数据源对象\n纯JDBC\nODBC/客户端库\n平台\n个\nJDBC-ODBC\n原生API，\n纯Java\n纯Java\n桥驱动器\n基于Java\nJDBC驱动程序\nJDBC驱动程序\nODBC\nJDBC驱动程序\n数据库客户端库\n数据库客户端库\n数据库中间件\n数据库\n数据库\n数据库\n数据库\n服务器\n服务器\n服务器\n服务器"
  },
  "6-29": {
    "en": "Summary\nJDBC's goal is:\nDBMS-independentinterface.\nCan access any data source without recoding\nJDBC Drivers:\n1.\nJDBC-ODBCBridge\n2.\nPartial Java driver\n3.\nPureJavadriverfordatabasemiddleware\n4.\ndirect to database pure Java driver\nJDBC supports basic SQL functionality\nJDBC is flexible, easy to manage and inexpensive",
    "zh": "总结\nJDBC 的目标是：\n独立于 DBMS 的接口。\n无需重新编码即可访问任何数据源\nJDBC 驱动程序：\n1.\nJDBC-ODBC桥\n2.\n部分Java驱动程序\n3.\n数据库中间件的纯Java驱动程序\n4.\n直接连接数据库纯Java驱动\nJDBC 支持基本的 SQL 功能\nJDBC 灵活、易于管理且价格低廉"
  },
  "6-30": {
    "en": "Using JDBC\nEXAMPLES...",
    "zh": "使用 JDBC\n例子..."
  },
  "6-31": {
    "en": "SQLite: Connecting to Database\nimport java.sql.*;\npublic claSs IMDB\nprivate static String dbFile =\n\"/E:/IMDB Database/imdb.db\";\nprivate static String film\n\"Pulp Fiction\";\npublic static void main( String[ ] args ）{\nConnection dbCon = null;\ntry {\ndbCon = DriverManager.getConnection(\n\"jdbc:sqlite:\" + IMDB.dbFile);\nString sqlCmdstr =\n\"SELECT billing, actor， gender, role\\n\" +\n\"FROM\nroles\\n\"+\n\"WHERE\ntitle =\"+ IMDB.film +\"\"\\n\"+\n\"ORDER BY billing LIMIT 15;\";",
    "zh": "SQLite：连接到数据库\n导入 java.sql.*;\n公共类 IMDB\n私有静态字符串 dbFile =\n\"/E:/IMDB 数据库/imdb.db\";\n私人静态弦膜\n《低俗小说》；\n公共静态无效主（字符串[]参数）{\n连接 dbCon = null;\n尝试{\ndbCon = DriverManager.getConnection(\n“jdbc:sqlite:” + IMDB.dbFile);\n字符串 sqlCmdstr =\n\"选择账单、演员、性别、角色\\n\" +\n“来自\n角色\\n\"+\n“哪里\n标题 =\"+ IMDB.film +\"\"\\n\"+\n“按计费限制 15 订购；”；"
  },
  "6-32": {
    "en": "Older JDBC Drivers\nJDBC Driver class had to be explicitly loaded\n- Class.forName( );\nimport java.sql.*;\npublic class IMDB {\nprivate Static String dbFile = \"/E:/IMDB Database/imdb.db\";\nprivate static String film\n三\n\"Pulp Fiction\";\npublic static void main( String[ ] args ） {\nConnectiondbCon=null;\ntry{\nClass.forName(1\n\"org.sqlite.JDBc\" ); // Load driver\ndbCon = DriverManager.getConnection(\n\"jdbc:sqlite:\" + IMDB.dbFile);",
    "zh": "较旧的 JDBC 驱动程序\n必须显式加载 JDBC 驱动程序类\n- Class.forName();\n导入 java.sql.*;\n公共类 IMDB {\n私有静态字符串 dbFile = \"/E:/IMDB 数据库/imdb.db\";\n私人静态弦膜\n三\n《低俗小说》；\npublic static void main( String[ ] args ） {\nConnectiondbCon=空；\n尝试{\n类.forName(1\n“org.sqlite.JDBc”）； // 加载驱动程序\ndbCon = DriverManager.getConnection(\n“jdbc:sqlite:” + IMDB.dbFile);"
  },
  "6-33": {
    "en": "SQLite: Making a Query\nString sqlCmdStr = \"SELECT billing,\nStatement sqlstmt = dbCon.createStatement( );\nResultSet rSet = sqlStmt.executeQuery( sqlCmdStr );\nwhile（rSet.next（））{\nint\nbilling = rSet.getInt\n\"billing\"\nString actor\n=\nrSet.getString(\n\"actor\"\n);\nString gender\nrSet.getString(\n=\n\"gender\"\nString role\nrSet.getString( \"role\"\n三\n）\nSystem.out.format(\n\"%2d1%-20sl%1sl%-20s1\\n\",\nbilling, actor, gender, role);\nrSet.close( );\nsqlStmt.close( ）;\ndbCon.close( );",
    "zh": "SQLite：进行查询\nString sqlCmdStr = \"选择账单，\n语句 sqlstmt = dbCon.createStatement( );\n结果集 rSet = sqlStmt.executeQuery( sqlCmdStr );\nwhile（rSet.next（））{\n整数\n计费 = rSet.getInt\n“账单”\n弦乐演员\n=\nrSet.getString(\n“演员”\n）；\n字符串性别\nrSet.getString(\n=\n“性别”\n字符串角色\nrSet.getString(“角色”\n三\n）\n系统.out.format(\n\"%2d1%-20sl%1sl%-20s1\\n\",\n计费、演员、性别、角色）；\nrSet.close();\nsqlStmt.close( ）;\ndbCon.close();"
  },
  "6-34": {
    "en": "SQLite: Running the Test\nC:\\JDBC>java -classpath \".;sqlite-jdbc-3.8.7.jar\" IMDB\n1 l Roth，Tim (I)\nIMIPumpkin/Ringo\n2\nPlummer, Amanda\nF\nHoneyBunny/Yolanda\n3\nLovelace,Laura\nF\nWaitress\n4\nTravolta, John (I)\nM\nVincent Vega\n1\n5\nJackson, Samuel L.\nM\nJulesWinnfield\n1\n6\nLaMarr, Phil\nM\nMarvin\n1\n7\nWhaley, Frank\n(I)\nM\nBrett\n1\n8\nSteers, Burr\nM\nRoger\n1\n9\nWillis, Bruce\nM\nButch Coolidge\n1\n10\nRhames, Ving\nM\nMarsellusWallace\n1\n11\n1\nCalderon, Paul (I)\nM\nPaul/EnglishBob\n1\n12\nGallagher, Bronagh\nF\nTrudi\n1\n13\nArquette, Rosanna\nF\nJody\n1\n14\nStoltz, Eric\nM\nLance\n1\n15\nThurman, Uma\nF l Mia Wallace\nC:\\JDBC>",
    "zh": "SQLite：运行测试\nC:\\JDBC>java -classpath \".;sqlite-jdbc-3.8.7.jar\" IMDB\n1 l 罗斯，蒂姆 (I)\nIMIP南瓜/林戈\n2\n阿曼达·普卢默\nF\n蜜兔/约兰达\n3\n劳拉·洛夫莱斯\nF\n女服务员\n4\n约翰·特拉沃尔塔（一）\n中号\n文森特·维加\n1\n5\n杰克逊，塞缪尔·L.\n中号\n朱尔斯·温菲尔德\n1\n6\n菲尔·拉马尔\n中号\n马文\n1\n7\n惠利，弗兰克\n（一）\n中号\n布雷特\n1\n8\n转向，布尔\n中号\n罗杰\n1\n9\n布鲁斯·威利斯\n中号\n布奇·柯立芝\n1\n10\n雷姆斯·文\n中号\n马塞勒斯·华莱士\n1\n11\n1\n保罗·卡尔德隆 (I)\n中号\n保罗/英格利希鲍勃\n1\n12\n布罗纳·加拉格尔\nF\n特鲁迪\n1\n13\n罗莎娜·阿奎特\nF\n乔迪\n1\n14\n埃里克·斯托尔茨\n中号\n兰斯\n1\n15\n乌玛·瑟曼\n弗·米娅·华莱士\nC:\\JDBC>"
  },
  "6-35": {
    "en": "Using a Query Template\nimport java.sql.*;\npublic claSs IMDB\nprivate static String dbFile = \"/E:/IMDB Database/imdb.db\";\nprivate static String film\n\"DialMforMurder\";\npublic static void main( String[ ］ args ） {\nConnectiondbCon=null;\ntry{\ndbCon = DriverManager.getConnection(\n\"jdbc:sqlite:\" + IMDB.dbFile) ;\nString queryTemplate = // Notice ? For title\n\"SELECT billing, actor, gender, role\\n\" +\n\"FROM\nroles\\n\"+\n\"WHERE\ntitle = ? AND\ndate= 1954\\n\"+\n\"ORDER BY billing;\";",
    "zh": "使用查询模板\n导入 java.sql.*;\n公共类 IMDB\n私有静态字符串 dbFile = \"/E:/IMDB 数据库/imdb.db\";\n私人静态弦膜\n“拨打谋杀电话”；\npublic static void main( String[ ] args ） {\nConnectiondbCon=空；\n尝试{\ndbCon = DriverManager.getConnection(\n\"jdbc:sqlite:\" + IMDB.dbFile) ;\nString queryTemplate = // 注意？对于标题\n\"选择帐单、演员、性别、角色\\n\" +\n“来自\n角色\\n\"+\n“哪里\n标题=？和\n日期= 1954\\n\"+\n“按计费方式排序；”；"
  },
  "6-36": {
    "en": "Using the Query Template\nPreparedStatement ps = dbCon.prepareStatement( queryTemplate );\nps.clearParameters( );\nps.setString( 1, IMDB.film ); // Set 1st ? in template\nResultSet rSet = ps.executeQuery( );\nwhile（rSet.next（））{\nint\nbilling = rSet.getInt\n\"billing\"\nString actor\n= rSet.getString( \"actor\"\n)；\nString gender\n= rSet.getString( \"gender\"\n）；\nString role\n=\n= rSet.getString( \"role\"\n);\nSystem.out.format(\n\"%2d1 %-24s 1 %1s l -23s 1\\n\"\nbilling, actor, gender, role);\nrSet.close( );\nps.close( );\ndbCon.close( );",
    "zh": "使用查询模板\n准备语句 ps = dbCon.prepareStatement( queryTemplate );\nps.clearParameters( );\nps.setString( 1, IMDB.film ); // 设置第一个 ?在模板中\n结果集 rSet = ps.executeQuery( );\nwhile（rSet.next（））{\n整数\n计费 = rSet.getInt\n“账单”\n弦乐演员\n= rSet.getString( \"演员\"\n)；\n字符串性别\n= rSet.getString( \"性别\"\n）；\n字符串角色\n=\n= rSet.getString( \"角色\"\n）；\n系统.out.format(\n\"%2d1 %-24s 1 %1s l -23s 1\\n\"\n计费、演员、性别、角色）；\nrSet.close();\nps.close();\ndbCon.close();"
  },
  "6-37": {
    "en": "Running the Query\n1\n.↓ Milland, Ray\nIM I Tony Wendice\n2\nKelly, Grace (I)\nF\nMargot Mary Wendice\n3\nCummings， Robert (I)\nM\nMark Halliday\n4\nWilliams，John (II)\nM\nChiefInspectorHubbard\n5\nDawson, Anthony (I)\nM\nCaptain Lesgate\n(Swann)\n6\nBritt， Leo\nM\nThe Storyteller\n7\nAllen,Patrick (I)\nM\nDetective Pearson\n8\nLeigh，George(I)\nM\nDetective Williams\n9\nAlderson, George (I)\nMI\nFirst Detective\n10\nIHughes，Robin (I)\nIMlPoliceSergeantO'Brien\nC:\\JDBC>",
    "zh": "运行查询\n1\n.↓ 雷·米兰德\n我是托尼·温迪斯\n2\n格蕾丝·凯莉（一）\nF\n玛格特·玛丽·温迪斯\n3\n卡明斯，罗伯特（一）\n中号\n马克·哈利迪\n4\n约翰·威廉姆斯 (II)\n中号\n首席督察哈伯德\n5\n安东尼·道森 (I)\n中号\n莱斯盖特船长\n（斯旺）\n6\n布里特，利奥\n中号\n讲故事的人\n7\n艾伦、帕特里克（一）\n中号\n皮尔森侦探\n8\n利，乔治（一）\n中号\n威廉姆斯侦探\n9\n乔治·奥尔德森 (I)\n心肌梗死\n第一侦探\n10\n休斯，罗宾 (I)\n警长奥布莱恩\nC:\\JDBC>"
  },
  "6-38": {
    "en": "Results by Position\nUseful when accessing unnamed attributes\n-Such as Count(*) with no AS renaming...\nResultSet\nrSet =ps.executeQuery （）;\nwhile（rSet.next()){\nint\nbilling = rSet.getInt\n(1);\nString actor\n= rSet.getString（2);\nString gender\n= rSet.getString（3);\nString role\n=rSet.getString（4);\nRecall accessing by name...\nResultSet rSet = ps.executeQuery (）;\nwhile（rSet.next()){\nint\nbilling = rSet.getInt\n\"billing\nString actor\n=rSet.getString（\n\"actor\"\nString gender\nrSet.getString( \"gender\"\nString role\n=rSet.getString( \"role\"",
    "zh": "按职位划分的结果\n访问未命名属性时很有用\n-例如没有AS重命名的Count(*)...\n结果集\nrSet =ps.executeQuery（）;\nwhile（rSet.next()){\n整数\n计费 = rSet.getInt\n(1);\n弦乐演员\n= rSet.getString（2);\n字符串性别\n= rSet.getString（3);\n字符串角色\n=rSet.getString（4);\n回想一下按名称访问...\nResultSet rSet = ps.executeQuery(）;\nwhile（rSet.next()){\n整数\n计费 = rSet.getInt\n“计费\n弦乐演员\n=rSet.getString（\n“演员”\n字符串性别\nrSet.getString(“性别”\n字符串角色\n=rSet.getString( \"角色\""
  },
  "6-39": {
    "en": "Keeping Things Tidy\nDatabaseobjectscantieuplotsofresources\n-Alwaysclose,andassoonaspossible\nUsefinally{}toensureresources alwaysfreed\neven in event of exception\ntry\ntry{\n/*\n//\nDo some work\nDo some work\ncatch(Exception e）{\n*/\n//\nHandle exception\n}finally{\nfinally{\n/*\n1/\nFree resources\n￥\nFree resources\n*",
    "zh": "保持物品整洁\n数据库对象资源图\n- 永远关闭，尽快\n使用finally{}确保资源始终被释放\n即使出现异常情况\n尝试\n尝试{\n/*\n//\n做一些工作\n做一些工作\ncatch(异常e）{\n*/\n//\n处理异常\n}终于{\n最后{\n/*\n1/\n免费资源\n￥\n免费资源\n*"
  },
  "6-40": {
    "en": "Nested try {} finally {} Blocks\nConnection dbCon = null;\ntry{\ndbCon = DriverManager.getConnection( \"jdbc:sqlite:imdb.db\" );\nPreparedStatement ps = null;\ntry {\nps = dbCon.prepareStatement( queryTemplate );\nResultSet rSet = null;\ntry {\nrSet = ps.executeQuery( );\nwhile（ rSet.next（））{...\nfinally {\nif (rSet != null) rSet.close( );\nfinally{\nif (ps != null) ps.close( ）;\nfinally{\nif(dbCon!=1\nnull） dbCon.close( ）;\n50",
    "zh": "嵌套 try {} finally {} 块\n连接 dbCon = null;\n尝试{\ndbCon = DriverManager.getConnection( \"jdbc:sqlite:imdb.db\" );\n准备语句 ps = null;\n尝试{\nps = dbCon.prepareStatement( 查询模板 );\n结果集 rSet = null;\n尝试{\nrSet = ps.executeQuery( );\nwhile（ rSet.next（））{...\n最后{\nif (rSet != null) rSet.close( );\n最后{\nif (ps != null) ps.close( ）;\n最后{\n如果（dbCon！= 1\nnull） dbCon.close( ）;\n50"
  },
  "6-41": {
    "en": "Keeping Things Tidy: Java try( )\ntry-with-resources handles close properly\n-try(object) { ...} or try(object; object; ..) ( ..}\n-Objectmustbe a Closableobject\ntry (Connection dbCon = DriverManager.getConnection(\n\"jdbc:sqlite:\"+IMDB.dbFile)){\ntry (PreparedStatement ps=\ndbCon.prepareStatement(queryTemplate))（\ntry\n(ResultSet rSet =ps.executeQuery()){\nwhile（rSet.next（））{...)",
    "zh": "保持事物整洁：Java try( )\ntry-with-resources 句柄正确关闭\n-try(对象) { ...} 或 try(对象; 对象; ..) ( ..}\n- 对象必须是可关闭对象\n尝试（连接 dbCon = DriverManager.getConnection（\n\"jdbc:sqlite:\"+IMDB.dbFile)){\n尝试（PreparedStatement ps=\ndbCon.prepareStatement(queryTemplate))（\n尝试\n(结果集 rSet =ps.executeQuery()){\nwhile（rSet.next（））{...)"
  },
  "6-42": {
    "en": "Managing Transactions\ntry\ndbCon.setAutoCommit( false);\nString sqlStr = \"INSERT INTO roles\nStatement sqlstmnt = dbCon.createStatement();\nsqlstmnt.executeUpdate(sqlStr);\nsqlstmnt.close();\ndbCon.commit（）;\ncatch (Exception e)\ntry\ndbCon.rollback();\ncatch （Exception e)...)\nfinally{\ndbCon.close();",
    "zh": "管理交易\n尝试\ndbCon.setAutoCommit(假);\nString sqlStr = \"插入角色\n语句 sqlstmnt = dbCon.createStatement();\nsqlstmnt.executeUpdate(sqlStr);\nsqlstmnt.close();\ndbCon.commit（）;\n捕获（异常 e）\n尝试\ndbCon.rollback();\n捕获（异常 e)...)\n最后{\ndbCon.close();"
  },
  "6-43": {
    "en": "Accessing a MySQL DB with JDBC\nConnectiondbConn=null;\ntry{\nString dbDriver =\n\"com.mysql.jdbc.Driver\" ;\nStringdbName\n=\n\"scc201\";\nString dbUser\n=\n\"root\";\nString dbPasswd\n\"sysadmin\";\nString dbURL\n\"jdbc:mysql://localhost/\" ;\nClass.forName( dbDriver ); // Load driver if needed\ndbConn =DriverManager.getConnection\n(dbURL\n+ dbName +\n\"?user=\"\n+dbUser+\n\"&password=\" + dbPasswd ) ;\nNote:\nDefaultpasswordforrooton Linuxinstallsisnormallysysadmin\nYouwould normallycreatea newuser and grantprivileges...",
    "zh": "使用 JDBC 访问 MySQL 数据库\nConnectiondbConn=null;\n尝试{\n字符串 dbDriver =\n“com.mysql.jdbc.Driver”;\n字符串数据库名称\n=\n“scc201”；\n字符串数据库用户\n=\n“根”；\n字符串 dbPasswd\n“系统管理员”；\n字符串 dbURL\n“jdbc:mysql://localhost/”;\nClass.forName( dbDriver ); // 如果需要加载驱动程序\ndbConn =DriverManager.getConnection\n(dbURL\n+ 数据库名称 +\n“？用户=”\n+数据库用户+\n\"&password=\" + dbPasswd ) ;\n注意：\nLinux 安装上 root 的默认密码通常是 sysadmin\n您通常会创建一个新用户并授予权限..."
  },
  "6-44": {
    "en": "Microsoft.NET SQL API with C#\nusing\nSystem.Data;\nusing System.Data.SQL;\npublic class DataBase\npublic static void Main()\nstring db=\"Integrated Security=SSPI;DATABASE=MyDB;SERVER=localhost;\";\nstring query =\"SELECT * FRoM Films\";// Could be multiple tables, etc.\nSQLDataAdapter films = new SQLDataAdapter( query，db ）;\nDataSet dataset=newDataSet();\nfilms.Fill(dataset,\"Films\");// Films just a name for dataset\nforeach(DataRow row in dataset.Tables[\"Films\"].Rows)\n//Table Films\nConsole.WriteLine(\"{O}\",row.ItemArray[O].ToString());// First Col.\ndataset.Tables[\"Films\"].Rows.Add( entry);// Table Films\nfilms.Update( dataset,\"Films\");// Films is the dataset name",
    "zh": "使用 C# 的 Microsoft.NET SQL API\n使用\n系统.数据；\n使用 System.Data.SQL；\n公共类数据库\n公共静态无效Main（）\nstring db=\"集成安全性=SSPI;DATABASE=MyDB;SERVER=localhost;\";\nstring query =\"SELECT * FRoM Films\";// 可以是多个表等\nSQLDataAdapter 影片 = new SQLDataAdapter( 查询，db ）;\n数据集 dataset=newDataSet();\nfilms.Fill(dataset,\"Films\");// Films 只是数据集的名称\nforeach(DataRow row in dataset.Tables[\"Films\"].Rows)\n//桌膜\nConsole.WriteLine(\"{O}\",row.ItemArray[O].ToString());// 第一列\ndataset.Tables[\"Films\"].Rows.Add(entry);//表电影\nfilms.Update(dataset,\"Films\");//Films为数据集名称"
  },
  "7-1": {
    "en": "Normalisation",
    "zh": "正常化"
  },
  "7-2": {
    "en": "Normalisation\nA process which takes a relation schema through a s\ncertify whether it satisfies a certain normal form\nProceedsina topdownfashion\nEvaluateseachrelationagainstthecriteriafornorma\nDecomposes relations as necessary\nInitially three normal forms: 1NF, 2NF, 3NF\nNowalso\nA stronger definition of 3NF: Boyce-Codd normal forr\nPlus4NFand5NF\nWe will cover 1NF, 2NF, 3NF and BCNF",
    "zh": "标准化\n通过 s 获取关系模式的过程\n证明它是否满足某种范式\n自上而下时尚的进展\n根据范数标准评估每个关系\n根据需要分解关系\n最初有三种范式：1NF、2NF、3NF\n现在也\n3NF 的更强定义：Boyce-Codd 正态分布\n加4NF和5NF\n我们将涵盖 1NF、2NF、3NF 和 BCNF"
  },
  "7-3": {
    "en": "First Normal Form\nTwo requirements\n- The domain of an attribute must include only at\n- The value of any attribute in a tuple must be a si\nthe domain of that attribute\nDisallowsmulti-valuedattributes,composit\nandtheircombinations\n- An attribute value for a single tuple cannot be a\na tuple of values or a combination of both\n-Nonestedrelations\nNowconsideredpartofformaldefinitionof",
    "zh": "第一范式\n两个要求\n- 属性的域必须仅包含在\n- 元组中任何属性的值必须是 si\n该属性的域\n不允许多值数据属性、复合\n以及它们的组合\n- 单个元组的属性值不能是\n值的元组或两者的组合\n-非嵌套关系\n现在被认为是正式定义的一部分"
  },
  "7-4": {
    "en": "These forms are NoT all\nHere's an example of a multi-valued field : Ma\nName\nMarks\nJohn\n56\n45\n12\n78\nJames\n76\n4\n23\nHere'sanexampleofastructuredorcompoundfiel\nAddress\nName\nNumber\nSName\nS7\nMary\n10\nMain\nR\nSophie\n34\nGreen\nCre\nSName : \"Street\" name; SType : \"Street\" typ",
    "zh": "这些形式并不是全部\n这是多值字段的示例：Ma\n名称\n马克\n约翰\n56\n45\n12\n78\n詹姆斯\n76\n4\n23\n这是结构化或复合字段的示例\n地址\n名称\n数量\nS名称\nS7\n玛丽\n10\n主要\n右\n苏菲\n34\n绿色\n克里\nSName : “街道”名称； SType：“街道”类型"
  },
  "7-5": {
    "en": "...and this form is NoT all\nFinally, here's an example of both\na repeating and structured field : Children\nChildrei\nE#Name\nGender\nC#\nChil\n1\nJe\nSmith\nF\n2\n1\nS\n3\nM\n1\nJe\n2\nJones\nM\n2\nJa",
    "zh": "...这种形式并不是全部\n最后，这是两者的示例\n重复且结构化的领域：儿童\n柴尔德雷伊\nE#名称\n性别\nC#\n奇尔\n1\n杰\n史密斯\nF\n2\n1\nS\n3\n中号\n1\n杰\n2\n琼斯\n中号\n2\n贾"
  },
  "7-6": {
    "en": "1 NF: Example\nConsider the relation schema for dep\nDEPARTMENT ( DName, HoD, NoOfEmps, DLocati\nDEPARTMENT\nDName\nHoD\nNoOfEmps\nDName=DeptName\nComputer\nJ. Smith\n150\nScience\nHoD=Headof Dept\nNoOfEmps=Num.of\nPhysics\nP. Taylor\n95\nEmployees\nDLocations = Dept\nEngineering\nL.Jackson\n100\nLocations\nNotice a department can be in multiple\nthereforeDLocationsisamulti-valued:",
    "zh": "1 NF：示例\n考虑 dep 的关系模式\n部门（DName、HoD、NoOfEmps、DLocat\n部门\nD 名称\n霍德\n雇员人数\nDName=部门名称\n电脑\nJ·史密斯\n150\n科学\nHoD=部门主管\nNoOfEmps=Num.of\n物理学\nP·泰勒\n95\n员工\nD位置 = 部门\n工程\n杰克逊\n100\n地点\n注意一个部门可以有多个\n因此DLocations是多值的："
  },
  "7-7": {
    "en": "1 NF: Solution Techniqu\nRemovetheattributethatviolates1NFir\nPlace it in a separaterelationR2 alongw\nprimary key from R1\n·Thisis known asprimarykey propagatiol",
    "zh": "1 NF：解决方案技术\n删除违反 1NFir 的属性\n将其放在单独的关系 R2 中\nR1 的主键\n·这被称为主键传播"
  },
  "7-8": {
    "en": "1 NF: Solution Techniqi\nDEPARTMENT\nDName\nHo\nComputer\nWecanfollowsymboliclinkfrom\nJ.Sm\nScience\nDEPARTMENTtODEPTLOCATIONSif\nwe need to find location(s) for a\nPhysics\nP. Ta\ndepartment\nEngineering\nL. Jacl\nDEPT_LOCATIONS\nDName\nNotice that the only candidate\nComputerScience\nkey available is the whole tuple:\nComputer Science\nneedboth attributestofind\nunique entry\nPhysics\nEngineering",
    "zh": "1 NF：解决方案技术\n部门\nD 名称\n何\n电脑\n我们可以跟随符号链接\n斯姆\n科学\n部门到部署地点Sif\n我们需要找到一个或多个位置\n物理学\nP·塔\n部门\n工程\nL·雅克\nDEPT_LOCATIONS\nD 名称\n请注意，唯一的候选人\n计算机科学\n可用的键是整个元组：\n计算机科学\n需要两个属性才能找到\n独特的条目\n物理学\n工程"
  },
  "7-9": {
    "en": "1 NF: Solution Techniqu\nExpandkeyso therewillbe aseparatetu\noriginalrelationforeachvalueofmulti-v\ncomposite attribute\n- For example, expand primary key for DEPAR\nincludeDLocation\nHasdisadvantage ofintroducingredund",
    "zh": "1 NF：解决方案技术\n展开键，这样就会有单独的\n多 v 的每个值的原始关系\n复合属性\n- 例如，扩展DEPAR的主键\n包含D位置\n引入冗余的缺点"
  },
  "7-10": {
    "en": "1 NF: Solution Techniqu\nDEPARTMENT\nDName\nHoD\nNoOfEmps\nComputer\nTwo places to update\nJ. Smith\n150\nScience\nif Comp Sci. changes:\nComputer\nJ. Smith\n150\n·HoD\nScience\n·Number of employees\nPhysics\nP. Taylor\n95\nNote: the primary key\nEngineering\nL. Jackson\n100",
    "zh": "1 NF：解决方案技术\n部门\nD 名称\n霍德\n雇员人数\n电脑\n更新两个地方\nJ·史密斯\n150\n科学\n如果计算机科学。变化：\n电脑\nJ·史密斯\n150\n·HoD\n科学\n·员工人数\n物理学\nP·泰勒\n95\n注：主键\n工程\nL·杰克逊\n100"
  },
  "7-11": {
    "en": "1 NF: Solution Techniqi\nIf maximum number of values n is knc\nmulti-valued attribute, replace it by n\nattributes\nFor example, if at most three location\nfor department, replace DLocations w\nDLocation1, DLocation2 and DLocatio\nHas disadvantage of introducing NULL\ndepartments have fewer than three lo",
    "zh": "1 NF：解决方案技术\n如果值的最大数量 n 为 knc\n多值属性，用n替换\n属性\n例如，如果最多三个位置\n对于部门，将 DLocations 替换为\nDLocation1、DLocation2 和 DLocation\n存在引入 NULL 的缺点\n部门少于三个"
  },
  "7-12": {
    "en": "Apply solution 3 to studen\nName\nMarks\nJohn\n56\n45\n12\n78\nJames\n76\n4\n23\nName\nM1\nM2\nM3\nM4\nM\nJohn\n56\n45\n12\n78\nNUI\nJames\n76\n4\n23\nNULL\nNUI",
    "zh": "将解决方案 3 应用于学生\n名称\n马克\n约翰\n56\n45\n12\n78\n詹姆斯\n76\n4\n23\n名称\nM1\nM2\nM3\nM4\n中号\n约翰\n56\n45\n12\n78\n努伊\n詹姆斯\n76\n4\n23\n空值\nNUI"
  },
  "7-13": {
    "en": "This example is a similar to solution 3, but no\nWe have a non-repeating compound structu\nso solution is quite simple\nAddress\nName\nNumber\nSName\nS\nMary\n10\nMain\nR\nSophie\n34\nGreen\nCre\nName\nNumber\nSName\nS\nMary\n10\nMain\nR\nSophie\n34\nGreen\nCre",
    "zh": "此示例与解决方案 3 类似，但没有\n我们有一个非重复的复合结构\n所以解决方案很简单\n地址\n名称\n数量\nS名称\nS\n玛丽\n10\n主要\n右\n苏菲\n34\n绿色\n克里\n名称\n数量\nS名称\nS\n玛丽\n10\n主要\n右\n苏菲\n34\n绿色\n克里"
  },
  "7-14": {
    "en": "Which technique is bet\nThe first is better\n- Does not suffer from redundancy\n- No limit placed on maximum number\n·If second solution is chosen it will b\ndecomposed into first solution duri\nsubsequent normalisation steps",
    "zh": "哪种技术是下注\n第一个比较好\n- 不存在冗余问题\n- 最大数量没有限制\n·如果选择第二种解决方案，则会\n分解为第一个解决方案\n随后的标准化步骤"
  },
  "7-15": {
    "en": "Technique 1: graphical repres\nWe see a relation not in first normai forn\nIt has two attributes not only multi-valued,\nbut also structured (i.e. non-atomic)\nEmployee\nE#\nName\nJobHistory\nBirthDate\nGeng\nJ#\nDates\nCompany\nPosition\nSala\nRepeatonceperJob\nC#\nChild Name\nBirth\n01/02/2016\nRepeatonceperChild",
    "zh": "技术 1：图形表示\n我们看到的关系不是第一范式\n它不仅具有多值两个属性，\n但也是结构化的（即非原子的）\n员工\nE#\n名称\n工作经历\n出生日期\n耿\nJ#\n枣子\n公司简介\n职位\n萨拉\n每个作业重复一次\nC#\n孩子姓名\n出生\n2016年1月2日\n每个孩子重复一次"
  },
  "7-16": {
    "en": "More than one position per c\nEmployee\nE#\nName\nJobHistory\nBirth Date\nGend\nJ#\nStartDate\nEnd Date\nPosition\nComp\nRepeatonceperJob\nP#\nJob Title\nSala\nC#\nChild Name\nBirth\nRepeatonceperChild",
    "zh": "每 c 多个位置\n员工\nE#\n名称\n工作经历\n出生日期\n根德\nJ#\n开始日期\n结束日期\n职位\n比较\n每个作业重复一次\nP#\n职位名称\n萨拉\nC#\n孩子姓名\n出生\n每个孩子重复一次"
  },
  "7-17": {
    "en": "Propagate Primary Ke\nEmployee\nE#\nNlame\nJobHistory\nBirth Date\nGend\nE#\nJ#\nartDate\nEnd Date\nPosition\nComp\nRepeatonceperJob\nP#\nJob Title\nSala\nE#\nC#\nuName\nBirth\nRepeatonceperChild",
    "zh": "传播初级Ke\n员工\nE#\n尼拉梅\n工作经历\n出生日期\n根德\nE#\nJ#\n艺术日期\n结束日期\n职位\n比较\n每个作业重复一次\nP#\n职位名称\n萨拉\nE#\nC#\n你的名字\n出生\n每个孩子重复一次"
  },
  "7-18": {
    "en": "Chop Off Branches\nEmployee\nE#\nName\nJob History\nBirthDate\nGend\nE#\nJ#\nartDate\nEnd Date\nPosition\nComp\nRepeatonceperJob\nP#\nJob Title\nSala\nE#\nC#\nuName\nBirthD\nRepeatonceperChild",
    "zh": "砍掉树枝\n员工\nE#\n名称\n工作经历\n出生日期\n根德\nE#\nJ#\n艺术日期\n结束日期\n职位\n比较\n每个作业重复一次\nP#\n职位名称\n萨拉\nE#\nC#\n你的名字\n出生D\n每个孩子重复一次"
  },
  "7-19": {
    "en": "Chop Off Branches\nEmployee\nEmployee（E#,Name,BirthDate\nE#\nName\nBirth Date\nGend",
    "zh": "砍掉树枝\n员工\n员工（E#,姓名,生日\nE#\n名称\n出生日期\n根德"
  },
  "7-20": {
    "en": "Sub-Trees\nNowweturnourattentiontothebranch\ncorrectly the sub-trees,and repeat the p\nThe \"children\" tree has no multi-valued\nand no non-atomic attributes. Therefore\nfinished, and have another relation in 1N\nChildren (E#, C#, Child name, Birth Date, Gender )\nE#\nC#\nChildName\nBirthDate",
    "zh": "子树\n现在我们把注意力转向分支\n正确的子树，并重复p\n“孩子”树没有多值\n并且没有非原子属性。因此\n完成了，还有一个 1N 的关系\n儿童（E#、C#、儿童姓名、出生日期、性别）\nE#\nC#\n孩子名字\n出生日期"
  },
  "7-21": {
    "en": "Job History - still more to\nJobHistoryrelationnotin1NF\n-Stillhasamulti-valuedandnon-atomicattril\nRepeat the process...\n- But what key should we propagate?\nE#\nJ#\nStartDate\nEnd Date\nPositi\nRepeatonceperJob\nP#\nJobTi",
    "zh": "工作经历 - 还有更多\n工作历史关系notin1NF\n-仍然具有多值和非原子属性\n重复该过程...\n- 但是我们应该传播什么密钥？\nE#\nJ#\n开始日期\n结束日期\n波西蒂\n每个作业重复一次\nP#\n作业Ti"
  },
  "7-22": {
    "en": "Technique 1 in Deati\nWhat if don't propagate primary key to s\nConsidertheEmployeeand Childrenrelatior\nChildren\nE#\nName\nGender\nC#\nChil\n1\nJe\n1\nSmith\nF\n2\n3\n1\nJe\n2\nJones\nM\n2",
    "zh": "德蒂的技巧 1\n如果不将主键传播到 s 会怎样\n考虑员工和儿童的关系\n儿童\nE#\n名称\n性别\nC#\n奇尔\n1\n杰\n1\n史密斯\nF\n2\n3\n1\n杰\n2\n琼斯\n中号\n2"
  },
  "7-23": {
    "en": "Technique 1 in Deati\nWhat if don't propagateprimary key to s\nConsidertheEmployeeandChildrenrelatior\nChildren\n扫\nName\nGender\nC#\nChil\n1\nJe\n1\nSmith\nF\n2\n3\n1\nJe\n2\nJones\nM\n2",
    "zh": "德蒂的技巧 1\n如果不将主键传播到 s 会怎样\n考虑员工和儿童的关系\n儿童\n扫\n名称\n性别\nC#\n奇尔\n1\n杰\n1\n史密斯\nF\n2\n3\n1\n杰\n2\n琼斯\n中号\n2"
  },
  "7-24": {
    "en": "... we end up with these re\nEmployee is still ok\nEMPLOYEE\n扫\nNC\n1\nSn\n2\nJo\nIn Children\n- C# is no longer sufficient to act as a key\nMore importantly, lost symbolic link betweel\n(parent) and child\nCHILDREN\nC#\n1\n2\n3\n2",
    "zh": "...我们最终得到了这些重新\n员工还好\n员工\n扫\n数控\n1\n锡\n2\n乔\n在儿童中\n- C# 不再足以充当关键\n更重要的是，丢失了之间的符号链接\n（父母）和孩子\n儿童\nC#\n1\n2\n3\n2"
  },
  "7-25": {
    "en": "Another 1NF exampi\nEMP_PROJ\n(Notin1NF:Nestedrelation)\nunN IN\nEmpName\nPNur\nEMP_PROJ\n(In1NFusing technique2)\nNI Num\nEmpName\nPNuI\n(In 1NF using technique 1)\nIfyo\nthe\nEMPLOYEE\nyou\nwnN IN\nEmpName\nYou\nEMP_PROJ\ngen\nsee\nNI Num\nPNum\nHours",
    "zh": "另一个 1NF 例子\nEMP_项目\n（Notin1NF：嵌套关系）\n联合国IN\n员工姓名\nPNur\nEMP_项目\n（In1NF使用技术2）\nNI编号\n员工姓名\n普努尔\n（在 1NF 中使用技术 1）\n伊菲奥\n的\n员工\n你\n温宁\n员工姓名\n你\nEMP_项目\n根\n看到\nNI编号\nPN数\n时间"
  },
  "7-26": {
    "en": "An Example..\nThe Starting Point..\nProjects\nNI Num\nEmpName\nPnum\nHo\n1234\nAndrew\n1\n3456\nJohn\n1\n3456\nJohn\n2\n5678\nLaurent\n1\n5678\nLaurent\n2\n7890\nSteve\n1\n7890\nSteve\n2\n7890\nSteve\n3",
    "zh": "一个例子..\n起点..\n项目\nNI编号\n员工姓名\n普努姆\n何\n1234\n安德鲁\n1\n3456\n约翰\n1\n3456\n约翰\n2\n5678\n洛朗\n1\n5678\n洛朗\n2\n7890\n史蒂夫\n1\n7890\n史蒂夫\n2\n7890\n史蒂夫\n3"
  },
  "7-27": {
    "en": "An Example..\nThe Starting Point...\nProjects\nNI Num\nEmpName\nPnum\nHo\n1234\nAndrew\n3456\nJohn\n1\n3456\nJohn\n2\n5678\nLaurent\n1\n5678\nLaurent\n2\n7890\nSteve\n1\n7890\nSteve\n2\n7890\nSteve\n3\nTotal =15",
    "zh": "一个例子..\n起点...\n项目\nNI编号\n员工姓名\n普努姆\n何\n1234\n安德鲁\n3456\n约翰\n1\n3456\n约翰\n2\n5678\n洛朗\n1\n5678\n洛朗\n2\n7890\n史蒂夫\n1\n7890\n史蒂夫\n2\n7890\n史蒂夫\n3\n总计=15"
  },
  "7-28": {
    "en": "As a diagram...\nEmployee\nNINum\nEmpName\nProject\nRepeatoncep\nPNum\nHours\nRepeat onceper Project\nWe can see these must be keys...",
    "zh": "作为图表...\n员工\nNINum\n员工姓名\n项目\n重复一次\nPN数\n时间\n每个项目重复一次\n我们可以看到这些一定是关键......"
  },
  "7-29": {
    "en": "Change to 1NF...\nEmployee\nNINum\nEmpName\nProjec\nRepeatoncep\nPNum\nHours\nNI NUM\nProjectKey\nRepeat once per Project\nKey forProject must now be\n{NI_NUM, Pnum }",
    "zh": "更改为 1NF...\n员工\nNINum\n员工姓名\n项目\n重复一次\nPN数\n时间\n尼努姆\n项目密钥\n每个项目重复一次\n项目的密钥现在必须是\n{NI_NUM，Pnum }"
  },
  "7-30": {
    "en": "In 1NF\nEmployee\nNI Num\nEmpName\nRepeat once per Employee\nProject\nNINum\nPNum\nHours\nRepeatonceperProject",
    "zh": "在1NF中\n员工\nNI编号\n员工姓名\n每个员工重复一次\n项目\nNINum\nPN数\n时间\n每个项目重复一次"
  },
  "7-31": {
    "en": "With Some Values..\nNI Num\nPnum\nNINum\nEmpName\n1234\n1\n1234\nAndrew\n3456\n1\n3456\nJohn\n3456\n2\n5678\nLaurent\n5678\n1\n7890\nSteve\n5678\n2\n7890\n1\n7890\n2\n7890\n3\nWecanconfirmwehavealldata:\n- All NI Numbers and Names\n- Number of hours sum to expected num",
    "zh": "具有一些价值观..\nNI编号\n普努姆\nNINum\n员工姓名\n1234\n1\n1234\n安德鲁\n3456\n1\n3456\n约翰\n3456\n2\n5678\n洛朗\n5678\n1\n7890\n史蒂夫\n5678\n2\n7890\n1\n7890\n2\n7890\n3\n我们可以确认我们拥有所有数据：\n- 所有 NI 编号和名称\n- 小时数总和为预期数"
  },
  "7-32": {
    "en": "Would other structures\nPnum\nNI Num\nEmpName\n1\n1234\nAndrew\n1\n3456\nJohn\n2\n5678\nLaurent\n1\n7890\nSteve\n2\n1\n2\n3\nIfwe don'tpropagatekey (NI_NuM)we see:\n- Can no longer match projects to Empio\n- Have duplicate rows, which we know is",
    "zh": "其他结构是否可以\n普努姆\nNI编号\n员工姓名\n1\n1234\n安德鲁\n1\n3456\n约翰\n2\n5678\n洛朗\n1\n7890\n史蒂夫\n2\n1\n2\n3\n如果我们不传播密钥（NI_NuM），我们会看到：\n- 无法再将项目与 Empio 匹配\n- 有重复的行，我们知道是"
  },
  "7-33": {
    "en": "1NF EXAMPLE II",
    "zh": "1NF 示例二"
  },
  "7-34": {
    "en": "Recap: First Normal Fo\nTwo requirements\n- The domain of an attribute must include only at\n- The value of any attribute in a tuple must be a si\nthe domain of that attribute\nDisallows multi-valued attributes, composit\nandtheircombinations\n- An attribute value for a single tuple cannot be a\na tuple of values or a combination of both\nNo nested relations\nNowconsideredpartofformaldefinitionof",
    "zh": "回顾：第一范式 Fo\n两个要求\n- 属性的域必须仅包含在\n- 元组中任何属性的值必须是 si\n该属性的域\n不允许多值属性、复合\n以及它们的组合\n- 单个元组的属性值不能是\n值的元组或两者的组合\n无嵌套关系\n现在被认为是正式定义的一部分"
  },
  "7-35": {
    "en": "Supplier Example\nThis is clearly not in 1NF\nPart\nSupplier\nSupplierLocation\nPart#\n1\nAcme\nLondon\n2\n3\n1\nAjax\nBristol\n3\n1\nAmco\nGlasgow\n2\nJamco\nGlasgow\n1",
    "zh": "供应商示例\n这显然不属于 1NF\n部分\n供应商\n供应商地点\n部分#\n1\n埃克梅\n伦敦\n2\n3\n1\n阿贾克斯\n布里斯托尔\n3\n1\n阿姆科\n格拉斯哥\n2\n贾姆科\n格拉斯哥\n1"
  },
  "7-36": {
    "en": "Saw Three Solutions\nFor multi-valued/ composite attribu\n1.Split such attributesinto new relatio\n2.Repeatkey for eachsuch attributes\n3. if maximum number of such attribut\n·Replace with n atomic attributes A1, A2,",
    "zh": "看到了三种解决方案\n对于多值/复合属性\n1.将这些属性拆分成新的关系\n2.对每个此类属性重复键\n3. 如果该属性的最大数量\n·替换为n个原子属性A1，A2，"
  },
  "7-37": {
    "en": "Supplier Example: Soluti\nSplit such attributes into new relatic\nPart\nSupplier\nSupplierLocation\nPart#\n1\nAcme\nLondon\n2\n3\n1\nAjax\nBristol\n3\n1\nAmco\nGlasgow\n2\nJamco\nGlasgow\n1",
    "zh": "供应商示例：Soluti\n将这些属性拆分为新的关系\n部分\n供应商\n供应商地点\n部分#\n1\n埃克梅\n伦敦\n2\n3\n1\n阿贾克斯\n布里斯托尔\n3\n1\n阿姆科\n格拉斯哥\n2\n贾姆科\n格拉斯哥\n1"
  },
  "7-38": {
    "en": "Split such attributes into new\nCatalogue\nSupplier\nLocation\nPart\nPart#\nStock\nPart\nSupplier\nSupplierLocation\nPart#\n1\nAcme\nLondon\n2\n3",
    "zh": "将这些属性拆分为新的\n目录\n供应商\n地点\n部分\n部分#\n库存\n部分\n供应商\n供应商地点\n部分#\n1\n埃克梅\n伦敦\n2\n3"
  },
  "7-39": {
    "en": "Split such attributes into new\nCatalogue\nSupplier\nLocation\nPart\nSupplier\nPart#\nStock\nCatalogue\nPart\nSupplier\nLocation\nSupplier\nPart#",
    "zh": "将这些属性拆分为新的\n目录\n供应商\n地点\n部分\n供应商\n部分#\n库存\n目录\n部分\n供应商\n地点\n供应商\n部分#"
  },
  "7-40": {
    "en": "Supplier Example: Solut\nSplit such attributes into new relatic\nPART\nSupplier\nAcme\nAcme\nAcme\nCatalogue\nSupplier\nSupplierLocation\nAjax\nAcme\nLondon\nAjax\nAjax\nBristol\nAmco\nAmco\nGlasgow\nAmco\nJamco\nGlasgow\nJamco",
    "zh": "供应商示例：Solut\n将这些属性拆分为新的关系\n部分\n供应商\n埃克梅\n埃克梅\n埃克梅\n目录\n供应商\n供应商地点\n阿贾克斯\n埃克梅\n伦敦\n阿贾克斯\n阿贾克斯\n布里斯托尔\n阿姆科\n阿姆科\n格拉斯哥\n阿姆科\n贾姆科\n格拉斯哥\n贾姆科"
  },
  "7-41": {
    "en": "Supplier Example: Solut\nRepeat key for each such attributes\nPart\nSupplier\nSupplierLocation\nPart#\n1\nAcme\nLondon\n2\n3\nAjax\nBristol\n1\nAmco\nGlasgow\n2\nJamco\nGlasgow\n1",
    "zh": "供应商示例：Solut\n对每个此类属性重复键\n部分\n供应商\n供应商地点\n部分#\n1\n埃克梅\n伦敦\n2\n3\n阿贾克斯\n布里斯托尔\n1\n阿姆科\n格拉斯哥\n2\n贾姆科\n格拉斯哥\n1"
  },
  "7-42": {
    "en": "Supplier Example: Solut\nRepeat key for each such attributes\nSupplier\nSupplierLocation\nPart#\nAcme\nLondon\n1\nAcme\nLondon\n2\nAcme\nLondon\n3\nAjax\nBristol\n1\nAjax\nBristol\n3\nAmco\nGlasgow\n1\nAmco\nGlasgow\n2\nJamco\nGlasgow\n1",
    "zh": "供应商示例：Solut\n对每个此类属性重复键\n供应商\n供应商地点\n部分#\n埃克梅\n伦敦\n1\n埃克梅\n伦敦\n2\n埃克梅\n伦敦\n3\n阿贾克斯\n布里斯托尔\n1\n阿贾克斯\n布里斯托尔\n3\n阿姆科\n格拉斯哥\n1\n阿姆科\n格拉斯哥\n2\n贾姆科\n格拉斯哥\n1"
  },
  "7-43": {
    "en": "Which technique is bet\nThe first is better\n- Does not suffer from redundancy\n- No limit placed on maximum number\nIf secondsolution is chosenitwill b\ndecomposed into first solution durii\nsubsequent normalisation steps",
    "zh": "哪种技术是下注\n第一个比较好\n- 不存在冗余问题\n- 最大数量没有限制\n如果选择第二种解决方案，它将 b\n分解为第一个解决方案 durii\n随后的标准化步骤"
  },
  "8-1": {
    "en": "Second Normal Fol",
    "zh": "第二正常福尔"
  },
  "8-2": {
    "en": "Take it Step by Step\nAlways go through each normal forr\n- Don't skip ahead or try to combine ste\nFirst Normal Form (1NF), then...\nSecond Normal Form (2NF), then...\nThird Normal Form (3NF)\netc.",
    "zh": "一步一步来\n始终经历每一个正常的时间\n- 不要跳过或尝试组合步骤\n第一范式 (1NF)，然后...\n第二范式（2NF），那么……\n第三范式 (3NF)\n等等"
  },
  "8-3": {
    "en": "A relation in first normal\nSupplier\nPart#\nSupp\nImagine a company\nAcme\n1\nneeding to track part\nsuppliers, we have\nAcme\n2\nSupplier\nselling us parts\nAcme\n3\nSupplierLocation\nAjax\n1\nwhere they are\nStock\nAjax\n3\nquantity of each part\nthey have in stock\nAmco\n1\nAmco\n2\nNow : Can you identify\nthe candidate keys and\nJamco\n1\nchoose a primary key?\nWe are making some assumpti\n-without looking\nA) Supplier onlyexists in one\nB) Location canbe home to n\nat next slides",
    "zh": "第一范式中的关系\n供应商\n部分#\n补充\n想象一家公司\n埃克梅\n1\n需要跟踪部分\n供应商，我们有\n埃克梅\n2\n供应商\n向我们出售零件\n埃克梅\n3\n供应商地点\n阿贾克斯\n1\n他们在哪里\n库存\n阿贾克斯\n3\n各部分数量\n他们有库存\n阿姆科\n1\n阿姆科\n2\n现在：你能认出\n候选键和\n贾姆科\n1\n选择主键？\n我们正在做一些假设\n-不看\nA) 供应商仅存在于一个\nB) 位置可以是 n 的所在地\n在下一张幻灯片中"
  },
  "8-4": {
    "en": "Sup\nPart#\nLoc\nStock\nKey?\n0\n0\n0\n1\n0\n0\n1\n0\n0\n0\n1\n1\n0\n1\n0\n0\n0\n1\n0\n1\nAllpossible\n0\n1\n1\n0\n0\n1\n1\n1\nWould eachcomb\n1\n0\n0\n0\nused as a key,\n1\n0\n0\n1\nreturn duplicates\n1\n0\n1\n0\n...if comb\n1\n0\n1\n1\nreturn\n1\n1\n0\n0\nit's not\n1\n1\n0\n1\n1\n1\n1\n0\n1\n1\n1\n1",
    "zh": "苏普\n部分#\n洛克\n库存\n钥匙？\n0\n0\n0\n1\n0\n0\n1\n0\n0\n0\n1\n1\n0\n1\n0\n0\n0\n1\n0\n1\n一切皆有可能\n0\n1\n1\n0\n0\n1\n1\n1\n每个梳子都会吗\n1\n0\n0\n0\n用作钥匙，\n1\n0\n0\n1\n返回重复项\n1\n0\n1\n0\n...如果梳子\n1\n0\n1\n1\n返回\n1\n1\n0\n0\n这不是\n1\n1\n0\n1\n1\n1\n1\n0\n1\n1\n1\n1"
  },
  "8-5": {
    "en": "Sup\nPart#\nLoc\nStock\nKey\n0\n0\n0\n1\n?????\n0\n0\n1\n0\nWould this\n0\n0\n1\n1\nreturn dupl\n0\n1\n0\n0\n0\nSupplier\nPart#\nSupplierLocation\nStock\n0\nAcme\n1\nLondon\n17\n0\nAcme\n2\nLondon\n25\n1\nAcme\n3\nLondon\n17\n1\n1\nAjax\n1\nBristol\n25\n1\nAjax\n3\nBristol\n18\n1\nAmco\n1\nGlasgow\n3\n1\nAmco\n2\nGlasgow\n22\n1\nJamco\n1\nGlasgow\n3\n1",
    "zh": "苏普\n部分#\n洛克\n库存\n钥匙\n0\n0\n0\n1\n????\n0\n0\n1\n0\n这会吗\n0\n0\n1\n1\n返回双数\n0\n1\n0\n0\n0\n供应商\n部分#\n供应商地点\n库存\n0\n埃克梅\n1\n伦敦\n17 号\n0\n埃克梅\n2\n伦敦\n25\n1\n埃克梅\n3\n伦敦\n17 号\n1\n1\n阿贾克斯\n1\n布里斯托尔\n25\n1\n阿贾克斯\n3\n布里斯托尔\n18\n1\n阿姆科\n1\n格拉斯哥\n3\n1\n阿姆科\n2\n格拉斯哥\n22\n1\n贾姆科\n1\n格拉斯哥\n3\n1"
  },
  "8-6": {
    "en": "Sup\nPart#\nLoc\nStock\nKey\n0\n0\n0\n1\nNo\n(17)\n0\n0\n1\n0\n0\n0\n1\n1\n0\n1\n0\n0\n0\nSupplier\nPart#\nSupplierLocation\nStock\n0\nAcme\n1\nLondon\n17\n0\nAcme\n2\nLondon\n25\n1\nAcme\n3\nLondon\n17\n1\n1\nAjax\n1\nBristol\n25\n1\nAjax\n3\nBristol\n18\n1\nAmco\n1\nGlasgow\n3\n1\nAmco\n2\nGlasgow\n22\n1\nJamco\n1\nGlasgow\n3\n1",
    "zh": "苏普\n部分#\n洛克\n库存\n钥匙\n0\n0\n0\n1\n否\n(17)\n0\n0\n1\n0\n0\n0\n1\n1\n0\n1\n0\n0\n0\n供应商\n部分#\n供应商地点\n库存\n0\n埃克梅\n1\n伦敦\n17 号\n0\n埃克梅\n2\n伦敦\n25\n1\n埃克梅\n3\n伦敦\n17 号\n1\n1\n阿贾克斯\n1\n布里斯托尔\n25\n1\n阿贾克斯\n3\n布里斯托尔\n18\n1\n阿姆科\n1\n格拉斯哥\n3\n1\n阿姆科\n2\n格拉斯哥\n22\n1\n贾姆科\n1\n格拉斯哥\n3\n1"
  },
  "8-7": {
    "en": "Sup\nPart#\nLoc\nStock\nKey\n0\n0\n0\n1\nNo\n(17), (25\n0\n0\n1\n0\n0\n0\n1\n1\nAlso have other\n0\n1\n0\n0\n0\nSupplier\nPart#\nSupplierLocation\nStock\n0\nAcme\n1\nLondon\n17\n0\nAcme\n2\nLondon\n25\n1\nAcme\n3\nLondon\n17\n1\n1\nAjax\n1\nBristol\n25\n1\nAjax\n3\nBristol\n18\n1\nAmco\n1\nGlasgow\n3\n1\nAmco\n2\nGlasgow\n22\n1\nJamco\n1\nGlasgow\n3\n1",
    "zh": "苏普\n部分#\n洛克\n库存\n钥匙\n0\n0\n0\n1\n否\n(17), (25\n0\n0\n1\n0\n0\n0\n1\n1\n还有其他的\n0\n1\n0\n0\n0\n供应商\n部分#\n供应商地点\n库存\n0\n埃克梅\n1\n伦敦\n17 号\n0\n埃克梅\n2\n伦敦\n25\n1\n埃克梅\n3\n伦敦\n17 号\n1\n1\n阿贾克斯\n1\n布里斯托尔\n25\n1\n阿贾克斯\n3\n布里斯托尔\n18\n1\n阿姆科\n1\n格拉斯哥\n3\n1\n阿姆科\n2\n格拉斯哥\n22\n1\n贾姆科\n1\n格拉斯哥\n3\n1"
  },
  "8-8": {
    "en": "Sup\nPart#\nLoc\nStock\nKey\n0\n0\n0\n1\nNo\n(17), (25\n0\n0\n1\n0\n0\n0\n1\n1\nWe only need on\n0\n1\n0\n0\nfor it not to be a\n0\nSupplier\nPart#\nSupplierLocation\nStock\n0\nAcme\n1\nLondon\n17\n0\nAcme\n2\nLondon\n25\n1\nAcme\n3\nLondon\n17\n1\n1\nAjax\n1\nBristol\n25\n1\nAjax\n3\nBristol\n18\n1\nAmco\n1\nGlasgow\n3\n1\nAmco\n2\nGlasgow\n22\n1\nJamco\n1\nGlasgow\n3\n1",
    "zh": "苏普\n部分#\n洛克\n库存\n钥匙\n0\n0\n0\n1\n否\n(17), (25\n0\n0\n1\n0\n0\n0\n1\n1\n我们只需要在\n0\n1\n0\n0\n因为它不是一个\n0\n供应商\n部分#\n供应商地点\n库存\n0\n埃克梅\n1\n伦敦\n17 号\n0\n埃克梅\n2\n伦敦\n25\n1\n埃克梅\n3\n伦敦\n17 号\n1\n1\n阿贾克斯\n1\n布里斯托尔\n25\n1\n阿贾克斯\n3\n布里斯托尔\n18\n1\n阿姆科\n1\n格拉斯哥\n3\n1\n阿姆科\n2\n格拉斯哥\n22\n1\n贾姆科\n1\n格拉斯哥\n3\n1"
  },
  "8-9": {
    "en": "Sup\nPart#\nLoc\nStock\nKey\n0\n0\n0\n1\nNo\n(17), .\n0\n0\n1\n0\n0\n0\n1\n1\n0\n1\n0\n0\n0\nSupplier\nPart#\nSupplierLocation\nStock\n0\nAcme\n1\nLondon\n17\n0\nAcme\n2\nLondon\n25\n1\nAcme\n3\nLondon\n17\n1\nAjax\n1\n1\nBristol\n25\n1\nAjax\n3\nBristol\n18\n1\nAmco\n1\nGlasgow\n3\n1\nAmco\n2\nGlasgow\n22\n1\nJamco\n1\nGlasgow\n3\n1",
    "zh": "苏普\n部分#\n洛克\n库存\n钥匙\n0\n0\n0\n1\n否\n(17),.\n0\n0\n1\n0\n0\n0\n1\n1\n0\n1\n0\n0\n0\n供应商\n部分#\n供应商地点\n库存\n0\n埃克梅\n1\n伦敦\n17 号\n0\n埃克梅\n2\n伦敦\n25\n1\n埃克梅\n3\n伦敦\n17 号\n1\n阿贾克斯\n1\n1\n布里斯托尔\n25\n1\n阿贾克斯\n3\n布里斯托尔\n18\n1\n阿姆科\n1\n格拉斯哥\n3\n1\n阿姆科\n2\n格拉斯哥\n22\n1\n贾姆科\n1\n格拉斯哥\n3\n1"
  },
  "8-10": {
    "en": "Sup\nPart#\nLoc\nStock\nKey\n0\n0\n0\n1\nNo\n(17),..\n0\n0\n1\n0\nNo\n(Londor\n0\n0\n1\n1\n0\n1\n0\n0\n0\nSupplier\nPart#\nSupplierLocation\nStock\n0\nAcme\n1\nLondon\n17\n0\nAcme\n2\nLondon\n25\n1\nAcme\n3\nLondon\n17\n1\n1\nAjax\n1\nBristol\n25\n1\nAjax\n3\nBristol\n18\n1\nAmco\n1\nGlasgow\n3\n1\nAmco\n2\nGlasgow\n22\n1\nJamco\n1\nGlasgow\n3\n1",
    "zh": "苏普\n部分#\n洛克\n库存\n钥匙\n0\n0\n0\n1\n否\n(17),..\n0\n0\n1\n0\n否\n（伦敦\n0\n0\n1\n1\n0\n1\n0\n0\n0\n供应商\n部分#\n供应商地点\n库存\n0\n埃克梅\n1\n伦敦\n17 号\n0\n埃克梅\n2\n伦敦\n25\n1\n埃克梅\n3\n伦敦\n17 号\n1\n1\n阿贾克斯\n1\n布里斯托尔\n25\n1\n阿贾克斯\n3\n布里斯托尔\n18\n1\n阿姆科\n1\n格拉斯哥\n3\n1\n阿姆科\n2\n格拉斯哥\n22\n1\n贾姆科\n1\n格拉斯哥\n3\n1"
  },
  "8-11": {
    "en": "Sup\nPart#\nLoc\nStock\nKey\n0\n0\n0\n1\nNo\n(17), ..\n0\n0\n1\n0\nNo\n(Londor\n0\n0\n1\n1\n0\n1\n0\n0\nAnd have other\n0\nSupplier\nPart#\nSupplierLocation\nStock\n0\nAcme\n1\nLondon\n17\n0\nAcme\n2\nLondon\n25\n1\nAcme\n3\nLondon\n17\n1\nAjax\n1\nBristol\n25\n1\nAjax\n3\nBristol\n18\n1\nAmco\n1\nGlasgow\n3\n1\nAmco\n2\nGlasgow\n22\n1\nJamco\n1\nGlasgow\n3\n1",
    "zh": "苏普\n部分#\n洛克\n库存\n钥匙\n0\n0\n0\n1\n否\n(17),..\n0\n0\n1\n0\n否\n（伦敦\n0\n0\n1\n1\n0\n1\n0\n0\n还有其他的\n0\n供应商\n部分#\n供应商地点\n库存\n0\n埃克梅\n1\n伦敦\n17 号\n0\n埃克梅\n2\n伦敦\n25\n1\n埃克梅\n3\n伦敦\n17 号\n1\n阿贾克斯\n1\n布里斯托尔\n25\n1\n阿贾克斯\n3\n布里斯托尔\n18\n1\n阿姆科\n1\n格拉斯哥\n3\n1\n阿姆科\n2\n格拉斯哥\n22\n1\n贾姆科\n1\n格拉斯哥\n3\n1"
  },
  "8-12": {
    "en": "Sup\nPart#\nLoc\nStock\nKey\n0\n0\n0\n1\nNo\n(17)\n0\n0\n1\n0\nNo\n(Londor\n0\n0\n1\n1\n0\n1\n0\n0\n0\nSupplier\nPart#\nSupplierLocation\nStock\n0\nAcme\n1\nLondon\n17\n0\nAcme\n2\nLondon\n25\n1\nAcme\n3\nLondon\n17\n1\nAjax\n1\n1\nBristol\n25\n1\nAjax\n3\nBristol\n18\n1\nAmco\n1\nGlasgow\n3\n1\nAmco\n2\nGlasgow\n22\n1\nJamco\n1\nGlasgow\n3\n1",
    "zh": "苏普\n部分#\n洛克\n库存\n钥匙\n0\n0\n0\n1\n否\n(17)\n0\n0\n1\n0\n否\n（伦敦\n0\n0\n1\n1\n0\n1\n0\n0\n0\n供应商\n部分#\n供应商地点\n库存\n0\n埃克梅\n1\n伦敦\n17 号\n0\n埃克梅\n2\n伦敦\n25\n1\n埃克梅\n3\n伦敦\n17 号\n1\n阿贾克斯\n1\n1\n布里斯托尔\n25\n1\n阿贾克斯\n3\n布里斯托尔\n18\n1\n阿姆科\n1\n格拉斯哥\n3\n1\n阿姆科\n2\n格拉斯哥\n22\n1\n贾姆科\n1\n格拉斯哥\n3\n1"
  },
  "8-13": {
    "en": "Sup\nPart#\nLoC\nStock\nKey\n0\n0\n0\n1\nNo\n(17)\n0\n0\n1\n0\nNo\n(Londor\n0\n0\n1\n1\nNo\n..., (Glas\n0\n1\n0\n0\nAgain multiple d\n0\nSupplier\nPart#\nSupplierLocation\nStock\n0\nAcme\n1\nLondon\n17\n0\nAcme\n2\nLondon\n25\n1\nAcme\n3\nLondon\n17\n1\n1\nAjax\n1\nBristol\n25\n1\nAjax\n3\nBristol\n18\n1\nAmco\n1\nGlasgow\n3\n1\nAmco\n2\nGlasgow\n22\n1\nJamco\n1\nGlasgow\n3\n1",
    "zh": "苏普\n部分#\n控制点\n库存\n钥匙\n0\n0\n0\n1\n否\n(17)\n0\n0\n1\n0\n否\n（伦敦\n0\n0\n1\n1\n否\n...，（玻璃\n0\n1\n0\n0\n再次多次d\n0\n供应商\n部分#\n供应商地点\n库存\n0\n埃克梅\n1\n伦敦\n17 号\n0\n埃克梅\n2\n伦敦\n25\n1\n埃克梅\n3\n伦敦\n17 号\n1\n1\n阿贾克斯\n1\n布里斯托尔\n25\n1\n阿贾克斯\n3\n布里斯托尔\n18\n1\n阿姆科\n1\n格拉斯哥\n3\n1\n阿姆科\n2\n格拉斯哥\n22\n1\n贾姆科\n1\n格拉斯哥\n3\n1"
  },
  "8-14": {
    "en": "Sup\nPart#\nLoc\nStock\nKey\n0\n0\n1\nNo\n(17)\n0\n0\n1\n0\nNo\n(Londor\n0\n0\n1\n1\nNo\n(Glasgo\n0\n1\n0\n0\nNo\n(1)\n0\n1\n0\n1\nNo\n(1, 3)\n0\n1\n1\n0\nNo\n(1, Glass\n0\n1\n1\n1\nNo\n(1, Glas\n1\n0\n0\n0\nNo\n(Acme)\n1\n0\n0\n1\nNo\n(Acme,\n1\n0\n1\n0\nNo\n(Acme,\n1\n0\n1\n1\nNo\n(Acme,\n1\n1\n0\n0\n1\n1\n0\n1\n1\n1\n1\n0\n1\n1\n1\n1",
    "zh": "苏普\n部分#\n洛克\n库存\n钥匙\n0\n0\n1\n否\n(17)\n0\n0\n1\n0\n否\n（伦敦\n0\n0\n1\n1\n否\n（格拉斯哥\n0\n1\n0\n0\n否\n(1)\n0\n1\n0\n1\n否\n(1, 3)\n0\n1\n1\n0\n否\n(1、玻璃\n0\n1\n1\n1\n否\n(1、玻璃\n1\n0\n0\n0\n否\n（阿克梅）\n1\n0\n0\n1\n否\n（阿克梅，\n1\n0\n1\n0\n否\n（阿克梅，\n1\n0\n1\n1\n否\n（阿克梅，\n1\n1\n0\n0\n1\n1\n0\n1\n1\n1\n1\n0\n1\n1\n1\n1"
  },
  "8-15": {
    "en": "Sup\nPart#\nLoC\nStock\nKey\n0\n0\n0\nSupplier\nPart#\nSupplierLocati\n0\n0\n1\nAcme\n1\nLondon\n0\n1\nAcme\n2\nLondon\n0\n1\n0\nAcme\n3\nLondon\n0\n1\n0\n1\nAjax\n1\nBristol\n0\n1\n0\n1\n1\nAjax\n3\nBristol\n1\n0\n0\nAmco\n1\nGlasgow\n1\n0\n0\nAmco\n2\nGlasgow\n1\n0\n1\nJamco\n1\nGlasgow\n1\n0\n1\n1\n1\n0\n0\n1\n1\n0\n1\n1\n1\n1\n0\n1\n1\n1\n1",
    "zh": "苏普\n部分#\n控制点\n库存\n钥匙\n0\n0\n0\n供应商\n部分#\n供应商地点\n0\n0\n1\n埃克梅\n1\n伦敦\n0\n1\n埃克梅\n2\n伦敦\n0\n1\n0\n埃克梅\n3\n伦敦\n0\n1\n0\n1\n阿贾克斯\n1\n布里斯托尔\n0\n1\n0\n1\n1\n阿贾克斯\n3\n布里斯托尔\n1\n0\n0\n阿姆科\n1\n格拉斯哥\n1\n0\n0\n阿姆科\n2\n格拉斯哥\n1\n0\n1\n贾姆科\n1\n格拉斯哥\n1\n0\n1\n1\n1\n0\n0\n1\n1\n0\n1\n1\n1\n1\n0\n1\n1\n1\n1"
  },
  "8-16": {
    "en": "Sup\nPart#\nLoC\nStock\nKey\n0\n0\n0\nSupplier\nPart#\nSupplierLocati\n0\n0\n1\nAcme\n1\nLondon\n0\n0\n1\nAcme\n2\nLondon\n0\n1\n0\nAcme\n3\nLondon\n0\n1\n0\nAjax\n1\nBristol\n0\n1\n1\n0\n1\n1\nAjax\n3\nBristol\n1\n0\n0\nAmco\n1\nGlasgow\n1\n0\n0\nAmco\n2\nGlasgow\n1\n0\n1\nJamco\n1\nGlasgow\n1\n0\n1\n1\n1\n0\n0\nYes!\n1\n1\n0\n1\n1\n1\n1\n0\nNo dupl\n1\n1\n1\n1",
    "zh": "苏普\n部分#\n控制点\n库存\n钥匙\n0\n0\n0\n供应商\n部分#\n供应商地点\n0\n0\n1\n埃克梅\n1\n伦敦\n0\n0\n1\n埃克梅\n2\n伦敦\n0\n1\n0\n埃克梅\n3\n伦敦\n0\n1\n0\n阿贾克斯\n1\n布里斯托尔\n0\n1\n1\n0\n1\n1\n阿贾克斯\n3\n布里斯托尔\n1\n0\n0\n阿姆科\n1\n格拉斯哥\n1\n0\n0\n阿姆科\n2\n格拉斯哥\n1\n0\n1\n贾姆科\n1\n格拉斯哥\n1\n0\n1\n1\n1\n0\n0\n是的！\n1\n1\n0\n1\n1\n1\n1\n0\n无重复\n1\n1\n1\n1"
  },
  "8-17": {
    "en": "Sup\nPart#\nLoc\nStock\nKey\n0\n0\n0\n1\nNo\n(17)\n0\n0\n1\n0\nNo\n(Londor\n0\n0\n1\n1\nNo\n(Glasgo\n0\n1\n0\n0\nNo\n(1)\n0\n1\n0\n1\nNo\n(1, 3)\n0\n1\n1\n0\nNo\n(1, Glass\n0\n1\n1\n1\nNo\n(1, Glas\n1\n0\n0\n0\nNo\n(Acme)\n1\n0\n0\n1\nNo\n(Acme,\n1\n0\n1\n0\nNo\n(Acme,\n1\n0\n1\n1\nNo\n(Acme,\n1\n1\n0\n0\nYes!\n1\n1\n0\n1\n1\n1\n1\n0\nNoticeallthesein\n1\n1\n1\n1",
    "zh": "苏普\n部分#\n洛克\n库存\n钥匙\n0\n0\n0\n1\n否\n(17)\n0\n0\n1\n0\n否\n（伦敦\n0\n0\n1\n1\n否\n（格拉斯哥\n0\n1\n0\n0\n否\n(1)\n0\n1\n0\n1\n否\n(1, 3)\n0\n1\n1\n0\n否\n(1、玻璃\n0\n1\n1\n1\n否\n(1、玻璃\n1\n0\n0\n0\n否\n（阿克梅）\n1\n0\n0\n1\n否\n（阿克梅，\n1\n0\n1\n0\n否\n（阿克梅，\n1\n0\n1\n1\n否\n（阿克梅，\n1\n1\n0\n0\n是的！\n1\n1\n0\n1\n1\n1\n1\n0\n注意所有这些\n1\n1\n1\n1"
  },
  "8-18": {
    "en": "Sup\nPart#\nLoc\nStock\nKey?\n0\n0\n0\n1\nNo\n(17)\n0\n0\n1\n0\nNo\n(London\n0\n0\n1\n1\nNo\n(Glasgol\n0\n1\n0\n0\nNo\n(1)\n0\n1\n0\n1\nNo\n(1, 3)\n0\n1\n1\n0\nNo\n(1, Glase\n0\n1\n1\n1\nNo\n(1, Glase\n1\n0\n0\n0\nNo\n(Acme)\n1\n0\n0\n1\nNo\n(Acme,\n1\n0\n1\n0\nNo\n(Acme,\n1\n0\n1\n1\nNo\n(Acme,\n1\n1\n0\n0\nYes!\n1\n0\n1\nSuper Key\nfrom (Su\n1\n1\n1\n0\nSuper key\nfrom(Su\n1\n1\n1\n1\nSuper key\nfrom (Su",
    "zh": "苏普\n部分#\n洛克\n库存\n钥匙？\n0\n0\n0\n1\n否\n(17)\n0\n0\n1\n0\n否\n（伦敦\n0\n0\n1\n1\n否\n（格拉斯戈尔\n0\n1\n0\n0\n否\n(1)\n0\n1\n0\n1\n否\n(1, 3)\n0\n1\n1\n0\n否\n(1、格拉斯\n0\n1\n1\n1\n否\n(1、格拉斯\n1\n0\n0\n0\n否\n（阿克梅）\n1\n0\n0\n1\n否\n（阿克梅，\n1\n0\n1\n0\n否\n（阿克梅，\n1\n0\n1\n1\n否\n（阿克梅，\n1\n1\n0\n0\n是的！\n1\n0\n1\n超级钥匙\n来自（苏\n1\n1\n1\n0\n超级键\n来自（苏\n1\n1\n1\n1\n超级键\n来自（苏"
  },
  "8-19": {
    "en": "BACK TO OUR RELATION...",
    "zh": "回到我们的关系..."
  },
  "8-20": {
    "en": "What's wrong with this organ\nSupplier\nPart#\nSupplierLocation\nSt\nAcme\n1\nLondon\nAcme\n2\nLondon\nAcme\n3\nLondon\nAjax\n1\nBristol\nAjax\n3\nBristol\nAmco\nGlasgow\nAmco\n2\nGlasgow\nJamco\nGlasgow",
    "zh": "这个器官出了什么问题\n供应商\n部分#\n供应商地点\n圣\n埃克梅\n1\n伦敦\n埃克梅\n2\n伦敦\n埃克梅\n3\n伦敦\n阿贾克斯\n1\n布里斯托尔\n阿贾克斯\n3\n布里斯托尔\n阿姆科\n格拉斯哥\n阿姆科\n2\n格拉斯哥\n贾姆科\n格拉斯哥"
  },
  "8-21": {
    "en": "Deletion Dependenc\nIf we stop buying from \"Jamco'\nProbably delete their (only) record\n- That means we lose the location informatior\n(we might want to contact them again at a la\nSupplier\nPart#\nSupplierLocation\nStock\nAcme\n1\nLondon\n17\nAcme\n2\nLondon\n25\nThis is c\nAcme\n3\nLondon\n17\nAjax\nBristol\n25\n1\nDeletiol\nAjax\n3\nBristol\n18\nAmco\n1\nGlasgow\n3\nAmco\n2\nGlasgow\n22\nJamco\n7\nGlasgow\n3",
    "zh": "删除依赖\n如果我们停止从“Jamco”购买\n可能会删除他们的（唯一的）记录\n- 这意味着我们丢失了位置信息\n（我们可能想再次联系他们\n供应商\n部分#\n供应商地点\n库存\n埃克梅\n1\n伦敦\n17 号\n埃克梅\n2\n伦敦\n25\n这是c\n埃克梅\n3\n伦敦\n17 号\n阿贾克斯\n布里斯托尔\n25\n1\n删除醇\n阿贾克斯\n3\n布里斯托尔\n18\n阿姆科\n1\n格拉斯哥\n3\n阿姆科\n2\n格拉斯哥\n22\n贾姆科\n7\n格拉斯哥\n3"
  },
  "8-22": {
    "en": "Update Dependenc\nIf we need to update supplier location\n(say a supplier moves to a new warehouse)\nMustupdate alloccurrencestomaintainconsistency\nSupplier\nPart#\nSupplierLocation\nStock\nWhatcanwe\nproblemsof\nAcme\nL\nLondon\n17\nAcme\n2\nLondon\n25\nCanwerepla\nAcme\n3\nLondon\n17\nortwonewt\ndo so?\nAjax\n1\nBristol\n25\nAjax\n3\nBristol\n18\nHowcanwe\nAmco\n1\nGlasgow\n3\nanyway?\nAmco\n2\nGlasgow\n22\nJamco\n1\nGlasgow\n3",
    "zh": "更新依赖\n如果我们需要更新供应商位置\n（假设供应商搬到新仓库）\n必须更新所有事件以保持一致性\n供应商\n部分#\n供应商地点\n库存\n瓦特坎韦\n的问题\n埃克梅\nL\n伦敦\n17 号\n埃克梅\n2\n伦敦\n25\n坎韦雷普拉\n埃克梅\n3\n伦敦\n17 号\n奥图纽特\n这样做吗？\n阿贾克斯\n1\n布里斯托尔\n25\n阿贾克斯\n3\n布里斯托尔\n18\n豪坎威\n阿姆科\n1\n格拉斯哥\n3\n无论如何？\n阿姆科\n2\n格拉斯哥\n22\n贾姆科\n1\n格拉斯哥\n3"
  },
  "8-23": {
    "en": "SECOND NORMAL FORM (2",
    "zh": "第二范式 (2"
  },
  "8-24": {
    "en": "A Formal Definition o\nSecond Normal Form\nA relation schema R is in second normal fo\n- it is in first normal form, and\nevery nonprime attribute A in R is\nfully functionally dependent on the primary\n[E&N,5th Ed\nButalso,moregenerally/ powerfully ...\nA relation schema R is in second normal fo\n- it is in first normal form, and\nevery nonprime attribute A in R is not partia\non any key of R\n[E&N,5th Edi",
    "zh": "正式定义 o\n第二范式\n关系模式 R 符合第二范式 fo\n- 它是第一范式，并且\nR 中的每个非素数属性 A 是\n功能上完全依赖于初级\n[E&N，第五版\n而且，更普遍/更强大......\n关系模式 R 符合第二范式 fo\n- 它是第一范式，并且\nR 中的每个非素数属性 A 都不是部分\n在 R 的任意键上\n[E&N，第五版"
  },
  "8-25": {
    "en": "Definition of 2NF\nConsidertherelationCataloguethat\nisinFirstNormalForm,but\nisnotinSecondNormalForm\nCatalogue\nSupplier\nPart#\nWhat do we mean by\nAcme\nAcme\n2\na“nonprime\"attribute?\nAcme\n3\n\"fully dependent\"?\nAjax\nAjax\nAmco\nAmco\n2\nJamco\nUnderlined attribut",
    "zh": "2NF的定义\n考虑相关目录\n是第一范式，但是\n不属于第二范式\n目录\n供应商\n部分#\n我们所说的是什么意思\n埃克梅\n埃克梅\n2\n“非素数”属性？\n埃克梅\n3\n“完全依赖”？\n阿贾克斯\n阿贾克斯\n阿姆科\n阿姆科\n2\n贾姆科\n带下划线的属性"
  },
  "8-26": {
    "en": "Prime Attributes: Defin\nAnattributeofrelationschemaRiscalle\nattributeofR\n-If itis a member ofsome candidatekeyof R\nAnattributeiscallednonprime\n- If it is not a prime attribute - that is,\nif it is not a member of any candidate key",
    "zh": "主要属性：定义\n关系模式的属性Riscale\nR的属性\n-如果它是 R 的某个候选键的成员\n称为非素数的属性\n- 如果它不是主要属性 - 也就是说，\n如果它不是任何候选键的成员"
  },
  "8-27": {
    "en": "Back to our example\nWith regard to our Catalogue example,\nwe exhaustively showed that there was,\nsingle candidate key consisting of (Suppli",
    "zh": "回到我们的例子\n对于我们的目录示例，\n我们详尽地证明了，\n单个候选键由 (Suppli"
  },
  "8-28": {
    "en": "Sup\nPart#\nLoc\nStock\nKey\n0\n0\n0\n1\nNo\n(17)\n0\n0\n1\n0\nNo\n(Londor\n0\n0\n1\n1\nNo\n(Glasgo\n0\n1\n0\n0\nNo\n(1)\n0\n1\n0\n1\nNo\n(1,3)\n0\n1\n1\n0\nNo\n(1,Glasg\n0\n1\n1\n1\nNo\n(1,Glas\n1\n0\n0\n0\nNo\n(Acme)\n1\n0\n0\n1\nNo\n(Acme,\n1\n0\n1\n0\nNo\n(Acme,\n1\n0\n1\n1\nNo\n(Acme,\n1\n1\n0\n0\nYes!\n1\n1\n0\n1\nSuperKey\nfrom(Su\n1\n1\n1\n0\nSuperkey\nfrom(Su\n1\n1\n1\n1\nSuper key\nfrom(S",
    "zh": "苏普\n部分#\n洛克\n库存\n钥匙\n0\n0\n0\n1\n否\n(17)\n0\n0\n1\n0\n否\n（伦敦\n0\n0\n1\n1\n否\n（格拉斯哥\n0\n1\n0\n0\n否\n(1)\n0\n1\n0\n1\n否\n(1,3)\n0\n1\n1\n0\n否\n(1,玻璃\n0\n1\n1\n1\n否\n(1、玻璃\n1\n0\n0\n0\n否\n（阿克梅）\n1\n0\n0\n1\n否\n（阿克梅，\n1\n0\n1\n0\n否\n（阿克梅，\n1\n0\n1\n1\n否\n（阿克梅，\n1\n1\n0\n0\n是的！\n1\n1\n0\n1\n超级钥匙\n来自（苏\n1\n1\n1\n0\n超级键\n来自（苏\n1\n1\n1\n1\n超级键\n来自（S"
  },
  "8-29": {
    "en": "Back to our example\nWithregard toourCatalogueexample,\nSup\nPart#\n007\nStock\nKey?\n1\n1\n1\nNo\n(Acme, L\n0\n1\n1\nYes!\n1\n1\n1\nSuper Key\nfrom(Su\nThis means, in Catalogue, our...\n- prime attributes are Supplier and Part#\nnon-prime attributes were Location and Sto",
    "zh": "回到我们的例子\n对于我们的目录示例，\n苏普\n部分#\n007\n库存\n钥匙？\n1\n1\n1\n否\n（阿克梅，L\n0\n1\n1\n是的！\n1\n1\n1\n超级钥匙\n来自（苏\n这意味着，在目录中，我们的...\n- 主要属性是供应商和零件#\n非主要属性是 Location 和 Sto"
  },
  "8-30": {
    "en": "Definition of 2NF\nConsider the relation Catalogue that\nisin FirstNormal Form,but\nisnotinSecond NormalForm\nCatalogue\nSupplier\nPart#\nWhat do we mean by\nAcme\nAcme\n2\na“nonprime\"attribute?\nAcme\n3\n\"fully dependent\"?\nAjax\nAjax\nAmco\nAmco\n2\nJamco\nUnderlined attribut",
    "zh": "2NF的定义\n考虑关系 Catalog\n是第一范式，但是\n不属于第二范式\n目录\n供应商\n部分#\n我们所说的是什么意思\n埃克梅\n埃克梅\n2\n“非素数”属性？\n埃克梅\n3\n“完全依赖”？\n阿贾克斯\n阿贾克斯\n阿姆科\n阿姆科\n2\n贾姆科\n带下划线的属性"
  },
  "8-31": {
    "en": "SoWhatisFullyDependent?\nNEEDTOUNDERSTAND\nFUNCTIONALDEPENDENCY.",
    "zh": "那么什么是完全依赖呢？\n需要理解\n功能依赖性。"
  },
  "8-32": {
    "en": "Functional Dependen\nWhat do we mean by functional?\nConsider\n- A function is an operation\ncos(x) re\ntaking a set of arguments, and\nwhereY is\nreturning a single result\nIt doesn't\n...and functional dependence\nwithin a relation?\nHere's a formal definition :\nAttributeBof relationRisfunctionally dependei\nof R if, at every instant of time, each value in A h\nthan one value in B associated with it under R\n-ThisiswrittenasA>B",
    "zh": "功能依赖\n我们所说的功能性是什么意思？\n考虑\n- 函数是一种操作\n余弦 (x) 重新\n采用一组参数，并且\n其中 Y 是\n返回单个结果\n事实并非如此\n...和功能依赖性\n在关系内？\n这是一个正式的定义：\n关系的属性B在功能上依赖\nR 的值，如果在每个时刻，A h 中的每个值\n比 B 中的一个值在 R 下与其关联\n-这写为A>B"
  },
  "8-33": {
    "en": "To understand that... an ex\nLet's think about functions as part of looking up\nConsider:\nCatalogue(Supplier)\nreturning\nCatalogue(Stock)\nSupplier\nPart#\nSubstituteanactual\nAcme\n1\nvalue for“Supplier\"\nAcme\n2\n...let's say : \"Ajax\"\nAcme\n3\nAjax\nAjax\n3\nAmco\nAmco\n2\nJamco",
    "zh": "要了解...前任\n让我们将函数视为查找的一部分\n考虑：\n目录（供应商）\n返回\n目录（库存）\n供应商\n部分#\n替代实际\n埃克梅\n1\n“供应商”的价值\n埃克梅\n2\n...比方说：“阿贾克斯”\n埃克梅\n3\n阿贾克斯\n阿贾克斯\n3\n阿姆科\n阿姆科\n2\n贾姆科"
  },
  "8-34": {
    "en": "...and the result is?\nCatalogue (\"Ajax\")\nreturningCatalogue(Stoc\nThis“hits\" two tuples...\nGivesStock={25,18}\nSupplier\nPart#\nTwo values...\nAcme\nSo, not a function!\nAcme\n2\nAcme\n3\nAjax\n1\nAjax\n3\nAmco\nAmco\n2\nJamco",
    "zh": "……结果是？\n目录（“阿贾克斯”）\n返回目录(Stoc\n这“击中”了两个元组......\n给予库存={25,18}\n供应商\n部分#\n两个值...\n埃克梅\n所以，不是一个函数！\n埃克梅\n2\n埃克梅\n3\n阿贾克斯\n1\n阿贾克斯\n3\n阿姆科\n阿姆科\n2\n贾姆科"
  },
  "8-35": {
    "en": "Another Example..\nCatalogue (Supplier, Part#)\nreturning\nCatalog\nCatalogue(Acme,2)\nreturnsStock=25\nSupplier\nPart#\nHits a single tuple\nAcme\nAcme\n2\n...a single value result,\nAcme\n3\ntherefore a function\nAjax\nCatalogue (Amco, 2)\nAjax\n3\nAmco\nreturns Stock = 22\nAmco\n2\n- Again a function\nJamco",
    "zh": "另一个例子..\n目录（供应商，零件号）\n返回\n目录\n目录(Acme,2)\n退货库存=25\n供应商\n部分#\n命中单个元组\n埃克梅\n埃克梅\n2\n...单值结果，\n埃克梅\n3\n因此一个函数\n阿贾克斯\n目录（Amco，2）\n阿贾克斯\n3\n阿姆科\n回报股票 = 22\n阿姆科\n2\n- 又是一个函数\n贾姆科"
  },
  "8-36": {
    "en": "Using Projection\nto show dependencie\nLet's investigate functional dependencie:\nCatalogue\n- We have postulated\nCatalogue(Supplier,Part#)→Catalogue(S\n·Toprovethis,wehaveto do theprojecti\n- A = project Catalogue with Supplier, Part#\n- B = project Catalogue with Stock",
    "zh": "使用投影\n表现出依赖性\n让我们研究一下函数依赖：\n目录\n- 我们假设\n目录（供应商，零件#）→目录（S\n·为了证明这一点，我们必须做项目\n- A = 包含供应商的项目目录，零件#\n- B = 带库存的项目目录"
  },
  "8-37": {
    "en": "Supplier\nPart#\nNote that, whenever you\nAcme\n1\nproject columns including\nAcme\n2\na key value, the resultant\nAcme\n3\nrelation will have the same\nAjax\n1\nnumber of rows as original,\nAjax\n3\notherwise there may be\nAmco\n1\nduplicates → fewer rows\nAmco\n2\nSupplier\nPart#\nStock\nJamco\n1\nAcme\n1\n17\nAcme\n2\n25\nAcme\n3\n17\nStock\nAjax\n1\n25\n17\nAjax\n3\n18\n25\nAmco\n1\n3\n18\nAmco\n2\n22\n3\nJamco\n1\n3\n22",
    "zh": "供应商\n部分#\n请注意，每当您\n埃克梅\n1\n项目栏目包括\n埃克梅\n2\n一个关键值，结果\n埃克梅\n3\n关系将具有相同的\n阿贾克斯\n1\n原始行数，\n阿贾克斯\n3\n否则可能会有\n阿姆科\n1\n重复→更少的行\n阿姆科\n2\n供应商\n部分#\n库存\n贾姆科\n1\n埃克梅\n1\n17 号\n埃克梅\n2\n25\n埃克梅\n3\n17 号\n库存\n阿贾克斯\n1\n25\n17 号\n阿贾克斯\n3\n18\n25\n阿姆科\n1\n3\n18\n阿姆科\n2\n22\n3\n贾姆科\n1\n3\n22"
  },
  "8-38": {
    "en": "Forevery tuplein A,there is one-to-onemappir\n·So,Catalogue (Supplier, Part#) → Catalogue (S\nGivenvaluesfor(Supplier,Part#)wegetexactlyone",
    "zh": "对于每个tuplein A，都有一对一的mappir\n·所以，目录（供应商，零件号）→目录（S\n给定（供应商，零件#）的值，我们精确地得到一个"
  },
  "8-39": {
    "en": "Supplier\nPart#\nAcme\n1\nAcme\n2\nAcme\n3\nA to B\nAjax\n1\nAjax\n3\nAmco\n1\nAmco\n2\nSupplier\nPart#\nStock\nJamco\n1\nAcme\n1\n17\nAcme\n2\n25\nAcme\n3\n17\nStock\nAjax\n1\n25\n17\nAjax\n3\n18\n25\nAmco\n1\n3\n18\nAmco\n2\n22\n3\nJamco\n1\n3\n22",
    "zh": "供应商\n部分#\n埃克梅\n1\n埃克梅\n2\n埃克梅\n3\nA 到 B\n阿贾克斯\n1\n阿贾克斯\n3\n阿姆科\n1\n阿姆科\n2\n供应商\n部分#\n库存\n贾姆科\n1\n埃克梅\n1\n17 号\n埃克梅\n2\n25\n埃克梅\n3\n17 号\n库存\n阿贾克斯\n1\n25\n17 号\n阿贾克斯\n3\n18\n25\n阿姆科\n1\n3\n18\n阿姆科\n2\n22\n3\n贾姆科\n1\n3\n22"
  },
  "8-40": {
    "en": "Forevery tuple inA,thereis one-to-onemappir\n· So, Catalogue (Supplier, Part#) → Catalogue (S\n- Given values for (Supplier, Part#) we get exactly one v\nNote mappings from B to A are one-to-many\nGivenvalue25inB,wemapto(Acme,2)and(Ajax,1\ni.e.givenvaluefor(Stock)wecangetbackmorethan",
    "zh": "对于 A 中的每个元组，都有一对一的映射\n· 所以，目录（供应商，零件号）→ 目录（S\n- 给定（供应商，零件#）的值，我们正好得到一个 v\n注意从 B 到 A 的映射是一对多\n给定值25inB，我们映射到(Acme,2)和(Ajax,1\n即给定的（库存）价值我们可以收回更多"
  },
  "8-41": {
    "en": "Supplier\nPart#\nAcme\n1\nAcme\n2\nAcme\n3\nB to A\nAjax\n1\nAjax\n3\nAmco\n1\nAmco\n2\nSupplier\nPart#\nStock\nJamco\n1\nAcme\n1\n17\nAcme\n2\n25\nAcme\n3\n17\nStock\nAjax\n1\n25\n17\nAjax\n3\n18\n25\nAmco\n1\n3\n18\nAmco\n2\n22\n3\nJamco\n1\n3\n22",
    "zh": "供应商\n部分#\n埃克梅\n1\n埃克梅\n2\n埃克梅\n3\n乙到甲\n阿贾克斯\n1\n阿贾克斯\n3\n阿姆科\n1\n阿姆科\n2\n供应商\n部分#\n库存\n贾姆科\n1\n埃克梅\n1\n17 号\n埃克梅\n2\n25\n埃克梅\n3\n17 号\n库存\n阿贾克斯\n1\n25\n17 号\n阿贾克斯\n3\n18\n25\n阿姆科\n1\n3\n18\n阿姆科\n2\n22\n3\n贾姆科\n1\n3\n22"
  },
  "8-42": {
    "en": "Forevery tupleinA,thereisone-to-onemappir\n· So, Catalogue (Supplier, Part#) → Catalogue (S\n- Given values for (Supplier, Part#) we get exactly one\nNote mappings from B to A are one-to-many\n- Given value 25 in B, we map to (Acme, 2) and (Ajax, 1\ni.e. given value for (Stock) we can get back more than\n· Therefore, Catalogue (Stock) > Catalogue (S",
    "zh": "Forevery tupleinA,thereisone-to-onemappir\n· 所以，目录（供应商，零件号）→ 目录（S\n- 给定（供应商，零件#）的值，我们正好得到一个\n注意从 B 到 A 的映射是一对多\n- 给定 B 中的值 25，我们映射到 (Acme, 2) 和 (Ajax, 1\n即给定（股票）的价值，我们可以获得超过\n· 因此，目录（库存）> 目录（S"
  },
  "8-43": {
    "en": "ForeverytupleinA,thereisone-to-onemappir\nSo, Catalogue (Supplier, Part#) → Catalogue (S\nGiven values for (Supplier, Part#) we get exactly one v\nNote mappings from B to A are one-to-many\nGiven value 25 in B, we map to (Acme, 2) and (Ajax, 1\ni.e. given value for (Stock) we can get back more than\nTherefore, Catalogue (Stock) >\nCatalogue(s\nCan alsosay:\nSupplier\n(Supp\nStock\ndetermines\nPart #\n(Suppii\ndetermin\nDependency Diagram",
    "zh": "对于 A 中的每个元组，都有一个对应的映射\n因此，目录（供应商，零件号）→ 目录（S\n给定（供应商，零件号）的值，我们正好得到一个 v\n注意从 B 到 A 的映射是一对多\n给定 B 中的值 25，我们映射到 (Acme, 2) 和 (Ajax, 1\n即给定（股票）的价值，我们可以获得超过\n因此，目录（库存）>\n目录\n也可以说：\n供应商\n（补充\n库存\n决定\n零件#\n（补充\n确定\n依赖关系图"
  },
  "8-44": {
    "en": "Another Example\nSupplier\nLocation\nAcme\nLondon\nAjax\nBristol\nAmco\nGlasgow\nJamco\nSupplier\nPart#\nConsider\nAcme\nrelationship between\n1\nSupplier and Location\nAcme\n2\nAcme\n3\nAjax\n1\nWecansee that\nAjax\nSupplier → Location,\n3\nbut\nAmco\n1\nLocation -/> Supplier\nAmco\n2\nJamco\n1",
    "zh": "另一个例子\n供应商\n地点\n埃克梅\n伦敦\n阿贾克斯\n布里斯托尔\n阿姆科\n格拉斯哥\n贾姆科\n供应商\n部分#\n考虑\n埃克梅\n之间的关系\n1\n供应商和地点\n埃克梅\n2\n埃克梅\n3\n阿贾克斯\n1\n我们可以看到\n阿贾克斯\n供应商 → 地点，\n3\n但是\n阿姆科\n1\n当前位置-/> 供应商\n阿姆科\n2\n贾姆科\n1"
  },
  "8-45": {
    "en": "Hypothetically ...\nSupplier\nLocation\nAcme\nLondon\nAjax\nBristol\nAmco\nGlasgow\nIf this was situation, then we could say th\n-Supplier → Location, and\n- Location > Supplier\nOne-to-one mapping in both directions",
    "zh": "假设...\n供应商\n地点\n埃克梅\n伦敦\n阿贾克斯\n布里斯托尔\n阿姆科\n格拉斯哥\n如果是这种情况，那么我们可以说\n-供应商→地点，以及\n- 位置 > 供应商\n双向一对一映射"
  },
  "8-46": {
    "en": "Full Functional Depend\nLet D1, D2, D3, ... Dm and E1, E2, E3, ... E, be\ntwo distinct sub-collections of the attribut\nR such that R(D) → R(E)\ni.e., R(D, D2, D3,... Dm) → R(E, E2,\n·If E is not functionally dependent on any st\n(other than\nE is said to be fully dependent on D in R\n- That is, the set of attributes E is functionally\nthe whole of set D, but not on any subset of\n- This is written R(D) => R(E)",
    "zh": "全功能依赖\n令 D1、D2、D3、...Dm 和 E1、E2、E3、...E 为\n属性的两个不同的子集合\nR 使得 R(D) → R(E)\n即 R(D, D2, D3,...Dm) → R(E, E2,\n·如果E在功能上不依赖于任何st\n（除了\n据说 E 完全依赖于 R 中的 D\n- 也就是说，属性集 E 在功能上是\n集合 D 的整体，但不在集合 D 的任何子集上\n- 这写成 R(D) => R(E)"
  },
  "8-47": {
    "en": "Example of full-functional dep\nCatalogue（Supplier,Part#）= Catalogue\n- As proven earlier\nIf we drop one of the attributes (Supplie\nwhat happens to the functional depende",
    "zh": "全功能部门示例\n目录（供应商，零件#）= 目录\n- 如前所述\n如果我们删除其中一个属性（Supplie\n函数依赖会发生什么"
  },
  "8-48": {
    "en": "Alreadyshown:\nCatalogue ( Supplier, Part#) → Catalog\nCatalogue ( Stock )-/> Catalogue ( Sul\nSupplier\nPart#\nAcme\n1\nAcme\n2\nAcme\n3\nStock\nAjax\n17\nAjax\n25\n3\nAmco\n18\nAmco\n2\n3\nJamco\n22",
    "zh": "已经显示：\n目录（供应商，零件号）→ 目录\n目录（库存）-/>目录（南\n供应商\n部分#\n埃克梅\n1\n埃克梅\n2\n埃克梅\n3\n库存\n阿贾克斯\n17 号\n阿贾克斯\n25\n3\n阿姆科\n18\n阿姆科\n2\n3\n贾姆科\n22"
  },
  "8-49": {
    "en": "One-to-many mapping fromSupplier tos\nCatalogue ( Supplier ) -> Catalog\nStock is not functionally dependent on Su\nSupplier\nStock\nSupplier\nPart#\nAcme\n17\nAcme\n1\nAjax\n25\nAcme\n2\nAmco\n18\nAcme\n3\nJamco\n3\nAjax\n1\n22\nAjax\n3\nAmco\nAmco\n2\nJamco",
    "zh": "从供应商到供应商的一对多映射\n目录（供应商）-> 目录\n库存在功能上不依赖于 Su\n供应商\n库存\n供应商\n部分#\n埃克梅\n17 号\n埃克梅\n1\n阿贾克斯\n25\n埃克梅\n2\n阿姆科\n18\n埃克梅\n3\n贾姆科\n3\n阿贾克斯\n1\n22\n阿贾克斯\n3\n阿姆科\n阿姆科\n2\n贾姆科"
  },
  "8-50": {
    "en": "One-to-many mapping from Part# toStoc\nCatalogue (Part#) -/> Catalogue\nStock is not functionally dependent on Pa\nPart#\nStock\nSupplier\nPart#\n1\n17\nAcme\n1\n2\n25\nAcme\n2\n3\n18\nAcme\n3\n3\nAjax\n22\nAjax\n3\nAmco\nAmco\n2\nJamco",
    "zh": "从 Part# 到Stoc 的一对多映射\n目录（部分#）-/> 目录\n库存在功能上不依赖于 Pa\n部分#\n库存\n供应商\n部分#\n1\n17 号\n埃克梅\n1\n2\n25\n埃克梅\n2\n3\n18\n埃克梅\n3\n3\n阿贾克斯\n22\n阿贾克斯\n3\n阿姆科\n阿姆科\n2\n贾姆科"
  },
  "8-51": {
    "en": "Conclusion on full functic\ndependency example\n· Stock is dependent on all of { Suppl\nStock is not dependent on Supplier\nStock is not dependent on Part#\n·Therefore, Stock is fully dependent\ncombination of Supplier, Part#",
    "zh": "完整功能的结论\n依赖示例\n· 库存取决于所有{ Suppl\n库存不依赖于供应商\n库存不依赖于零件#\n·因此，库存完全依赖\n供应商、零件# 的组合"
  },
  "8-52": {
    "en": "Exampleof\nfunctional (but not full) depe\nCatalogue(Supplier, Part#）→ Catalogue\nIf we dropone of the attributes{ Supplie\nwhat happens to the functional depende",
    "zh": "示例\n功能性（但不完整）依赖\n目录（供应商，零件号）→ 目录\n如果我们删除其中一个属性{ 提供\n函数依赖会发生什么"
  },
  "8-53": {
    "en": "Catalogue (Supplier)\nar\nCatalogue (Location)\nOne-to-one relationship from Supplier to\n-Locationis dependent onSupplier\nSupplier\nLocation\nSupplier\nPart#\nAcme\nAcme\nAcme\n2\nLondon\nAcme\n3\nAjax\nAjax\nBristol\nAmco\nAjax\n3\nGlasgow\nAmco\nJamco\nAmco\n2\nJamco",
    "zh": "目录（供应商）\n阿尔\n目录（位置）\n供应商与供应商的一对一关系\n-位置取决于供应商\n供应商\n地点\n供应商\n部分#\n埃克梅\n埃克梅\n埃克梅\n2\n伦敦\n埃克梅\n3\n阿贾克斯\n阿贾克斯\n布里斯托尔\n阿姆科\n阿贾克斯\n3\n格拉斯哥\n阿姆科\n贾姆科\n阿姆科\n2\n贾姆科"
  },
  "8-54": {
    "en": "Catalogue (Part#)\nand\nCatalogue (Location)\nOne-to-manyrelationshipfromPart#to\n-LocationisnotdependentonPart#\nPart#\nLocation\nSupplier\nPart#\nAcme\nAcme\n2\n1\nLondon\nAcme\n3\nBristol\nAjax\n2\nAjax\n3\nGlasgow\n3\nAmco\nAmco\n2\nJamco",
    "zh": "目录（部分#）\n和\n目录（位置）\n一对多关系fromPart#to\n-位置不依赖于零件#\n部分#\n地点\n供应商\n部分#\n埃克梅\n埃克梅\n2\n1\n伦敦\n埃克梅\n3\n布里斯托尔\n阿贾克斯\n2\n阿贾克斯\n3\n格拉斯哥\n3\n阿姆科\n阿姆科\n2\n贾姆科"
  },
  "8-55": {
    "en": "Conclusion on functional (but\ndependency example\nLocation is dependent on { Supplier, Part#\nLocation is dependent on Supplier\nLocation is not dependent on Part#\nTherefore,\nLocation is not fully dependent on { Supplier, P\nSupplier\nLocation\nDepeno\nsur\nwhat\nPart#\nStock",
    "zh": "关于功能性的结论（但是\n依赖示例\n位置取决于{供应商，零件#\n位置取决于供应商\n位置不依赖于零件#\n因此，\n位置并不完全取决于{供应商，P\n供应商\n地点\n德佩诺\n苏尔\n什么\n部分#\n库存"
  },
  "8-56": {
    "en": "So what do we do noy\nLocation is dependent onSupplier\nStockis dependent on{ Supplier,Part#}\nSupplier\nLocation\nPart#\nStock",
    "zh": "那么我们该怎么办\n位置取决于供应商\n库存取决于{供应商，零件#}\n供应商\n地点\n部分#\n库存"
  },
  "8-57": {
    "en": "So what do we do nov\nReplaceCataloguerelationwith twonew\nbyprojecting out dependencieswe've we\n- S = Project ( Supplier, Part#, Stock )\n- T = Project ( Supplier, Location )\nSupplier\nLocation\nPart#\nStock",
    "zh": "那么我们十一月要做什么\n将目录关系替换为两个新关系\n通过投射出依赖关系，我们已经\n- S = 项目（供应商、零件编号、库存）\n- T = 项目（供应商、地点）\n供应商\n地点\n部分#\n库存"
  },
  "8-58": {
    "en": "Projections, S and T\nS\nSupplier\nPart#\nLocation\nStock\nSupplier\nAcme\n1\nLondon\n17\nAcme\nAcme\n2\nLondon\n25\nAcme\nAcme\n3\nLondon\n17\nAcme\nAjax\n1\nBristol\n25\nAjax\nAjax\n3\nBristol\n18\nAjax\nAmco\n1\nGlasgow\n3\nAmco\nAmco\n2\nGlasgow\n22\nAmco\nJamco\n1\nGlasgow\n3\nJamco\nT\nSupplier\nLocation\nAcme\nLondon\nAjax\nBristol\nAmco\nGlasgow\nJamco\nGlasgow",
    "zh": "预测、S 和 T\nS\n供应商\n部分#\n地点\n库存\n供应商\n埃克梅\n1\n伦敦\n17 号\n埃克梅\n埃克梅\n2\n伦敦\n25\n埃克梅\n埃克梅\n3\n伦敦\n17 号\n埃克梅\n阿贾克斯\n1\n布里斯托尔\n25\n阿贾克斯\n阿贾克斯\n3\n布里斯托尔\n18\n阿贾克斯\n阿姆科\n1\n格拉斯哥\n3\n阿姆科\n阿姆科\n2\n格拉斯哥\n22\n阿姆科\n贾姆科\n1\n格拉斯哥\n3\n贾姆科\n时间\n供应商\n地点\n埃克梅\n伦敦\n阿贾克斯\n布里斯托尔\n阿姆科\n格拉斯哥\n贾姆科\n格拉斯哥"
  },
  "8-59": {
    "en": "Better Organisation\nThisisabetterorganisationforthedatabecaus\nitsavesspace\nupdatinginconsistentmannerisfareasier\nSupi\nWehaveavoideddeletiondependency\nPa\nEarlierexampleCataloguewasnotoriginallyin\nattribute Location was not fully dependent on\nprimary key (Supplier, Part#)\nLocation was functionally dependent onsubset of the\nIn relations S and T, formed by projection, all non-pri\nfully dependent on their respective primary keys",
    "zh": "更好的组织\n这是更好的数据组织，因为\n它节省空间\n更新不一致的方式更容易\n苏皮\n我们避免了删除依赖性\n帕\n早期示例目录最初不在\n属性位置不完全依赖于\n主键（供应商、零件号）\n位置在功能上依赖于\n在由投影形成的关系 S 和 T 中，所有非优先\n完全依赖于各自的主键"
  },
  "8-60": {
    "en": "A Formal Definition o\nSecond Normal Form\nA relation schema R is in second normal fo\n- it is in first normal form, and\nevery nonprime attribute A in R is\nfully functionally dependent on the primary\n[E&N, 5th Edi\nBut also, more generally/ powerfully ...\nA relation schema R is in second normal fo\n- it is in first normal form, and\nevery nonprime attribute A in R is not partid\non any key of R\n[E&N, 5th Edi",
    "zh": "正式定义 o\n第二范式\n关系模式 R 符合第二范式 fo\n- 它是第一范式，并且\nR 中的每个非素数属性 A 是\n功能上完全依赖于初级\n[E&N，第五版\n而且，更普遍/更强有力的是......\n关系模式 R 符合第二范式 fo\n- 它是第一范式，并且\nR 中的每个非素数属性 A 都不是partid\n在 R 的任意键上\n[E&N，第五版"
  },
  "8-61": {
    "en": "Arelation R isin secondnormal form ifitisinfirstnormalfo\nprime attribute Ain R is fully functionally dependent on thep\n[E&N,5t\nA relation R is in second normal form ifit is in first normal fo\nnonprime attribute A in R is not partially dependent on any ke\n[E&N,5t\nWecanseenowwhyoriginalCataloguerelationwas\nOur onlykey was(Supplier,Part#)\nNon-primeattributeStockwas\nfullyfunctionallydependentonouronlykey(Supplie\nHowever,non-primeattributeLocationwas\nonly partially dependenton ouronlykey(Supplier,P\n...itwasonlydependentonSupplier",
    "zh": "如果是第一范式，则关系 R 处于第二范式\nR 中的素数属性 A 在功能上完全依赖于 p\n[E&N,5吨\n关系 R 满足第二范式 ifit 满足第一范式 fo\nR 中的非素数属性 A 不部分依赖于任何 ke\n[E&N,5吨\n我们现在可以看到为什么原始目录关系是\n我们唯一的关键是（供应商，零件#）\n非主要属性Stockwas\n功能完全依赖于我们唯一的密钥（提供\n然而，非主属性Location是\n仅部分依赖于我们唯一的关键（供应商，P\n...它仅取决于供应商"
  },
  "8-62": {
    "en": "A relationRisinsecondnormal form ifitisinfirstnormalfo\nprime attribute A in R is fully functionally dependent on the p\n[E&N,5t\nWhat canwesay about our two newrelation\nStockisstill anon-primeattribute\nS\nSupplier\nAcme\ni.e. None of Stock, (Supplier, Stock)\nAcme\nand (Part#, Stock) are keys\nAcme\nAjax\nStock is still fully dependent on\nAjax\nall of the only key (Supplier, Part#)\nAmco\nAmco\nSo this is safely in 2NF\nJamco",
    "zh": "关系Risin第二范式ifitisinfirstnormalfo\nR 中的素数属性 A 完全依赖于 p\n[E&N,5吨\n关于我们两个新关系我们能说些什么\n库存仍然是非主要属性\nS\n供应商\n埃克梅\n即没有库存，（供应商，库存）\n埃克梅\n和（零件号，库存）是键\n埃克梅\n阿贾克斯\n库存仍完全依赖\n阿贾克斯\n所有唯一的关键（供应商，零件#）\n阿姆科\n阿姆科\n所以这在 2NF 中是安全的\n贾姆科"
  },
  "8-63": {
    "en": "A relation R is in second normal form ifit is in firstnormal f\nnonprime attribute A in R is not partially dependent on any ke\n[E&N,5t\nHere, only key we have is (Supplier)\nT\nSup\nAc\nWe have one non-prime attribute, (Location)\nAj\nAm\nJan\nHowever, note the following:\nWhen we only have single attribute in key(s\nnon-prime attributes can't be partially depe\n...as key(s) do not consist of parts\nThis, too, is in 2NF",
    "zh": "如果关系 R 符合第一范式 f，则关系 R 符合第二范式\nR 中的非素数属性 A 不部分依赖于任何 ke\n[E&N,5吨\n在这里，我们唯一的关键是（供应商）\n时间\n苏普\n乙酰胆碱\n我们有一个非主要属性，（位置）\n阿杰\n上午\n扬\n但请注意以下事项：\n当我们在 key(s\n非素数属性不能部分依赖\n...因为钥匙不由零件组成\n这也属于 2NF"
  },
  "8-64": {
    "en": "DIAGRAMS HELP...",
    "zh": "图表帮助..."
  },
  "8-65": {
    "en": "A summary of Function\nDependencies in the Exar\nSupplier\nPart#\nLocation\nStock\nThis is the u\nSupplier\nPart#\nLocation\nStock\ndiagrams tak\nvertical fc\nease-",
    "zh": "功能总结\nExar 中的依赖项\n供应商\n部分#\n地点\n库存\n这是你\n供应商\n部分#\n地点\n库存\n图表德\n垂直FC\n轻松-"
  },
  "8-66": {
    "en": "Checking Dependenci\nStock fully functionally dependent on key\nSupplier\nPart#\nLocation\nStock\nLocationpartiallydependentonkey\n--Dependenton{Supplier}not{Supplier,P\nSupplier\nPart#\nLocation\nStock\nPartial dependencies must be projected out",
    "zh": "检查依赖关系\n库存功能完全取决于密钥\n供应商\n部分#\n地点\n库存\n位置部分依赖驴\n--依赖于{供应商}而不是{供应商,P\n供应商\n部分#\n地点\n库存\n必须投影出部分依赖关系"
  },
  "8-67": {
    "en": "Normalising\nSupplier\nPart#\nWe give\nStock\neach\nfunctional\nSupplier\nPart#\nStock\ndependency\nAcme\n1\n17\nits own\nAcme\n2\n25\nSuppli\nrelation.\nAcme\n3\n17\nAcme\nAjax\n1\n25\nAjax\nAjax\n3\n18\nAmco\nAmco\n1\n3\nJamc\nAmco\n2\n22\nJamco\n1\n3",
    "zh": "正火化\n供应商\n部分#\n我们给予\n库存\n每个\n功能性的\n供应商\n部分#\n库存\n依赖性\n埃克梅\n1\n17 号\n它自己的\n埃克梅\n2\n25\n供应\n关系。\n埃克梅\n3\n17 号\n埃克梅\n阿贾克斯\n1\n25\n阿贾克斯\n阿贾克斯\n3\n18\n阿姆科\n阿姆科\n1\n3\n贾姆克\n阿姆科\n2\n22\n贾姆科\n1\n3"
  },
  "8-68": {
    "en": "Forclarity...\nLET'SADDSOMEPRICES",
    "zh": "明确...\n让我们添加一些价格"
  },
  "8-69": {
    "en": "Checking Dependenci\nStock and Price fully functionally dependen\nSupplier\nPart#\nLocation\nStock\nPrice\nLocationpartiallydependentonkey\n--Dependenton{Supplier}not{Supplier,P\nSupplier\nPart#\nLocation\nStock\nPrice\nPartial dependencies must be projected out",
    "zh": "检查依赖关系\n库存和价格完全取决于功能\n供应商\n部分#\n地点\n库存\n价格\n位置部分依赖驴\n--依赖于{供应商}而不是{供应商,P\n供应商\n部分#\n地点\n库存\n价格\n必须投影出部分依赖关系"
  },
  "8-70": {
    "en": "Normalising\nSupplier\nPart#\nStock\nPrice\nSupplier\nPart#\nStock\nPrice\nAcme\n1\n17\n100\nAcme\n2\n25\n302\nSuppli\nAcme\n3\n17\n109\nAcme\nAjax\n1\n25\n204\nAjax\nAjax\n3\n18\n524\nAmcc\nAmco\n1\n3\n226\nJamc\nAmco\n2\n22\n56\nJamco\n1\n3\n325",
    "zh": "正火化\n供应商\n部分#\n库存\n价格\n供应商\n部分#\n库存\n价格\n埃克梅\n1\n17 号\n100\n埃克梅\n2\n25\n第302章\n供应\n埃克梅\n3\n17 号\n109\n埃克梅\n阿贾克斯\n1\n25\n204\n阿贾克斯\n阿贾克斯\n3\n18\n第524章\n阿姆克\n阿姆科\n1\n3\n226\n贾姆克\n阿姆科\n2\n22\n56\n贾姆科\n1\n3\n325"
  },
  "9-1": {
    "en": "Third Normal Form and\nBoyce-Codd Normal Form",
    "zh": "第三范式和\n博伊斯-科德范式"
  },
  "9-2": {
    "en": "Third Normal Form\nAccording toCodd'soriginal definition,\narelationschemaRisin3NFifitsatisfies2NFand\nnononprimeattributeofRistransitivelydependentonprimarykey\nGeneral:ArelationschemaRisin3NFifeverynonprimeattribute\nofRmeetsbothofthefollowingconditions:\nItisfullyfunctionallydependentoneverykeyof R\nIt isnon-transitivelydependentoneverykeyofR\n[E&N, 5th Edition, pp 357]\nWe already know about non-prime attributes and\n(full) functional dependency\nWhat about transitive dependencies?",
    "zh": "第三范式\n根据Codd最初的定义，\n关系模式Risin3NFitsatisfs2NFand\nRi 的非主属性传递依赖于主键\n一般：关系架构Risin3Nifeverynonprimattribute\nR满足以下两个条件：\n它在功能上完全依赖于 R 的每个键\n它非传递依赖于 R 的每个键\n[E&N，第五版，第 357 页]\n我们已经知道非素数属性并且\n（完整）函数依赖\n那么传递依赖呢？"
  },
  "9-3": {
    "en": "Example : The \"Employee\" Relation\nE#\n=employee code\nName\nAge\nJob#\nM#\nMTEL#\nM#\n= his manager's code\n100\nJ. Smith\n22\n22\n1\n64413\nMTEL# = manager's phone\n101\nJ. Smith\n45\n22\n1\n64413\n102\nA.Adams\n22\n17\n2\n37611\n103\nK.Bedford\n35\n12\n3\n18653\nRelationisin2NFbecause\n104\nF. Bloggs\n55\n17\n3\n18653\n-itisin1NF,and\n108\nA.Adams\n35\n12\n3\n18653\nallnon-primeattributesare\nfullyfunctionallydependent\n109\nJ.Dean\n35\n12\n1\n64413\non all candidate keys,\nAssumption:\nE#and {Name,Age}\nEachmanagerhasexactlyonephone\nWe have chosen E# to be primary key\nEven though this is in 2NF, there are still things wrong\nwith it, in terms of update and deletion dependencies",
    "zh": "示例：“员工”关系\nE#\n=员工代码\n名称\n年龄\n工作#\nM#\nMTEL#\nM#\n= 他的经理的代码\n100\nJ·史密斯\n22\n22\n1\n64413\nMTEL# = 经理电话\n101\nJ·史密斯\n45\n22\n1\n64413\n102\n亚当斯\n22\n17 号\n2\n37611\n103\n贝德福德\n35\n12\n3\n18653\n关系是 2NF 因为\n104\nF·布洛格斯\n55\n17 号\n3\n18653\n-itisin1NF，和\n108\n亚当斯\n35\n12\n3\n18653\n所有非主要属性都是\n完全功能依赖\n109\n迪安\n35\n12\n1\n64413\n在所有候选键上，\n假设：\nE#和{姓名、年龄}\n每个经理只有一部电话\n我们选择 E# 作为主键\n虽然这是2NF，但还是有问题\n有了它，在更新和删除依赖方面"
  },
  "9-4": {
    "en": "NOTE...\nWe've listed (Name, Age) as a candidate key\nIt's likely there could be more than one employee\nwith same name and age\nBut, so we have a couple of candidate keys in our\nexample, we're assuming this can't happen\nWhat happens if we drop this assumption and\nhave E# as our only candidate key?\nTrythisoutlaterforyourself...",
    "zh": "注意...\n我们已将（姓名、年龄）列为候选键\n很可能有不止一名员工\n具有相同的姓名和年龄\n但是，所以我们有几个候选键\n例如，我们假设这不会发生\n如果我们放弃这个假设并且\n有 E# 作为我们唯一的候选键吗？\n稍后自己尝试一下..."
  },
  "9-5": {
    "en": "Deletion and Update Dependencies\nIf only employee of a manager leaves and we delete\nassociated tuple, we loose manager's phone number\nIf a manager changes their phone number,\nwe have multiple tuples to update\nName\nAge\nJob#\nM#\nMTEL#\n100\nJ.Smith\n22\n22\n1\n64413\nIf E#102leaves,\n101\nJ. Smith\n45\n22\n1\n64413\nwelose 37611, and\n102\nA.Adams\n22\n17\n2\n37611\nany reference to M# 2\n103\nK.Bedford\n35\n12\n3\n18653\n104\nF.Bloggs\n55\n17\n3\n18653\nIf M#3 changes phone num.\n108\nA.Adams\n35\n12\n3\n18653\nmultipleupdatesensue\n109\nJ.Dean\n35\n12\n1\n64413",
    "zh": "删除和更新依赖项\n如果只有经理的员工离开并且我们删除\n关联元组，我们失去了经理的电话号码\n如果经理更改了电话号码，\n我们有多个元组要更新\n名称\n年龄\n工作#\nM#\nMTEL#\n100\n史密斯\n22\n22\n1\n64413\n如果E#102离开，\n101\nJ·史密斯\n45\n22\n1\n64413\n我们是 37611，以及\n102\n亚当斯\n22\n17 号\n2\n37611\n对 M# 2 的任何引用\n103\n贝德福德\n35\n12\n3\n18653\n104\n布洛格斯\n55\n17 号\n3\n18653\n如果M#3改变电话号码。\n108\n亚当斯\n35\n12\n3\n18653\n多重更新感\n109\n迪安\n35\n12\n1\n64413"
  },
  "9-6": {
    "en": "We use\"project\"operator to create two new relations that\neliminatetheseproblems\nName\nAge\nJob#\n#W\nMTEL#\n100\nJ.Smith\n22\n22\n1\n64413\n101\nJ.Smith\n45\n22\n1\n64413\n102\nA.Adams\n22\n17\n2\n37611\n103\nK.Bedford\n35\n12\n3\n18653\n104\nF.Bloggs\n55\n17\n3\n18653\n108\nA.Adams\n35\n12\n3\n18653\n109\nJ.Dean\n35\n12\n1\n64413\nName\nAge\nJob#\n#W\nM#\nMTEL#\n100\nJ.Smith\n22\n22\n1\n1\n64413\n101\nJ.Smith\n45\n22\n1\n2\n37611\n102\nA.Adams\n22\n17\n2\n3\n18653\n103\nK.Bedford\n35\n12\n3\nWekeepM#innewEmployee\n104\nF.Bloggs\n55\n17\n3\n108\nA.Adams\n35\n12\n3\ntable, to act as foreign key to new\n109\nJ.Dean\n35\n12\nManagertable\n...but why?\n1",
    "zh": "我们使用“project”运算符创建两个新关系\n消除这些问题\n名称\n年龄\n工作#\n#W\nMTEL#\n100\n史密斯\n22\n22\n1\n64413\n101\n史密斯\n45\n22\n1\n64413\n102\n亚当斯\n22\n17 号\n2\n37611\n103\n贝德福德\n35\n12\n3\n18653\n104\n布洛格斯\n55\n17 号\n3\n18653\n108\n亚当斯\n35\n12\n3\n18653\n109\n迪安\n35\n12\n1\n64413\n名称\n年龄\n工作#\n#W\nM#\nMTEL#\n100\n史密斯\n22\n22\n1\n1\n64413\n101\n史密斯\n45\n22\n1\n2\n37611\n102\n亚当斯\n22\n17 号\n2\n3\n18653\n103\n贝德福德\n35\n12\n3\nWekeepM#innewEmployee\n104\n布洛格斯\n55\n17 号\n3\n108\n亚当斯\n35\n12\n3\n表，作为新的外键\n109\n迪安\n35\n12\n经理表\n...但是为什么呢？\n1"
  },
  "9-7": {
    "en": "Transitive Dependence\nSuppose A, B, C are three distinct collections of attributes of\nrelation R (hence R is of degree 3 or more). Suppose all the\nfollowingtime-independentconditionshold\nR(A) --->R(B)\nR(B)-/->R(A)\nR(B) --->R(C)\nFromthesewededucetwootherfacts\n- R(A) --->R(C)\n-R(C)-/->R(A)\nCansay Cis transitivelydependentonAunder R.\nNote that R(C) ---> R(B) is neither prohibited or required",
    "zh": "传递依赖\n假设A、B、C是三个不同的属性集合\n关系 R（因此 R 的阶数为 3 或更高）。假设所有的\n以下与时间无关的条件成立\nR(A) --->R(B)\nR(B)-/->R(A)\nR(B) --->R(C)\n从这些我们推断出另外两个事实\n- R(A) --->R(C)\n-R(C)-/->R(A)\nCansay Ci 传递依赖于 Aunder R。\n请注意，R(C) ---> R(B) 既不被禁止也不被要求"
  },
  "9-8": {
    "en": "Strict Transitive Dependence\nAttribute Cis strictly transitively dependent\nonattributeAunderRif\nA\nB\nthereisanattributeBsuchthat\nR(A) --->R(B)\nR(B)-/->R(A)\nR(B) --->R(C)\nR(C)-/->R(B)\nTransitiveDeterminants\nIfAisadeterminantofB,and\nBisadeterminantofC,then\nA\nB\nAissaidtotransitivelydetermineC\nItwouldappearthatAisatransitivedeterminantofC,\nbutthisisnotthecase.\nBothAandBcandirectlydetermineC\nGivenA→B,dottedarrowmustexist",
    "zh": "严格的传递依赖\n属性 Ci 严格传递依赖\nonattributeAunderRif 属性\n一个\n乙\n有一个属性B这样\nR(A) --->R(B)\nR(B)-/->R(A)\nR(B) --->R(C)\nR(C)-/->R(B)\n传递行列式\n如果 A 是 B 的行列式，且\nC 的双行列式，则\n一个\n乙\n辅助传递确定C\n看来 A 是 C 的传递行列式，\n但事实并非如此。\nA和B都可以直接确定C\n给定A→B，虚线箭头必须存在"
  },
  "9-9": {
    "en": "To demonstrate 3NF\nTest for 3NF :\nRelationshould nothavea non-keyattribute\nfunctionally determined by another non-key attribute\n(orbyasetofnon-keyattributes)\nThat is, there should be no transitive dependency of a non-key\nattribute on the primary key\n[E&N,5thEdition,pp354]\nFor 3NF, show that B and C are non-key attributes, and\nhave no dependenciesi.e.\nR(B)-/->R(C)wherebothBand Carenon-keys\nNon-key attributes are the same as non-prime attributes",
    "zh": "演示 3NF\n3NF 测试：\n关系不应具有非关键属性\n功能上由另一个非关键属性决定\n（或一组非关键属性）\n也就是说，非键不应该有传递依赖\n主键上的属性\n[E&N，第 5 版，第 354 页]\n对于 3NF，证明 B 和 C 是非关键属性，并且\n没有依赖性，即\nR(B)-/->R(C)其中bothBand Carenon-keys\n非键属性与非主属性相同"
  },
  "9-10": {
    "en": "Example : \"Employee'\nName\nAge\nJob#\nM#\nMTEL#\nConsider thenonprime\n100\nJ.Smith\n22\n22\n1\n64413\n101\nJ.Smith\n45\n22\n1\n64413\nattributes:\n102\nA.Adams\n22\n17\n2\n37611\nJob#,M#andMTEL#\n103\nK.Bedford\n35\n12\n3\n18653\n104\nF.Bloggs\n55\n17\n3\n18653\nArethereanyfunctional\n108\nA.Adams\n35\n12\n3\n18653\ndependencies amongst\n109\nJ.Dean\n35\n12\n1\n64413\nthem?\nE#\nM#\nThe obvious one is\nM#-->MTEL#\nSonotin3NF\nMTEL#",
    "zh": "示例：“员工”\n名称\n年龄\n工作#\nM#\nMTEL#\n考虑非素数\n100\n史密斯\n22\n22\n1\n64413\n101\n史密斯\n45\n22\n1\n64413\n属性：\n102\n亚当斯\n22\n17 号\n2\n37611\n作业#、M#和MTEL#\n103\n贝德福德\n35\n12\n3\n18653\n104\n布洛格斯\n55\n17 号\n3\n18653\n有没有功能性的\n108\n亚当斯\n35\n12\n3\n18653\n之间的依赖关系\n109\n迪安\n35\n12\n1\n64413\n他们？\nE#\nM#\n最明显的是\nM#-->MTEL#\n索诺丁3NF\nMTEL#"
  },
  "9-11": {
    "en": "Normalising to 3NF\nIf a relation is NOT in 3NF, we must :\nDecompose and set up a relation that includes the\nnon-key attribute(s) that functionally determine(s)\nother non-key attribute(s)\n[E&N,5thEdition,pp354]\nIn our example, then, we must project out\nM#andMTEL#\n- Just as we did...",
    "zh": "标准化为 3NF\n如果关系不属于 3NF，我们必须：\n分解并建立一个关系，其中包括\n功能上决定的非关键属性\n其他非关键属性\n[E&N，第 5 版，第 354 页]\n那么，在我们的例子中，我们必须投影出\nM#和MTEL#\n- 正如我们所做的那样..."
  },
  "9-12": {
    "en": "Are our new relations in 3NF?\nManager relation can't possibly have transitive dependency as\nthere are only two attributes\nBesideswhich,MTEL#isacandidatekeysotherearenonon-primeattributes\nNon-prime attributes in new Employee relation are\nJob#andM#\nThey are still fully dependent\nName\nAge\nJob#\nM#\nonbothcandidatekeys\n100\nJ. Smith\n22\n22\n101\nJ.Smith\n45\nThereisnofunctionaldependency\n22\n1\nbetweenJob#andM#\n102\nA.Adams\n22\n17\n2\nSo, yes,\nM#\nMTEL#\n103\nK.Bedford\n35\n12\n3\nwearenowin3NF\n1\n64413\n104\nF.Bloggs\n55\n17\n3\n2\n37611\n108\nA.Adams\n35\n12\n3\n3\n18653\n109\nJ.Dean\n35\n12\n1",
    "zh": "我们的新关系属于 3NF 吗？\n经理关系不可能具有传递依赖，因为\n只有两个属性\n除此之外，MTEL#iscandidatekeysotherearenonon-primattributes\n新 Employee 关系中的非主要属性是\n工作#和M#\n他们仍然完全依赖\n名称\n年龄\n工作#\nM#\n在两个候选键上\n100\nJ·史密斯\n22\n22\n101\n史密斯\n45\n不存在功能依赖性\n22\n1\n工作#和M#之间\n102\n亚当斯\n22\n17 号\n2\n所以，是的，\nM#\nMTEL#\n103\n贝德福德\n35\n12\n3\n威瑞温3NF\n1\n64413\n104\n布洛格斯\n55\n17 号\n3\n2\n37611\n108\n亚当斯\n35\n12\n3\n3\n18653\n109\n迪安\n35\n12\n1"
  },
  "9-13": {
    "en": "Again,\nDIAGRAMS HELP...",
    "zh": "再次，\n图表帮助..."
  },
  "9-14": {
    "en": "Example :\"Employee'\nName\nAge\nJob#\nM#\nMTEL#\nWecansay\n100\nJ.Smith\n22\n22\n1\n64413\nE#->M#\n101\nJ.Smith\n45\n22\n1\n64413\nand\n102\nA.Adams\n22\n17\n2\n37611\n103\nK.Bedford\n35\n12\n3\n18653\nM#->MTEL#.\n104\nF. Bloggs\n55\n17\n3\n18653\nTherefore,\n108\nA.Adams\n35\n12\n3\n18653\nE#->M#->MTEL#.\n109\nJ.Dean\n35\n12\n1\n64413\nE#\nM#\n100\n1\nMTEL#\n101\n1\n64413\n102\n2\n37611\n103\n3\n18653\n104\n3\n108\n3\n109\n1",
    "zh": "示例：“员工”\n名称\n年龄\n工作#\nM#\nMTEL#\n韦肯赛\n100\n史密斯\n22\n22\n1\n64413\nE#->M#\n101\n史密斯\n45\n22\n1\n64413\n和\n102\n亚当斯\n22\n17 号\n2\n37611\n103\n贝德福德\n35\n12\n3\n18653\nM#->MTEL#。\n104\nF·布洛格斯\n55\n17 号\n3\n18653\n因此，\n108\n亚当斯\n35\n12\n3\n18653\nE#->M#->MTEL#。\n109\n迪安\n35\n12\n1\n64413\nE#\nM#\n100\n1\nMTEL#\n101\n1\n64413\n102\n2\n37611\n103\n3\n18653\n104\n3\n108\n3\n109\n1"
  },
  "9-15": {
    "en": "Functional Dependencies\nE#\nName\nAge\nJob#\nM#\nMTEL#\nName\n100\nJ. Smith\n22\n22\n1\n64413\n101\nJ.Smith\n45\n22\n1\n64413\nAge\n102\nA.Adams\n22\n17\n2\n37611\nJob#\n103\nK.Bedford\n35\n12\n3\n18653\nM#\n104\nF. Bloggs\n55\n17\n3\n18653\n108\nA.Adams\n35\n12\n3\n18653\nMTEL#\n109\nJ. Dean\n35\n12\n1\n64413\nE#\nName\nAge\nJob#\nM#\nMTEL#",
    "zh": "功能依赖\nE#\n名称\n年龄\n工作#\nM#\nMTEL#\n名称\n100\nJ·史密斯\n22\n22\n1\n64413\n101\n史密斯\n45\n22\n1\n64413\n年龄\n102\n亚当斯\n22\n17 号\n2\n37611\n工作#\n103\n贝德福德\n35\n12\n3\n18653\nM#\n104\nF·布洛格斯\n55\n17 号\n3\n18653\n108\n亚当斯\n35\n12\n3\n18653\nMTEL#\n109\nJ·迪安\n35\n12\n1\n64413\nE#\n名称\n年龄\n工作#\nM#\nMTEL#"
  },
  "9-16": {
    "en": "Transitive Dependency\nE#\nName\nAge\nJob#\nM#\nMTEL#\nE#\nM#\nMTEL#",
    "zh": "传递依赖\nE#\n名称\n年龄\n工作#\nM#\nMTEL#\nE#\nM#\nMTEL#"
  },
  "9-17": {
    "en": "Normalising\nE#\nName\nE#\nName\nAge\nJob#\nM#\nMTEL#\nAge\n100\nJ.Smith\n22\n22\n1\n64413\n101\nJ.Smith\n45\n22\n1\n64413\nJob#\n102\nA.Adams\n22\n17\n2\n37611\nM#\n103\nK.Bedford\n35\n12\n3\n18653\nMTEL#\n104\nF. Bloggs\n55\n17\n3\n18653\n108\nA.Adams\n35\n12\n3\n18653\n109\nJ.Dean\n35\n12\n1\n64413\nE#\nWe take the transitive\nName\ndependency M# -> MTEL#\nAge\nout of the original table, and\nJob#\ngive it its own table.\nWeremoveMTEL#fromthe\nM#\nM#\noriginal table.\nMTEL#",
    "zh": "正火化\nE#\n名称\nE#\n名称\n年龄\n工作#\nM#\nMTEL#\n年龄\n100\n史密斯\n22\n22\n1\n64413\n101\n史密斯\n45\n22\n1\n64413\n工作#\n102\n亚当斯\n22\n17 号\n2\n37611\nM#\n103\n贝德福德\n35\n12\n3\n18653\nMTEL#\n104\nF·布洛格斯\n55\n17 号\n3\n18653\n108\n亚当斯\n35\n12\n3\n18653\n109\n迪安\n35\n12\n1\n64413\nE#\n我们采用传递性\n名称\n依赖 M# -> MTEL#\n年龄\n从原始表中取出，并且\n工作#\n给它自己的桌子。\n我们从其中删除 MTEL#\nM#\nM#\n原始表。\nMTEL#"
  },
  "9-18": {
    "en": "Normalising: projecting out tables\nName\nAge\nJob#\nM#\nMTEL#\n100\nJ. Smith\n22\n22\n1\n64413\n101\nJ. Smith\n45\n22\n1\n64413\n102\nA.Adams\n22\n17\n2\n37611\n103\nK.Bedford\n35\n12\n3\n18653\n104\nF. Bloggs\n55\n17\n3\n18653\n108\nA.Adams\n35\n12\n3\n18653\n109\nJ.Dean\n35\n12\n1\n64413\nE#\nName\nAge\nJob#\nM#\n100\nJ.Smith\n22\n22\n1\nName\n101\nJ.Smith\n45\n22\n1\nAge\n102\nA.Adams\n22\n17\n2\nJob#\n103\nK.Bedford\n35\n12\n3\n104\nF. Bloggs\n55\n17\n3\nM#\n108\nA.Adams\n35\n12\n3\n109\nJ. Dean\n35\n12\n1",
    "zh": "规范化：投影表格\n名称\n年龄\n工作#\nM#\nMTEL#\n100\nJ·史密斯\n22\n22\n1\n64413\n101\nJ·史密斯\n45\n22\n1\n64413\n102\n亚当斯\n22\n17 号\n2\n37611\n103\n贝德福德\n35\n12\n3\n18653\n104\nF·布洛格斯\n55\n17 号\n3\n18653\n108\n亚当斯\n35\n12\n3\n18653\n109\n迪安\n35\n12\n1\n64413\nE#\n名称\n年龄\n工作#\nM#\n100\n史密斯\n22\n22\n1\n名称\n101\n史密斯\n45\n22\n1\n年龄\n102\n亚当斯\n22\n17 号\n2\n工作#\n103\n贝德福德\n35\n12\n3\n104\nF·布洛格斯\n55\n17 号\n3\nM#\n108\n亚当斯\n35\n12\n3\n109\nJ·迪安\n35\n12\n1"
  },
  "9-19": {
    "en": "Normalising: projecting out tables\nE#\nName\nAge\nJob#\nM#\nMTEL#\n100\nJ. Smith\n22\n22\n1\n64413\n101\nJ. Smith\n45\n22\n1\n64413\n102\nA.Adams\n22\n17\n2\n37611\n103\nK.Bedford\n35\n12\n3\n18653\nM#\nMTEL#\n104\nF. Bloggs\n55\n17\n3\n18653\n1\n64413\n108\nA.Adams\n35\n12\n3\n18653\n1\n64413\n109\nJ.Dean\n35\n12\n1\n64413\n2\n37611\n3\n18653\n3\n18653\nM#\n3\n18653\nMTEL#\n1\n64413",
    "zh": "规范化：投影表格\nE#\n名称\n年龄\n工作#\nM#\nMTEL#\n100\nJ·史密斯\n22\n22\n1\n64413\n101\nJ·史密斯\n45\n22\n1\n64413\n102\n亚当斯\n22\n17 号\n2\n37611\n103\n贝德福德\n35\n12\n3\n18653\nM#\nMTEL#\n104\nF·布洛格斯\n55\n17 号\n3\n18653\n1\n64413\n108\n亚当斯\n35\n12\n3\n18653\n1\n64413\n109\n迪安\n35\n12\n1\n64413\n2\n37611\n3\n18653\n3\n18653\nM#\n3\n18653\nMTEL#\n1\n64413"
  },
  "9-20": {
    "en": "Another definition of 3NF\nA relational schema Ris in 3NF if, whenever a\nfunctional dependency X --> A holds in R, either\n-a)xis a superkey of R, or\n- b) A is a prime attribute of R\nLet's apply this definition to our original Employee\nrelation to see if it also fails to be in 3NF according to\nthis alternative",
    "zh": "3NF的另一个定义\n3NF 中的关系模式 Ris 如果，每当\n函数依赖 X --> A 在 R 中成立，或者\n-a)xi 是 R 的超级密钥，或者\n- b) A 是 R 的主要属性\n让我们将这个定义应用到我们原来的 Employee 上\n关系，看看它是否也未能符合 3NF\n这个替代方案"
  },
  "9-21": {
    "en": "Name\nAge\nJob#\nM#\nMTEL#\n100\nJ.Smith\n22\n22\n1\n64413\n101\nJ.Smith\n45\n22\n1\n64413\n102\nA.Adams\n22\n17\n2\n37611\n103\nK.Bedford\n35\n12\n3\n18653\n104\nF. Bloggs\n55\n17\n3\n18653\n108\nA.Adams\n35\n12\n3\n18653\n109\nJ.Dean\n35\n12\n1\n64413\nSome full functional dependencies :\nE#=> Name, Age, Job#, M#, MTEL#\n(Name,Age)=E#,Job#,M#,MTEL#\nM#=>MTEL#\nMTEL#=M#",
    "zh": "名称\n年龄\n工作#\nM#\nMTEL#\n100\n史密斯\n22\n22\n1\n64413\n101\n史密斯\n45\n22\n1\n64413\n102\n亚当斯\n22\n17 号\n2\n37611\n103\n贝德福德\n35\n12\n3\n18653\n104\nF·布洛格斯\n55\n17 号\n3\n18653\n108\n亚当斯\n35\n12\n3\n18653\n109\n迪安\n35\n12\n1\n64413\n一些完整的功能依赖：\nE#=> 姓名、年龄、工作#、M#、MTEL#\n(姓名,年龄)=E#,工作#,M#,MTEL#\nM#=>MTEL#\nMTEL#=M#"
  },
  "9-22": {
    "en": "Whenever a functional dependency X->A holds in R, either\na)xis a superkeyof R,or\nb) Ais a prime attribute of R\nE#=>Name,Age,Job#,M#,MTEL#;\nE# is not onlya superkey, but a key, so we pass test (a)\n(Name, Age) =E#,Job#,M#, MTEL#;\n(Name, Age) is notonlya superkey,buta key, so we pass test (a)\nM#=MTEL #;\nM# is NOT a superkey\nMTEL# is NOT a prime attribute : fail both (a) and (b)\nMTEL#=M#;\nMTEL#is NOT a superkey\nM# is NOT a prime attribute : fail both (a) and (b)",
    "zh": "每当 R 中存在函数依赖 X->A 时，\na)x 是 R 的超级键，或者\nb) A 是 R 的主要属性\nE#=>姓名,年龄,职务#,M#,MTEL#;\nE# 不仅是一个超级键，而且是一个键，所以我们通过了测试 (a)\n(姓名、年龄) =E#,工作#,M#, MTEL#;\n（姓名，年龄）不仅是超级键，而且是键，所以我们通过测试（a）\nM#=MTEL#；\nM# 不是超级键\nMTEL# 不是主要属性：(a) 和 (b) 均失败\nMTEL#=M#;\nMTEL#不是超级密钥\nM# 不是主要属性：(a) 和 (b) 均失败"
  },
  "9-23": {
    "en": "WheneverafunctionaldependencyX->AholdsinR,either\na) x is a superkey of R, or\nb)AisaprimeattributeofR\nName\nAge\nJob#\nM#\n100\nJ.Smith\n22\n22\n1\nE# -> Name, Age, Job#, M#;\n101\nJ.Smith\n45\n22\n1\nE# is a key : pass (a)\n102\nA.Adams\n22\n17\n2\n103\nK.Bedford\n35\n12\n3\n(Name,Age)-> E#,Job#, M#;\n104\nF. Bloggs\n55\n17\n3\n(Name, Age) is a key:pass (a)\n108\nA.Adams\n35\n12\n3\n109\nJ.Dean\n35\n12\n1\nM#->MTEL#;\nM#\nMTEL#\nM# is a key, so pass (a)\n1\n64413\nMTEL# -> M#;\n2\n37611\nMTEL# is a key, so pass (a)\n3\n18653",
    "zh": "每当功能依赖 X->Aholdsin R 时，要么\na) x 是 R 的超键，或者\nb)亚洲是R的首要属性\n名称\n年龄\n工作#\nM#\n100\n史密斯\n22\n22\n1\nE# -> 姓名、年龄、工作#、M#；\n101\n史密斯\n45\n22\n1\nE# 是关键：通过 (a)\n102\n亚当斯\n22\n17 号\n2\n103\n贝德福德\n35\n12\n3\n(姓名,年龄)-> E#,工作#, M#;\n104\nF·布洛格斯\n55\n17 号\n3\n（姓名，年龄）是关键：pass (a)\n108\n亚当斯\n35\n12\n3\n109\n迪安\n35\n12\n1\nM#->MTEL#；\nM#\nMTEL#\nM#是关键，所以通过(a)\n1\n64413\nMTEL# -> M#;\n2\n37611\nMTEL#是关键，所以通过(a)\n3\n18653"
  },
  "9-24": {
    "en": "Definition of BCNF\nBoyce-Codd NF is a stronger form of 3NF\nA relation schema R is in BCNF if, for every functional\naxuadns e ssx ' <-- x ouapuadap\n[E&N,5th Edition,pp358]\nThis is same as 3NF except we drop test (b)\n- (a) X is a superkey of R\n- (b) A is a prime attribute of R",
    "zh": "BCNF的定义\nBoyce-Codd NF 是 3NF 的更强形式\n如果对于每个泛函，关系模式 R 属于 BCNF\naxuadns e ssx ' <-- x ouapuadap\n[E&N，第五版，第 358 页]\n这与 3NF 相同，除了我们放弃测试 (b)\n- (a) X 是 R 的超键\n- (b) A 是 R 的主要属性"
  },
  "9-25": {
    "en": "Definition of BCNF\nArelationisinBCNFif\nfor every functional dependency X->A, X is a superkey\n[E&N, pp357]\nDefinition:\nArelationschemaRisinBcNFifwhenever\na non-trivial functional dependency X->A holds in R,\nthenXisasuperkeyof R\n[E&N,5th Editon,pp 358]\nAnother way of saying A is functionally dependent on X\nis to say\n-X determines A,or\n-XisadeterminantofA\nSo every determinant must be a superkey\nBy trivial we mean R(A,B)->R(B) aswe clearly know B already",
    "zh": "BCNF的定义\nBCNFIf 中的关系\n对于每个函数依赖 X->A，X 是一个超级键\n[E&N，第 357 页]\n定义：\n关系模式RisinBcNFifwhenever\nR 中存在非平凡的函数依赖 X->A，\n那么R的Xisa超级键\n[E&N，第五版，第 358 页]\n另一种说法是 A 在功能上依赖于 X\n就是说\n-X 确定 A，或\n-A 的 Xisa 行列式\n所以每个行列式都必须是一个超级键\n我们所说的平凡是指 R(A,B)->R(B)，因为我们已经清楚地知道 B"
  },
  "9-26": {
    "en": "BATAPAS\nBCNF Example\nFuckAxiae\nThe next example is taken from :\nDatabase Systems:\nA Practical Approach to Design,Implementation, and\nManagement (4th Edition), Connolly and Begg,\nAddis0n-Wesley, ISBN 978-0-321-21025-8\nDefinition :\nA relation is in BCNF, if and only if, every determinant\nis a candidate key\n[C&B, 4th Edition, pp 419]",
    "zh": "巴塔帕斯\nBCNF 示例\n他妈的轴\n下一个例子取自：\n数据库系统：\n设计、实施和实施的实用方法\n管理（第四版），康诺利和贝格，\n阿迪斯韦斯利，ISBN 978-0-321-21025-8\n定义：\nBCNF 中的关系，当且仅当，每个行列式\n是候选键\n[C&B，第 4 版，第 419 页]"
  },
  "9-27": {
    "en": "Clientinterview\nclientNo\ninterviewDate\ninterviewTime\nstaffNo\nroomNo\nCR76\n13-May-05\n10.30\nSG5\nG101\nCR56\n13-May-05\n12.00\nSG5\nG101\nCR74\n13-May-05\n12.00\nSG37\nG102\nCR56\n1-Jul-05\n10.30\nSG5\nG102\nThree candidate keys exist :\n{ clientNo, interviewDate }(Primary Key)\n{staffNo, interviewDate, interviewTime}\n{roomNo, interviewDate, interviewTime }\nNote:Allattributesareprimeattributes\n...astheyall appearinoneormorecandidatekeys",
    "zh": "客户访谈\n客户编号\n面试日期\n面试时间\n工作人员编号\n房间号\nCR76\n2005 年 5 月 13 日\n10.30\nSG5\nG101\nCR56\n2005 年 5 月 13 日\n12:00\nSG5\nG101\nCR74\n2005 年 5 月 13 日\n12:00\nSG37\nG102\nCR56\n2005 年 7 月 1 日\n10.30\nSG5\nG102\n存在三个候选键：\n{ 客户编号，面试日期 }（主键）\n{员工编号，面试日期，面试时间}\n{房间号，面试日期，面试时间}\n注：所有属性均为主要属性\n...当它们全部出现在一个或多个候选键中时"
  },
  "9-28": {
    "en": "Clientinterview\nclientNo\ninterviewDate\ninterviewTime\nstaffNo\nroomNo\nCR76\n13-May-05\n10.30\nSG5\nG101\nCR56\n13-May-05\n12.00\nSG5\nG101\nCR74\n13-May-05\n12.00\nSG37\nG102\nCR56\n1-Jul-05\n10.30\nSG5\nG102\nThink of this as an electronic \"appointments\" book\nA member of staff has a number of interviews with one\nor more clients a day\nAll interviews for a staff member are allocated in one\nroom for the whole day",
    "zh": "客户访谈\n客户编号\n面试日期\n面试时间\n工作人员编号\n房间号\nCR76\n2005 年 5 月 13 日\n10.30\nSG5\nG101\nCR56\n2005 年 5 月 13 日\n12:00\nSG5\nG101\nCR74\n2005 年 5 月 13 日\n12:00\nSG37\nG102\nCR56\n2005 年 7 月 1 日\n10.30\nSG5\nG102\n将此视为电子“约会”书\n一名工作人员与其中一位进行了多次面谈\n每天或更多客户\n一名工作人员的所有面试都分配在一个\n一整天的房间"
  },
  "9-29": {
    "en": "Clientlnterview\nclientNo\ninterviewDate\ninterviewTime\nstaffNo\nroomNo\nCR76\n13-May-05\n10.30\nSG5\nG101\nCR56\n13-May-05\n12.00\nSG5\nG101\nCR74\n13-May-05\n12.00\nSG37\nG102\nCR56\n1-Jul-05\n10.30\nSG5\nG102\nWhat's the problem, anyway?\nThis is in 3NF\n...as we shall see shortly\nIf G101 is no longer available for SG5 on 13-May-05, and\nwe want to schedule another room (say G013),\nwe have two tupleswe need to update",
    "zh": "客户访谈\n客户编号\n面试日期\n面试时间\n工作人员编号\n房间号\nCR76\n2005 年 5 月 13 日\n10.30\nSG5\nG101\nCR56\n2005 年 5 月 13 日\n12:00\nSG5\nG101\nCR74\n2005 年 5 月 13 日\n12:00\nSG37\nG102\nCR56\n2005 年 7 月 1 日\n10.30\nSG5\nG102\n到底有什么问题呢？\n这是在 3NF 中\n...我们很快就会看到\n如果 G101 在 2005 年 5 月 13 日不再适用于 SG5，并且\n我们想安排另一个房间（比如G013），\n我们有两个元组需要更新"
  },
  "9-30": {
    "en": "Clientlnterview\nclientNo\ninterviewDate\ninterviewTime\nstaffNo\nroomNo\nCR76\n13-May-05\n10.30\nSG5\nG101\nCR56\n13-May-05\n12.00\nSG5\nG101\nCR74\n13-May-05\n12.00\nSG37\nG102\nCR56\n1-Jul-05\n10.30\nSG5\nG102\nFour functional dependencies:\nDeterminant\nDetermines\nKey?\nfd1\nclientNo,intDate\nintTime,staffNo,roomNo\nPrimary Key\nfd2\nstaffNo,intDate,intTime\nclientNo\nCandidate Key\nfd3\nroomNo,intDate,intTime\nstaffNo,clientNo\nCandidateKey\nfd4\nstaffNo,intDate\nroomNo\nNo\nInterviewhasbeenshortenedtoprefixinttosavespace!",
    "zh": "客户访谈\n客户编号\n面试日期\n面试时间\n工作人员编号\n房间号\nCR76\n2005 年 5 月 13 日\n10.30\nSG5\nG101\nCR56\n2005 年 5 月 13 日\n12:00\nSG5\nG101\nCR74\n2005 年 5 月 13 日\n12:00\nSG37\nG102\nCR56\n2005 年 7 月 1 日\n10.30\nSG5\nG102\n四个函数依赖：\n行列式\n决定\n钥匙？\nFD1\n客户编号，整数日期\nint时间，工作人员编号，房间编号\n主键\nFD2\n员工编号、日期、时间\n客户编号\n候选键\nFD3\n房间号，整数日期，整数时间\n员工号，客户号\n候选键\nFD4\n职员编号，整数日期\n房间号\n否\n采访已缩短为前缀以节省空间！"
  },
  "9-31": {
    "en": "Clientinterview\nclientNo\ninterviewDate\ninterviewTime\nstaffNo\nroomNo\nCR76\n13-May-05\n10.30\nSG5\nG101\nCR56\n13-May-05\n12.00\nSG5\nG101\nCR74\n13-May-05\n12.00\nSG37\nG102\nCR56\n1-Jul-05\n10.30\nSG5\nG102\nFirst three Functional Dependencies (FDs ) are fine, as\ndeterminants are all at least candidate keys\nTheypasstestofC&Band alsoE&N\n(as keys, they must also be superkeys)\nFD4, however, has a determinant that is not a candidate key\nDeterminant\nDetermines\nKey\nfd4\nstaffNo,intDate\nroomNo\nNo",
    "zh": "客户访谈\n客户编号\n面试日期\n面试时间\n工作人员编号\n房间号\nCR76\n2005 年 5 月 13 日\n10.30\nSG5\nG101\nCR56\n2005 年 5 月 13 日\n12:00\nSG5\nG101\nCR74\n2005 年 5 月 13 日\n12:00\nSG37\nG102\nCR56\n2005 年 7 月 1 日\n10.30\nSG5\nG102\n前三个功能依赖性（FD）很好，因为\n行列式至少都是候选键\n他们通过了 C&Band 和 E&N 的测试\n（作为键，它们也必须是超级键）\n然而，FD4 有一个不是候选键的行列式\n行列式\n决定\n钥匙\nFD4\n职员编号，整数日期\n房间号\n否"
  },
  "9-32": {
    "en": "Recallfor3NF:\nWhenever a functional dependency X ->A holds in R,\neither\na)xisasuperkeyof R,or\nb)AisaprimeattributeofR\nSo, this relation isin 3NF as all FDs can pass one of the tests\nDeterminant\nKey\nDetermines\nfd1\nclientNo,intDate\nPK\nintTime,staffNo,roomNo\n(a)\nfd2\nstaffNo,intDate,intTime\nCK\nclientNo\n(a)\nfd3\nroomNo,intDate,intTime\nCK\nstaffNo, clientNo\n(a)\nfd4\nstaffNo,intDate\nroomNo(primeattribute)\n(b)\nHowever, it is notin BcNF as that drops test (b) as an option",
    "zh": "回忆 3NF：\n每当 R 中存在函数依赖 X ->A 时，\n要么\na) R 的 xisasuperkey，或者\nb)亚洲是R的首要属性\n因此，这种关系属于 3NF，因为所有 FD 都可以通过其中一项测试\n行列式\n钥匙\n决定\nFD1\n客户编号，整数日期\nPK\nint时间，工作人员编号，房间编号\n(一)\nFD2\n员工编号、日期、时间\nCK\n客户编号\n(一)\nFD3\n房间号，整数日期，整数时间\nCK\n员工否，客户否\n(一)\nFD4\n职员编号，整数日期\nroomNo(主要属性)\n(二)\n然而，它不是 BcNF，因为它放弃了测试 (b) 作为一个选项"
  },
  "9-33": {
    "en": "Clientlnterview\nclientNo\ninterviewDate\ninterviewTime\nstaffNo\nroomNo\nCR76\n13-May-05\n10.30\nSG5\nG101\nCR56\n13-May-05\n12.00\nSG5\nG101\nCR74\n13-May-05\n12.00\nSG37\nG102\nCR56\n1-Jul-05\n10.30\nSG5\nG102\nTo move to BCNF we must remove the offending FD by\nprojecting out the attributes involved :\nstaffNo,intDate,roomNo\nDeterminant\nDetermines\nfd4\nstaffNo,intDate\nroomNo（primeattribute)",
    "zh": "客户访谈\n客户编号\n面试日期\n面试时间\n工作人员编号\n房间号\nCR76\n2005 年 5 月 13 日\n10.30\nSG5\nG101\nCR56\n2005 年 5 月 13 日\n12:00\nSG5\nG101\nCR74\n2005 年 5 月 13 日\n12:00\nSG37\nG102\nCR56\n2005 年 7 月 1 日\n10.30\nSG5\nG102\n要转向 BCNF，我们必须通过以下方式删除有问题的 FD：\n投影出涉及的属性：\n工作人员编号，整数日期，房间编号\n行列式\n决定\nFD4\n职员编号，整数日期\nroomNo（主要属性）"
  },
  "9-34": {
    "en": "Clientlnterview\nclientNo\ninterviewDate\ninterviewTime\nstaffNo\nroomNo\nCR76\n13-May-05\n10.30\nSG5\nG101\nCR56\n13-May-05\n12.00\nSG5\nG101\nCR74\n13-May-05\n12.00\nSG37\nG102\nCR56\n1-Jul-05\n10.30\nSG5\nG102\nStaffRoom\nstaffNo\ninterviewDate\nroomNo\nSG5\n13-May-05\nG101\nSG37\n13-May-05\nG102\nSG5\n1-Jul-05\nG102\nInterview\nclientNo\ninterviewDate\ninterviewTime\nstaffNo\nCR76\n13-May-05\n10.30\nSG5\nCR56\n13-May-05\n12.00\nSG5\nCR74\n13-May-05\n12.00\nSG37\nCR56\n1-Jul-05\n10.30\nSG5",
    "zh": "客户访谈\n客户编号\n面试日期\n面试时间\n工作人员编号\n房间号\nCR76\n2005 年 5 月 13 日\n10.30\nSG5\nG101\nCR56\n2005 年 5 月 13 日\n12:00\nSG5\nG101\nCR74\n2005 年 5 月 13 日\n12:00\nSG37\nG102\nCR56\n2005 年 7 月 1 日\n10.30\nSG5\nG102\n职员室\n工作人员编号\n面试日期\n房间号\nSG5\n2005 年 5 月 13 日\nG101\nSG37\n2005 年 5 月 13 日\nG102\nSG5\n2005 年 7 月 1 日\nG102\n采访\n客户编号\n面试日期\n面试时间\n工作人员编号\nCR76\n2005 年 5 月 13 日\n10.30\nSG5\nCR56\n2005 年 5 月 13 日\n12:00\nSG5\nCR74\n2005 年 5 月 13 日\n12:00\nSG37\nCR56\n2005 年 7 月 1 日\n10.30\nSG5"
  },
  "9-35": {
    "en": "Is everything OK now?\nSometimes it might be better to stay in 3NF\nIn this example, we have lost FD3 as it no longer exists\nwithin a single relation\nWe've lost a dependency that might be important\nDeterminant\nDetermines\nKey?\nfd3\nroomNo,intDate,intTime\nstaffNo,clientNo\nCandidate Key\nHave to decide which is most important :\nKeepdependencybutalsokeepupdateproblem,or\nDropdependencyandsolveupdateproblem",
    "zh": "现在一切都好吗？\n有时留在 3NF 可能会更好\n在此示例中，我们丢失了 FD3，因为它不再存在\n在单一关系内\n我们失去了可能很重要的依赖\n行列式\n决定\n钥匙？\nFD3\n房间号，整数日期，整数时间\n员工号，客户号\n候选键\n必须决定哪一个最重要：\n保持依赖但也保持更新问题，或者\n删除依赖并解决更新问题"
  },
  "9-36": {
    "en": "TEAM\nThis is in 3NF, but\nemp_name\nteam_name\nleader_name\nwhathappens if\nSutton\nHawks\nWei\nSuttonleaves\nSutton\nCondors\nBachmann\nCondors?\nNiven\nHawks\nWei\nWeloseexistence\nNiven\nEagles\nMakowski\nof team, and fact\nWilson\nEagles\nDeSmith\nthat Bachmann is\na leader\nAssertions :\n-A leader directs only oneteam\nEXERCISE\nPOINT!\nFor a given team,\neachemployeeisdirected byonly one leader\n-A team maybe directed by more than one leader",
    "zh": "团队\n这是在 3NF 中，但是\n员工姓名\n团队名称\n领导者姓名\n如果会发生什么\n萨顿\n老鹰队\n魏\n萨顿利夫斯\n萨顿\n秃鹰\n巴赫曼\n秃鹰？\n尼文\n老鹰队\n魏\n我们的存在\n尼文\n老鹰队\n马科夫斯基\n团队和事实\n威尔逊\n老鹰队\n德史密斯\n巴赫曼是\n一个领导者\n断言：\n- 一个领导者只能指挥一个团队\n锻炼\n要点！\n对于给定的团队，\n每个员工只受一位领导者的指挥\n- 一个团队可能由多个领导者领导"
  },
  "9-37": {
    "en": "Exercise\nShow the TEAM relation actually is in 3NF, using the definition\nWhenever a functional dependencyX->A holdsinR,either\na\nXisasuperkeyofR,or\nb\nAisaprimeattributeofR\nShow theTEAM relationis not inBCNF\n(easy once you've done the step above!)\nApply transformations to produce relation(s) in BCNF",
    "zh": "锻炼\n使用定义显示 TEAM 关系实际上在 3NF 中\n每当函数依赖X->A在R中成立时，要么\n一个\nXisasuperkeyofR,or\n乙\nR的亚洲主要属性\n显示TEAM关系不在BCNF中\n（完成上述步骤后就很容易了！）\n应用转换来生成 BCNF 中的关系"
  },
  "9-38": {
    "en": "Theseareforbackground/interest\n...they are not part of syllabus and will not be assessed\nJustincaseyouwerewondering..\n4TH AND 5TH NORMAL FORMS",
    "zh": "这些是背景/兴趣\n...它们不是教学大纲的一部分，不会被评估\n以防万一你想知道..\n第四范式和第五范式"
  },
  "9-39": {
    "en": "Fourth Normal Form\nHandles Multi-Valued Dependency (MVD)\n4NFidentifiedbyFagin1977\nIf we add staff member or property owner we must create/\nupdate multiple rows\nMVD represented by\nBranchStaffowner\nBranch#\nstaffName\npropertyowner\nBranch#-->>staffName\nB003\nAnnBeech\nCarolFarrel\nBranch#-->>propertyOwner\nB003\nDavidFord\nCarolFarrel\nB003\nAnnBeech\nTina Murphy\nB003\nDavidFord\nTina Murphy",
    "zh": "第四范式\n处理多值依赖 (MVD)\n4NF由Fagin1977鉴定\n如果我们添加员工或业主，我们必须创建/\n更新多行\nMVD 表示为\n分行职员\n分支#\n员工姓名\n业主\n分支机构#-->>员工姓名\nB003\n安比奇\n卡罗尔·法瑞尔\n分公司#-->>propertyOwner\nB003\n戴维·福特\n卡罗尔·法瑞尔\nB003\n安比奇\n蒂娜·墨菲\nB003\n戴维·福特\n蒂娜·墨菲"
  },
  "9-40": {
    "en": "4th\nNormal Form Solution\nBranchStaffOwner\nBranch#\nstaffName\npropertyowner\nB003\nAnnBeech\nCarolFarrel\nB003\nDavidFord\nCarolFarrel\nB003\nAnnBeech\nTina Murphy\nB003\nDavidFord\nTina Murphy\nBranchStaff\nBranchowner\nBranch#\nstaffName\nBranch#\npropertyowner\nB003\nAnnBeech\nB003\nCarolFarrel\nB003\nDavidFord\nB003\nTina Murphy\nExamplefromC&B,4thEdition，pp428",
    "zh": "第四名\n范式解\n分行员工所有者\n分支#\n员工姓名\n业主\nB003\n安比奇\n卡罗尔·法瑞尔\nB003\n戴维·福特\n卡罗尔·法瑞尔\nB003\n安比奇\n蒂娜·墨菲\nB003\n戴维·福特\n蒂娜·墨菲\n分行职员\n分行主\n分支#\n员工姓名\n分支#\n业主\nB003\n安比奇\nB003\n卡罗尔·法瑞尔\nB003\n戴维·福特\nB003\n蒂娜·墨菲\n示例来自C&B，第4版，第428页"
  },
  "9-41": {
    "en": "Fifth Normal Form\nAlso known as Project-Join Normal Form (PJNF)\n-5NFidentified byFagin 1979\nIf we add tuple (PG16, Bed, 2) we must add (PG4, Bed, 2)\n1.\nP4requiresBed\nfromtuple1\n2.\nS2 supplies property P4\nfromtuple2\n3.\nS2providesBed\nfromnewtuple3\nPropertyltemSupplier\n4.\nTherefore\nProperty#\nitemDesc\nSupplier#\nS2 couldprovideBed topropertyP4\nP4\nBed\nS1\nP4\nChair\nS2\nProblem called Join Dependency\nP16\nBed\nS2\nP4\nBed\nS2",
    "zh": "第五范式\n也称为项目连接范式 (PJNF)\n-5NF由Fagin 1979鉴定\n如果我们添加元组 (PG16, Bed, 2)，我们必须添加 (PG4, Bed, 2)\n1.\nP4需要床\n来自元组1\n2.\nS2 提供属性 P4\n来自元组2\n3.\nS2提供床位\n来自newtuple3\n财产项目供应商\n4.\n因此\n属性#\n项目描述\n供应商#\nS2可以提供床位给物业P4\nP4\n床\nS1\nP4\n椅子\nS2\n称为连接依赖的问题\nP16\n床\nS2\nP4\n床\nS2"
  },
  "9-42": {
    "en": "5th Normal Form Solution\nPropertyltemSupplier\nProperty#\nitemDesc\nSupplier#\nP4\nBed\nS1\nP4\nChair\nS2\nP16\nBed\nS2\nP4\nBed\nS2\nPropertyltem\nItemSupplier\nPropertySupplier\nProperty#\nitemDesc\nitemDesc\nSupplier#\nProperty#\nSupplier#\nP4\nBed\nBed\nS1\nP4\nS1\nP4\nChair\nChair\nS2\nP4\nS2\nP16\nBed\nBed\nS2\nP16\nS2",
    "zh": "第五范式解\n财产项目供应商\n属性#\n项目描述\n供应商#\nP4\n床\nS1\nP4\n椅子\nS2\nP16\n床\nS2\nP4\n床\nS2\n财产项\n物品供应商\n物业供应商\n属性#\n项目描述\n项目描述\n供应商#\n属性#\n供应商#\nP4\n床\n床\nS1\nP4\nS1\nP4\n椅子\n椅子\nS2\nP4\nS2\nP16\n床\n床\nS2\nP16\nS2"
  },
  "9-43": {
    "en": "Higher Normal Forms\nSee Elmasri & Navathe, 5th Edition, pp386-397\nReminder that 4NF, 5NF and higher normal\nforms are not on syllabus for this course",
    "zh": "高等范式\n参见 Elmasri 和 Navathe，第五版，第 386-397 页\n提醒4NF、5NF及以上正常\n表格不在本课程的教学大纲中"
  },
  "10-1": {
    "en": "The ER model",
    "zh": "急诊室模型"
  },
  "10-2": {
    "en": "The Story So Far...\nSQLJDBC\nNormalisation\n- Remove...\nInsertion, Update, and Deletion dependencies\nRemove multi-valued and compound attributes → 1NF\nRemove partial dependencies→ 2NF\n- If{A, B }is key,\nremove{A}--->{C}and{B}--->{D}\nRemove transitive dependencies → 3NF\n—{A}--->{B}--->{C}\nwhere{B}-/->{A}",
    "zh": "到目前为止的故事...\nSQLJDBC\n标准化\n- 删除...\n插入、更新和删除依赖关系\n删除多值和复合属性 → 1NF\n删除部分依赖→ 2NF\n- 如果{A, B}是关键，\n删除{A}--->{C}和{B}--->{D}\n删除传递依赖 → 3NF\n—{A}--->{B}--->{C}\n其中{B}-/->{A}"
  },
  "10-3": {
    "en": "THEENTITYRELATIONALMODEL",
    "zh": "实体关系模型"
  },
  "10-4": {
    "en": "The Entity Relational (E-R) Model\nAn aid for database designer\nAllows analysis, specification and design of database structure\nIndependent of data model of underlying database system,\nfor example, relational, object-oriented,etc.\nUsed in conjunction with a graphical notation\nThree basic concepts:\nEntities\nRelationships\nAttributes",
    "zh": "实体关系 (E-R) 模型\n数据库设计者的辅助工具\n允许分析、规范和设计数据库结构\n独立于底层数据库系统的数据模型，\n例如，关系型、面向对象等。\n与图形符号结合使用\n三个基本概念：\n实体\n人际关系\n属性"
  },
  "10-5": {
    "en": "Example Application (1)\nA simple university database is to be designed\nThe \"mini-world\" description is as follows:\nThe university has several departments\nThe name of each department is unique\nEachdepartmentcanbelocatedonmultiple sites\nEachdepartmentstores\n·Name ofits head of department, and\n·Numberofemployees",
    "zh": "应用示例 (1)\n将设计一个简单的大学数据库\n《迷你世界》描述如下：\n大学有几个院系\n每个部门的名称都是独一无二的\n每个部门可以位于多个站点\n各百货公司\n·部门负责人姓名，以及\n·员工人数"
  },
  "10-6": {
    "en": "Example Application (2)\nEachdepartmentrunsanumberofcourses\nThecoursenameanddescriptionofeachcourseistobestored\nCoursenamesareunique\nA courseisrunbyonlyonedepartment\nSeveralcoursesaretakenbythesamestudent\nEachdepartmentenrolsanumberofstudents\n-A student is enrolled in one departmentonly\nAstudenttakesanumberofcourses\nThe name, registration number, birth date, address and gender of\nstudentistobestored\nTheregistrationnumberofeachstudentisunique",
    "zh": "应用示例 (2)\n每个部门开设许多课程\n存储每门课程的课程名称和描述\n课程名称是唯一的\n一门课程仅由一个部门负责\n同一个学生选修了几门课程\n每个系招收若干名学生\n-一名学生仅就读于一个系\n学生修读一些课程\n姓名、登记号码、出生日期、地址和性别\n学生存储\n每个学生的注册号都是唯一的"
  },
  "10-7": {
    "en": "Entities\nDefinition:\nData about a specific object: real or abstract\nGraphical Notation:\nEntities in our example:\nDepartment\nStudent\nCourse",
    "zh": "实体\n定义：\n有关特定对象的数据：真实的或抽象的\n图形符号：\n我们示例中的实体：\n部门\n学生\n课程"
  },
  "10-8": {
    "en": "Relationships (1)\nDefinition:\nAssociations among entities\nGraphical Notation:",
    "zh": "人际关系 (1)\n定义：\n实体之间的关联\n图形符号："
  },
  "10-9": {
    "en": "Relationships (2)\nRelationships in our example:\nDepartment\nEnrols\nStudent\nDepartment\nRuns\nCourse\nStudent\nTakes\nCourse",
    "zh": "人际关系 (2)\n我们示例中的关系：\n部门\n报名人数\n学生\n部门\n跑步\n课程\n学生\n需要\n课程"
  },
  "10-10": {
    "en": "Relationships (3)\nDegree of a relationship\n- This is the number of participating entity types\nA relationship of degree\n·Two is called a binary relationship\n·Three is called a ternary relationship\nisingeneral referredto asann-aryrelationship\n-All relationships in this example are binary relationships\n...they exist between two entity types only",
    "zh": "人际关系 (3)\n关系程度\n- 这是参与实体类型的数量\n程度关系\n·二元关系称为二元关系\n·三者称为三元关系\n一般称为三元关系\n- 本例中的所有关系都是二元关系\n...它们仅存在于两种实体类型之间"
  },
  "10-11": {
    "en": "Relationships (4)\nRecursive relationships\nConsidering binary relationships as an example,\na recursive relationship is one where participating entity\ntypes are the same\nPerson\nMarriedTo\nEmployee\nSupervises",
    "zh": "人际关系 (4)\n递归关系\n以二元关系为例，\n递归关系是参与实体\n类型相同\n人\n已婚\n员工\n监督"
  },
  "10-12": {
    "en": "Relationships (5)\nCardinality Ratio\nNumber of relationship instances an entity can participate in\nEnrols\nDepartment\nStudent\nd",
    "zh": "人际关系 (5)\n基数比\n实体可以参与的关系实例的数量\n报名人数\n部门\n学生\nd"
  },
  "10-13": {
    "en": "Relationships (6)\n-Binary Enrols relationship\nCardinality ratioDepartment:Student is1:N\nwhichmeanseach departmentcan enrol numerousstudents\nwhile a student can be enrolled by only one department\n-Binary Takes relationship\nCardinalityratioStudent:Courseis M:N\nwhichmeansstudentcantakenumerouscoursesanda\ncoursecanbetakenbynumerousstudents\n-Binary Married To relationship\nCardinalityratioPerson:Personis1:1\nwhichmeans apersoncanbemarried toonlyoneperson",
    "zh": "人际关系 (6)\n- 二进制注册关系\n基数比部门:学生为1:N\n这意味着每个系可以招收大量学生\n而一名学生只能被一个院系录取\n- 二进制关系\n基数比学生：课程 M:N\n这意味着学生可以选修许多课程\n课程可以由许多学生参加\n-二元已婚关系\n基数比人:Personis1:1\n这意味着一个人只能与一个人结婚"
  },
  "10-14": {
    "en": "Relationships (7)\nNote that binary relationships can generally have\nthree cardinality ratios 1:1, 1:N, M:N\nA cardinality ratio of :\n1:1 represents a one-to-one binary relationship\n1:N represents a one-to-many binary relationship\nM:N represents a many-to-many binary relationship",
    "zh": "人际关系 (7)\n请注意，二元关系通常可以有\n三个基数比 1:1、1:N、M:N\n基数比为：\n1:1表示一对一的二元关系\n1:N表示一对多的二元关系\nM:N表示多对多的二元关系"
  },
  "10-15": {
    "en": "Relationships (8)\nGraphical notation for cardinality ratios\n1\nN\nDepartment\nEnrols\nStudent\nN\nDepartment\nRuns\nCourse\nM\nN\nStudent\nTakes\nCourse",
    "zh": "人际关系 (8)\n基数比的图形表示法\n1\n氮\n部门\n报名人数\n学生\n氮\n部门\n跑步\n课程\n中号\n氮\n学生\n需要\n课程"
  },
  "10-16": {
    "en": "Attributes (1)\nDefinition:\nProperties describing an entity\nGraphical Notation:\nSome attributes in our example:\nNoOfEmps\nDepartment\nStudent\nRegNum",
    "zh": "属性 (1)\n定义：\n描述实体的属性\n图形符号：\n我们示例中的一些属性：\n雇员人数\n部门\n学生\n注册号"
  },
  "10-17": {
    "en": "Attributes (2)\nKey attributes\n- Have unique values for each instance of an entity type\nGraphical Notation:\nAkey attributein ourexample:\nStudent\nRegNum",
    "zh": "属性 (2)\n关键属性\n- 实体类型的每个实例都有唯一的值\n图形符号：\n我们示例中的一个关键属性：\n学生\n注册号"
  },
  "10-18": {
    "en": "Attributes (3)\nRelationships can have attributes too\nHours\nM\nWorks\nN\nEmployee\nProject\n-on",
    "zh": "属性 (3)\n关系也可以有属性\n时间\n中号\n作品\n氮\n员工\n项目\n-开"
  },
  "10-19": {
    "en": "Attributes (4)\nAtomicattributes\n-Areindivisible\n-In our example, Department Name and Course Name are\ntwo atomic attributes\nComposite attributes\n- Can be divided into smaller subparts that represent more\nbasic attributes with independent meaning\n-Inourexample,StudentName is a composite attribute as\nitcanbesubdividedintoFirstNameand LastName",
    "zh": "属性 (4)\n原子属性\n-不可分割\n-在我们的示例中，部门名称和课程名称是\n两个原子属性\n复合属性\n- 可以分为更小的子部分，代表更多\n具有独立意义的基本属性\n-在我们的示例中，StudentName 是一个复合属性，如下所示\n它可以细分为名字和姓氏"
  },
  "10-20": {
    "en": "Attributes (5)\nGraphical Notation for Composite Attributes:\nA composite attribute in our example:\nFirstName\nLastName\nStudent\nName",
    "zh": "属性 (5)\n复合属性的图形表示法：\n我们示例中的复合属性：\n名字\n姓氏\n学生\n名称"
  },
  "10-21": {
    "en": "Attributes (6)\nSingle-valued attributes\n- Have single value for particular instance of entity type\nIn our example,\nNoOfEmps is single-valued attribute of Department\nMulti-valued attributes\n- Can have set of values for particular instance of entity type\nIn ourexample,\nLocation is multi-valued attribute of Department",
    "zh": "属性 (6)\n单值属性\n- 对于实体类型的特定实例具有单一值\n在我们的例子中，\nNoOfEmps 是 Department 的单值属性\n多值属性\n- 可以为实体类型的特定实例设置一组值\n在我们的例子中，\n位置是部门的多值属性"
  },
  "10-22": {
    "en": "Attributes (\n(7)\nGraphical notation for multi-valued attributes:\nA multi-valued attributein our example:\nDepartment\nLocation",
    "zh": "属性（\n(7)\n多值属性的图形表示法：\n我们的示例中的多值属性：\n部门\n地点"
  },
  "10-23": {
    "en": "E-R Model of Our Example\nFirst Name\nLast Name\nNoOfEmps\nAddress\nRegNum\nDName\nLocation\nName\nBDate\n1\nN\nDepartment\nEnrols\nStudent\nGender\nHoD\nM\n1\nTakes\nRuns\nN\nN\nCourse\nCName\nDescription",
    "zh": "我们示例的 E-R 模型\n名字\n姓氏\n雇员人数\n地址\n注册号\nD 名称\n地点\n名称\nBD日期\n1\n氮\n部门\n报名人数\n学生\n性别\n霍德\n中号\n1\n需要\n跑步\n氮\n氮\n课程\n域名\n描述"
  },
  "10-24": {
    "en": "Mapping to Relations\nAs with normalisation\n- Proceed step by step\n- Check/ go through each step in turn\n- Don't do multiple steps at once",
    "zh": "映射到关系\n与标准化一样\n- 一步步进行\n- 依次检查/完成每个步骤\n- 不要一次执行多个步骤"
  },
  "10-25": {
    "en": "ER-to-Relational Mapping (1)\nSTEP 1\n-For each entity type Ein ER schema,\ncreate relation R that includes all simple attributes of E\n·Onlyincludesimple component attributesof a composite attribute\nFirstName\nLastName\nLocation\nNane\nChoose one of key attributes of E as primary key of R\nIf chosenkeyofEiscomposite,primarykeyofRwill beformedby\nsimple attributes forming compositekey attribute of E\nForexample,Namewouldimplykey{FirstName,LastName}",
    "zh": "ER 到关系映射 (1)\n步骤1\n-对于 ER 模式中的每个实体类型，\n创建包含 E 的所有简单属性的关系 R\n·仅包含复合属性的简单组件属性\n名字\n姓氏\n地点\n纳内\n选择 E 的关键属性之一作为 R 的主键\n如果选择 E 的复合键，R 的主键将由\n形成 E 的复合键属性的简单属性\n例如，Name 将隐含键 {FirstName,LastName}"
  },
  "10-26": {
    "en": "ER-to-Relational Mapping (2)\nNoOfEmps\nOur example after STEP 1:\nDName\nLocation\nCourse\nDepartment\nCName\nDescription\nHoD\nDEPARTMENT\nDName\nHoD\nNoOfEmps\nCOURSE\nCName\nDescription\nNote that attribute names areuniquewithin their defining scope i.e.a relation.\nTheuseofDNameinsteadofNameinDEPARTMENTandCNameinsteadofName\nincouRSEisforsimplificationonly.",
    "zh": "ER 到关系映射 (2)\n雇员人数\n第 1 步之后的示例：\nD 名称\n地点\n课程\n部门\n域名\n描述\n霍德\n部门\nD 名称\n霍德\n雇员人数\n课程\n域名\n描述\n请注意，属性名称在其定义范围（即关系）内是唯一的。\n在部门中使用 DName 代替 Name 和 CName 代替 Name\nincouRSE 仅用于简化。"
  },
  "10-27": {
    "en": "ER-to-Relational Mapping (3)\nSTUDENT\nFName\nLName\nRegNum\nBDate\nAddress\nGender\nFirstName\nLastName\nAddress\nRegNum\nName\nBDate\nStudent\nGender",
    "zh": "ER 到关系映射 (3)\n学生\n名称\nL名称\n注册号\nBD日期\n地址\n性别\n名字\n姓氏\n地址\n注册号\n名称\nBD日期\n学生\n性别"
  },
  "10-28": {
    "en": "ER-to-Relational Mapping (4)\nSTEP2\n- For each 1:1 binary relationship in ER schema,\nidentify relations S and T (in relational schema) that\ncorrespond to entity types participating in relationship\n- Choose one of relations, for example, S\nand include primary key of T as foreign key in S\nWe do not have any binary 1:1 relationships in\nour ER schema so we proceed to STEP 3",
    "zh": "ER 到关系映射 (4)\n步骤2\n- 对于 ER 模式中的每个 1:1 二元关系，\n识别关系 S 和 T（在关系模式中）\n对应于参与关系的实体类型\n- 选择一种关系，例如，S\n并将 T 的主键作为 S 中的外键包含在内\n我们没有任何二元 1:1 关系\n我们的 ER 模式，所以我们继续第 3 步"
  },
  "10-29": {
    "en": "ER-to-Relational Mapping (5)\nSTEP3\n- For each 1:N binary relationship in ER schema,\nidentify relation S (in relational schema) that\nrepresents participating entity at N-side of relationship\n- Include primary key of relation T as foreign key in S\n(where T represents entity at 1-side of relationship)\nEach entity instance on N-sideis related to at most one entity\ninstance on 1-side (primary key constraint)",
    "zh": "ER 到关系映射 (5)\n步骤3\n- 对于 ER 模式中的每个 1:N 二元关系，\n识别关系 S（在关系模式中）\n代表关系 N 方的参与实体\n- 包含关系 T 的主键作为 S 中的外键\n（其中 T 代表关系一侧的实体）\nN 边的每个实体实例最多与一个实体相关\n1 侧实例（主键约束）"
  },
  "10-30": {
    "en": "ApplyingStep3\nTake primary key of relation representing entity on 1-side\n(e.g. \"Department\" is relation and primary key is \"Dname\")\nand include it as a foreign key in relation representing entity\non N-side\nDName\nRegNum\n1\nN\nDepartment\nEnrols\nStudent\nSTUDENT\nbefore\nFName\nLName\nRegNum\nBDate\nAddress\nGender\nSTUDENT\nafter\nFName\nLName\nRegNum\nBDate\nAddress\nGender\nDName",
    "zh": "申请Step3\n取表示 1 方实体的关系的主键\n（例如“部门”是关系，主键是“Dname”）\n并将其作为代表实体的关系的外键包含在内\n在N侧\nD 名称\n注册号\n1\n氮\n部门\n报名人数\n学生\n学生\n之前\n名称\nL名称\n注册号\nBD日期\n地址\n性别\n学生\n之后\n名称\nL名称\n注册号\nBD日期\n地址\n性别\nD 名称"
  },
  "10-31": {
    "en": "ER-to-Relational Mapping (6)\nOur example after STEP 3:\n1\nN\nDepartment\nRuns\nCourse\nDEPARTMENT\nDName\nHoD\nNoOfEmps\nCOURSE\nCName\nDescription\nDName\nSTUDENT\nFName\nLName\nRegNum\nBDate\nAddress\nGender\nDName",
    "zh": "ER 到关系映射 (6)\n第 3 步之后的示例：\n1\n氮\n部门\n跑步\n课程\n部门\nD 名称\n霍德\n雇员人数\n课程\n域名\n描述\nD 名称\n学生\n名称\nL名称\n注册号\nBD日期\n地址\n性别\nD 名称"
  },
  "10-32": {
    "en": "ER-to-Relational Mapping (7)\nSTEP 4\n- For each M:N binary relationship in ER schema, create\nnew relation S to represent many-to-many relationship\n- Include primary keys of relations that represent\nparticipating entity types as foreign key attributes in S\n·The combinationof primarykeys of the tworelations\nrepresenting participating entities will form primary key of S",
    "zh": "ER 到关系映射 (7)\n步骤4\n- 对于 ER 模式中的每个 M:N 二元关系，创建\n新关系S代表多对多关系\n- 包括代表关系的主键\n参与实体类型作为 S 中的外键属性\n·两种关系的主键组合\n代表参与实体将形成S的主键"
  },
  "10-33": {
    "en": "Applying Step 4\nTAKES\nCName\nRegNum\nRegNum\nCName\nM\nN\nStudent\nTakes\nCourse",
    "zh": "应用步骤 4\n采取\n域名\n注册号\n注册号\n域名\n中号\n氮\n学生\n需要\n课程"
  },
  "10-34": {
    "en": "Applying Step 4 (with attributes)\nTAKES\nE#\nP#\nsunOH\nE#\nHours\nP#\nM\nWorks\nN\nEmployee\nProject\n-on",
    "zh": "应用步骤 4（带有属性）\n采取\nE#\nP#\n太阳OH\nE#\n时间\nP#\n中号\n作品\n氮\n员工\n项目\n-开"
  },
  "10-35": {
    "en": "ER-to-Relational Mapping (8)\nOur example after STEP 4:\nSTUDENT\nFName\nLName\nRegNum\nBDate\nAddress\nGender\nDName\nDEPARTMENT\nDName\nHoD\nNoOfEmps\nCOURSE\nCName\nDescription\nDName\nTAKES\nCName\nRegNum",
    "zh": "ER 到关系映射 (8)\n第 4 步后的示例：\n学生\n名称\nL名称\n注册号\nBD日期\n地址\n性别\nD 名称\n部门\nD 名称\n霍德\n雇员人数\n课程\n域名\n描述\nD 名称\n采取\n域名\n注册号"
  },
  "10-36": {
    "en": "ER-to-Relational Mapping (9)\nSTEP5\n-Foreachmulti-valued attributeA,createanewrelationR\n-R will include an attribute corresponding to A\n·IfAis composite,include its simple components\n-Rwill alsoinclude,asaforeignkey,theprimarykeyKofrelation\nrepresenting entity typewith multi-valued attribute\nPrimary key of R will be combination of A and K\nWe only have one instance of this in our example...",
    "zh": "ER 到关系映射 (9)\n步骤5\n-对于每个多值属性A，创建一个新关系R\n-R 将包含与 A 相对应的属性\n·如果A是复合材料，则包括其简单部件\n-R 还将包括主键 Kofrelation 作为外键\n表示具有多值属性的实体类型\nR 的主键将是 A 和 K 的组合\n在我们的示例中只有一个这样的实例......"
  },
  "10-37": {
    "en": "primary key K of\nrelationrepresenting\nentitytypewithmulti-\nvalued attribute\nMulti-valued\nattributeA\nNoOfEmps\nDname\nDlocation\nDepartment\nHoD\nNewrelationR\nDName\nDLocation\nDEPT_LOCATIONS\nPrimarykeyofRwill be\ncombinationofAandK",
    "zh": "主键 K 的\n关系表示\n实体类型与多\n有价值的属性\n多值\n属性A\n雇员人数\n域名\n异地\n部门\n霍德\n新关系R\nD 名称\nD位置\nDEPT_LOCATIONS\nR 的主键将是\nA和K的组合"
  },
  "10-38": {
    "en": "ER-to-Relational Mapping (10)\nOur example after STEP 5:\nSTUDENT\nFName\nLName\nRegNum\nBDate\nAddress\nGender\nDName\nDEPARTMENT\nDName\nHoD\nNoOfEmps\nCOURSE\nCName\nDescription\nDName\nTAKES\nDEPTLOCATIONS\nCName\nRegNum\nDName\nDLocation",
    "zh": "ER 到关系映射 (10)\n第 5 步之后的示例：\n学生\n名称\nL名称\n注册号\nBD日期\n地址\n性别\nD 名称\n部门\nD 名称\n霍德\n雇员人数\n课程\n域名\n描述\nD 名称\n采取\n部署地点\n域名\n注册号\nD 名称\nD位置"
  },
  "10-39": {
    "en": "Summary of\nER-to-Relational Mapping\nERModel\nRelationalModel\nEntity\nRelation\nKey attribute\nPrimary (or candidate) key\nSimple attribute\nAttribute\nComposite attribute\nSet of simple component attributes\n1:1 or 1:N relationship\nForeign key\nM:N relationship\nRelation and two foreign keys\nMulti-valuedattribute\nRelation and foreignkey",
    "zh": "总结\nER 到关系映射\nER模型\n关系模型\n实体\n关系\n关键属性\n主（或候选）键\n简单属性\n属性\n复合属性\n一组简单的组件属性\n1:1 或 1:N 关系\n外键\nM:N关系\n关系和两个外键\n多值数据属性\n关系和外键"
  },
  "10-40": {
    "en": "Extensions: not part of syllabus\nEnhanced Entity-Relationship (EER) model\nExtensions to the basic ER model allow\nspecialization\nEmployee\nLetterdenotes:\nd-oneof\no-oneormoreof\nSecretary\nTechnician\nEngineer",
    "zh": "扩展：不属于教学大纲的一部分\n增强型实体关系 (EER) 模型\n基本 ER 模型的扩展允许\n专业化\n员工\n字母表示：\nd-oneof\n一个或多个\n秘书\n技术员\n工程师"
  },
  "10-41": {
    "en": "Extensions: not part of syllabus\nExtensions also allow unions\nBicycle\nBus\nCar\nTransport",
    "zh": "扩展：不属于教学大纲的一部分\n扩展还允许联合\n自行车\n巴士\n汽车\n交通"
  },
  "10-42": {
    "en": "Extensions: not part of syllabus\nExtensions also can give constraints\n- An engineering manager must be\nAn engineer,\nA manager, and\nAn employee\nEngineer\nManager\nEmployee\nEngineeringManager\n2/15/2017\n42",
    "zh": "扩展：不属于教学大纲的一部分\n扩展也会带来限制\n- 工程经理必须是\n一名工程师，\n一名经理，以及\n一名员工\n工程师\n经理\n员工\n工程经理\n2017年2月15日\n42"
  },
  "11-1": {
    "en": "Unit 11 : Physical Access: Files",
    "zh": "第 11 单元：物理访问：文件"
  },
  "11-2": {
    "en": "2\nStorage of Databases (1)\nMostly stored on secondary storage devices such\nas magnetic disks because:\nGenerally too large to fit entirely in main memory\nLess frequent loss of stored data\nCost of storage per unit of data,\nless for disks compared to primary storage devices\nsuch as main memory\nThings are changing...\nMain Memory Databases (paper published in 1992)\nMain Memory becoming larger, cheaper\n(beyond scope of this course)",
    "zh": "2\n数据库存储 (1)\n主要存储在辅助存储设备上，例如\n作为磁盘，因为：\n通常太大而无法完全放入主内存中\n存储数据丢失的频率降低\n每单位数据的存储成本，\n与主存储设备相比，磁盘更少\n比如主存\n事情正在发生变化……\n主内存数据库（1992 年发表的论文）\n主存变得更大、更便宜\n（超出本课程范围）"
  },
  "11-3": {
    "en": "3\nStorage of Databases (2)\n'New' storage media are also viable options\n- DVDs, Blu-ray, etc.\nBackup media\n- Magnetic tapes\nData stored is offline\nRequires intervention by an operator or a loading device\ntoloadtapebeforedatacanbeused",
    "zh": "3\n数据库的存储 (2)\n“新”存储介质也是可行的选择\n- DVD、蓝光光盘等\n备份介质\n- 磁带\n存储的数据处于离线状态\n需要操作员或装载设备的干预\n在使用数据之前加载磁带"
  },
  "11-4": {
    "en": "4\nStorageofDatabases(3)\nTechniques used to store large amounts of data are\nimportant\n- Database designers and administrators must know\nadvantages and disadvantages ofeachtechnique\nProcess of physical database design involves choosing\nbetween different physical data organisation techniques to\nselect most suitable for particular application requirements\nDBMS designers must provide efficient implementations of\nphysical data organisation techniques for database\ndesigners and administrators to choose from\nData is organised on disk into files of records",
    "zh": "4\n数据库存储(3)\n用于存储大量数据的技术是\n重要的\n- 数据库设计者和管理员必须知道\n每种技术的优点和缺点\n物理数据库设计过程涉及选择\n不同物理数据组织技术之间\n选择最适合特定应用要求的\nDBMS 设计者必须提供有效的实现\n数据库的物理数据组织技术\n设计师和管理员可供选择\n数据在磁盘上组织成记录文件"
  },
  "11-5": {
    "en": "5\nRecord (1)\nA form for storing data\nConsists of:\n-Acollectionofrelateddatavalues,\neachformedofoneormorebytes\nEachdatavalue correspondsto aparticular fieldof therecord\nA record type is:\n- Collection of field names and their corresponding data types\nData types of fields are standard data types\nsuch as integer, float, string of characters, date, etc.\nNumber of bytes required to store data of each particular type is fixed\nfor a given computer system",
    "zh": "5\n记录 (1)\n用于存储数据的表单\n包括：\n-相关数据值的集合，\n每个由一个或多个字节组成\n每个数据值对应于记录的特定字段\n记录类型是：\n- 字段名称及其对应数据类型的集合\n字段的数据类型是标准数据类型\n例如整数、浮点数、字符串、日期等。\n存储每种特定类型的数据所需的字节数是固定的\n对于给定的计算机系统"
  },
  "11-6": {
    "en": "6\nRecord (2)\nExample: an Employee record defined in C:\nstruct Employee{\nchar\nname[25];l/25bytes\nchar\nNI_Num[ 9 ];// 9 bytes\nDate\ndateOfBirth;// 10 bytes assuming YYYY-MM-DD\nint\nsalary;\nI/ 4bytes\nNote:\nDepending on machine architecture\nsalary may have to start on a word boundary\nIn C,Date would be defined using a typedef",
    "zh": "6\n记录 (2)\n示例：C 中定义的 Employee 记录：\n结构员工{\n字符\n名称[25];l/25字节\n字符\nNI_Num[ 9 ];// 9 字节\n日期\ndateOfBirth;// 10 个字节，假设 YYYY-MM-DD\n整数\n工资；\nI/4字节\n注意：\n取决于机器架构\n薪水可能必须从字边界开始\n在 C 中，日期将使用 typedef 定义"
  },
  "11-7": {
    "en": "Record (3)\nBinary Large Objects (BLObs)\n- Large unstructured objects that represent\nimage, video, audio data, or free text\n·BLOb storage\n- Typically stored separately from its record in a\npool of disk blocks\n- Pointer to BLOb is included in record",
    "zh": "记录 (3)\n二进制大对象 (BLOB)\n- 代表的大型非结构化对象\n图像、视频、音频数据或自由文本\n·BLOB存储\n- 通常与其记录分开存储在\n磁盘块池\n- 记录中包含指向 BLOb 的指针"
  },
  "11-8": {
    "en": "8\nFile (1)\nSequence of records\n- In many cases all records in file are of same record type\nFixed-length records\n- Every record in file has exactly same size in bytes\n25\n34\n44\n48\nRecordn\nRecordn+1\nname\nNI_Num\ndateOfBirth salary\nchar [25]\nchar [9]\ntypedefDateint\nStarting byte position of each field can be identified relative to start of\nrecord",
    "zh": "8\n文件 (1)\n记录顺序\n- 在许多情况下，文件中的所有记录都具有相同的记录类型\n固定长度记录\n- 文件中的每条记录的字节大小完全相同\n25\n34\n44\n48\n记录\n录音+1\n姓名\nNI_编号\n出生日期 工资\n字符 [25]\n字符 [9]\ntypedefDateint 类型\n每个字段的起始字节位置可以相对于\n记录"
  },
  "11-9": {
    "en": "9\nFile (2) : Variable-length records\nDifferent records in file have different sizes in\nbytes\n- All records in file are of same type but one or\nmore fields are of variable length,\nfor example, variable length strings\n- All records in file are of same type but one or\nmore fields have multiplevalues for individual\nrecords\n·Such a field is called a repeating field, and\n· Group of values is called a repeating group",
    "zh": "9\n文件(2)：可变长度记录\n文件中不同记录的大小不同\n字节\n- 文件中的所有记录都具有相同类型，但有一个或\n更多字段的长度可变，\n例如，可变长度字符串\n- All records in file are of same type but one or\n更多字段具有多个个体值\n记录\n·这样的字段称为重复字段，并且\n· 一组值称为重复组"
  },
  "11-10": {
    "en": "10\nFile (3) : Variable-length records\nAll records in file are of same type but one or\nmore fields are optional\n- Values for some records but not all\nFile contains records of different types\nclustered together for performance and\nretrieval purposes\n-Example:\nStudent and Student grade records stored together\nGrades of each student follows his/ her personal\ninformation",
    "zh": "10\n文件(3)：可变长度记录\n文件中的所有记录都具有相同类型，但有一个或\n更多字段可选\n- 某些记录的值，但不是全部\n文件包含不同类型的记录\n为了性能而聚集在一起\n检索目的\n-示例：\n学生和学生成绩记录存储在一起\n每个学生的成绩取决于他/她的个人\n信息"
  },
  "11-11": {
    "en": "11\nFile (4) : Variable-length records\nPossible to represent a file that logically has\nvariable-length records as a fixed-length records\nfile\n- Optional fields can still be included in every record\nNULL values stored if no value exists for field for a particular\nrecord\nRepeating fields can be allocated as many spaces as\nmaximum number of values record can take\nIn either case space is wasted",
    "zh": "11\n文件(4)：可变长度记录\n可以表示逻辑上具有的文件\n可变长度记录作为固定长度记录\n文件\n- 可选字段仍然可以包含在每条记录中\n如果特定字段不存在值，则存储 NULL 值\n记录\n重复字段可以分配尽可能多的空间\n记录可以采用的最大数值数\n无论哪种情况都会浪费空间"
  },
  "11-12": {
    "en": "12\nFile (5) : Variable-length records\nVariable-length fields:\nCan be terminated by a special separator character, or\nField length in bytes can be stored preceding field value\nExample:\nName field in Employee record may be variable length\nSeparator\n13\n22\n32\n36\nCharacter\nRecordn\nRecordn+1\nname\nNI_Num\ndateOfBirthsalary\nchar []\nchar [9]\ntypedefDateint",
    "zh": "12\n文件(5)：可变长度记录\n可变长度字段：\n可以由特殊分隔符终止，或者\n字段长度（以字节为单位）可以存储前面的字段值\n示例：\n员工记录中的姓名字段可以是可变长度的\n分离器\n13\n22\n32\n36\n性格\n记录\n录音+1\n姓名\nNI_编号\n出生日期工资\n字符[]\n字符 [9]\ntypedefDateint 类型"
  },
  "11-13": {
    "en": "13\nFile(5) :Variable-length records\nOptional fields can be formatted by storing each entry in\nrecord as <field name, field value>pair\nAlternatively, short field type code can be assigned to\neach field and used instead of field name in pair\nUseful if number of fields in record is large but number of actual\nfields appearing is small\nEnd of\nSeparates\nField\nRecord\nnamefromvalue\nSeparator\nSeparator\nname=Doe,\nNI_Num=\ndateOfBirth\n1971-12-\nSalary=\nJohn\nAB456789X\n01\n25,000",
    "zh": "13\n文件(5)：可变长度记录\n可选字段可以通过将每个条目存储在中来格式化\n记录为<字段名称，字段值>对\n或者，可以将短字段类型代码分配给\n每个字段并成对使用而不是字段名称\n如果记录中的字段数量很大但实际数量很大，则很有用\n出现的字段很小\n结束于\n分开\n领域\n记录\n从值名\n分离器\n分离器\n名称=多伊，\nNI_数量=\n出生日期\n1971年12月-\n薪资=\n约翰\nAB456789X\n01\n25,000"
  },
  "11-14": {
    "en": "14\nRecord Blocking (1)\n·Records of a file must be allocated to disk blocks\n- Block is data transfer unit between disk and memory\nTwo possibilities\n- A block may contain several records\n·Block size is larger than record size\n- A block may contain only part of a record\n· Some records may be unusually large and not fit in one block",
    "zh": "14\n记录封锁 (1)\n·文件的记录必须分配到磁盘块\n- 块是磁盘和内存之间的数据传输单位\n两种可能性\n- 一个块可能包含多条记录\n·块大小大于记录大小\n- 一个块可能只包含记录的一部分\n· 某些记录可能异常大，无法放入一个块中"
  },
  "11-15": {
    "en": "15\nRecord Blocking (2)\nSuppose block size is B bytes and\nfile contains fixed-length records of size R bytes\n- If B ≥R we can fit bfr = L B/ R 」 records per block\nThe function, floor, L (x) Jrounds the number x down to an integer\n- Value bfr is called the blocking factor of the file\nIn general R may not divide B exactly =\nthere will be unuised space in each block equal to\nB - (bfr * R) bytes",
    "zh": "15\n记录封锁 (2)\n假设块大小为 B 字节并且\n文件包含大小为 R 字节的固定长度记录\n- 如果B≥R我们可以在每个块中拟合bfr=LB/R」记录\n函数，floor，L(x)J 将数字 x 向下舍入为整数\n- 值bfr称为文件的阻塞因子\n一般来说，R 可能无法精确整除 B =\n每个块中的未使用空间等于\nB - (bfr * R) 字节"
  },
  "11-16": {
    "en": "16\nRecord Blocking (3) :\nSpannedrecords\nStore part of record in unused space with pointer\nto block containing remainder\n- Two blocks may not be consecutive!\nRecord\nblocki\nRecord 1\nRecord2\necorod\n4\nblocki+n\ncontd.\nRecord5\nRecord6\nRecord7",
    "zh": "16\n记录封锁 (3) :\n跨越记录\n用指针将部分记录存储在未使用的空间中\n包含余数的块\n- 两个区块可能不连续！\n记录\n布洛克\n记录1\n记录2\n埃科罗德\n4\n块i+n\n续\n记录5\n记录6\n记录7"
  },
  "11-17": {
    "en": "17\nRecord Blocking (4) :\nUn-Spanned records\nIn this case,\nrecords are not allowed to cross block\nboundaries\nblocki\nRecord 1\nRecord 2\nEmpty\nblocki+1\nRecord 4\nRecord5\nRecord6\nEmpty\nblocki+2\nRecord7\nEmpty",
    "zh": "17 号\n记录阻塞 (4) :\n未跨越的记录\n在这种情况下，\n记录不允许跨块\n边界\n布洛克\n记录1\n记录2\n空\n块i+1\n记录4\n记录5\n记录6\n空\n块i+2\n记录7\n空"
  },
  "11-18": {
    "en": "18\nAllocating File Blocks on Disk (1)\nContinuous allocation\n-Fileblocks are allocated toconsecutivediskblocks\n(+ve): Very fast reading of whole file\n·(-ve): File expansion is difficult\nLinked allocation\n- Each file block contains a pointer to next file block\n· (+ve): File expansion is easy\n(-ve): Slower reading of file\nClusters\ntrying toget thebest ofbothworlds?\n-Allocateclustersofconsecutivediskblocksandlinkthe\nclusters",
    "zh": "18\n在磁盘上分配文件块（1）\n连续分配\n- 文件块被分配到连续的磁盘块\n(+ve)：非常快地读取整个文件\n·(-ve)：文件扩展困难\n链接分配\n- 每个文件块包含一个指向下一个文件块的指针\n· (+ve): 文件扩展很容易\n(-ve)：读取文件速度较慢\n集群\n试图两全其美？\n-分配连续磁盘块的集群并链接\n集群"
  },
  "11-19": {
    "en": "19\nAllocating FileBlocks on Disk (2)\nIndexed allocation\n- One or more index blocks contain pointers to\nactual file blocks\n- Speeds up access to records partway through\nfile",
    "zh": "19\n在磁盘上分配FileBlocks (2)\n指数化分配\n- 一个或多个索引块包含指向\n实际文件块\n- 加快中途访问记录的速度\n文件"
  },
  "11-20": {
    "en": "20\nClusterBasedAllocation\nAllocationTable\nClusterholding\nRecord19...\nClusterk\nblocki\nRecord 1\nRccord2\nEmpty\nblocki+1\nRecord4\nRecord5\nRecord6\nEmpty\nblocki+2\nRecod7\nRecord8\nEmpty\nClusterl\nblock j\nRecord 10\nRecord 11\nEmpty\nblockj+1\nRecord13\nRecord14\nRecord 15\nEmpty\nblockj+2\nRecord 16\nRecord17\nEmpty\nRecord 18",
    "zh": "20\n基于集群的分配\n分配表\n集群控股\n记录19...\n集群\n布洛克\n记录1\n记录2\n空\n块i+1\n记录4\n记录5\n记录6\n空\n块i+2\n记录7\n记录8\n空\n聚类\nj块\n记录10\n记录11\n空\n块j+1\n记录13\n记录14\n记录15\n空\n块j+2\n记录16\n记录17\n空\n记录 18"
  },
  "11-21": {
    "en": "21\nFileHeader\n·Also known as file descriptor\nContains information needed by programs\naccessing records in file\n-Informationto determine disk addresses of fileblocks\n- Record format descriptions\n· For fixed-length, un-spanned records\n-Fieldlengths\nOrderoffieldswithinrecord\nForvariable-lengthrecords\n-Field type codes\nSeparatorcharacters\n-Record typecodes",
    "zh": "21\n文件头\n·也称为文件描述符\n包含程序所需的信息\n访问文件中的记录\n-确定文件块的磁盘地址的信息\n- 记录格式说明\n· 对于固定长度、不跨区的记录\n-字段长度\n记录中的字段顺序\n对于可变长度记录\n- 字段类型代码\n分隔符\n-记录类型代码"
  },
  "11-22": {
    "en": "22\nTypical File Operations\nrecord-at-a-\ntime\nOpen\nReset\nset-at-a-time\nFind/Locate\nFindAll\nRead/Get\nFindOrdered\nFindNext\nReorganise\nDelete\nModify\nInsert\nClose\nScan",
    "zh": "22\n典型文件操作\n记录一次\n时间\n打开\n重置\n一次设定\n查找/定位\n查找全部\n读取/获取\n查找订单\n查找下一个\n重组\n删除\n修改\n插入\n关闭\n扫描"
  },
  "11-23": {
    "en": "23\nOperations on Files (1)\nOpen\n-Prepares file for reading or writing\nblocks from disk\nRetrievesfileheader\n-Setsfile pointer tobeginning of file\nReset\n- Sets file pointer of an open file to beginning of file\nFind/Locate\nSearches for first record that satisfies a search condition\nTransfers block containing matched record into main memory\nbuffer\n(if it is not already there)\n-Points file pointer to fetched record in file",
    "zh": "23\n文件操作(1)\n打开\n- 准备文件以供读取或写入\n来自磁盘的块\n检索文件头\n-将文件指针设置为文件开头\n重置\n- 将打开文件的文件指针设置为文件开头\n查找/定位\n搜索满足搜索条件的第一条记录\n将包含匹配记录的块传输到主内存中\n缓冲区\n（如果它还不存在）\n- 将文件指针指向文件中提取的记录"
  },
  "11-24": {
    "en": "24\nOperations on Files (2)\nFindNext\nSame as Find except that this operation searches for next record\nin file matching the search condition\nRead/Get\nCopies current record from buffer to a program variable\nMay also advance file pointer to the next record in file\n·Maynecessitatereadingthenextfileblockfromdisk\nDelete\nDeletescurrentrecord\n-Updates file on disk to reflect deletion\nModify\n-Modifiessomefieldvaluesforcurrentrecord\nUpdates file on disk to reflect change",
    "zh": "24\n文件操作(2)\n查找下一个\n与 Find 相同，只是此操作搜索下一条记录\n在符合搜索条件的文件中\n读取/获取\n将当前记录从缓冲区复制到程序变量\n还可以将文件指针前进到文件中的下一条记录\n·可能需要从磁盘读取下一个文件块\n删除\n删除当前记录\n-更新磁盘上的文件以反映删除\n修改\n-修改当前记录的一些字段值\n更新磁盘上的文件以反映更改"
  },
  "11-25": {
    "en": "25\nOperations on Files (3)\nInsert\n- Locates block where record is to be inserted\n- Transfers block to a main memory buffer\n(if it is not already there)\n- Writes record into the buffer\n- Writes buffer to disk\nClose\n-Releases the buffers\n- Performs any other cleanup operations required\nAll above operations (except Open and Close)\nare record-at-a-time operations",
    "zh": "25\n文件操作(3)\n插入\n- 定位要插入记录的块\n- 将块传输到主内存缓冲区\n（如果它还不存在）\n- 将记录写入缓冲区\n- 将缓冲区写入磁盘\n关闭\n- 释放缓冲区\n- 执行所需的任何其他清理操作\n所有上述操作（开仓和平仓除外）\n是一次记录操作"
  },
  "11-26": {
    "en": "OperationsonFiles (4)\n26\nScan\n- Combines Find/ FindNext and Read into one\noperation\nReturns first record if file has just been opened or\nreset\n- Returns the next record otherwise\n- If a search condition is specified returned record is\nfirst or next record satisfying condition\nSet-at-a-time operations\n-FindAlIl\n· Locates all records in a file that satisfy a search condition\n-FindOrdered\n·Retrieves all records in the file in some specified order\n-Reorganise\n·Forexamplereorderfilerecordsbasedonaspecifiedfield\nvalue",
    "zh": "文件操作 (4)\n26\n扫描\n- 将 Find/FindNext 和 Read 合二为一\n操作\n如果文件刚刚打开或则返回第一条记录\n重置\n- 否则返回下一条记录\n- 如果指定搜索条件返回的记录是\n第一个或下一个满足条件的记录\n一次设置操作\n-查找全部\n· 查找文件中满足搜索条件的所有记录\n-查找订单\n·按指定顺序检索文件中的所有记录\n-重组\n·例如根据指定字段重新排序文件记录\n价值"
  },
  "11-27": {
    "en": "27\nFile Organisation\nPrimary file organisation\n- How records of a file are physically placed on disk\n=Howcanrecordsbeaccessed\nSecondary file organisation\n-Efficientaccesstorecordsofafilebasedonfieldsother\nthan those used for primary organisation\n-Example:index structures\nWe'll look at primary organisations first and then\ndiscuss secondary (also known as auxiliary)\norganisations later",
    "zh": "27\n文件组织\n主要文件组织\n- 文件的记录如何物理地放置在磁盘上\n=如何访问记录\n二级档案组织\n-基于其他字段高效访问文件记录\n比用于主要组织的那些\n-示例：索引结构\n我们将首先查看主要组织，然后\n讨论次要（也称为辅助）\n稍后组织"
  },
  "11-28": {
    "en": "28\nFiles of Unordered Records (1)\n· Also known as heap files\nSimplest and most basic type of organisation\nRecords are placed in file in order they are inserted\n- New records are placed at end of file\n(+ve): Inserting a new record is very efficient\n-Addressoflastfileblockkept infileheader\nLast file block is copied into a buffer\nNewrecordisadded\n-Blockiswrittenback to disk",
    "zh": "28\n无序记录文件 (1)\n· 也称为堆文件\n最简单、最基本的组织类型\n记录按插入顺序放置在文件中\n- 新记录放置在文件末尾\n(+ve)：插入新记录非常高效\n-最后一个文件块的地址保留在文件头中\n最后一个文件块被复制到缓冲区中\n添加新记录\n-块被写回磁盘"
  },
  "11-29": {
    "en": "29\nFiles of Unordered Records (2)\n(-ve): Searching for record\nusing search condition is very expensive\n- Requires a linear search\n(-ve): Deleting record is very expensive\n- Find block containing record to be deleted (linear search!)\nCopy block into a buffer\nDelete record from buffer\nRewriteblockbacktodisk\nunused space left in disk block\nLargenumberofdeletedrecordsleadto\nlargeamountsofwastedspace",
    "zh": "29\n无序记录文件 (2)\n(-ve)：搜索记录\n使用搜索条件非常昂贵\n- 需要线性搜索\n(-ve)：删除记录的成本非常高\n- 查找包含要删除的记录的块（线性搜索！）\n将块复制到缓冲区中\n从缓冲区中删除记录\n将块重写回磁盘\n磁盘块中剩余未使用的空间\n大量删除记录导致\n大量浪费空间"
  },
  "11-30": {
    "en": "30\nFiles of Unordered Records (3)\nAn alternative deletion approach\n-Useadeletionmarker\n· An extra byte or bit stored with each record\nA recordisdeletedbysettingdeletionmarkertoacertain\nvalue\nSearchoperationsonlyconsidervalid records inablock\n- Deletion marker approach requires periodic physical\nreorganisationtoreclaimunused space\n· File blocks are accessed consecutively\n·Existing records take the place of deleted records\n- Alternative to physical reorganisation is to use\nspace of deleted records when inserting new\nrecords\n· Overhead of keeping track of reclaimable locations",
    "zh": "30\n无序记录文件 (3)\n另一种删除方法\n-使用删除标记\n· 每个记录存储一个额外的字节或位\n通过设置删除标记来删除记录\n价值\n搜索操作仅考虑块中的有效记录\n- 删除标记方法需要定期物理检查\n重组以回收未使用的空间\n· 文件块连续访问\n·现有记录取代已删除的记录\n- 物理重组的替代方法是使用\n插入新记录时已删除记录的空间\n记录\n· 跟踪可回收位置的开销"
  },
  "11-31": {
    "en": "31\nFilesof Ordered Records(1)\nPhysically order records of a file based on\nvalues of one of their fields (called ordering field)\nof file\ni.e. if it has a unique value for each record",
    "zh": "31\n有序记录文件(1)\n根据物理顺序对文件记录进行排序\n其中一个字段的值（称为排序字段）\n文件的\n即如果每条记录都有唯一的值"
  },
  "11-32": {
    "en": "32\nFiles of Ordered Records (2)\nNI_Num\ndateOfBirth\nsalary\nname\nAbbot, J\nAbbot, E\nblock 1\nBarclay, S\nWright, R\nWyatt, P\nblock n\nZoro, X",
    "zh": "32\n有序记录文件 (2)\nNI_编号\n出生日期\n工资\n姓名\n阿博特，J\n阿博特，E\n区块1\n巴克莱，S\n赖特，R\n怀亚特，P\n区块 n\n索隆X"
  },
  "11-33": {
    "en": "33\nFilesofOrdered Records(3)\n(+ve): Reading records in order defined by key is\nextremely efficient as compared to unordered files\n- No sorting is required\n(+ve): Finding next record from current one in order\ndefined by key requires no additional block access\n- Unless current record is the last in block\n(+ve): Using search condition based on ordering key\nresults in faster access\nBinary search can be used\n(in contrast with linear search in unordered files)",
    "zh": "33\n有序记录文件(3)\n(+ve)：按照 key 定义的顺序读取记录是\n与无序文件相比非常高效\n- 无需排序\n(+ve)：按顺序从当前记录中查找下一条记录\n由 key 定义不需要额外的块访问\n- 除非当前记录是块中的最后一条记录\n(+ve)：使用基于排序键的搜索条件\n导致更快的访问\n可以使用二分查找\n（与无序文件中的线性搜索相反）"
  },
  "11-34": {
    "en": "34\nFiles of Ordered Records (4)\n(-ve): No advantage for random or ordered access\nbased on values of non-ordering fields\n(-ve): Insertion and deletion of records is\nexpensive\n- Records must remain physically ordered!\nFor example : Inserting a new record\nFind correct position in file\n(based on its ordering field value)\nMake space in file and insert record\n- Very time consuming and expensive for large files!",
    "zh": "34\n有序记录文件 (4)\n(-ve)：对于随机或有序访问没有优势\n基于非排序字段的值\n(-ve)：记录的插入和删除\n昂贵\n- 记录必须保持物理顺序！\n例如：插入一条新记录\n在文件中找到正确的位置\n（基于其排序字段值）\n在文件中腾出空间并插入记录\n- 对于大文件来说非常耗时且昂贵！"
  },
  "11-35": {
    "en": "Files of Ordered Records (5) :\n35\nInserting a Record contd.\nCan be made more efficient by:\n- Keeping unused space in each block\n·Back to square one when unused space runs out!\n- Create temporary unordered overflow file\ntostore new records\nActualorderedfileiscalledmainormasterfile\nPeriodic reorganisation involves sorting and\nmerging overflow file with master file\nSearch algorithm becomes more complex\nas it needs to perform linear search on records in overflow\nfile",
    "zh": "订购记录文件 (5)：\n35\n插入记录续\n可以通过以下方式提高效率：\n- 在每个块中保留未使用的空间\n·当未使用的空间用完时，回到第一个方块！\n- 创建临时无序溢出文件\n存储新记录\n实际排序的文件称为主文件或主文件\n定期重组包括分类和\n将溢出文件与主文件合并\n搜索算法变得更加复杂\n因为它需要对溢出的记录执行线性搜索\n文件"
  },
  "11-36": {
    "en": "36\nFiles of Ordered Records (5)\nDeleting a record\n- Problems similar to insertion\n- Can be made more efficient by using deletion\nmarkers and periodic reorganisation\nModifying a record\n- If value of ordering field is modified\n= record might need to change its position in file\nRequires deletion of old record...\nfollowed by insertion of modified record!",
    "zh": "36\n有序记录文件 (5)\n删除记录\n- 类似插入的问题\n- 可以通过使用删除来提高效率\n标记和定期重组\n修改记录\n- 如果订购字段的值被修改\n= 记录可能需要更改其在文件中的位置\n需要删除旧记录...\n接下来插入修改记录！"
  },
  "11-37": {
    "en": "37\nTHEEND",
    "zh": "37\n最后"
  },
  "12-1": {
    "en": "Unit 12 : Secondary Files",
    "zh": "第 12 单元：辅助文件"
  },
  "12-2": {
    "en": "2\nContents\n·What is a Secondary File?\nSingle-level Indexes\n- Primary Indexes\n- Clustering Indexes\n- Secondary Indexes\n- Clustering Indexes\nMulti-level Indexes\nSummary",
    "zh": "2\n内容\n·什么是辅助文件？\n单级索引\n- 主要索引\n- 聚类索引\n- 二级索引\n- 聚类索引\n多级索引\n总结"
  },
  "12-3": {
    "en": "3\nPhysical Access : Secondary Files\nWELSH\nindex\nWALSH\nindex\nentry\nentry\nrecord\nlooking for \"Webster\"",
    "zh": "3\n物理访问：辅助文件\n威尔士\n指数\n沃尔什\n指数\n条目\n条目\n记录\n寻找“韦伯斯特”"
  },
  "12-4": {
    "en": "4\nIntroduction: Secondary Files (1)\nExist in addition to primary file organisations\nAuxiliary access structures called indexes\n- Similar to indexes in text books\nUsed to speed up retrieval of records in response to\ncertainsearchconditions\nAlternative ways of accessing records without affecting\nphysical placement of records on disk\nFields used to create index are called indexing fields\n- Any field of file can be used to create an index\nMultiple indexes on different fields can be constructed for\nfile",
    "zh": "4\n简介：辅助文件（1）\n除主文件组织外还存在\n称为索引的辅助访问结构\n- 类似于教科书上的索引\n用于加速响应记录的检索\n某些搜索条件\n在不影响记录的情况下访问记录的替代方法\n记录在磁盘上的物理放置\n用于创建索引的字段称为索引字段\n- 文件的任何字段都可以用来创建索引\n可以为不同字段构建多个索引\n文件"
  },
  "12-5": {
    "en": "5\nIntroduction: Secondary Files (2)\n· Values in index are ordered so that binary\nsearch (or chop) can be carried out on index\nFinding record or records in file based on\ncertain selection criterion on an indexing field\n- Access the index\n- Index points to one or more\nblocks in file where\nrequired records are located",
    "zh": "5\n简介：辅助文件（2）\n· 索引中的值经过排序，以便二进制\n可以对索引进行搜索（或砍伐）\n根据以下内容查找文件中的一条或多条记录\n索引字段的某些选择标准\n- 访问索引\n- 索引指向一个或多个\n文件中的块\n所需记录位于"
  },
  "12-6": {
    "en": "6\nSingle-Level Indexes\nBased on ordered files\n- Primary indexes\n- Secondary indexes\n- Clustering indexes",
    "zh": "6\n单级索引\n基于订购的文件\n- 主要指标\n- 二级索引\n- 聚类索引"
  },
  "12-7": {
    "en": "7\nPRIMARYINDEX",
    "zh": "7\n主要指数"
  },
  "12-8": {
    "en": "8\nPrimaryIndex\nSpecified on ordering key field of an ordered file\n- Recall that an ordering key field has a unique value\nfor each record\nrecords on disk\nSuch an index is an ordered file whose records\nare of fixed length\nEach index entry record has two fields :\n- First field is same data type as ordering key field of\nfile (Also referred to as the primary key)\nSecondfieldisapointertoadiskblock\n(lt contains a disk block address)",
    "zh": "8\n主索引\n在已排序文件的排序键字段上指定\n- 回想一下，排序键字段具有唯一值\n对于每条记录\n磁盘上的记录\n这样的索引是一个有序文件，其记录\n是固定长度的\n每个索引条目记录有两个字段：\n- 第一个字段的数据类型与排序关键字段相同\n文件（也称为主键）\n第二个字段是指针磁盘块\n（它包含磁盘块地址）"
  },
  "12-9": {
    "en": "9\nPrimaryIndex\n· There is one index entry in index file for\neach block in data file\n- Contains primary key for first record in a block\nand a pointer to that block\n- First record in each block is called the anchor\nrecord of the block or simply block anchor",
    "zh": "9\n主索引\n· 索引文件中有一个索引条目\n数据文件中的每个块\n- 包含块中第一条记录的主键\n和一个指向该块的指针\n- 每个块中的第一条记录称为锚点\n块的记录或简单的块锚点"
  },
  "12-10": {
    "en": "10\nThe Main Data File\nDataFile\nname\nNI Num dateOfBirth\nn salary\nAaron,Ed\nShownhereasa\nAbbot,Diane\nsequenceofblocks\nAcosta,Marc\nNotethatrecords are\nAdams,John\nAdams,Robin\nphysically ordered\nAkers,Jan\naccording to field\n\"name'\nvalueof\n\"name\" field\nWright,Pam\npointer to\nthat appears\nWyatt,Charles\nblock\nin first record\nZoro, X\nofeachblock\nIndexElement",
    "zh": "10\n主要数据文件\n数据文件\n姓名\nNI 出生日期\n工资\n亚伦，艾德\n此处所示\n方丈，黛安\n块序列\n马克·阿科斯塔\n请注意，记录是\n约翰·亚当斯\n罗宾·亚当斯\n物理顺序\n简·埃克斯\n根据领域\n“名字”\n的值\n“名称”字段\n帕姆·赖特\n指向\n出现的\n查尔斯·怀亚特\n块\n在第一条记录中\n索隆X\n每个块的\n索引元素"
  },
  "12-11": {
    "en": "11\nPrimary Index\nIndexFile\nDataFile\nNI Num dateOfBirth\nsalary\nname\nBlockAnchor\nBlock\nAaron,Ed\nKey Value\nPointer\nAbbot,Diane\nAaron,Ed\nAcosta,Marc\nAdams, John\nAdams,John\nAdams,Robin\nAkers,Jan\nWright, Pam\nWright,Pam\nWyatt, Charles\nZoro, X",
    "zh": "11\n主要指数\n索引文件\n数据文件\nNI 出生日期\n工资\n姓名\n块锚\n块\n亚伦，艾德\n关键值\n指针\n方丈，黛安\n亚伦，艾德\n马克·阿科斯塔\n亚当斯，约翰\n约翰·亚当斯\n罗宾·亚当斯\n简·埃克斯\n赖特，帕姆\n帕姆·赖特\n查尔斯·怀亚特\n索隆X"
  },
  "12-12": {
    "en": "12\nPrimaryIndex\n(-ve): Same as ordered files:\ninsertion and deletion of records\n- However, somewhat more complex\nExample: Inserting a record in data file\n- To insert at correct position we need to move\nsome records to create space for new record\n- We also need to change some index entries\n- Moving records will change anchor records of\nsome blocks",
    "zh": "12\n主索引\n(-ve)：与订购的文件相同：\n记录的插入和删除\n- 然而，稍微复杂一些\n示例：在数据文件中插入一条记录\n- 要插入到正确的位置，我们需要移动\n一些记录为新记录创建空间\n- 我们还需要更改一些索引条目\n- 移动记录会改变锚定记录\n一些街区"
  },
  "12-13": {
    "en": "13\nPrimaryIndex\nMechanisms similar to hashing (see later)\ncan be used, for example, overflow linked\nlists\nDeletion markers can be used to support\ndeletion",
    "zh": "13\n主索引\n类似于散列的机制（见下文）\n可以使用，例如，溢出链接\n列表\n删除标记可用于支持\n删除"
  },
  "12-14": {
    "en": "14\nCLUSTERINGINDEX",
    "zh": "14\n聚类指数"
  },
  "12-15": {
    "en": "15\nClustering Index\nUsed if ordering field is non-key field\n- Numerous records in file can have same value for\nordering field\n-Ordering field is called clustering field\nSuch an index is an ordered file whose records\nare of fixed length\n-Eachrecord hastwofields\n- First field is same data type as clustering field of the\nfile\nSecond field is a pointer to a disk block\n...It contains a disk block address",
    "zh": "15\n聚类索引\n如果排序字段是非关键字段则使用\n- 文件中的许多记录可以具有相同的值\n订购字段\n-排序字段称为聚类字段\n这样的索引是一个有序文件，其记录\n是固定长度的\n-每条记录有两个字段\n- 第一个字段的数据类型与集群字段相同\n文件\n第二个字段是指向磁盘块的指针\n...它包含磁盘块地址"
  },
  "12-16": {
    "en": "16\nClustering Index\n· There is one index entry in index file for\neach distinct value of clustering field\n- Contains value for clustering field and\na pointer to first block in data file with that\nvalue for its clustering field",
    "zh": "16\n聚类索引\n· 索引文件中有一个索引条目\n聚类字段的每个不同值\n- 包含聚类字段的值和\n指向数据文件中第一个块的指针\n其聚类字段的值"
  },
  "12-17": {
    "en": "17\nMain DataFile\nDataFile\nMain data file isnow\nsalary\nNI Num dateOfBirth\nname\nordered by clustering\n10000\nfield, “salary'\n10000\n10000\n20000\nTherewillbeanindex\n20000\nentryforeachstored\n30000\nvaluefor“salary”\n30000\n30000\nin main file\n30000\npointer to\n30000\n40000\nfirst block\nvalue of\n40000\nthat\n\"salary\" field\ncontains\n50000\n50000\nvalue\n50000\n50000\nIndexElement",
    "zh": "17 号\n主数据文件\n数据文件\n主要数据文件现在是\n工资\nNI 出生日期\n姓名\n按聚类排序\n10000\n字段，“工资”\n10000\n10000\n20000\n威尔豆指数\n20000\n每个存储的条目\n30000\n“薪水”价值\n30000\n30000\n在主文件中\n30000\n指向\n30000\n40000\n第一个块\n的值\n40000\n那个\n“工资”字段\n包含\n50000\n50000\n价值\n50000\n50000\n索引元素"
  },
  "12-18": {
    "en": "18\nClustering Index\nData File\nsalary\nNINumdateOfBirth\nname\n10000\n10000\nIndexFile\n10000\n20000\nClustering\nBlock\n20000\nFieldValue\nPointer\n30000\n10000\n30000\n30000\n20000\n30000\n30000\n30000\n40000\n40000\n50000\n40000\n50000\n50000\n50000\n50000",
    "zh": "18\n聚类索引\n数据文件\n工资\nNI出生日期\n姓名\n10000\n10000\n索引文件\n10000\n20000\n聚类\n块\n20000\n字段值\n指针\n30000\n10000\n30000\n30000\n20000\n30000\n30000\n30000\n40000\n40000\n50000\n40000\n50000\n50000\n50000\n50000"
  },
  "12-19": {
    "en": "19\nClusteringIndex\n· Insertion and deletion is still a problem\n- Data records are physically ordered\n- Can be simplified by reserving whole block or\ncluster of contiguous blocks for each value of\nclustering field\nAll records with that value are placed in block\nor block cluster reserved for it",
    "zh": "19\n聚类索引\n· 插入和删除仍然是个问题\n- 数据记录按物理顺序排列\n- 可以通过保留整个块来简化或\n每个值的连续块簇\n聚类场\n具有该值的所有记录都放置在块中\n或为其保留的块簇"
  },
  "12-20": {
    "en": "20\nClustering Index\nData File\nsalary\nNI Num dateOfBirth\nname\n10000\nIndexFile\n10000\n10000\nblock\n10000\nBlock\nblockpointer\nClustering\nFieldValue\nPointer\n20000\n20000\n20000\n10000\n20000\nblock\n20000\nblockpointer\n30000\n20000\n20000\n20000\noverspill\nblockpointer\n30000\n30000\n30000\nblock\n30000\nblockpointer",
    "zh": "20\n聚类索引\n数据文件\n工资\nNI 出生日期\n姓名\n10000\n索引文件\n10000\n10000\n块\n10000\n块\n块指针\n聚类\n字段值\n指针\n20000\n20000\n20000\n10000\n20000\n块\n20000\n块指针\n30000\n20000\n20000\n20000\n溢出\n块指针\n30000\n30000\n30000\n块\n30000\n块指针"
  },
  "12-21": {
    "en": "21\nSECONDARYINDEX",
    "zh": "21\n二级指数"
  },
  "12-22": {
    "en": "22\nSecondary Index\nA file can have at most one physical\nordering field =>\n- There can be at most one primary index\nor one clustering index, but not both\nSecondary index can be specified on any\nnon-ordering field of a file\n- A file can have several secondary indexes in\naddition to its primary access method",
    "zh": "22\n二级索引\n一个文件最多可以有一个物理\n订购字段 =>\n- 最多可以有一个主索引\n或一个聚簇索引，但不能同时使用两者\n二级索引可以指定在任何\n文件的无序字段\n- 一个文件可以有多个二级索引\n除了其主要访问方法之外"
  },
  "12-23": {
    "en": "23\nSecondaryIndex\nSuch an index is an ordered file whose\nrecords are of fixed length\n- Each record has two fields\nFirst field is same data type as non-ordering\nfield of file which is an indexing field\nSecond field is either a block pointer or a\nrecord pointer",
    "zh": "23\n二级索引\n这样的索引是一个有序文件，其\n记录是固定长度的\n- 每条记录有两个字段\n第一个字段的数据类型与无序相同\n文件的字段，它是索引字段\n第二个字段是块指针或\n记录指针"
  },
  "12-24": {
    "en": "24\nSecondary Index : key\nConsider a secondary index based on a\nsecondary key\nOne index entry for each record in data file\nwhich contains:\n- Value of secondary key for record\n- Pointer to either block in which record is stored or\nto record itself\nRecords not physically ordered by values of\nsecondary key => one index entry is created\nfor each record in data file\nSecondary index is ordered",
    "zh": "24\n二级索引：关键\n考虑基于的二级索引\n次要钥匙\n数据文件中的每条记录都有一个索引条目\n其中包含：\n- 记录辅助键的值\n- 指向存储记录的块的指针或\n来记录自己\n记录未按以下值物理排序\n辅助键 => 创建一个索引条目\n对于数据文件中的每条记录\n二级索引已排序"
  },
  "12-25": {
    "en": "25\nMain Data File\nSo, now main file is ordered\nData File\nbysome other field...\nIndexing Field\nwhich is not indexing field\n5\n24\nIt is NOT ordered by field we\npiy buixapu jo lapo u lon\n3\nwishtousetoaccess\n1\nrecords\n17\n22\nRemember, in this case,\n8\n\"secondary\" field is also a\n2\nkey\npointer to block\ncontaining\nunique\n4\nunique record\nsecondary\n7\nhaving this\n14\nkeyvalue\nsecondary key\n6\nvalue\nIndexElement",
    "zh": "25\n主要数据文件\n所以，现在主文件已订购\n数据文件\n通过其他领域...\n索引字段\n这不是索引字段\n5\n24\n它不是按字段排序的，我们\n皮伊·布伊萨普·乔·拉波·乌隆\n3\n希望使用访问\n1\n记录\n17 号\n22\n请记住，在这种情况下，\n8\n“次要”字段也是\n2\n钥匙\n指向块的指针\n含有\n独特的\n4\n独特的记录\n中学\n7\n有这个\n14\n键值\n次要钥匙\n6\n价值\n索引元素"
  },
  "12-26": {
    "en": "26\nSecondary Index : key\nIndexFile\nDataFile\nIndexing Field\nIndexField\nBlock\n5\nValue\nPointer\n24\n3\n1\n2\n17\n3\n22\n4\n8\n5\n2\n9\n7\n8\n4\n7\n24\n14\n6",
    "zh": "26\n二级索引：关键\n索引文件\n数据文件\n索引字段\n索引字段\n块\n5\n价值\n指针\n24\n3\n1\n2\n17 号\n3\n22\n4\n8\n5\n2\n9\n7\n8\n4\n7\n24\n14\n6"
  },
  "12-27": {
    "en": "27\nSecondary Index : key\nUsually needs more storage and longer search\ntime because of its large number of entries\nSignificant improvement in search time\nfor an arbitrary record\n- We'd need to do a linear search on data file\nif secondary index did not exist",
    "zh": "27\n二级索引：关键\n通常需要更多的存储空间和更长的搜索时间\n由于条目数量较多，所以需要时间\n搜索时间显着改善\n对于任意记录\n- 我们需要对数据文件进行线性搜索\n如果二级索引不存在"
  },
  "12-28": {
    "en": "28\nSecondary Index : non-key\nCreating a secondary index on a non-key\nfield\nSolution One :\nInclude several entries with same value for\nindexing field\n- Same as implementation for secondary index\nbased on secondary key\n- One entry per record",
    "zh": "28\n二级索引：非关键\n在非键上创建二级索引\n领域\n解决方案一：\n包含多个具有相同值的条目\n索引字段\n- 与二级索引的实现相同\n基于辅助密钥\n- 每条记录一个条目"
  },
  "12-29": {
    "en": "29\nSecondary Index : non-key\nSolution Two :\nHave variable length records for index\nentries\n- Keep list of pointers in index entry for each\nvalue of indexing field\nOne pointer to each block that contains a\nrecord with indexing field value",
    "zh": "29\n二级索引：非关键\n解决方案二：\n索引有可变长度记录\n条目\n- 在索引条目中保留每个指针的列表\n索引字段的值\n一个指向每个包含一个块的指针\n带有索引字段值的记录"
  },
  "12-30": {
    "en": "30\nMain Data File\nDataFile\nAgain, records are not sorted by\nIndexing Field\nfield we wish to access data by\n1\n4\nThis secondary field is not a key,\n1\nsowehavemultipleappearances\nofsecondarykeyvalues\nOneindexelement\nPointer toblockthat\n1\nforeachappearance\ncontainsthisvalue\nof secondary field\n4\nvalue\nOr even a\ni.e. one for each\nrecord pointer?\nrecord\nSolution One\nIndexElement",
    "zh": "30\n主要数据文件\n数据文件\n同样，记录不按以下顺序排序\n索引字段\n我们希望通过以下方式访问数据的字段\n1\n4\n这个次要字段不是键，\n1\n所以我们有多次出场\n次要键值的数量\n一个索引元素\n阻止该指针\n1\n每次出现\n包含这个值\n次要领域的\n4\n价值\n或者甚至是一个\n即每人一个\n记录指针？\n记录\n解决方案一\n索引元素"
  },
  "12-31": {
    "en": "31\nSecondary Index : non-key\nSolution One\nIndex\nBlock\nDataFile\nField\nPointer\nValue\nIndexingField\n1\n4\n2\n3\n4\n4\n5\nNot all values shown to keep diagram simple\n24",
    "zh": "31\n二级索引：非关键\n解决方案一\n索引\n块\n数据文件\n领域\n指针\n价值\n索引字段\n1\n4\n2\n3\n4\n4\n5\n为使图表简单，并未显示所有值\n24"
  },
  "12-32": {
    "en": "32\nSecondary Index : non-key\nSolution Two : Use an extra level of indirection\nto handle multiple pointers\nIndexFile\nIndex\nBlocksof\nData File\nField\nBlock\nRecordPointers\nValue\nIndexingField\nPointer\n1\n2\n3\n4\n24",
    "zh": "32\n二级索引：非关键\n解决方案二：使用额外的间接级别\n处理多个指针\n索引文件\n索引\n布洛克\n数据文件\n领域\n块\n记录指针\n价值\n索引字段\n指针\n1\n2\n3\n4\n24"
  },
  "12-33": {
    "en": "33\nMULTILEVELINDEX",
    "zh": "33\n多级索引"
  },
  "12-34": {
    "en": "34\nMultilevelIndex\nIndexes can have indexes\nDataFile\nFirstLevel\n(Base Level)\nPrimary Key\n2\n2\n5\n8\n15\n8\n24\n12\nSecondLevel\n15\n35\n2\n21\n35\n24\n29\n85\n35\n36\n85\nStarting to look like a\n85\ntree?\n89",
    "zh": "34\n多级索引\n索引可以有索引\n数据文件\n第一级\n（基础水平）\n主键\n2\n2\n5\n8\n15\n8\n24\n12\n二级\n15\n35\n2\n21\n35\n24\n29\n85\n35\n36\n85\n开始看起来像\n85\n树？\n89"
  },
  "12-35": {
    "en": "35\nMultilevelIndex\n· Help reduce search space...\ncreate indexes on indexes\n- Useful if first level needs more than one storage\nblock\n- We can have third level indexes and so on\nMultilevel scheme can be used on any type of\nindex, i.e. primary, clustering or secondary\n- First level index must have fixed length entries\nand distinct values for indexing field value",
    "zh": "35\n多级索引\n· 帮助减少搜索空间...\n在索引上创建索引\n- 如果第一层需要多个存储空间，则非常有用\n块\n- 我们可以有三级索引等等\n多级方案可用于任何类型\n索引，即主索引、集群索引或辅助索引\n- 一级索引必须有固定长度的条目\n以及索引字段值的不同值"
  },
  "12-36": {
    "en": "36\nSummary (1)\nPrimary file ≠ secondary file\nPrimary Index\n- Specified on ordering key field of an ordered file\n- There is one index entry in index file for each\nblock in data file\nClustering Index\n- Ordering field is non-key field\n·Numerousrecordsinfilecanhavesamevalue\n- There is one index entry in index file for each\ndistinct value of clustering field",
    "zh": "36\n总结(1)\n主文件≠次文件\n主要指数\n- 在订购文件的订购关键字段上指定\n- 每个索引文件中都有一个索引条目\n数据文件中的块\n聚类索引\n- 订购字段为非关键字段\n·文件中的许多记录可以具有相同的值\n- 每个索引文件中都有一个索引条目\n聚类域的独特值"
  },
  "12-37": {
    "en": "37\nSummary (2)\n· Secondary Index\n- Specified on any non-ordering field of a file\n- Several secondary indexes can exist\n- Each record has two fields:\n· First field is same data type as non-ordering field\nof file which is an indexing field\n· Second field is either a block pointer or a record\npointer\n- Can be either key or non-key based",
    "zh": "37\n总结（2）\n· 二级索引\n- 在文件的任何非排序字段上指定\n- 可以存在多个二级索引\n- 每条记录有两个字段：\n· 第一个字段与非排序字段的数据类型相同\n文件的索引字段\n· 第二个字段是块指针或记录\n指针\n- 可以基于密钥或基于非密钥"
  },
  "12-38": {
    "en": "38\nSummary (3)\nMultilevel Index\n- Index of indexes\n- Can be based on any other type of indexing\n(primary, clustering or secondary)",
    "zh": "38\n总结(3)\n多级索引\n- 索引的索引\n- 可以基于任何其他类型的索引\n（主要、集群或次要）"
  },
  "12-39": {
    "en": "39\nTHEEND",
    "zh": "39\n最后"
  },
  "13-1": {
    "en": "Unit 13 : Secondary Files:\nSearch and B-Trees",
    "zh": "第 13 单元：辅助文件：\n搜索和 B 树"
  },
  "13-2": {
    "en": "2\nTree Structures\nRoot node\nA\nlevel 0\nSubtreefornodeB\nNodes at\nB\nD\n;level 1\n'Nodes at\nE\nF\nG\nH\n;level 2\niNodes at\nK\nilevel3",
    "zh": "2\n树结构\n根节点\n一个\n0级\n节点B的子树\n节点位于\n乙\nD\n；1级\n'节点位于\n乙\nF\nG\nH\n；2级\niNode 位于\nK\n等级3"
  },
  "13-3": {
    "en": "3\nSEARCHTREE",
    "zh": "3\n搜索树"
  },
  "13-4": {
    "en": "4\nSearch Tree\nSpecial type of tree used to guide search\nfor a record given value of one of record's fields\nSearch tree of order p\n- Each node contains at most p - 1 search values\nand p pointers\nq≤ p and\nK\nK;-1\nP\nP;\nK;\nP\nK,<K2< ... < Kq-1\nEach P, is\npointer to child\nX\nX\nX\nnodeorNuLL\nX<K\nK;-1 <X<K;\npointer\n<g-1 <X",
    "zh": "4\n搜索树\n用于指导搜索的特殊类型的树\n对于记录，给定记录字段之一的值\np 阶搜索树\n- 每个节点最多包含 p - 1 个搜索值\n和 p 指针\nq≤ p 且\nK\nK;-1\n磷\nP;\nK；\n磷\nK,<K2< ... < Kq-1\n每个 P 是\n指向孩子的指针\nX\nX\nX\n节点或空值\nX<K\nK;-1<X<K;\n指针\n<g-1 <X"
  },
  "13-5": {
    "en": "Asearchtree\n5\nof order p = 3\nSearch Tree\nIn order to search for a value X we follow\nappropriate pointer P; according to constraints\non previous slide\nthissubtreecontains\n5\nthissubtreecontains\nx<5\nx>5\n3\n6\nthis subtree\nthis subtree\ncontains\ncontains\nthis subtree contains\nx>9\nx<3\n6>x>9\n7\n8\n12",
    "zh": "搜索树\n5\np 阶 = 3\n搜索树\n为了搜索值 X，我们遵循\n适当的指针P；根据约束条件\n在上一张幻灯片上\n该子树包含\n5\n该子树包含\nx<5\nx>5\n3\n6\n这个子树\n这个子树\n包含\n包含\n该子树包含\nx>9\nx<3\n6>x>9\n7\n8\n12"
  },
  "13-6": {
    "en": "6\nSearchTree\nCan be used as a mechanism to search\nfor records stored in a disk file\n- Values in tree are values of search fields for\nfile (for example, an indexing field)\n· Each value is associated with a pointer to\nrecord or disk block containing record\nCan itself be stored on disk\n- Algorithms required for inserting and deleting\nsearch values while maintaining constraints",
    "zh": "6\n搜索树\n可以用作搜索机制\n对于存储在磁盘文件中的记录\n- 树中的值是搜索字段的值\n文件（例如索引字段）\n· 每个值都与一个指向的指针相关联\n记录或包含记录的磁盘块\n本身可以存储在磁盘上\n- 插入和删除所需的算法\n在保持约束的同时搜索值"
  },
  "13-7": {
    "en": "7\nSearchTree\nImportant to keep tree balanced\ni.e. have all its leaf nodes at same level\n- Reduce number of block accesses\nWhen record is deleted it may leave some\nnodes in search tree nearly empty\n- Wasted storage space\nand increased number of levels!",
    "zh": "7\n搜索树\n保持树木平衡很重要\n即所有叶节点都处于同一级别\n- 减少块访问次数\n删除记录后可能会留下一些\n搜索树中的节点几乎为空\n- 浪费存储空间\n并增加了关卡数量！"
  },
  "13-8": {
    "en": "8\nB-TREE",
    "zh": "8\nB树"
  },
  "13-9": {
    "en": "showing keys\n9\nand child\nThe General Structure\npointers\nthis subtree contains\nM\nthis subtree contains\nkeys < M\nkeys > M\nDH\nQ/TX\nBC\nFG\nJKL\nNP\nRS\nvw\nYZ\nthis leaf\nthis leaf\nthisleaf\nthis leaf\nthisleaf\nthisleaf\nthis leaf\ncontains\ncontains\ncontains\ncontains\ncontains\ncontains\ncontains\nkeys<D\nkeys > D\nkeys > H\nkeys>M\nkeys > Q\nkeys > T\nkeys >x\nand<M\nand<Q\nI>pue\nX>pue\nand < H",
    "zh": "显示按键\n9\n和孩子\n总体结构\n指针\n该子树包含\n中号\n该子树包含\n键 < M\n键 > M\nDH\nQ/TX\n公元前\nFG\nJKL\nNP\nRS\n大众汽车\nYZ\n这片叶子\n这片叶子\n这叶\n这片叶子\n这叶\n这叶\n这片叶子\n包含\n包含\n包含\n包含\n包含\n包含\n包含\n键<D\n键 > D\n键 > H\n键>M\n键 > Q\n键 > T\n键 >x\n且<M\n且<Q\n我>普埃\nX>普埃\n且 < H"
  },
  "13-10": {
    "en": "‘B'isfor‘Balanced’\nWaywe\nnot 'Binary'!\nB -Tree (1)\ninsert/deleteentries\nguarantees\nB-Tree stays\nHas additional constraints\nbalanced\n- Ensure that tree is balanced\nEach P,is\n- Reduce space wastage by deletion\npointer\nq≤p and, K, <K2 < ... <\ntochildnode\nK\nK\nK\nPri-1\nP\nK;\nP\nP\nK\nP\nData Pointer\nTree Pointer\nX\nX\nX\nX<K,\nK,-1<X<K;\nKq-1<X",
    "zh": "“B”代表“平衡”\n威威\n不是“二进制”！\nB 树 (1)\n插入/删除条目\n保证\nB树停留\n有额外的限制\n平衡的\n- 确保树是平衡的\n每个 P, 是\n- 通过删除减少空间浪费\n指针\nq≤p 且 K, <K2 < ... <\n到子节点\nK\nK\nK\n一年级\n磷\nK；\n磷\n磷\nK\n磷\n数据指针\n树指针\nX\nX\nX\nX<K,\nK,-1<X<K;\nKq-1<X"
  },
  "13-11": {
    "en": "11\nQ/TX\nNP\nRS\nvw\nYZ\nP\nQ\nPr,\nP\nT\nPr2\nP\nx\nPr3\nP\nRS\nVW\nN P\nYZ\nT<<X\nX<α\nα<Q\n>>",
    "zh": "11\nQ/TX\nNP\nRS\n大众汽车\nYZ\n磷\n问\n普罗，\n磷\n时间\nPr2\n磷\nx\nPr3\n磷\nRS\n大众汽车\n氮磷\nYZ\nT<<X\nX<α\nα<Q\n>>"
  },
  "13-12": {
    "en": "12\nB -Tree (2)\nEach node has at most p tree pointers\nEach node, except root and leaf nodes,\nhas at least| p/2|tree pointers. Root\nnode has at least two tree pointers unless\nit is onlynode intree\nA node with q tree pointers, q ≤ p,\nhasq-1searchfieldvaluesandhence\nq - 1 data pointers\nAllleafnodesareatsamelevel\n-Leafnodeshavesamestructureasinternal\nnodesexceptthat allof theirtreepointers\nP; are NULL",
    "zh": "12\nB 树 (2)\n每个节点最多有p个树指针\n除根节点和叶节点外的每个节点，\n至少有| p/2|树指针。根\n节点至少有两个树指针，除非\n它是树中的唯一节点\n具有 q 个树指针的节点，q ≤ p，\nhasq-1搜索字段值及其\nq - 1 个数据指针\n所有叶节点处于同一水平\n-叶节点具有与内部相同的结构\n节点除了它们所有的树指针\nP;为 NULL"
  },
  "13-13": {
    "en": "AB-treeof\n13\norder p = 3\nB - Tree (3)\nAll search values are unique\n- Used as an access structure on a key field\nTo use a B-tree on a non-key field we must change\ndefinition of file pointers Pr; to point to a block or a\ncluster of blocks that contain pointers to file records\n-Similar toindirectionfor secondary indexes\nthissubtree\nthissubtree\n5\n8\ncontains\ncontains\nx>8\nx<5\n3\n12\nthissubtreecontains6<x<8",
    "zh": "AB树\n13\n阶数 p = 3\nB - 树 (3)\n所有搜索值都是唯一的\n- 用作关键字段的访问结构\n要在非关键字段上使用 B 树，我们必须更改\n文件指针Pr的定义；指向一个块或一个\n包含指向文件记录的指针的块簇\n- 类似于二级索引的间接\n这个子树\n这个子树\n5\n8\n包含\n包含\nx>8\nx<5\n3\n12\n该子树包含6<x<8"
  },
  "13-14": {
    "en": "14\nB -Tree (4a) : Root node\ninsertion\n·A B-tree starts with a single root node\n(which is also a leaf node)\nWhen root is full with p - 1 search key values\nand we attempt to insert another entry in tree\n- Root splits into two nodes at level 1\n- Middle value is kept in root node\n- Rest of values are split evenly between other two\nnodes",
    "zh": "14\nB 树 (4a)：根节点\n插入\n·B树以单个根节点开始\n（也是叶节点）\n当 root 已满 p - 1 个搜索键值时\n我们尝试在树中插入另一个条目\n- 根在第 1 层分裂为两个节点\n- 中间值保留在根节点中\n- 其余值在其他两个之间平均分配\n节点"
  },
  "13-15": {
    "en": "B - Tree (4b) :Root node\n15\ninsertion\nsingle root/ leaf node;\np=3, i.e. max 2 data\nentries\nafter adding '8'; \"illegal\"\n8\nintermediate step\nSplitting node\nand passing middle\nvalue up",
    "zh": "B - 树 (4b)：根节点\n15\n插入\n单根/叶节点；\np=3，即最多 2 个数据\n条目\n添加“8”后； “非法”\n8\n中间步骤\n分裂节点\n并经过中间\n增值"
  },
  "13-16": {
    "en": "16\nB - Tree (5) : Non-Root insertion\nWhen non-root node is full and new entry\ninserted\n- Node is split into two nodes at same level\n- Middle entry is moved to parent node along with two\npointers to new split nodes\n- If parent node is full it is also split\nSplitting can thus propagate all the way to root node\ncreating a new level if root is split",
    "zh": "16\nB - 树 (5)：非根插入\n当非根节点已满并有新条目时\n插入\n- 节点被拆分为同一级别的两个节点\n- 中间条目与两个一起移动到父节点\n指向新分割节点的指针\n- 如果父节点已满，它也会被分裂\n因此，分裂可以一直传播到根节点\n如果 root 被分割，则创建一个新级别"
  },
  "13-17": {
    "en": "17\nB -Tree (6) : Deletion\nIf deleting value causes node to be less than half\nfull\n- It is combined with its neighbouring nodes\n- This combination of nodes can also propagate to root\n-Notethatdeletioncanreducenumberoftreelevels!\n- This allows more efficient usage of storage space",
    "zh": "17 号\nB 树 (6)：删除\n如果删除value导致节点小于一半\n满\n- 与其相邻节点结合\n- 这种节点组合也可以传播到根\n- 请注意，删除可以减少树级别的数量！\n- 这可以更有效地利用存储空间"
  },
  "13-18": {
    "en": "18\nB+TREES",
    "zh": "18\nB+树"
  },
  "13-19": {
    "en": "19\nB+-Tree (1)\nA variation of the B - tree data structure\n- In a B - tree every value of search field appears at\nsome level in tree along with a data pointer\n- In a B+ - tree, data pointers are stored only at leaf\nnodes of tree along with a value for search field =>\nstructure of leaf nodes differs from\nstructure of internal nodes",
    "zh": "19\nB+-树 (1)\nB 树数据结构的一种变体\n- 在 B 树中，搜索字段的每个值都出现在\n树中的某个级别以及数据指针\n- 在B+树中，数据指针仅存储在叶子上\n树的节点以及搜索字段的值 =>\n叶节点的结构不同于\n内部节点结构"
  },
  "13-20": {
    "en": "20\nB+-Tree (2)\nLeaf nodes are usually linked together to provide\nordered access on search field to records\nSome search field values from leaf nodes are\nrepeated in internal nodes of B+ - tree to guide\nsearch",
    "zh": "20\nB+-树 (2)\n叶节点通常链接在一起以提供\n搜索字段中对记录的有序访问\n叶节点的一些搜索字段值是\n在B+树的内部节点中重复进行引导\n搜索"
  },
  "13-21": {
    "en": "showing keys\n21\nand child\nThe\neGeneralStructure\npointers\nthis subtree contains\nM\nthis subtree contains\nkeys <= M\nkeys > M\nH\nX\nDH\nM\nPX\nZ\nthis leaf\nthis leaf\nthis leaf\nthisleaf\ncontains\ncontains\ncontains\ncontains\nkeys > H\nkeys > M\nkeys >x\nkeys <=H\nand <= M\nand<=x",
    "zh": "显示按键\n21\n和孩子\n的\n电子通用结构\n指针\n该子树包含\n中号\n该子树包含\n键 <= M\n键 > M\nH\nX\nDH\n中号\nPX\nZ\n这片叶子\n这片叶子\n这片叶子\n这叶\n包含\n包含\n包含\n包含\n键 > H\n键 > M\n键 >x\n键 <=H\n且 <= M\n且<=x"
  },
  "13-22": {
    "en": "No more 'Pr' (data) pointers, pointing into main data file\n22\nB+- Tree\n(3) : Internal Node\nEach internal node has at most p tree pointers\nEach internal node, except root, has at least  p/2 ] tree\npointers. Root node has at least two tree pointers if it is\naninternal node\nAn internal node with q tree pointers, q ≤ p, has q - 1\nsearchfieldvalues\nStructureof aninternalnode\nKj-1\nq≤p and\nP\nK.\nP;\nK\nP\nK,< K2 < . <Kq-1\nEach P;\nX\nX\nX\nis tree pointer\nX≤K,\nK,-1<X≤K,\nKq-1<X",
    "zh": "不再有“Pr”（数据）指针指向主数据文件\n22\nB+-树\n(3)：内部节点\n每个内部节点最多有p个树指针\n除根之外的每个内部节点至少有 p/2 ] 树\n指针。根节点至少有两个树指针，如果是\n内部节点\n具有 q 树指针的内部节点，q ≤ p，有 q - 1\n搜索字段值\n内部节点的结构\nKj-1\nq≤p 且\n磷\nK.\nP;\nK\n磷\nK,< K2 < . <Kq-1\n每个P；\nX\nX\nX\n是树指针\nX≤K,\nK,-1<X≤K,\nKq-1<X"
  },
  "13-23": {
    "en": "No more 'P' pointers, pointing at subtrees (we are a leaf, after all!)\nB+-Tree\ne (4) : Leaf node\nEach leaf node has at least I p/2 Tvalues\nAll leaf nodes are at the same level\nAP\nprevious pointer can also be included\nq≤p and\nK<K2 < ... <Kq-1\nStructureof aleaf node\nK\nK\nKg-\nPrg-1\nnext\nPointer to next\nData Pointer\nleafnodeintree",
    "zh": "不再有指向子树的“P”指针（毕竟我们是一片叶子！）\nB+树\ne (4) ：叶节点\n每个叶节点至少有 I p/2 个 Tvalues\n所有叶子节点都处于同一级别\n美联社\n还可以包含前一个指针\nq≤p 且\nK<K2 < ... <Kq-1\n叶节点的结构\nK\nK\n公斤-\n程序-1\n下一个\n指向下一个的指针\n数据指针\n树中的叶节点"
  },
  "13-24": {
    "en": "24\nB+ - Tree (5)\nSince internal nodes include search values and tree\npointers without any data pointers, more entries can be\npacked into an internal node of a B+ - tree than for a\nsimilar B - tree\n- For same block size, order p will be larger for a B+ - tree\n=fewertreelevels,henceimprovedsearchtime\nOrder p can be different for internal nodes and leaf nodes\nasthetwohavedifferentstructures\nq≤ p and\nK <K2 < ... < Kq- 1\nStructureof a leaf node\nK2\nPr2\nK;\nPr\nK\nPrq-1\nP\nnext\nPointer to next\nData Pointer\nleafnodeintree",
    "zh": "24\nB+ - 树 (5)\n由于内部节点包括搜索值和树\n没有任何数据指针的指针，可以添加更多条目\n与 B+ 树相比，打包到 B+ 树的内部节点中\n类似B树\n- 对于相同的块大小，B+树的阶数p会更大\n=更少的树级别，因此改进了搜索时间\n内部节点和叶节点的 p 阶数可以不同\n由于两者结构不同\nq≤ p 且\nK <K2 < ... < Kq- 1\n叶节点的结构\nK2\nPr2\nK；\n普罗\nK\nPrq-1\n磷\n下一个\n指向下一个的指针\n数据指针\n树中的叶节点"
  },
  "13-25": {
    "en": "25\nB - Trees and B+ - Trees\nCan be used to construct dynamic multilevel\nindexes\nAnalysis and simulation have shown that after\nnumerous random insertions and deletions on B -\ntrees and B+ - trees\n- Nodes are approximately 69% full when number of\nvalues in tree stabilises\nNode splitting and combination occurs rarely =\nInsertion and deletion becomes quite efficient\n-- If number of values grows tree will expand without a\nproblem\nSplitting of nodes may occur so,\nsomeinsertionswilltakemoretime",
    "zh": "25\nB - 树和 B+ - 树\n可用于构造动态多层次\n索引\n分析和仿真表明，经过\nB 上的大量随机插入和删除 -\n树和B+-树\n- 当数量达到时，节点大约已满 69%\n树中的值稳定\n节点分裂和合并很少发生 =\n插入和删除变得相当高效\n-- 如果值的数量增长，树将在没有\n问题\n可能会发生节点分裂，\n有些插入需要更多时间"
  },
  "13-26": {
    "en": "26\nExamples\nElmasri and Navathe, 5th Edition\n- Pseudo code: pp522-524\n- B+ Tree insertion and deletion: pp525, 527",
    "zh": "26\n示例\nElmasri 和 Navathe，第五版\n- 伪代码：pp522-524\n- B+树插入和删除：pp525, 527"
  },
  "13-27": {
    "en": "27\nWorkedExample\nShowing how a B+Tree of order p = 3\ngrows and shrinks.\nThe operations applied are as follows.\nAdd 236, 376, 469, 487, 565, 182\nDelete 182, 565, 487",
    "zh": "27\n工作示例\n展示 p = 3 阶的 B+树\n增长和收缩。\n应用的操作如下。\n添加 236、376、469、487、565、182\n删除182、565、487"
  },
  "13-28": {
    "en": "28\nAdding 376, 236\nStart off with an empty\nroot/ leaf node, with room\nfor two index entries.\nAddthevalue376\n376\n· = pointer to data file block\nAdd the value 236,\n236\n376\nkeeping entries in order",
    "zh": "28\n添加 376, 236\n从一个空的开始\n根/叶节点，有空间\n对于两个索引条目。\n添加值376\n第376章\n· = 指向数据文件块的指针\n添加值 236，\n236\n第376章\n保持条目有序"
  },
  "13-29": {
    "en": "29\nAdding 469\nsplit the\n\"illegal\" root\n236\n*\n376\n￥\n469\n*\nnode, pass\nthe middle\n\"ILLEGAL\"\nvalue up,\n236\n.\n376\n469\nINTERMEDIATE\ncreating a\nSTEP\nnew root\nnode. The\n236\n￥\n376\n*\n469\n￥\ntwo halves\nof the old\nroot node\n376\nbecome two\nleaf nodes.\n236\n376\n469",
    "zh": "29\n添加 469\n拆分\n“非法”根\n236\n*\n第376章\n￥\n第469章\n*\n节点，通过\n中间\n“非法”\n价值提升，\n236\n。\n第376章\n第469章\n中级\n创建一个\n步骤\n新根\n节点。的\n236\n￥\n第376章\n*\n第469章\n￥\n两半\n旧的\n根节点\n第376章\n变成两个\n叶节点。\n236\n第376章\n第469章"
  },
  "13-30": {
    "en": "30\nAdd 487\nNote the multiple\nbefore\nappearance of\nindexing field\n376\nvalue '376'. Why\nis this necessary\nSimple to\n236·376\n469\nin a B+ tree, but\nadd '487' as\nnota B-Tree?\nthere is\nspace in the\nnode where\nafter\n'487'needs\n376\nto go.\n236\n376\n469\n487",
    "zh": "30\n添加487\n注意倍数\n之前\n的外观\n索引字段\n第376章\n值“376”。为什么\n有这个必要吗\n简单到\n236·376\n第469章\n在 B+ 树中，但是\n添加“487”作为\n不是 B 树？\n有\n的空间在\n节点所在\n之后\n“487”需求\n第376章\n去。\n236\n第376章\n第469章\n第487章"
  },
  "13-31": {
    "en": "31\nAdd 565\n\"ILLEGAL\"\nINTERMEDIATE\nbefore\n376\nSTEP\n236·\n376\n469\n487\n469\n487\n565\n469\n￥\n487\n*\n565\n*\nsplitting the node\nafter\n376\n487\n\"487\" goes up into\nthe root node,\nwhere there is room\n236\n376\n·\n469\n487\n565\nfor it.",
    "zh": "31\n添加565\n“非法”\n中级\n之前\n第376章\n步骤\n236·\n第376章\n第469章\n第487章\n第469章\n第487章\n第565章\n第469章\n￥\n第487章\n*\n第565章\n*\n分裂节点\n之后\n第376章\n第487章\n“487”上升为\n根节点，\n有空间的地方\n236\n第376章\n·\n第469章\n第487章\n第565章\n为了它。"
  },
  "13-32": {
    "en": "32\nAdd 182\nILLEGALINTERMEDIATE\n376\n487\nSTEP (1)\n236\n376·\n469\n487\n565\n182\n236\n376·\nillegal node\n182\n*\n236\n￥\n376\n*\nNowwehave to\ninsert 236 into the\nsplit node\nnode above\n182\n*\n236\n*\n376\n*\n(whichhappens to\nbe the root node).",
    "zh": "32\n添加 182\n非法中间人\n第376章\n第487章\n步骤（1）\n236\n376·\n第469章\n第487章\n第565章\n182\n236\n376·\n非法节点\n182\n*\n236\n￥\n第376章\n*\n现在我们必须\n将 236 插入\n分裂节点\n上面的节点\n182\n*\n236\n*\n第376章\n*\n（这恰好是\n为根节点）。"
  },
  "13-33": {
    "en": "33\nAdd 182\n￥\n376\n*\n487\n￥\nroot before\n*\n236\n*\n376\n*\n487\n*\n\"illegal\" root after insertion of '236'\n236,376\n487\n182\n236\n469\n487\n565\nHLLEGALINTERMEDIATE\n376\nSTEP (2)",
    "zh": "33\n添加 182\n￥\n第376章\n*\n第487章\n￥\n之前根\n*\n236\n*\n第376章\n*\n第487章\n*\n插入“236”后出现“非法”根\n236,376\n第487章\n182\n236\n第469章\n第487章\n第565章\n法律中级\n第376章\n步骤（2）"
  },
  "13-34": {
    "en": "Add 182 (cont.)\n34\n236,376\nillegalstateofroot\n487\n*\n236\n*\n376\n*\n487\n*\n182\n236\n469\n·\n487\n565\n376\n*\n376\n376\n236\n487\n￥\n236\n*\n￥\n487\n￥\nsplit the root node;\n182\n236\n469\n487\n565\npass middle value up as new\nroot\n376",
    "zh": "添加 182（续）\n34\n236,376\n非法root状态\n第487章\n*\n236\n*\n第376章\n*\n第487章\n*\n182\n236\n第469章\n·\n第487章\n第565章\n第376章\n*\n第376章\n第376章\n236\n第487章\n￥\n236\n*\n￥\n第487章\n￥\n分裂根节点；\n182\n236\n第469章\n第487章\n第565章\n将中间值作为新值向上传递\n根\n第376章"
  },
  "13-35": {
    "en": "35\nDelete\n182\n376\n236\n487\n182\n236\n469\n487\n565\n376\n376\n236\n487\n236\n469\n487\n565\n376",
    "zh": "35\n删除\n182\n第376章\n236\n第487章\n182\n236\n第469章\n第487章\n第565章\n第376章\n第376章\n236\n第487章\n236\n第469章\n第487章\n第565章\n第376章"
  },
  "13-36": {
    "en": "36\nDelete\n565\n376\n236\n487\n236\n469\n·\n487\n565\n376\n376\n236\n487\nThisraisesanissue\nofunderflowaswenow\nhave anempty node.\n236\n469\n.\n487\n376",
    "zh": "36\n删除\n第565章\n第376章\n236\n第487章\n236\n第469章\n·\n第487章\n第565章\n第376章\n第376章\n236\n第487章\n这引发了一个问题\n现在的下溢\n有空节点。\n236\n第469章\n。\n第487章\n第376章"
  },
  "13-37": {
    "en": "37\nUnderflow\n487\n469\n487\n469\n469\n487",
    "zh": "37\n下溢\n第487章\n第469章\n第487章\n第469章\n第469章\n第487章"
  },
  "13-38": {
    "en": "38\nDelete487\n376\n236\n469\n236·\n469\n487\n376\n376\n236\n469\n236\n469\n376\n·",
    "zh": "38\n删除487\n第376章\n236\n第469章\n236·\n第469章\n第487章\n第376章\n第376章\n236\n第469章\n236\n第469章\n第376章\n·"
  },
  "13-39": {
    "en": "39\nDelete487\n376\n236\n469\n376\n236\n469\n·\n376\n236\n469\n236\n376\n469\n·",
    "zh": "39\n删除487\n第376章\n236\n第469章\n第376章\n236\n第469章\n·\n第376章\n236\n第469章\n236\n第376章\n第469章\n·"
  },
  "13-40": {
    "en": "40\nPrune\nTree\n376\n236\n469\n236\n376\n469\n236\n236\n376\n469",
    "zh": "40\n西梅\n树\n第376章\n236\n第469章\n236\n第376章\n第469章\n236\n236\n第376章\n第469章"
  },
  "13-41": {
    "en": "41\nTHEEND",
    "zh": "41\n最后"
  },
  "14-1": {
    "en": "Unit 14: Physical Access: Hashing",
    "zh": "第 14 单元：物理访问：哈希"
  },
  "14-2": {
    "en": "2\nContents\nHash Files\nInternal Hashing\nExternal Hashing\n- Static Hashing\nDynamic Hashing\n- Extendible Hashing\nExtendible Hashing in Action!\n(Marking Session Slots)",
    "zh": "2\n内容\n哈希文件\n内部散列\n外部散列\n- 静态哈希\n动态哈希\n- 可扩展的散列\n可扩展散列在行动！\n（标记会话时段）"
  },
  "14-3": {
    "en": "(cc) Creative Commons CommonDeed\n3\nHashFiles\nPhotobyPieterPieterse\nA hash function h is applied to a particular field\ncalledthehashfieldtoobtainaddressofdisk\nblock containing record\n- If hash field is also a key field\n...it is referred to as the hash key\n(+ve): For most records\na single-block access is needed to retrieve\nrecord\n- Search for record within block\ncan be carried out in main memory buffer\n(+ve): Very fast access under certain search\nconditions",
    "zh": "(cc) 知识共享共同契约\n3\n哈希文件\n摄影：PieterPieterse\n哈希函数 h 应用于特定字段\n调用哈希字段来获取磁盘地址\n包含记录的块\n- 如果哈希字段也是关键字段\n...它被称为哈希键\n(+ve)：对于大多数记录\n需要单块访问来检索\n记录\n- 搜索块内的记录\n可以在主存缓冲区中进行\n(+ve)：在某些搜索下非常快速的访问\n条件"
  },
  "14-4": {
    "en": "4\nINTERNALHASHING",
    "zh": "4\n内部散列"
  },
  "14-5": {
    "en": "5\nInternal Hashing\nUsed as an internal search structure within a program\nwhenever a group of records is accessed exclusively by\nusing value of one field\nImplemented as a hash table using an array of records\nname\nNI Num\ndateOfBirth\nsalary\nWe have M slots\n0123\nwhoseaddresses\ncorrespond to array\nindices\nHashing function\ntransforms\nM-2\nM-1\nhashfieldvalueinto\noneofindexvalues",
    "zh": "5\n内部散列\n用作程序内的内部搜索结构\n每当一组记录被独占访问时\n使用一个字段的值\n使用记录数组作为哈希表实现\n姓名\nNI编号\n出生日期\n工资\n我们有M个槽位\n0123\n谁的地址\n对应数组\n指数\n哈希函数\n转变\nM-2\nM-1\n哈希字段值写入\n索引值之一"
  },
  "14-6": {
    "en": "6\nInternalHashing\nOne common hash function is: h(K) = K mod M\n- Returns remainder of integer hash field value K\nafter division by M\n- Remember, M is number of slots in table, so...\nOperation ensures h(K) returns value\nin range 0 to M-1\nThis value, h(K), is used as the address for the record\nNon-integer hash field can be transformed to integers\nbefore application of hash function\n·For example, character strings can be hashed\nusing AsCll codes associated with characters",
    "zh": "6\n内部散列\n一种常见的哈希函数是：h(K) = K mod M\n- 返回整数哈希字段值 K 的余数\n除以M后\n- 请记住，M 是表中的槽数，所以...\n操作确保 h(K) 返回值\n范围 0 到 M-1\n该值 h(K) 用作记录的地址\n非整数哈希字段可以转换为整数\n应用哈希函数之前\n·例如可以对字符串进行哈希处理\n使用与字符关联的 AsCll 代码"
  },
  "14-7": {
    "en": "InternalHashing\nOther hashing functions\n- Folding: Apply...\n· Arithmetic function such as addition, or\n· Logical function such as exclusive OR\n...to different portions of hash field values\nto calculate hash address\n- Or simply pick some digits of hash field value,\nfor example, 3rd, 5th and 7th to form hash address",
    "zh": "内部散列\n其他散列函数\n- 折叠：应用...\n· 算术函数，例如加法或\n· 异或等逻辑函数\n...哈希字段值的不同部分\n计算哈希地址\n- 或者简单地选择哈希字段值的一些数字，\n例如，第3、第5、第7组成哈希地址"
  },
  "14-8": {
    "en": "8\nInternal Hashing\n0123\nh(K)\nM-2\nM-1\nCollision\nHash field space\nAddress space",
    "zh": "8\n内部散列\n0123\n小时（K）\nM-2\nM-1\n碰撞\n哈希字段空间\n地址空间"
  },
  "14-9": {
    "en": "9\nInternal Hashing\nCollision resolution\n- Open addressing\n· Proceed from occupied position specified by hash,\ncheck subsequent positions in order\n...until an unused position is found\n- Multiple hashing\n· Apply a second hash function if first results in a collision\n· If another collision results use open addressing or,\napply a third hash function\n...and then use open addressing if necessary",
    "zh": "9\n内部散列\n碰撞解决\n- 开放寻址\n· 从哈希指定的占用位置开始，\n按顺序检查后续位置\n...直到找到未使用的位置\n- 多重哈希\n· 如果第一个哈希函数导致冲突，则应用第二个哈希函数\n· 如果另一个冲突结果使用开放寻址，或者，\n应用第三个哈希函数\n...然后根据需要使用开放寻址"
  },
  "14-10": {
    "en": "10\nInternal Hashing\nCollision resolution (contd.)\nOverflow\n- Chaining\nDataFields\nPointer\n01234\nM\nM+2\nAddress\nSpace\nM-\n2\nM+1\nM-\nM\nM+5\nM + 1\nM+2\nM +4\nOverflow\nSpace\nM+N-2\nM+N-",
    "zh": "10\n内部散列\n碰撞解决（续）\n溢出\n- 链接\n数据字段\n指针\n01234\n中号\nM+2\n地址\n空间\nM-\n2\nM+1\nM-\n中号\nM+5\n中号+1\nM+2\n中号+4\n溢出\n空间\nM+N-2\nM+N-"
  },
  "14-11": {
    "en": "11\n· So much for main memory hashing.\nCan we apply something as simple and\nelegant to the backing store as well?",
    "zh": "11\n· 主存散列就这么多了。\n我们可以应用一些简单而有效的东西吗？\n后备存储也很优雅？"
  },
  "14-12": {
    "en": "12\nEXTERNALHASHING",
    "zh": "12\n外部哈希"
  },
  "14-13": {
    "en": "13\nExternalHashing\nThis is hashing for disk files\nTarget address space is made of buckets\n-Abucketiseitheronediskblockoraclusterof\ncontiguous disk blocks\n- Each bucket holds multiple records\nHashing function maps a key into a relative bucket\nnumber\n- It does not assign an absolute block address to\nbucket\n- A bucket table maintained in file header converts\nbucket number into a corresponding disk block\naddress",
    "zh": "13\n外部散列\n这是磁盘文件的哈希值\n目标地址空间由桶组成\n-Abucketiseonediskblockoraclusterof\n连续的磁盘块\n- 每个桶保存多条记录\n哈希函数将键映射到相关存储桶中\n数量\n- 它不分配绝对块地址\n桶\n- 文件头中维护的存储桶表转换\nBucket号放入对应的磁盘块中\n地址"
  },
  "14-14": {
    "en": "14\nExternalHashing\nBucket Table\nbucket\nblock\nnumber\naddress on\ndisk\n0\nM-2\nM-1\nbuckettable\nin fileheader storespointer\nto block containing related\nrecords",
    "zh": "14\n外部散列\n斗台\n桶\n块\n数量\n地址于\n磁盘\n0\nM-2\nM-1\n桶表\n在文件头中存储指针\n阻止包含相关的\n记录"
  },
  "14-15": {
    "en": "15\nExternalHashing\nCollisions\n- Less severe due to buckets\n· As many records as will fit, many can hash to same\nbucket\n- We have to entertain possibility that :\nbuckets will fill to capacity and new records might\nbe hashed to buckets that are already full\nCollision resolution\n- We can use a variation of chaining",
    "zh": "15\n外部散列\n碰撞\n- 由于水桶而不太严重\n· 尽可能多的记录可以容纳，许多记录可以散列到相同的\n桶\n- 我们必须考虑以下可能性：\n存储桶将填满，新记录可能会出现\n被散列到已经满的桶中\n碰撞解决\n- 我们可以使用链接的变体"
  },
  "14-16": {
    "en": "16\nExternalHashing\nMainbuckets\n\"bucket table\"not shown\nbucket 0\n340\nOverflowbuckets\n460\n981\nrecord ptr\nrecordptr\nrecordptr\n182\nrecordptr\nbucket 1\n321\n761\n91\nrecordptr\n652\nrecordptr\nbucket 2\n22\nrecordptr\nrecordptr\n522\nrecordptr\nMaintainlinkedlistofoverflowrecords\nforeachfullbucket\nbucket\n399\nRecordptrincludesbothblockaddress\nM -1\n89\nandrelativerecordpositionwithinblock\nrecordptr\nRepresents NULL",
    "zh": "16\n外部散列\n主桶\n“桶表”未显示\n桶 0\n340\n溢流桶\n第460章\n981\n记录指针\n记录指针\n记录指针\n182\n记录指针\n桶1\n321\n第761章\n91\n记录指针\n第652章\n记录指针\n桶2\n22\n记录指针\n记录指针\n第522章\n记录指针\n维护溢出记录链表\nforeachfullbucket\n桶\n第399章\nRecordptr包含两个块地址\n米-1\n89\n和块内的相对记录位置\n记录指针\n代表NULL"
  },
  "14-17": {
    "en": "17\nExternalHashing\n· Record deletion\n- Remove record from its bucket\n- If bucket has an overflow chain, we can move\none of overflow records into main bucket\n- If record to be deleted is already in overflow,\nsimply remove it from linked list\nRequires keeping track of empty overflow\nlocations",
    "zh": "17 号\n外部散列\n· 记录删除\n- 从存储桶中删除记录\n- 如果桶有溢出链，我们可以移动\n溢出记录之一进入主存储桶\n- 如果要删除的记录已经溢出，\n只需将其从链接列表中删除即可\n需要跟踪空溢出\n地点"
  },
  "14-18": {
    "en": "18\nExternalHashing\n(-ve): Searching for record using non-hash field\nis as expensive as for an unordered file\n(-ve): Modifying hash field\nrequires moving record to different\nbucket\n- This requires deletion of old record\nand insertion of modified record",
    "zh": "18\n外部散列\n(-ve)：使用非哈希字段搜索记录\n与无序文件一样昂贵\n(-ve)：修改哈希字段\n需要将记录移动到不同的\n桶\n- 这需要删除旧记录\n并插入修改记录"
  },
  "14-19": {
    "en": "19\nStaticHashing\nExternal hashing scheme described so far\nis static\nA fixed number of buckets M is allocated\n-Let :\nM = number of buckets for address space;\nm = maximum number of records\nthat can fit in one bucket\nMaximum number of records that fit in\nallocated space = m * M",
    "zh": "19\n静态哈希\n到目前为止描述的外部哈希方案\n是静态的\n分配固定数量的桶M\n-让：\nM = 地址空间的桶数；\nm = 最大记录数\n可以装进一个桶里\n适合的最大记录数\n分配空间 = m * M"
  },
  "14-20": {
    "en": "20\nStaticHashing\nIf number of records is :\n- Substantially less than m * M, we are left with\na lot of unused space\n- Substantially larger than m * M, there will be a\nlarge number of collisions\n=> long linked lists for overflow",
    "zh": "20\n静态哈希\n如果记录数为：\n- 远小于 m * M，我们剩下\n大量未使用的空间\n- 远大于m * M，将会有\n大量碰撞\n=> 长链表溢出"
  },
  "14-21": {
    "en": "21\nStaticHashing\nUsing M in hash scheme ties us to\nfixed and static size of M buckets\n- Does not cope well with dynamic files\n· We may need to change M\n- A new hashing function\n→ Record redistribution\nExpensive",
    "zh": "21\n静态哈希\n在哈希方案中使用 M 将我们联系到\nM桶的固定和静态大小\n- 不能很好地处理动态文件\n· 我们可能需要改变M\n- 一个新的哈希函数\n→ 记录重新分配\n贵"
  },
  "14-22": {
    "en": "22\nSo, yes, we can use hashing on the\nbacking store.\nBut it is so static ..\nWhat if we can't predict how much data\nwe'll be storing?\nA data structure on the backing store that\ngrows and shrinks as required ... a\ndynamic hashing scheme ... can it be\npossible?",
    "zh": "22\n所以，是的，我们可以使用散列\n后备商店。\n但它是如此静态..\n如果我们无法预测有多少数据怎么办\n我们将存储？\n后备存储上的数据结构\n根据需要增长和收缩...\n动态哈希方案...可以吗\n可能吗？"
  },
  "14-23": {
    "en": "23\nDYNAMICHASHING:EXTENDIBLE\nHASHING",
    "zh": "23\n动态哈希：可扩展\n哈希"
  },
  "14-24": {
    "en": "24\nDynamicHashing\nEasier to expand or shrink file dynamically\n(as compared to static hashing)\n· Takes advantage of the fact:\nResult of applying a hash function\nis a non-negative integer\n· It can be represented as a binary number",
    "zh": "24\n动态哈希\n更容易动态扩展或收缩文件\n（与静态哈希相比）\n· 利用以下事实：\n应用哈希函数的结果\n是一个非负整数\n· 可以用二进制数表示"
  },
  "14-25": {
    "en": "25\nDynamicHashing\nAccess structure built on\nbinary representation of hashing function result\n- This is a string of bits\n- Called the hash value of a record\nRecords distributed to buckets\nbased on leading bits in their hash values\nOne form of dynamic hashing is extendible\nhashing",
    "zh": "25\n动态哈希\n访问结构建立在\n哈希函数结果的二进制表示\n- 这是一串位\n- 称为一条记录的哈希值\n记录分布到桶中\n基于哈希值中的前导位\n动态哈希的一种形式是可扩展的\n散列"
  },
  "14-26": {
    "en": "26\nExtendible Hashing\nLocal depth d'=...\nd'=3\nHashvalues\nstarting with\nBuckets\n000\nDirectory\nd'=3\nHashvalues\n000\nstartingwith\n001\n001\nd'=2\n010\nHashvalues\nstarting with\n011\n01\n100\nd'=2\nHash values\n101\nstarting with\n110\n10\n111\nd'=3\nHash values\nGlobal depth\nstarting with\nd=3\n110\nd'=3\nHashvalues\nstartingwith\n111",
    "zh": "26\n可扩展散列\n局部深度 d'=...\nd'=3\n哈希值\n开始于\n水桶\n000\n目录\nd'=3\n哈希值\n000\n开始于\n001\n001\nd'=2\n010\n哈希值\n开始于\n011\n01\n100\nd'=2\n哈希值\n101\n开始于\n110\n10\n111\nd'=3\n哈希值\n全球深度\n开始于\nd=3\n110\nd'=3\n哈希值\n开始于\n111"
  },
  "14-27": {
    "en": "4_\n27\n4Z:\n40:\n36=\nExtendibleHashing\n3B二\nDirectory\n- An array of 2d bucket addresses\n- d is global depth\nInteger value corresponding to higher order d bits\nof hash value used as index into array to\ndetermine directory entry\nAddress in entry determines bucket in which\ncorresponding records are stored",
    "zh": "4_\n27\n4Z：\n40：\n36=\n可扩展散列\n3B二\n目录\n- 二维桶地址数组\n-d 是全局深度\n高位d位对应的整数值\n哈希值用作数组的索引\n确定目录项\n条目中的地址决定了其中的桶\n存储相应的记录"
  },
  "14-28": {
    "en": "28\nExtendibleHashing\nDoes not have to be a distinct bucket\nfor each of the 2d directory entries\n- Several directory entries with same first d' bits\nmay contain same bucket address\nRecords that hash to these locations fit in a\nsingle bucket",
    "zh": "28\n可扩展散列\n不必是一个独特的存储桶\n对于每个 2d 目录条目\n- 多个目录条目具有相同的前 d' 位\n可能包含相同的存储桶地址\n散列到这些位置的记录适合\n单斗"
  },
  "14-29": {
    "en": "29\nExtendibleHashing\nd' is the local depth\n-Storedwitheachbucket\n- Number of bits on which bucket contents are based\nExpansion and shrinking\n- Value of d can be increased or decreased by one at a\ntime\n- In former case, number of entries in directory array is\ndoubled, while in the latter, it is halved\n- Doubling is needed if bucket with d' = d overflows\n- Halving is needed if (possibly after some deletions)\nd > d'for all buckets",
    "zh": "29\n可扩展散列\nd' 是局部深度\n-每个桶存储\n- 桶内容所基于的位数\n膨胀和收缩\n- d 的值可以在 a 时增加或减少 1\n时间\n- 在前一种情况下，目录数组中的条目数为\n翻倍，而后者则减半\n- 如果 d' = d 的桶溢出，则需要加倍\n- 如果（可能在一些删除之后）需要减半\nd > d' 对于所有桶"
  },
  "14-30": {
    "en": "30\nExtendibleHashing\n·Exercises\n- What will happen if bucket 3 (from top) in our\nfigure with d' = 2 overflows?\n- What will happen if last bucket (from top) in\nour figure with d' = 3 overflows?",
    "zh": "30\n可扩展散列\n·练习\n- 如果桶 3（从上往下）在我们的\nd' = 2 的数字溢出？\n- 如果最后一个桶（从顶部）进入，会发生什么\n我们的数字 d' = 3 溢出？"
  },
  "14-31": {
    "en": "31\nExtendible Hashing\n(+ve): Performance does not degrade as file\ngrows\n- In static hashing,\ncollisions increase and overflow chains become\nlarge\n(+ve): No space is allocated for future growth\n- Additional buckets can be allocated dynamically\n(+ve): Space overhead for the directory is\nnegligible\n- Maximum directory size is 2k\nwherekisnumberofbitsinhashvalue",
    "zh": "31\n可扩展散列\n(+ve)：性能不会像文件一样降低\n成长\n- 在静态哈希中，\n碰撞增加，溢出链变得\n大\n(+ve)：没有为未来的增长分配空间\n- 可以动态分配额外的桶\n(+ve)：目录的空间开销是\n可以忽略不计\n- 最大目录大小为 2k\n其中 k 是哈希值中的位数"
  },
  "14-32": {
    "en": "32\nExtendibleHashing\n(+ve): Splitting causes minor reorganisation\nin most cases\nOnly records in one bucket are redistributed to\ntwonewbuckets\n(-ve): Reorganisation is expensive when\ndirectory has to be doubled or halved\n(-ve): Two block accesses required\n- Directory must be searched before accessing the\nbuckets\nOverall performance penalty is minor\n- Desirable choice for dynamic files",
    "zh": "32\n可扩展散列\n(+ve)：分裂导致小规模重组\n大多数情况下\n仅将一个存储桶中的记录重新分配到\n两个新桶\n(-ve)：当以下情况时，重组成本高昂：\n目录必须加倍或减半\n(-ve)：需要两次块访问\n- 访问之前必须先搜索目录\n水桶\n整体性能损失较小\n- 动态文件的理想选择"
  },
  "14-33": {
    "en": "AcloserlookatExtendibleHashing\n33\npseudo-\naddresses\npseudo-\nheader\n0\n1\nwhen d =\naddress in\nd=1\nrange\nPointers to\nData pages\n1\n0..1\nStructure of directory when d = 1\n2\n0..3\norwhen d= 2.\nH(K) -> absolute binary value (the\n3\n0..7\npseudo-key)\npseudo-address = first d bits of\nH(K)\npseudo-\naddresses\nheader\n00 (0)\n01 (1)\n10 (2)\n11 (3)\nd=2\nPointers to\nData pages",
    "zh": "仔细观察可扩展散列\n33\n伪\n地址\n伪\n标头\n0\n1\n当 d =\n地址在\nd=1\n范围\n指向的指针\n数据页\n1\n0..1\nd = 1 时的目录结构\n2\n0..3\n或者当 d=2 时。\nH(K) -> 绝对二进制值（\n3\n0..7\n伪密钥）\n伪地址 = 前 d 位\nH(K)\n伪\n地址\n标头\n00 (0)\n01 (1)\n10 (2)\n11（3）\nd=2\n指向的指针\n数据页"
  },
  "14-34": {
    "en": "Extendible Hashing\n34\nEachdatapagehas a local depth ld\npseudo-addresses\nThe Id with d identified contents of the\ndata page\npage\nIf Id = d the page contains all entries\nis full\nbeginning with first d bits of the pseudo\nkey\nld= 0\nif Id < d the page contains all entries\nbeginning with first Id bits of the\nPage entries contain all\npseudokey\nrecords beginning 0, 1\npseudo-addresses\n0\nld = 1\nld = 1\nwhen (data page is full) and\n(ld<d)\nPage entries\nPage entries\ncontain all records\ncontainallrecords\npage can be split\nbeginning 0\nbeginning 1",
    "zh": "可扩展散列\n34\n每个数据页都有一个局部深度ld\n伪地址\nId 与 d 标识的内容\n数据页\n页面\n如果 Id = d，则页面包含所有条目\n已满\n从伪的前 d 位开始\n钥匙\nLD=0\n如果 Id < d 则页面包含所有条目\n从第一个 Id 位开始\n页面条目包含所有\n伪密钥\n从 0, 1 开始的记录\n伪地址\n0\nLD = 1\nLD = 1\n当（数据页已满）和\n(ld<d)\n页面条目\n页面条目\n包含所有记录\n包含所有记录\n页面可以拆分\n开始 0\n开始 1"
  },
  "14-35": {
    "en": "ExtendibleHashing\n35\nThe bucket containing all records that\nwhen (data page\nstartwith'1'isnowfull.\nwithrecords\ncommencing '1'\npseudo-addresses\n= full)\nand (ld = d) then :\npage cannot be\nsplit; the\ndirectory is\nld = 1\nld =1\ndoubled and\nPage entries\nPage entries\nd := d +1;\ncontain all records\ncontainallrecords\nbeginning 0\nbeginning 1\nadd record with\npseudo key.\nbeginning\nBeforewecanaddanewrecordthatstarts\nwith ‘1', we must \"double the directory\".",
    "zh": "可扩展散列\n35\n包含所有记录的存储桶\n当（数据页\n从“1”开始现在已满。\n有记录\n从“1”开始\n伪地址\n=满）\n和 (ld = d) 那么：\n页面不能是\n分裂；的\n目录是\nLD = 1\nld=1\n加倍并且\n页面条目\n页面条目\nd := d +1;\n包含所有记录\n包含所有记录\n开始 0\n开始 1\n添加记录\n伪密钥。\n开始\n在我们添加开始的新记录之前\n对于“1”，我们必须“将目录加倍”。"
  },
  "14-36": {
    "en": "ExtendibleHashina\npseudo-addresses\nThe directory\n2\n00\n01\n10\n11\nis now\ndoubled.\nThe bucket\ncontaining\nld = 1\nld = 1\nrecords that\nPage entries\nPage entries\nstart ‘1' is still\ncontaining all\ncontaining all\nfull, but (ld is\nrecords\nrecords\nbeginning 1\nnow < d) so\nbeginning 0\n(data page full)\nwe can split\nthe page.",
    "zh": "可扩展Hashina\n伪地址\n目录\n2\n00\n01\n10\n11\n现在是\n增加了一倍。\n水桶\n含有\nLD = 1\nLD = 1\n记录了\n页面条目\n页面条目\n起始'1'仍然是\n包含所有\n包含所有\n满了，但是（ld是\n记录\n记录\n开始 1\n现在 < d) 所以\n开始 0\n（数据页已满）\n我们可以分开\n页面。"
  },
  "14-37": {
    "en": "ExtendibleHashing\n37\npage isnowsplit;\nadd record with pseudo key beginning '1X' (now we must consider\nthe first TWO bits to decide which bucket the record belongs to)\n2\n00\n01\n10\n11\nld = 1\nld = 2\nld = 2\nPage entries\nPage entries\nPage entries\ncontains all\ncontains all\ncontainsall\nrecords\nrecords\nrecords\nbeginning 00, 01\nbeginning10\nbeginning 11",
    "zh": "可扩展散列\n37\n页面现在已拆分；\n添加伪键以“1X”开头的记录（现在我们必须考虑\n前两位决定记录属于哪个桶）\n2\n00\n01\n10\n11\nLD = 1\nLD = 2\nLD = 2\n页面条目\n页面条目\n页面条目\n包含所有\n包含所有\n包含全部\n记录\n记录\n记录\n开始于 00, 01\n开始10\n开始 11"
  },
  "14-38": {
    "en": "ExtendibleHashing\n38\n000\n001\n010\n011\n100\n101\n110\n111\n3\nPO\nld =2\nld =3\nld =3\nld = 1\nP3\nP1\nP2\nSo, for example, after a\nPage\nh(~)\nnumber ofoperations,\nPO\nXXXXXXXXXXXXXX00\nwemayhavethe\nstructure shown.\nP1\n010XXXXXXXXXXXXX\nAssuming a 16 bit\nP2\n011XXXXXXX\nXXXX\npseudo key, where\ndenotes the key, the\nP3\n1XXX\nXX\npages contain :",
    "zh": "可扩展散列\n38\n000\n001\n010\n011\n100\n101\n110\n111\n3\n采购订单\nld=2\nLD=3\nLD=3\nLD = 1\nP3\nP1\nP2\n因此，例如，经过\n页面\n哈(~)\n操作次数，\n采购订单\nXXXXXXXXXXXXXXX00\n我们可能有\n结构如图所示。\nP1\n010XXXXXXXXXXXXX\n假设是16位\nP2\n011XXXXXXX\nXXXX\n伪密钥，其中\n表示密钥，\nP3\n1XXX\nXX\n页面包含："
  },
  "14-39": {
    "en": "39\nEXTENDIBLEHASHINGINACTION",
    "zh": "39\n可扩展散列不作为"
  },
  "14-40": {
    "en": "40\nAnexampleofExtendableHashing inAction\nConsider the data shown.\nDecimal\nBinary\nAs our hash function,\n1074\n0010000110010\nwe take the13 LSB\nbinary representation.\n7115\n1101111001011\nEach data page can hold\n1620\n0011001010100\ntwo of the PARTS\n2428\n0100101111100\nrecords.\nEmpty extendable\nhash file\nd=\n0\nld\nnull\n0\nnull\n1",
    "zh": "40\n可扩展散列的实际应用示例\n考虑显示的数据。\n十进制\n二进制\n作为我们的哈希函数，\n1074\n0010000110010\n我们取 13 LSB\n二进制表示。\n7115\n1101111001011\n每个数据页可以容纳\n1620\n0011001010100\n其中两个部分\n2428\n0100101111100\n记录。\n空可伸缩\n哈希文件\nd=\n0\nLD\n空\n0\n空\n1"
  },
  "14-41": {
    "en": "41\nAdding 1074, 7115\n7115 (110 ...)\n1074 (001...)\nAdd 7115\nAdd 1074\nd=1\n0\n1\nd=1\n0\n1\n1074 (001...)\nId\n1074 (001...)\nId\n7115 (110..)\n0\n0\nnull\n3\n2\nNext to be added : 1620 (001 ...)",
    "zh": "41\n添加 1074、7115\n7115（110...）\n1074（001...）\n添加7115\n添加1074\nd=1\n0\n1\nd=1\n0\n1\n1074（001...）\n身份证号\n1074（001...）\n身份证号\n7115（110..）\n0\n0\n空\n3\n2\n接下来要添加：1620（001 ...）"
  },
  "14-42": {
    "en": "Adding 1620 (001 ...)\n42\nTrying to add 1620; but\ndata page is full. As the\nId is less than d, we can\nd=1\n0\nsplit the page. In\nessence we have :\nId\nnull\nld\nnull\nnull\n1\nnull\n1\nld\n1074 (001...)\n0\n7115 (110.)\n4",
    "zh": "添加 1620（001 ...）\n42\n尝试添加1620；但是\n数据页已满。作为\nid小于d，我们可以\nd=1\n0\n拆分页面。在\n我们有本质：\n身份证号\n空\nLD\n空\n空\n1\n空\n1\nLD\n1074（001...）\n0\n7115（110。）\n4"
  },
  "14-43": {
    "en": "Splitting a page\n43\nExamine the two records on\nd = 1\n0\n1\n1\nthe old page and decide which\nof the new pages they belong to\nId\nnull\nId\nnull\nnull\nnull\n1\nld\n1074 (001..)\n0\n7115 (110..)\n5",
    "zh": "拆分页面\n43\n检查两条记录\nd = 1\n0\n1\n1\n旧页面并决定哪个\n他们所属的新页面\n身份证号\n空\n身份证号\n空\n空\n空\n1\nLD\n1074（001..）\n0\n7115（110..）\n5"
  },
  "14-44": {
    "en": "Split completed\n44\nAfter all that, we can\nd=1\n0\ntry to add 1620 again\nId\n1074 (001..)\nId\n7115 (110..)\nnull\nnull\n1\n6\nStill trying to add 1620 (001 ...)",
    "zh": "分割完成\n44\n毕竟，我们可以\nd=1\n0\n尝试再次添加1620\n身份证号\n1074（001..）\n身份证号\n7115（110..）\n空\n空\n1\n6\n仍在尝试添加 1620 (001 ...)"
  },
  "14-45": {
    "en": "1620 (001 ...) added\n45\nAdd 1620\nd=1\n0\nId\n1074 (001...)\nld\n7115 (110..)\n1620 (001 ..)\n1\nnull\n1\n7",
    "zh": "1620（001 ...）添加\n45\n添加1620\nd=1\n0\n身份证号\n1074（001...）\nLD\n7115（110..）\n1620（001..）\n1\n空\n1\n7"
  },
  "14-46": {
    "en": "Adding 2428 (010 ...)\n46\nTrying to add 2428;\nbelongs on page\npointed to by 'O', but\nd=2\n00\n01\n10\n11\npage is full. As Id = d,\nwe can't yet split the\npage. We must first\ndouble the directory.\nld\n1074 (001...)\nId\n7115 (110..)\nPage pointed to\nby'00' and '01'\n1620 (001 ...)\nnull\n(d = 2);\nld = 1 so '0'\n8",
    "zh": "添加 2428 (010 ...)\n46\n尝试添加2428；\n属于页面\n'O' 指向，但是\nd=2\n00\n01\n10\n11\n页面已满。由于 Id = d，\n我们还不能分割\n页。我们必须首先\n将目录加倍。\nLD\n1074（001...）\n身份证号\n7115（110..）\n页面指向\n按“00”和“01”\n1620（001...）\n空\n(d = 2);\nld = 1 所以'0'\n8"
  },
  "14-47": {
    "en": "47\nSplitting the page\nNow we can\nsplit the page\nd=2\n00\n01\n10\n11\nId\nnull\nld\nnull\nld\n7115 (110..)\n2\nnull\n2\nnull\nnull\nld\n1074 (001...)\n1620 (001 ...)\n1\n9",
    "zh": "47\n拆分页面\n现在我们可以\n拆分页面\nd=2\n00\n01\n10\n11\n身份证号\n空\nLD\n空\nLD\n7115（110..）\n2\n空\n2\n空\n空\nLD\n1074（001...）\n1620（001...）\n1\n9"
  },
  "14-48": {
    "en": "Splitting the page\n48\nd=2\n00\n01\n10\n11\nld\nnull\nld\nnull\nId\n7115 (110..)\nnull\n2\nnull\nnull\n2\nExamine thetworecordson theold\nld\n1074 (001..)\npage and decide which of the new\n1\n1620 (001 ..)\npages they belong to\n10",
    "zh": "拆分页面\n48\nd=2\n00\n01\n10\n11\nLD\n空\nLD\n空\n身份证号\n7115（110..）\n空\n2\n空\n空\n2\n检查旧记录\nLD\n1074（001..）\n页面并决定哪个是新的\n1\n1620（001..）\n他们所属的页面\n10"
  },
  "14-49": {
    "en": "Adding 2428 (010 ...)\n49\nReady to try\nagain to add\n2428\nd=2\n00\n01\n10\n11\n1074 (001..)\nnull\nId\n7115 (110.)\nId\nld\nnull\nnull\n2\n1620 (001 .)\n2\n11",
    "zh": "添加 2428 (010 ...)\n49\n准备尝试一下\n再次添加\n2428\nd=2\n00\n01\n10\n11\n1074（001..）\n空\n身份证号\n7115（110。）\n身份证号\nLD\n空\n空\n2\n1620（001。）\n2\n11"
  },
  "14-50": {
    "en": "50\n2428(010 ...) added\nAdded2428\nd=2\n00\n01\n10\n11\n1074 (001...)\nId\n7115 (110..)\nld\nId\n2428 (010..)\nnull\nnull\n2\n1620 (001...)\n2\n12",
    "zh": "50\n2428（010 ...）添加\n已添加2428\nd=2\n00\n01\n10\n11\n1074（001...）\n身份证号\n7115（110..）\nLD\n身份证号\n2428（010..）\n空\n空\n2\n1620（001...）\n2\n12"
  },
  "14-51": {
    "en": "51\nTHEEND",
    "zh": "51\n最后"
  },
  "15-1": {
    "en": "Unit 15 : Concurrency and\nTransaction Processing",
    "zh": "第 15 单元：并发和\n交易处理"
  },
  "15-2": {
    "en": "2\nMultiuserSystems\n·Most database systems are multiuser\n- Several users accessing the stored data\nconcurrently\nExamples:\n- An airline reservation system\nUsed by hundreds of travel agents and reservation\nclerks concurrently\n- This would be a better example if you actually booked a\nseat when you bought a ticket, and the airlines weren't\ntrying to overbook the flight.\n-Banking systems\n- Stock exchanges\n- Supermarkets, etc.",
    "zh": "2\n多用户系统\n·大多数数据库系统都是多用户的\n- 多个用户访问存储的数据\n同时\n示例：\n- 机票预订系统\n数百家旅行社和预订机构使用\n兼任文员\n- 如果您确实预订了，这将是一个更好的例子\n买票时有座位，而航空公司没有\n试图超额预订航班。\n-银行系统\n- 证券交易所\n- 超市等"
  },
  "15-3": {
    "en": "3\nTransactions\nA transaction is a logical unit of database\nprocessing that includes one or more\ndatabase access operations\n- The operations may involve insertion,\ndeletion, modification or retrieval.\n· May be embedded within an application program\nSpecified interactively using a high level language\nsuchasSQL\nA transaction is an atomic unit of work\n- It is either completed in its entirety or not at all",
    "zh": "3\n交易\n事务是数据库的逻辑单元\n处理包括一项或多项\n数据库访问操作\n- 操作可能涉及插入、\n删除、修改或检索。\n· 可嵌入应用程序中\n使用高级语言交互指定\n比如SQL\n事务是工作的原子单元\n- 要么全部完成，要么根本没有完成"
  },
  "15-4": {
    "en": "4\nTransaction Operations\nBEGINTRANSACTION\nMarks the beginning of a transaction\nREADorWRITE\nReadorwriteoperationsexecutedonthe\ndatabase items as part of a transaction\nENDTRANSACTION\nMarks the end of a transaction. At this point it\nmaybenecessarytocheckwhetherthe\ntransaction has to be completed in its entirety\nor not.\nCOMMITTRANSACTION\nSignals successful completion of a transaction\nso that all changescanbesafelycommitted to\nthe database\nROLLBACKorABORT\nSignals unsuccessful end of a transaction so\nthat all changes that may have been applied\ntothedatabaseareundone",
    "zh": "4\n交易操作\n开始交易\n标记事务的开始\n读或写\n在上执行的读或写操作\n作为事务一部分的数据库项\n结束交易\n标记事务的结束。此时它\n也许有必要检查是否\n交易必须全部完成\n或不。\n提交交易\n表示交易成功完成\n以便所有更改都可以安全地提交\n数据库\n回滚或中止\n表示交易未成功结束，因此\n可能已应用的所有更改\n至数据库已撤消"
  },
  "15-5": {
    "en": "5\nTransaction States\nread, write\nsystems\nBegin\nend\nPARTIALLY\nchecks\nACTIVE\nCOMMITTED\nconsistency\nTransaction\ntransaction\ncommit\nabort\nCOMMITTED\nFAILED\nTERMINATED",
    "zh": "5\n交易状态\n读、写\n系统\n开始\n结束\n部分地\n检查\n活跃\n承诺\n一致性\n交易\n交易\n提交\n中止\n承诺\n失败\n终止"
  },
  "15-6": {
    "en": "A Simple Database Model\nBasic database operations that a\ntransaction can include are:\n- read_item(X)\n- write_item(X)",
    "zh": "一个简单的数据库模型\n基本的数据库操作\n交易可以包括：\n- 读取项目(X)\n- 写入项目(X)"
  },
  "15-7": {
    "en": "7\nread_item(X)\n· Reads a database item named X into a\nprogram variable also named X\n- Find the address of the disk block that\ncontains the item X\n- Copy that disk block into a buffer in main\nmemory provided it is not already in some\nmain memory buffer\nCopy item X from the buffer to the program\nvariablenamedX",
    "zh": "7\n读取项目(X)\n· 将名为 X 的数据库项读入\n程序变量也名为 X\n- 找到磁盘块的地址\n包含项目 X\n- 将该磁盘块复制到主缓冲区中\n内存，前提是它还没有在某些\n主存缓冲区\n将项目 X 从缓冲区复制到程序\n变量名为X"
  },
  "15-8": {
    "en": "8\nwrite_item(X)\nWrites the value of program variable X into\nthe database item also named X\n- Find the address of the disk block that contains\nthe item X\n- Copy that disk block into a buffer in main memory\nprovided it is not already in some main memory\nbuffer\nCopy item X from the program variable named X\nintoitscorrectlocationinthebuffer\nStore the updated block from the buffer back to\ndisk either immediately or at some later point in\ntime",
    "zh": "8\n写项目(X)\n将程序变量 X 的值写入\n数据库项目也名为 X\n- 查找包含的磁盘块的地址\n项目X\n- 将该磁盘块复制到主内存的缓冲区中\n前提是它还没有在某些主存储器中\n缓冲区\n从名为 X 的程序变量复制项目 X\n进入缓冲区中的正确位置\n将更新后的块从缓冲区存储回\n立即或稍后某个时间点磁盘\n时间"
  },
  "15-9": {
    "en": "9\nSell the house, buy a boat\nWe start with nothing in our bank account.\nWesellthehousefor100,000\nWe buy a boat for f80,000\nsell and buy are both super-operations, when\nwe consider the bank account, held in the\nbank database.\nWhen we sell, we deposit 100,000.\n- increase current balance by 100,000\nWhen we buy, we withdraw 80,000.\n- decrease current balance by 80,000",
    "zh": "9\n卖掉房子，买条船\n我们的银行账户一无所有。\n我们以 100,000 美元的价格出售房子\n我们花 80,000 法郎买一艘船\n卖出和买入都是超级操作，当\n我们考虑持有的银行账户\n银行数据库。\n当我们出售时，我们押金10万。\n- 增加当前余额 100,000\n当我们购买时，我们提取80,000。\n- 当前余额减少 80,000"
  },
  "15-10": {
    "en": "10\nSell andBuy\nsell ()\n{\nread item(currentBalance);\ncurrentBalance =\ncurrentBalance\n100000;\nwrite item(currentBalance);\n{\nbuy ()\nread item(currentBalance);\ncurrentBalance\ncurrentBalance\n80000;\nwrite item(currentBalance);",
    "zh": "10\n买卖\n卖（）\n{\n读取项目（当前余额）；\n当前余额 =\n当前余额\n100000；\n写入项目（当前余额）；\n{\n购买（）\n读取项目（当前余额）；\n当前余额\n当前余额\n80000；\n写入项目（当前余额）；"
  },
  "15-11": {
    "en": "11\nThe transactions\nTwo transactions :\n-(sell)\n) increase currentBalance by 100K\n-(buy)\ndecrease currentBalance by 80K\n(sell) followed by (buy)\n-0 + 100K -> 100K\n- 100K - 80K -> 20K\n(buy) followed by (sell)\n- 0 -80K -> -80K\n- -80K + 100K -> 20K",
    "zh": "11\n交易情况\n两笔交易：\n-（卖出）\n) 将当前余额增加 100K\n-（购买）\n当前余额减少 80K\n（卖出）然后是（买入）\n-0 + 100K -> 100K\n- 100K - 80K -> 20K\n（买）接着（卖）\n- 0 -80K -> -80K\n- -80K + 100K -> 20K"
  },
  "15-12": {
    "en": "12\nThe transactions\nBoth “sequential transactions\" lead to the\nright answer.\nIf they occur in parallel we can end up\nwith:\n-f100K (sell finishes last)\n-or\n--80K (buy finishes last)",
    "zh": "12\n交易情况\n两个“顺序事务”都会导致\n正确答案。\n如果它们同时发生，我们最终会\n与：\n-f100K（最后销售完成）\n-或\n--80K（最后购买完成）"
  },
  "15-13": {
    "en": "13\nThe Lost Update Problem\nsell\nbuy\ndb (cb)\nsell (cb)\nbuy (cb)\nread_item (cb)\n0\n0\n?\ncb = cb +\n0\n100,000\n？\n100000\nread_item (cb)\n0\n100,000\n0\ncb=cb-80000\n0\n100,000\n-80,000\nwrite_item (cb)\n100,000\n100,000\n-80,000\nwrite_item (cb)\n-80,000\n100,000\n-80,000\nsell ()\nbuy ()\nIt is the last\n{\n\"write_item\" of buy\nL\nread item(cb);\nread item(cb);\nthat causes us to\ncb= cb+100000;\ncb= cb - 80000;\nloose the update\nwrite item(cb);\nwrite item(cb);\nwrittenbysell.",
    "zh": "13\n丢失更新问题\n卖\n买\n分贝（CB）\n出售（CB）\n购买（CB）\n读取项目 (cb)\n0\n0\n？\nCB = CB +\n0\n100,000\n？\n100000\n读取项目 (cb)\n0\n100,000\n0\nCB=CB-80000\n0\n100,000\n-80,000\n写项目 (cb)\n100,000\n100,000\n-80,000\n写项目 (cb)\n-80,000\n100,000\n-80,000\n卖（）\n购买（）\n这是最后一次\n{\n购买的“write_item”\nL\n读取项目（cb）；\n读取项目（cb）；\n这使我们\nCB=CB+100000；\nCB=CB-80000；\n松开更新\n写入项目（cb）；\n写入项目（cb）；\n写的。"
  },
  "15-14": {
    "en": "14\nA Simple Database Model\n· Two simple transactions\nT\nT2\nread_item(X);\nread_item(X);\nX:=X - N;\nX:= X + M;\nwrite_item(X);\nwrite_item(X);\nread_item(Y);\nY:= Y + N;\nwrite_item(Y)",
    "zh": "14\n一个简单的数据库模型\n· 两笔简单的交易\n时间\nT2\n读取项目（X）；\n读取项目（X）；\nX：=X-N；\nX：=X+M；\n写项目（X）；\n写项目（X）；\n读取项目（Y）；\nY:=Y+N;\n写入项目（Y）"
  },
  "15-15": {
    "en": "15\nWhy Concurrency Control?\nSeveral problems can arise when\nconcurrent transactions execute in an\nuncontrolled fashion\n- The lost update problem\n- The temporary update problem\n- The incorrect summary problem",
    "zh": "15\n为什么要进行并发控制？\n当\n并发事务执行在\n不受控制的时尚\n- 丢失更新问题\n- 临时更新问题\n- 总结不正确的问题"
  },
  "15-16": {
    "en": "16\nTheLostUpdateProblem\n· Two transactions that access the same\ndatabase items have their operations\ninterleaved in a way that makes the value\nof some database item incorrect",
    "zh": "16\n更新丢失问题\n· 两个事务访问相同的内容\n数据库项目有其操作\n以某种方式交错，使得值\n某些数据库项目不正确"
  },
  "15-17": {
    "en": "17\nThe Lost Update Problem\nT\nT2\nread_item(X);\nX:= X -N;\nread_item(X);\nX:= X + M;\nTime\nwrite_item(X);\nread item(Y);\nwrite_item(X);\nY:= Y + N;\nwrite_item(Y)\nValue of Xis incorrect as the update of\nT,hasbeenlost",
    "zh": "17 号\n丢失更新问题\n时间\nT2\n读取项目（X）；\nX：=X-N；\n读取项目（X）；\nX：=X+M；\n时间\n写项目（X）；\n读取项目（Y）；\n写项目（X）；\nY:=Y+N;\n写入项目（Y）\nXi 的值不正确，因为更新\nT，已经迷路了"
  },
  "15-18": {
    "en": "18\nTheTemporary UpdateProblem\n· One transaction updates a database item\nand then fails for some reason. The\nupdated item is accessed by another\ntransaction before it is changed back to its\noriginal value.\nAlso known as the “dirty read\" problem",
    "zh": "18\n临时更新问题\n· 一个事务更新一个数据库项目\n然后由于某种原因失败。的\n更新的项目被另一个访问\n更改回原样之前的交易\n原始值。\n也称为“脏读”问题"
  },
  "15-19": {
    "en": "19\nThe Temporary Update Problem\nT2\nread_item(X);\nX:=X-N;\nwrite item(X);\nread_item(X);\nTime\nX:= X + M;\nwrite item(X);\nread_item(Y);\nValueofXbecomesincorrect asthe\nT,fails\nupdateofThasbeenrolledback",
    "zh": "19\n临时更新问题\nT2\n读取项目（X）；\nX:=X-N;\n写入项目(X)；\n读取项目（X）；\n时间\nX：=X+M；\n写入项目(X)；\n读取项目（Y）；\nX 的值变得不正确，因为\nT，失败\n更新已回滚"
  },
  "15-20": {
    "en": "20\nThe Incorrect Summary Problem\nOne transaction is calculating an aggregate\nsummary function on a number of records while\nother transactions are updating some of these\nrecords. The aggregate function may calculate\nsome values before they are updated and others\nafter they are updated.\nA variant is the unrepeatable read problem\nwhere a transaction T reads an item twice and\nthe item is changed by another transaction T'\nbetween the two reads. T receives different\nvalues for two reads of the same item.",
    "zh": "20\n不正确的总结问题\n一笔交易正在计算总计\n对许多记录进行汇总函数\n其他交易正在更新其中一些\n记录。聚合函数可以计算\n一些值在更新之前，其他值\n更新后。\n一个变体是不可重复读取问题\n其中事务 T 读取一个项目两次并且\n该项目被另一笔交易 T' 更改\n两次读取之间。 T 收到不同的\n同一项目的两次读取的值。"
  },
  "15-21": {
    "en": "21\nThe Incorrect Summary Problem\nT\nT3\nsum := 0;\nread_item(A);\nsum := sum + A;\nread _item(X);\nX:=X - N;\nTime\nwrite_item(X);\nread _item(X);\nsum := sum + X;\nread_item(Y);\nsum:= sum +Y\nread_item(Y);\nY:= Y + N;\nValue of sum is incorrect (off by\nwrite_item(Y)\nN)asYis addedbefore Nis\nadded to Y",
    "zh": "21\n不正确的总结问题\n时间\nT3\n总和：= 0；\n读取项目（A）；\n总和：=总和+A；\n读取_item(X)；\nX：=X-N；\n时间\n写项目（X）；\n读取_item(X)；\n总和：=总和+X；\n读取项目（Y）；\n总和：=总和+Y\n读取项目（Y）；\nY:=Y+N;\n总和值不正确（偏离\n写入项目（Y）\nN)asY添加在Nis之前\n添加到 Y"
  },
  "15-22": {
    "en": "22\nWhy Recovery?\n· The DBMS is responsible for ensuring that\n- all the operations in a transaction are\ncompleted successfully and their effect is\nrecordedpermanentlyinthedatabase\n- the transaction has no adverse effect\nwhatsoever on the database or any other\ntransaction",
    "zh": "22\n为什么要恢复？\n· DBMS 负责确保\n- 事务中的所有操作都是\n成功完成，其效果是\n永久记录在数据库中\n- 本次交易不存在不利影响\n无论数据库或任何其他\n交易"
  },
  "15-23": {
    "en": "23\nWhy Recovery?\nThe DBMS must not permit some\noperations of a transaction T to be applied\nto the database while other operations of T\nare not\n- Even if a transaction fails after executing\nsome of its operations but before executing all\nof them!",
    "zh": "23\n为什么要恢复？\nDBMS 不得允许某些\n要应用的交易T的操作\n到数据库，而T的其他操作\n不是\n- 即使事务执行后失败\n它的一些操作，但在执行所有操作之前\n他们！"
  },
  "15-24": {
    "en": "24\nAtomicity of Transactions\nEither\n- a) every instruction in a transaction appears\nto occur\n- b) none of them appear to occur\nDBMS must not allow some but not all to\noccur.\n- This may happen if a failure occurs during a\ntransaction.\n-- Could allow inconsistencies in the data.",
    "zh": "24\n交易的原子性\n要么\n- a) 交易中的每条指令都会出现\n发生\n- b) 这些似乎都没有发生\nDBMS 不得允许部分但不是全部\n发生。\n- 如果在执行期间发生故障，则可能会发生这种情况\n交易。\n-- 可能允许数据不一致。"
  },
  "15-25": {
    "en": "25\nTYPESOFFAILURE",
    "zh": "25\n失败类型"
  },
  "15-26": {
    "en": "26\nTypesofFailure\nSystem crash\n- A hardware, software or network error occurs during\ntransaction execution\n· Hardware errors are usually media failures such as main\nmemory failure.\nTransaction or system error\n- An operation in the transaction may cause it to fail\n· e.g. integer overflow, division by zero\n- Failure due to erroneous parameter values or a\nlogical programming error\n- A transaction may be interrupted by a user",
    "zh": "26\n失败的类型\n系统崩溃\n- 期间发生硬件、软件或网络错误\n交易执行\n· 硬件错误通常是介质故障，例如主\n记忆故障。\n交易或系统错误\n- 事务中的某个操作可能会导致失败\n· 例如整数溢出，除以零\n- 由于错误的参数值或\n逻辑编程错误\n- 交易可能会被用户中断"
  },
  "15-27": {
    "en": "27\nTypes of Failure : Local errors or\nexceptions\nCertain conditions whose occurrence will\nnecessitate cancellation of the transaction.\n- e.g. data for the transaction not found\nConcurrency control enforcement\nThe concurrency control method may decide to abort the\ntransactionandrestartit laterbecauseit mightinterfere\nwithother transactionsorbecauseseveral transactions\naredeadlocked.\nDisk failure\n-Some disk blocks may lose their data because of a read or\nwritemalfunctionorbecauseof a diskread/writehead\ncrash.Thismayhappenduring a readorwriteoperation of\na transaction.",
    "zh": "27\n故障类型：本地错误或\n例外情况\n某些情况的发生将\n需要取消交易。\n- 例如未找到交易数据\n并发控制执行\n并发控制方法可能会决定中止\n事务并稍后重新启动，因为它可能会干扰\n与其他交易或因为多笔交易\n陷入僵局。\n磁盘故障\n-某些磁盘块可能会因读取或读取而丢失数据\n写入故障或由于磁盘读/写头\n崩溃。这可能发生在读取或写入操作期间\n一笔交易。"
  },
  "15-28": {
    "en": "28\nTypesofFailure\nPhysical problems and catastrophes\n- Power or air-conditioning failure\n- Fire, theft, sabotage\n- Overwriting disks or tapes by mistake\nSystem crashes, transaction errors, local errors\nand concurrency control enforcement are more\ncommon as compared to disk failures or\ncatastrophes\n- For the former the system must keep sufficient\ninformationtobeabletorecover from thefailure\n- For the latter effective backup techniques need to be\nin place",
    "zh": "28\n失败的类型\n身体问题和灾难\n- 电源或空调故障\n- 火灾、盗窃、破坏\n- 错误地覆盖磁盘或磁带\n系统崩溃、事务错误、本地错误\n并且并发控制执行更多\n与磁盘故障相比很常见或\n灾难\n- 对于前者系统必须保持足够的\n能够从故障中恢复的信息\n- 对于后者，需要有效的备份技术\n到位"
  },
  "15-29": {
    "en": "29\nTHESYSTEMLOG",
    "zh": "29\n系统日志"
  },
  "15-30": {
    "en": "30\nTheSystem Log\nUsed to recover from failures\nKeeps track of all transaction operations\nthat affect the values of database items\n- This information may be needed during\nrecovery\n·The log is kept on disk\n- Not affected by any type of failure except\nmedia or catastrophic failures\n· Can be periodically backed up to archival storage\n(e.g tape) to safeguard against media and\ncatastrophicfailures",
    "zh": "30\n系统日志\n用于从故障中恢复\n跟踪所有交易操作\n影响数据库项目的值\n- 期间可能需要此信息\n恢复\n·日志保存在磁盘上\n- 不受任何类型故障的影响，除了\n媒体或灾难性故障\n· 可定期备份至归档存储\n（例如磁带）以防止介质和\n灾难性的失败"
  },
  "15-31": {
    "en": "31\nLog Records\nTypes of entries in a log\n[start_transaction, T]\nTransaction T has started execution\n[write_item, T, X,\nTransaction T has changed the value\nold_value,\nof database itemXfrom oldvalue to\nnew_value]\nnew_value\n[read_item, T, X]\nTransaction T has read the value of\ndatabase itemX\n[commit, 7]\nTransaction T has completed\nsuccessfully and that its affects can be\npermanently recorded in the database\n[abort, T]\nTransaction T has been aborted",
    "zh": "31\n日志记录\n日志中的条目类型\n[开始交易，T]\n事务T已开始执行\n[写入项目，T，X，\n交易T改变了价值\n旧值，\n数据库项目X从旧值到\n新值]\n新值\n[读取项目，T，X]\n事务T已读取的值\n数据库项目X\n[提交，7]\n交易T已完成\n成功并且其影响可以是\n永久记录在数据库中\n[中止，T]\n事务T已中止"
  },
  "15-32": {
    "en": "32\nTheSystemLog\nRecovery protocols mostly do not require that\nread_item operations be written to the system log\n- If the log is used for other purposes such as auditing\nthensuch entries are included\nAll permanent changes to the database occur\nwithin transactions\n- Recovery from a transaction failure requires either\nundoing or redoing all the transaction operations from\nthe log\nThiswillreturnthedatabasetoaconsistentstate after a\nfailure",
    "zh": "32\n系统日志\n恢复协议大多不需要\nread_item操作被写入系统日志\n- 如果日志用于其他目的，例如审计\n那么这样的条目被包括在内\n对数据库的所有永久更改都会发生\n交易内\n- 从事务失败中恢复需要\n撤消或重做所有事务操作\n日志\n这将使数据库在经过一段时间后返回到一致状态\n失败"
  },
  "15-33": {
    "en": "33\nTheSystemLog\nAborted transactions\n- Trace backward through the log and reset (undo) all\nitems changed by write_item operations in the\ntransaction to their old_values\nCommitted transactions: transactions whose\nupdates are written in the log but a failure occurs\nbefore we can be sure that all the updates have\nbeen applied to the database permanently\nTrace forward through the log and set all items\nchanged by write_item operations in the transaction\nto their new_values",
    "zh": "33\n系统日志\n中止的交易\n- 通过日志向后追踪并重置（撤消）所有内容\n通过 write_item 操作更改的项目\n交易到他们的old_values\n已提交交易：其交易\n更新已写入日志但发生故障\n在我们确定所有更新都已完成之前\n已永久应用到数据库\n向前追踪日志并设置所有项目\n由事务中的 write_item 操作更改\n到他们的新值"
  },
  "15-34": {
    "en": "34\nSystemLog\nIf the system crashes, we can (for\nexample) UNDO the effect of every\nWRITE operation of a transaction T by\ntracing backwards through the log and\nresetting all items changed back to their\nold values.\nWe can also REDO by going forward in\nthe log.",
    "zh": "34\n系统日志\n如果系统崩溃，我们可以（例如\n示例）UNDO 每个的效果\n事务 T 的 WRITE 操作\n通过日志向后追踪并\n将所有项目重置回原来的状态\n旧价值观。\n我们还可以通过继续前进来重做\n日志。"
  },
  "15-35": {
    "en": "35\nTransaction States\nread, write\nsystems\nBegin\nend\nPARTIALLY\nchecks\nACTIVE\nCOMMITTED\nconsistency\nTransaction\ntransaction\ncommit\nabort\nCOMMITTED\nFAILED\nTERMINATED",
    "zh": "35\n交易状态\n读、写\n系统\n开始\n结束\n部分地\n检查\n活跃\n承诺\n一致性\n交易\n交易\n提交\n中止\n承诺\n失败\n终止"
  },
  "15-36": {
    "en": "36\nCommitPoint\n-- all instructions in a transaction have\nbeen successful and logged;\nbeyond this point, the transaction is\nCOMMITTED and all the changes it made\nare permanently recorded in the DB;\n· it then writes [commit, T] to the log.",
    "zh": "36\n提交点\n-- 交易中的所有指令都有\n已成功并登录；\n超过这个点，交易是\nCOMMITTED 及其所做的所有更改\n永久记录在数据库中；\n· 然后将 [commit, T] 写入日志。"
  },
  "15-37": {
    "en": "37\nCommitPoint\nOn system failure, look for\n[start transaction] markerswhich\nare not matched by a [commit]\nmarker.\nIf we find one, we UNDO all the actions\nassociated with that transaction recorded\nin the log.",
    "zh": "37\n提交点\n系统出现故障时，查找\n[开始交易] 标记\n与 [commit] 不匹配\n标记。\n如果我们找到一个，我们将撤消所有操作\n与该交易相关的记录\n在日志中。"
  },
  "15-38": {
    "en": "38\nACiDProperties of Transactions\n·Atomicity\n- A transaction is an atomic unit of processing.\n· It is either performed in its entirety or not at all.\n· Consistency preservation\n- A transaction execution should take the\ndatabase from one consistent state to another\n· The constraints specified on a database must hold\nbefore and after the transaction",
    "zh": "38\nACiD 事务属性\n·原子性\n- 事务是处理的原子单元。\n· 它要么全部执行，要么根本不执行。\n· 一致性保存\n- 交易执行应采取\n数据库从一种一致状态到另一种一致状态\n· 数据库上指定的约束必须满足\n交易前和交易后"
  },
  "15-39": {
    "en": "39\nACID Properties of Transactions\n·lsolation\n- A transaction execution should not be\ninterfered with by any other concurrent\ntransactions\n· It should appear as if it is being executed in\nisolation\nDurability\n- The changes applied to the database by a\ncommitted transaction must persist\n· Must not be lost because of any failure",
    "zh": "39\n事务的 ACID 属性\n·隔离\n- 交易执行不应\n受到任何其他并发的干扰\n交易\n· 它应该看起来好像正在执行\n隔离\n耐用性\n- 应用到数据库的更改\n已提交的事务必须持续存在\n· 不得因任何故障而丢失"
  },
  "15-40": {
    "en": "40\nTRANSACTIONSCHEDULES",
    "zh": "40\n交易时间表"
  },
  "15-41": {
    "en": "41\nASchedule\n. A schedule S of n transactions T,, T2, ...\nT, is an ordering of the operations of the\ntransactions\n- The ordering is subject to the constraint that,\nfor each transaction T,that participates in S,\nthe operations of T;in S must appear in the\nsame order as they appear in T",
    "zh": "41\nA时间表\n。 n 个事务 T1, T2, ... 的调度表 S\nT，是操作的顺序\n交易\n- 订购受到以下限制：\n对于参与 S 的每笔交易 T，\nT;在S中的操作必须出现在\n与 T 中出现的顺序相同"
  },
  "15-42": {
    "en": "42\nTransactionSchedule\nsell\nbuy\nschedule\nread_item (cb)\nsell : read_item (cb)\ncb = cb+ 100000\nsell: cb = cb + 100000\ntime\nread_item (cb)\nbuy : read_item (cb)\ncb=cb-80000\nbuy: cb= cb- 80000\nwrite_item (cb)\nsell : write_item (cb)\nwrite_item (cb)\nbuy : write_item (cb)\nA schedule is the ordering of the operations of the\ntransactions.\nYou can see here that they have been interleaved.\nThis is an example of a nonserial schedule.\nWe will normally use the LHS notation.",
    "zh": "42\n交易时间表\n卖\n买\n时间表\n读取项目 (cb)\n出售：读取项目（cb）\nCB=CB+100000\n卖出：CB = CB + 100000\n时间\n读取项目 (cb)\n购买：read_item (cb)\nCB=CB-80000\n买入：cb=cb-80000\n写项目 (cb)\n出售：write_item (cb)\n写项目 (cb)\n购买：write_item (cb)\n时间表是对操作的排序\n交易。\n您可以在这里看到它们已交错。\n这是非串行时间表的示例。\n我们通常会使用 LHS 表示法。"
  },
  "15-43": {
    "en": "43\nSerial Schedules : No interleaving\nT,\nT2\nread_item(X);\nX:=X - N;\nwrite_item(X);\nread_item(Y);\nTime\nY:= Y + N;\nwrite_item(Y)\nread_item(X);\nX:= X + M;\nwrite_item(X);",
    "zh": "43\n串行时间表：无交错\n吨，\nT2\n读取项目（X）；\nX：=X-N；\n写项目（X）；\n读取项目（Y）；\n时间\nY:=Y+N;\n写入项目（Y）\n读取项目（X）；\nX：=X+M；\n写项目（X）；"
  },
  "15-44": {
    "en": "44\nSerialSchedules\nsell\nbuy\nsell\nbuy\nread_item (cb)\nread_item (cb)\ncb=cb+100K\ncb = cb-80K\ntime\nwrite_item (cb)\nwrite_item (cb)\nread_item (cb)\nread_item (cb)\ncb=cb-80K\ncb=cb+100K\nwrite_item (cb)\nwrite_item (cb)\nA serial schedule is when NO interleaving occurs.\nOn the LHS, we see all of the sell transaction occurring before\nall of thebuytransaction.\nbefore any of the sell transaction.\nIn both these cases, wewill end up with the correct result\n(20,0o0) in the current balance.",
    "zh": "44\n串行时间表\n卖\n买\n卖\n买\n读取项目 (cb)\n读取项目 (cb)\nCB=CB+100K\nCB=CB-80K\n时间\n写项目 (cb)\n写项目 (cb)\n读取项目 (cb)\n读取项目 (cb)\nCB=CB-80K\nCB=CB+100K\n写项目 (cb)\n写项目 (cb)\n串行调度是指不发生交错的情况。\n在 LHS 上，我们看到所有的卖出交易都发生在\n所有购买交易。\n在任何卖出交易之前。\n在这两种情况下，我们都会得到正确的结果\n(20,0o0) 当前余额。"
  },
  "15-45": {
    "en": "45\nAnother Serial Schedule\nT\nT2\nread_item(X);\nX:= X + M;\nwrite_item(X);\nTime\nread_item(X);\nX:=X- N;\nwrite_item(X);\nread_item(Y);\nY:= Y + N;\nwrite_item(Y)",
    "zh": "45\n另一个连续剧时间表\n时间\nT2\n读取项目（X）；\nX：=X+M；\n写项目（X）；\n时间\n读取项目（X）；\nX:=X-N;\n写项目（X）；\n读取项目（Y）；\nY:=Y+N;\n写入项目（Y）"
  },
  "15-46": {
    "en": "46\nNonserialSchedules\nT,\nT2\nread _item(X);\nX:= X - N;\nInterleavingof\nread_item(X);\noperations\nTime\nX:= X + M;\ntakes place\nwrite_item(X);\nread_item(Y);\nwrite_item(X);\nY:= Y + N;\nwrite_item(Y)\nNonserial schedule resulting in lost update",
    "zh": "46\n非连续剧时间表\n吨，\nT2\n读取_item(X)；\nX：=X-N；\n交错\n读取项目（X）；\n运营\n时间\nX：=X+M；\n发生\n写项目（X）；\n读取项目（Y）；\n写项目（X）；\nY:=Y+N;\n写入项目（Y）\n非串行计划导致更新丢失"
  },
  "15-47": {
    "en": "47\nSerialisability ofSchedules\nIt is possible to write a nonserial schedule\nof T, and T2 which gives a consistent\nresult\nA schedule S of n transactions is\nserialisable if it is equivalent to some\nserial schedule of the same n transactions",
    "zh": "47\n时间表的可串行性\n可以编写非串行时间表\nT 和 T2 给出了一致的\n结果\nn 个事务的时间表 S 是\n如果它等价于某些则可序列化\n相同n个事务的串行调度"
  },
  "15-48": {
    "en": "48\nSerialisabilityofSchedules\n· Two schedules S, and S2 are equivalent if\n- every read operation in S2 must read the\nsame value in the corresponding read\noperation in S1\n-thelastvaluewrittenintothedatabasefor\nevery item should be the same for both S,\nand S2",
    "zh": "48\n时间表的可串行性\n· 两个时间表 S1 和 S2 是等价的，如果\n- S2中的每个读操作都必须读取\n相应读取中的相同值\nS1 中的操作\n- 写入数据库的最后一个值\n两个 S 的每个项目都应该相同，\n和S2"
  },
  "15-49": {
    "en": "49\nSerialisability ofSchedules\nA nonserial serialisable schedule.\nT2\nT1\nread _item(X);\nX:= X -N;\nwrite_item(X);\nread_item(X);\nTime\nX:= X + M;\nwrite_item(X);\nread_item(Y);\nY:= Y + N;\nwrite _item(Y)",
    "zh": "49\n时间表的可串行性\n非串行可串行化时间表。\nT2\nT1\n读取_item(X)；\nX：=X-N；\n写项目（X）；\n读取项目（X）；\n时间\nX：=X+M；\n写项目（X）；\n读取项目（Y）；\nY:=Y+N;\n写入_item(Y)"
  },
  "15-50": {
    "en": "50\nSerial\nS1\nT1\nT2\nT's X\nT2's X\nDB's X\na) read_item(X);\nX\nX\nb) X:=X -N;\nX-N\nc) write_item(X);\nx-N\ng) read_item(Y);\nh) Y:= Y + N;\ni) write_item(Y)\nd) read_item(X);\nx-N\ne) X:=X + M;\nx-N+M\nf) write_item(X);\nx-N+M",
    "zh": "50\n串行\nS1\nT1\nT2\nT 的 X\nT2的X\nDB的X\na) read_item(X);\nX\nX\nb) X:=X-N;\nX-N\nc) write_item(X);\nx-N\ng) 读取项目(Y);\nh) Y：= Y + N；\ni) write_item(Y)\nd) 读取项目(X);\nx-N\ne) X:=X+M;\nx-N+M\nf) write_item(X);\nx-N+M"
  },
  "15-51": {
    "en": "51\nSerial\nS1\nS's X\nDB's X\na) read_item(X);\nb) X:=X- N;\nx-N\nc) write_item(X);\nx-N\ng) read_item(Y);\nh) Y:= Y + N;\ni) write_item(Y)\nd) read_item(X);\nx-N\ne) X:=X + M;\nx-N+M\nf) write_item(X);\nx-N+M",
    "zh": "51\n串行\nS1\nS的X\nDB的X\na) read_item(X);\nb) X:=X-N;\nx-N\nc) write_item(X);\nx-N\ng) 读取项目(Y);\nh) Y：= Y + N；\ni) write_item(Y)\nd) 读取项目(X);\nx-N\ne) X:=X+M;\nx-N+M\nf) write_item(X);\nx-N+M"
  },
  "15-52": {
    "en": "52\nNon-Serial (but Serialisable)\nS2\nT1\nT2\nT's X\nT2's X\nDB's X\na) read_item(X);\nX\nX\nb)X:=X-N;\nx-N\nc) write_item(X);\nx-N\nd) read_item(X);\nx-N\ne) X:=X + M;\nx-N+M\nf) write_item(X);\nx-N+M\ng) read_item(Y);\nh) Y:= Y + N;\ni) write_item(Y)",
    "zh": "52\n非串行（但可串行化）\nS2\nT1\nT2\nT 的 X\nT2的X\nDB的X\na) read_item(X);\nX\nX\nb)X:=X-N;\nx-N\nc) write_item(X);\nx-N\nd) 读取项目(X);\nx-N\ne) X:=X+M;\nx-N+M\nf) write_item(X);\nx-N+M\ng) 读取项目(Y);\nh) Y：= Y + N；\ni) write_item(Y)"
  },
  "15-53": {
    "en": "53\nNon-Serial (but Serialisable)\nS2\nS2's X\nDB's X\na) read_item(X);\nX\nX\nb)X:=X-N;\nx-N\n) write_item(X);\nx-N\n1) read_item(X);\nx-N\ne) X:=X + M;\nx-N+M\nf) write_item(X);\nx-N+M\ng) read_item(Y);\nh) Y:= Y + N;\n)write_item(Y)",
    "zh": "53\n非串行（但可串行化）\nS2\nS2的X\nDB的X\na) read_item(X);\nX\nX\nb)X:=X-N;\nx-N\n) write_item(X);\nx-N\n1）读取项目（X）；\nx-N\ne) X:=X+M;\nx-N+M\nf) write_item(X);\nx-N+M\ng) 读取项目(Y);\nh) Y：= Y + N；\n)写入项目(Y)"
  },
  "15-54": {
    "en": "54\nS1\nSi's x\nDB's X\nS2\nS2's X\nDB's X\na) read_item(X);\nX\na) read_item(X);\nX\nb) X:=X -N;\nX-N\nb)X:=X -N;\nx-N\nc) write_item(X);\nx-N\nc) write_item(X);\nx-N\ng) read_item(Y);\nd) read_item(X);\nx-N\nh) Y:= Y + N;\ne) X:=X + M;\nx-N+M\ni) write_item(Y)\nf) write_item(X);\nX-N+M\nd)read_item(x);\nx-N\ng) read_item(Y);\ne) X:=X + M;\nx-N+M\nh) Y:= Y + N;\nf) write_item(X);\nx-N+M\ni) write_item(Y)\nEveryreadoperationinS2mustread thesamevalueinthe\ncorrespondingreadoperationinS,\nOperation S1.a reads the same value of X as S2.a.\nOperation S1.d reads the same value of X as S2.d\nThe last value written into the database for every item should\nbe the same for both S, and S2\nOperation S1.f writes the same value of X as S2.f.",
    "zh": "54\nS1\n西的x\nDB的X\nS2\nS2的X\nDB的X\na) read_item(X);\nX\na) read_item(X);\nX\nb) X:=X-N;\nX-N\nb)X:=X-N;\nx-N\nc) write_item(X);\nx-N\nc) write_item(X);\nx-N\ng) 读取项目(Y);\nd) 读取项目(X);\nx-N\nh) Y：= Y + N；\ne) X:=X+M;\nx-N+M\ni) write_item(Y)\nf) write_item(X);\nX-N+M\nd) 读取项目(x);\nx-N\ng) 读取项目(Y);\ne) X:=X+M;\nx-N+M\nh) Y：= Y + N；\nf) write_item(X);\nx-N+M\ni) write_item(Y)\nS2 中的每个读取操作都必须读取相同的值\n对应的读操作inS，\n操作S1.a读取与S2.a相同的X值。\n操作S1.d读取与S2.d相同的X值\n每个项目写入数据库的最后一个值应该\nS 和 S2 相同\n操作S1.f写入与S2.f相同的X值。"
  },
  "15-55": {
    "en": "55\nThe Lost Update Problem\nT\nT2\nread_item(X);\nX:=X- N;\nread_item(X);\nX:= X + M;\nTime\nwrite_item(X);\nread_item(Y);\nwrite_item(X);\nY:= Y + N;\nwrite _item(Y)\nValueofXisincorrectas the\nupdate of T, has been lost",
    "zh": "55\n丢失更新问题\n时间\nT2\n读取项目（X）；\nX:=X-N;\n读取项目（X）；\nX：=X+M；\n时间\n写项目（X）；\n读取项目（Y）；\n写项目（X）；\nY:=Y+N;\n写入_item(Y)\nXi 的值不正确为\nT的更新，已丢失"
  },
  "15-56": {
    "en": "56\nNon-Serial (but not Serialisable)\nS3\nT1\nT2\nT's X\nT2's X\nDB's X\na) read_item(X);\nx\nb) X:=X - N;\nx-N\nd) read_item(X);\nX\ne) X:=X + M;\nx+M\nc) write_item(X);\nX-N\nx-N\ng) read_item(Y);\nf) write_item(X);\nx+M\nx+M\nh) Y:=Y + N;\ni) write_item(Y)",
    "zh": "56\n非串行（但不可串行化）\nS3\nT1\nT2\nT 的 X\nT2的X\nDB的X\na) read_item(X);\nx\nb) X:=X-N;\nx-N\nd) 读取项目(X);\nX\ne) X:=X+M;\nx+M\nc) write_item(X);\nX-N\nx-N\ng) 读取项目(Y);\nf) write_item(X);\nx+M\nx+M\nh) Y:=Y+N;\ni) write_item(Y)"
  },
  "15-57": {
    "en": "57\nNon-Serial (but not Serialisable)\nS3\nSs's x\nDB's X\na) read_item(X);\nx\nb) X:=X - N;\nx-N\nd) read_item(X);\nX\ne) X:=X + M;\nx+M\nc) write_item(X);\nx-N\nx-N\ng) read_item(Y);\nf) write_item(X);\nx+M\nx+M\nh) Y:= Y + N;\ni) write_item(Y)",
    "zh": "57\n非串行（但不可串行化）\nS3\nSS的x\nDB的X\na) read_item(X);\nx\nb) X:=X-N;\nx-N\nd) 读取项目(X);\nX\ne) X:=X+M;\nx+M\nc) write_item(X);\nx-N\nx-N\ng) 读取项目(Y);\nf) write_item(X);\nx+M\nx+M\nh) Y：= Y + N；\ni) write_item(Y)"
  },
  "15-58": {
    "en": "58\nS1\nSi's x\nDB'sX\nS3\nSs's x\nDB's X\na) read_item(X);\nX\nX\na) read_item(X);\nX\nX\nb) X:=X -N;\nX-N\nb)X:=X -N;\nX-N\nc) write_item(X);\nx-N\nd)read_item(X);\ng) read_item(Y);\ne) X:=X + M;\nx+M\nh) Y:= Y + N;\nc) write_item(X);\nx-N\nx-N\ni) write_item(Y)\ng) read_item(Y);\nd)read_item(X);\nx-N\nf) write_item(X);\nx+M\nx+M\ne) X:=X + M;\nx-N+M\nh) Y:= Y + N;\nf)write_item(X);\nx-N+M\ni) write_item(Y)\nEveryreadoperationinSmustread thesamevalueinthe\ncorrespondingreadoperationinS,\nOperation S1.a reads the same value of X as S3.a.\nOperation S1.d reads x-N but S3.d reads x.\nThe last value written into the database for every item should\nbe the same for both S, and S3\nOperation S1.f writes x-N+M but S3.f writes x+M.",
    "zh": "58\nS1\n西的x\n数据库的X\nS3\nSS的x\nDB的X\na) read_item(X);\nX\nX\na) read_item(X);\nX\nX\nb) X:=X-N;\nX-N\nb)X:=X-N;\nX-N\nc) write_item(X);\nx-N\nd) 读取项目(X);\ng) 读取项目(Y);\ne) X:=X+M;\nx+M\nh) Y：= Y + N；\nc) write_item(X);\nx-N\nx-N\ni) write_item(Y)\ng) 读取项目(Y);\nd) 读取项目(X);\nx-N\nf) write_item(X);\nx+M\nx+M\ne) X:=X+M;\nx-N+M\nh) Y：= Y + N；\nf)write_item(X);\nx-N+M\ni) write_item(Y)\nS 中的每个读取操作都必须读取相同的值\n对应的读操作inS，\n操作S1.a读取与S3.a相同的X值。\n操作S1.d读取x-N，但S3.d读取x。\n每个项目写入数据库的最后一个值应该\nS 和 S3 相同\n操作S1.f写入x-N+M，但S3.f写入x+M。"
  },
  "15-59": {
    "en": "59\nSerial and nonserial\n· We could enforce only serial schedules ..\n- But we would end up going against the\ndesirable time sharing property of efficiency ...\nCan we come up with a way of producing\na nonserial schedule which is equivalent to\na serial schedule and thus produces a\nconsistent result?\n· What about locking?",
    "zh": "59\n串行和非串行\n· 我们只能执行串行时间表..\n- 但我们最终会反对\n理想的分时效率特性...\n我们能想出一种生产方法吗\n一个非串行时间表，相当于\n一个串行时间表，从而产生一个\n一致的结果？\n· 锁定怎么样？"
  },
  "15-60": {
    "en": "60\nTHEEND",
    "zh": "60\n最后"
  },
  "16-1": {
    "en": "Unit 16 : Concurrency (Locking)",
    "zh": "第 16 单元：并发（锁定）"
  },
  "16-2": {
    "en": "2\nLast Lecture...\n· Can we come up with a way of producing\na nonserial schedule which is equivalent to\na serial schedule and thus produces a\nconsistent result?\nConcurrency Control to the rescue!\n- Binary Locking\n- 2-phase Locking\n- Deadlock",
    "zh": "2\n最后一讲...\n· 我们能想出一种生产方法吗？\n一个非串行时间表，相当于\n一个串行时间表，从而产生一个\n一致的结果？\n并发控制来救援！\n- 二进制锁定\n- 2相锁定\n- 死锁"
  },
  "16-3": {
    "en": "3\nConcurrency Control Techniques\nUsed to ensure the non-interference\n(isolation) property of concurrently\nexecuting transactions\n- Protocols that guarantee serialisability of\nschedules\n· Locking based protocols\nTimestamp based protocols\n· Others e.g. multiversion protocols\n- We'll look at locking based protocols in this\nunit.",
    "zh": "3\n并发控制技术\n用于保证互不干扰\n并发的（隔离）属性\n执行交易\n- 保证可串行化的协议\n时间表\n· 基于锁定的协议\n基于时间戳的协议\n· 其他例如多版本协议\n- 我们将在本文中研究基于锁定的协议\n单位。"
  },
  "16-4": {
    "en": "4\nLockingTechniques\n·Lock\n-Avariableassociatedwith adata item that\ndescribes the status of the item with respect\nto possible operations that can be applied to it\n· Locks are a means of synchronising the\naccess to the database by concurrent\ntransactions\nGenerally there is one lock for each data\nitem",
    "zh": "4\n锁定技术\n·锁\n-与数据项相关的变量\n描述该项目的状态\n可以应用于它的可能操作\n· 锁是一种同步的手段\n并发访问数据库\n交易\n一般每个数据都有一把锁\n项目"
  },
  "16-5": {
    "en": "5\nBinary Locks\n·Can have two states or values\n- Locked and unlocked (or 1 and 0 for simplicity)\nA distinct lock is associated with each\ndatabase itemX\n- Lock value = 1\n· X cannot be accessed by an operation that requests\nthe item\n- Lock value = 0\n· X can be accessed by an operation that requests the\nitem",
    "zh": "5\n二元锁\n·可以有两个状态或值\n- 锁定和解锁（或为简单起见，1 和 0）\n每个锁都与一个不同的锁相关联\n数据库项目X\n- 锁定值 = 1\n· X 不能被请求的操作访问\n该项目\n- 锁定值 = 0\n· X 可以被请求的操作访问\n项目"
  },
  "16-6": {
    "en": "6\nBinary Locks\nLock（ x )\nThe current value or state of the lock associated with an item.\nTwo possible states: 1 and 0.\nTwo operations\n- 1ock_item(x)\nunlock_item(x)",
    "zh": "6\n二元锁\n锁定（ x )\n与项目关联的锁的当前值或状态。\n两种可能的状态：1 和 0。\n两次操作\n- 1ock_item(x)\n解锁项目(x)"
  },
  "16-7": {
    "en": "Binary Locks\nlock_item(x)\nunlock_item(x)\nB:if LOCK(x) = 0\nthen LocK(x) ← 1\nLoCK(x) ← 0\nelse\nif any transactions are\nbegin\nwaiting then wakeup one\nwait (until\nof the waiting\nLoCK(x) = 0 and\ntransactions;\nthe Tock\nmanager wakesup\nthe transaction)\ngo to B\nend;",
    "zh": "二元锁\n锁定项目(x)\n解锁项目(x)\nB：如果 LOCK(x) = 0\n那么 LockK(x) ← 1\n锁定(x)←0\n否则\n如果有任何交易\n开始\n等待然后唤醒一个\n等待（直到\n等待的\nLoCK(x) = 0 且\n交易；\n托克\n经理唤醒\n交易）\n去B\n结束；"
  },
  "16-8": {
    "en": "8\nSharedandExclusiveLocks\nBinary locks are too restrictive\n- At most one transaction can hold a lock\nShared lock\n- Also known as a read lock\n- Several transactions can hold a shared lock on a data\nitem X if they all access X for reading purposes only\nExclusive lock\n- Also known as a write lock\n- If a transaction is to write to an item X it must hold an\nexclusive lock",
    "zh": "8\n共享锁和独占锁\n二元锁限制太多\n- 最多一个事务可以持有锁\n共享锁\n- 也称为读锁\n- 多个事务可以持有数据的共享锁\n项目 X 如果他们都仅出于阅读目的访问 X\n专属锁\n- 也称为写锁\n- 如果一个事务要写入一个项目 X，它必须持有一个\n独占锁"
  },
  "16-9": {
    "en": "9\nShared and ExclusiveLocks\n·Lock (x)\nThree possible states: read-locked, write-locked and\nunlocked\nThreeoperations\nread lock (x)\nwrite lock (x)\nunlock (x)\nOne possible way of implementing the above three\noperations is to keep track of the number of\ntransactionsthatholdasharedlockonanitem\n-no_of_reads(x)",
    "zh": "9\n共享锁和独占锁\n·锁（x）\n三种可能的状态：读锁定、写锁定和\n解锁\n三操作\n读锁（x）\n写锁（x）\n解锁（x）\n实现上述三种方法的一种可能方法\n操作的目的是跟踪操作的数量\n持有某个项目的共享锁的交易\n-读取次数(x)"
  },
  "16-10": {
    "en": "10\nread_lock(x)\nwhile(LOCK(X)\nwritelock) sleep();\nif\n(LOCK(X)\nunlocked)\nLOCK(X)\n=readLocked;\nnoOfReads（x)=1;\nelse if (LOCK(x)\nreadLocked)\nnoOfReads（x)++;",
    "zh": "10\n读锁(x)\n而（锁定（X）\n写锁）睡眠（）；\n如果\n（锁定（X）\n解锁）\n锁(X)\n=读锁定；\n读取次数（x）=1；\n否则如果（锁定（x）\n读锁定）\n读取次数（x)++;"
  },
  "16-11": {
    "en": "11\nwrite_lock(x)\nwhile (LOCK (X)\n!= unlocked) sleep();\nif\n(LOCK (X)\n二=\nunlocked)\nLOCK (X)\n= writeLocked;\nCould probably get away with the following.\nwhile  (LOCK(X)\n!= unlocked)\nsleep() ;\nLOCK(x) = writeLocked;",
    "zh": "11\n写锁（x）\n同时（锁定（X）\n!= 解锁） sleep();\n如果\n（锁定（X）\n二=\n解锁）\n锁定（X）\n= 写锁定；\n可能可以摆脱以下情况。\n而（锁定（X）\n!= 解锁）\n睡眠（）；\nLOCK(x) = 写锁定；"
  },
  "16-12": {
    "en": "12\nswitch (LOCK(x))\nunlock(x)\ncase writeLocked\nLOCK (X)\n: unlocked;\n=\nwake\none of the sleeping\nup\ntransactions, if any\nbreak;\ncase\nreadLocked\nnoOfReads(x)--;\nif\n(noOfReads (x)\n==0)\nLOCK (X)\n: unlocked;\nwake\nup\ncall to sleepers\nbreak;",
    "zh": "12\n开关（锁定（x））\n解锁(x)\n案例写锁定\n锁定（X）\n：解锁；\n=\n醒来\n其中一个正在睡觉的\n向上\n交易，如果有的话\n打破；\n案例\n读锁定\nnoOfReads(x)--;\n如果\n（读取次数 (x)\n==0)\n锁定（X）\n：解锁；\n醒来\n向上\n呼唤沉睡者\n打破；"
  },
  "16-13": {
    "en": "13\nLock Conversion\nA transaction that already holds a lock on\nan item can be allowed, under certain\nconditions, to convert the lock from one\nlocked state to another\nIf a transaction T is the only transaction\nholding a read lock on an item it can\nupgrade it to a write lock\nA transaction may initially hold a write lock\non an item and then later downgrade it to\na read lock.",
    "zh": "13\n锁定转换\n已经持有锁的事务\n在一定条件下，可以允许某项\n条件，将锁从一个转换为\n锁定状态到另一个\n如果交易T是唯一的交易\n对它可以的项目持有读锁\n升级为写锁\n事务最初可能持有写锁\n上一个项目，然后将其降级为\n读锁。"
  },
  "16-14": {
    "en": "14\nLOCKINGGRANULARITY",
    "zh": "14\n锁定粒度"
  },
  "16-15": {
    "en": "15\nGranularitities\nA database item for locking purposes can be:\n-Adatabaserecord\n-Afieldvalueofa databaserecord\n- A disk block\n- A whole file\n- The whole database\nFine granularity\n- Small item sizes\nCoarse granularity\n- Large item sizes",
    "zh": "15\n粒度\n用于锁定目的的数据库项可以是：\n-数据库记录\n-数据库记录的字段值\n- 一个磁盘块\n- 整个文件\n- 整个数据库\n细粒度\n- 小物品尺寸\n粗粒度\n- 大尺寸物品"
  },
  "16-16": {
    "en": "16\nFinevscoarsegranularity\nThe coarser the granularity the lower is the\ndegree of concurrency permitted\nExample: Granularity level is a disk block\n- When a transaction T1 wishes to lock a\nrecord A it must lock the whole disk block X\n- If another transaction T2 wishes to lock a\ndifferent record B in the same block X it is\nforced to wait\n- If the granularity level was a record then T2\nwill be able to proceed as it will be locking a\ndifferent item",
    "zh": "16\n细粒度和粗粒度\n粒度越粗，粒度越低\n允许的并发度\n示例：粒度级别是磁盘块\n- 当事务 T1 希望锁定\n记录A它必须锁定整个磁盘块X\n- 如果另一个事务 T2 希望锁定\n同一块X中的不同记录B\n被迫等待\n- 如果粒度级别是记录，则 T2\n将能够继续，因为它将锁定\n不同的项目"
  },
  "16-17": {
    "en": "17\nFinevs coarsegranularity\nThe finer the granularity the larger is the\nnumber of active locks to be handled by\nthe lock manager\n- More lock and unlock operations => higher\noverhead\n- More storage space required for the lock table",
    "zh": "17 号\n细粒度\n粒度越细越大\n要处理的活动锁的数量\n锁管理器\n- 更多的锁定和解锁操作=>更高\n开销\n- 锁表需要更多的存储空间"
  },
  "16-18": {
    "en": "18\nFine vs coarse granularity\nWhat is the best level of granularity?\nDepends on the type of transactions\ninvolved\n- If a transaction typically accesses a small\nnumber of records it is better to have the\nlocking granularity to be a single record\n- If a transaction typically accesses many\nrecords in the same file it is better to have the\nlocking granularity to be a disk block or a file\nSome locking protocols support multiple\ngranularity level locking",
    "zh": "18\n细粒度与粗粒度\n最好的粒度级别是多少？\n取决于交易类型\n涉及\n- 如果一个事务通常访问一个小的\n记录数最好有\n锁定粒度为单个记录\n- 如果一个事务通常访问多个\n记录在同一个文件中，最好有\n锁定粒度为磁盘块或文件\n一些锁定协议支持多个\n粒度级锁定"
  },
  "16-19": {
    "en": "WhatAboutSerialisability?\n19\nUse of binary locks or shared/exclusive locks\ndoes not guarantee serialisability on its own\n· Add locking to the sell and buy transactions..\nsell ()\nbuy ()\nL\nread lock(cb);\nread lock(cb) ;\nread item(cb);\nread item(cb);\ncb= cb + 100000;\ncb= cb - 80000;\nunlock(cb);\nunlock(cb);\nwrite lock(cb) ;\nwrite lock(cb) ;\nwrite item(cb) ;\nwrite item(cb) ;\nunlock(cb);\nunlock(cb);\n1;\n!{",
    "zh": "可串行化怎么样？\n19\n使用二元锁或共享/排他锁\n本身不保证可序列化\n· 为买卖交易添加锁定。\n卖（）\n购买（）\nL\n读锁（cb）；\n读锁(cb);\n读取项目（cb）；\n读取项目（cb）；\nCB = CB + 100000;\nCB=CB-80000；\n解锁（cb）；\n解锁（cb）；\n写锁(cb);\n写锁(cb);\n写项目(cb);\n写项目(cb);\n解锁（cb）；\n解锁（cb）；\n1;\n！{"
  },
  "16-20": {
    "en": "sell\nbuy\ndb (cb)\nsell (cb)\nbuy (cb)\nrl\nread_lock (cb)\n1\nn/a\nread_item (cb)\n0\n0\n?\n1\nn/a\ncb=cb+100000\n0\n100,000\n?\n1\nn/a\nread_lock (cb);\n2\nn/a\nunlock (cb)\n1\nn/a\nread_item (cb)\n0\n100,000\n0\n1\nn/a\ncb = cb-80000\n0\n100,000\n-80,000\n1\nn/a\nunlock(cb);\n0\nfree\nwrite_lock (cb);\n0\nsell\nwrite_item (cb)\n100,000\n100,000\n-80,000\n0\nsell\nunlock (cb)\n0\nfree\nwrite_lock(cb);\n0\nbuy\nwrite_item (cb)\n-80,000\n100,000\n-80,000\n0\nbuy\nunlock (cb);\n0\nfree\nNotablindbitofdifference.",
    "zh": "卖\n买\n分贝（CB）\n出售（CB）\n购买（CB）\nRL\n读锁（cb）\n1\n不适用\n读取项目 (cb)\n0\n0\n？\n1\n不适用\nCB=CB+100000\n0\n100,000\n？\n1\n不适用\n读锁（cb）；\n2\n不适用\n解锁（CB）\n1\n不适用\n读取项目 (cb)\n0\n100,000\n0\n1\n不适用\nCB=CB-80000\n0\n100,000\n-80,000\n1\n不适用\n解锁（cb）；\n0\n免费\n写锁（cb）；\n0\n卖\n写项目 (cb)\n100,000\n100,000\n-80,000\n0\n卖\n解锁（CB）\n0\n免费\nwrite_lock(cb);\n0\n买\n写项目 (cb)\n-80,000\n100,000\n-80,000\n0\n买\n解锁（cb）；\n0\n免费\n不是盲目的差异。"
  },
  "16-21": {
    "en": "21\n2PL:TWOPHASELOCKING",
    "zh": "21\n2PL：两相锁定"
  },
  "16-22": {
    "en": "22\nTwo-PhaseLocking\nHowever, it turns out there is a really\nsimple protocol that guarantees\nserialisability if all transactions follow it.\nAll locking operations precede the first\nunlock operation.\n- An expanding or growing phase (phase one)\n- A shrinking phase (phase two)",
    "zh": "22\n两相锁定\n然而事实证明确实有一个\n简单的协议保证\n如果所有事务都遵循它，则可串行化。\n所有锁定操作都先于第一个操作\n解锁操作。\n- 扩展或成长阶段（第一阶段）\n- 收缩阶段（第二阶段）"
  },
  "16-23": {
    "en": "23\nTwo-Phase Locking\nA transaction following the protocol is divided\ninto two phases\nExpanding or growing phase\n- New locks on items can be acquired but none can\nbereleased\n- If lock conversion is allowed then upgrading of\nlocks (read-locked to write-locked) must be\ncarried out during this phase\nShrinking phase\n- Existing locks can be released but no new locks\ncan be acquired\n- If lock conversion is allowed then downgrading of\nlocks (write-locked to read-locked) must be\ncarried out during this phase",
    "zh": "23\n两相锁定\n遵循协议的交易被划分\n分为两个阶段\n扩张或成长阶段\n- 可以获取物品上的新锁，但没有一个可以获取\n被释放\n- 如果允许锁转换，则升级\n锁（读锁定到写锁定）必须是\n这一阶段进行的\n收缩期\n- 可以释放现有的锁，但不能释放新的锁\n可以获取\n- 如果允许锁定转换，则降级\n锁（写锁定到读锁定）必须是\n这一阶段进行的"
  },
  "16-24": {
    "en": "24\nTwo-PhaseLocking\n· Locking/unlocking instructions do not have\nto sequential (or grouped together), other\nactivities can take place in-between\nlocking/unlocking instructions.\nAs long as all locking is completed before\nthe first unlock, we are following the TPL\nprotocol.",
    "zh": "24\n两相锁定\n· 没有上锁/解锁指令\n顺序（或组合在一起），其他\n活动可以在中间进行\n锁定/解锁指令。\n只要之前所有的加锁都完成了\n首次解锁，我们遵循TPL\n协议。"
  },
  "16-25": {
    "en": "Applying 2PL to sell and buy\n25\nsell ()\nbuy ()\n{\n{\nread lock(cb);\nread lock(cb);\nwrite lock(cb);\nwrite lock(cb) ;\nread item(cb);\nread item(cb);\ncb= cb + 100000;\ncb= cb - 80000;\nwrite item(cb);\nwrite item(cb);\nunlock(cb);\nunlock(cb);\nunlock(cb);\nunlock(cb);\nOrdering our locks/unlocks into expanding\nshrinking phases.\nAs you can see, we are asking for a\nread_lock and then upgrading immediately\nto a write lock.",
    "zh": "应用 2PL 进行销售和购买\n25\n卖（）\n购买（）\n{\n{\n读锁（cb）；\n读锁（cb）；\n写锁（cb）；\n写锁(cb);\n读取项目（cb）；\n读取项目（cb）；\nCB = CB + 100000;\nCB=CB-80000；\n写入项目（cb）；\n写入项目（cb）；\n解锁（cb）；\n解锁（cb）；\n解锁（cb）；\n解锁（cb）；\n订购我们的锁/解锁以扩展\n收缩阶段。\n如您所见，我们要求\nread_lock然后立即升级\n到写锁。"
  },
  "16-26": {
    "en": "Applying 2PL tosell and buy\n26\nsell()\nbuy ()\n{\n{\nread lock(cb);\nread lock(cb);\nwrite lock(cb);\nwrite lock(cb);\nread item(cb);\nread item(cb);\ncb= cb + 100000;\ncb= cb - 80000;\nwrite item(cb);\nwrite item(cb);\nunlock(cb);\nunlock(cb);\nunlock(cb);\nunlock(cb);\nJust ask for a write lock to begin with.\nThe two “unlocks\" at the end of both are remnants\nfrom asking for a read_lock, unlocking it, and then\nasking for a write_lock, and unlocking it.\nJust do one unlock to match the single write_lock.",
    "zh": "应用 2PL 进行销售和购买\n26\n卖（）\n购买（）\n{\n{\n读锁（cb）；\n读锁（cb）；\n写锁（cb）；\n写锁（cb）；\n读取项目（cb）；\n读取项目（cb）；\nCB = CB + 100000;\nCB=CB-80000；\n写入项目（cb）；\n写入项目（cb）；\n解锁（cb）；\n解锁（cb）；\n解锁（cb）；\n解锁（cb）；\n只需首先请求一个写锁即可。\n结尾处的两个“解锁”都是残片\n从请求 read_lock、解锁它，然后\n请求 write_lock 并解锁它。\n只需执行一次解锁即可匹配单个 write_lock。"
  },
  "16-27": {
    "en": "27\nApplying2PL tosell andbuy\nsell ()\nbuy ()\nwrite lock(cb);\nwrite lock(cb);\nread item(cb);\nread item(cb);\ncb= cb + 100000;\ncb= cb - 80000;\nwrite item(cb);\nwrite item(cb);\nunlock(cb);\nunlock(cb);\nThis is a bit trivial, as it looks like we are\nenforcing mutual exclusion via\nsemaphores.",
    "zh": "27\n应用 2PL 进行买卖\n卖（）\n购买（）\n写锁（cb）；\n写锁（cb）；\n读取项目（cb）；\n读取项目（cb）；\nCB = CB + 100000;\nCB=CB-80000；\n写入项目（cb）；\n写入项目（cb）；\n解锁（cb）；\n解锁（cb）；\n这有点微不足道，因为看起来我们就是这样\n通过强制相互排斥\n信号量。"
  },
  "16-28": {
    "en": "28\nsell\nbuy\ndb (cb)\nsell (cb)\nbuy\nwl\n(cb)\nwrite_lock(cb)\n0\n？\n?\nsell\nread_item (cb)\n0\n0\n?\nsell\ncb=cb+100000\n0\n100,000\n？\nsell\nwrite_lock (cb);\nsell\nwrite_item(cb)\n100,000\n100,000\nsell\nunlock (cb)\n100,000\n100,000\nfree\nwrite_lock(cb);\nbuy\nread_item (cb)\n100,000\n100,000\n100,000\nbuy\ncb=cb-80000\n100,000\n100,000\n20,000\nbuy\nwrite_item (cb)\n20,000\n100,000\n20,000\nbuy\nunlock (cb);\nfree\nwrite_lock (cb); here buy has to wait/sleep until sell has unlocked cb.\nwrite_lock(cb); this is the completion of buy's write_lock request.\nNow that sell has unlocked cb, buy will be woken up and obtain the\nwrite_lock.",
    "zh": "28\n卖\n买\n分贝（CB）\n出售（CB）\n买\n维\n（CB）\n写锁（cb）\n0\n？\n？\n卖\n读取项目 (cb)\n0\n0\n？\n卖\nCB=CB+100000\n0\n100,000\n？\n卖\n写锁（cb）；\n卖\n写项目（cb）\n100,000\n100,000\n卖\n解锁（CB）\n100,000\n100,000\n免费\nwrite_lock(cb);\n买\n读取项目 (cb)\n100,000\n100,000\n100,000\n买\nCB=CB-80000\n100,000\n100,000\n20,000\n买\n写项目 (cb)\n20,000\n100,000\n20,000\n买\n解锁（cb）；\n免费\n写锁（cb）；在这里，买入必须等待/休眠，直到卖出解锁CB。\nwrite_lock(cb);这样就完成了buy的write_lock请求。\n现在sell已经解锁了cb，buy会被唤醒并获得\n写锁。"
  },
  "16-29": {
    "en": "29\nDEADLOCK",
    "zh": "29\n僵局"
  },
  "16-30": {
    "en": "30\nDeadlock:The Deadly Embrace\nLet us consider the situation where a\nprocess requires exclusive access to two\n(or more) records.\nBoth Processes A & B wish to access\nrecords 1 & 2",
    "zh": "30\n僵局:致命的拥抱\n让我们考虑一下这样的情况：\n进程需要独占访问两个\n（或更多）记录。\n进程A和B都希望访问\n记录 1 和 2"
  },
  "16-31": {
    "en": "31\nThe Deadly Embrace\nrecordone\nA\nOK.Bmustwait.\nrecord two\nA\nrecord one\nB\nB\nOK.Amustwait.\nrecord two\nrecord one\nA\nNeitherAnorBcancontinue...\nB\nrecordtwo\nB",
    "zh": "31\n致命的拥抱\n记录酮\n一个\n好的，必须等待。\n记录二\n一个\n记录一\n乙\n乙\n好的，必须等待。\n记录二\n记录一\n一个\nAnorB 都无法继续...\n乙\n记录二\n乙"
  },
  "16-32": {
    "en": "32\nThe Deadly Embrace\nConsider transactions\nT1 and T2.\nT1\nT2\nread_lock (Y)\nThere are various\nread _item(Y);\nstrategies to\nread\nd_lock(X);\nsuccessfully overcome\nread_item(X);\nthis problem.\nwrite_lock(X);\nwrite_lock(Y);",
    "zh": "32\n致命的拥抱\n考虑交易\nT1 和 T2。\nT1\nT2\n读锁（Y）\n有各种\n读取_item(Y)；\n策略\n读\nd_lock(X);\n成功克服\n读取项目（X）；\n这个问题。\n写锁（X）；\n写锁（Y）；"
  },
  "16-33": {
    "en": "33\nDeadlock\nT3\nT\nT3\nread_lock(Y)\nread item(Y);\nread_lock(X);\nread _item(X);\nTime\nwrite lock(X);\nwrite_lock(Y);\nT4",
    "zh": "33\n死锁\nT3\n时间\nT3\n读锁（Y）\n读取项目（Y）；\n读锁（X）；\n读取_item(X)；\n时间\n写锁（X）；\n写锁（Y）；\nT4"
  },
  "16-34": {
    "en": "34\nDEADLOCKPREVENTION\nPROTOCOLS",
    "zh": "34\n预防死锁\n协议"
  },
  "16-35": {
    "en": "35\nDeadlock prevention protocols\n· What to do with a transaction involved in a\npossible deadlock situation?\nShould it be blocked and made to wait?\nShould it be aborted?\nShould it preempt and abort another\ntransaction?",
    "zh": "35\n死锁预防协议\n· 如何处理涉及的交易\n可能出现死锁情况？\n是否应该阻止并等待？\n是否应该终止？\n它是否应该抢占并中止另一个\n交易？"
  },
  "16-36": {
    "en": "36\nTiming out locks\nA waiting process will\nonly wait so long. It\nT1\nT2\nread_lock (Y)\nthen \"times out\" and\nread_item(Y);\nrelinquishes any active\nread_lock(X);\nlocks it holds; it then\nread_item(X);\nwaits some arbitrary\nwrite_lock(X);\nwrite_lock(Y);\nlength of time before\ntrying to apply its locks\nagain.",
    "zh": "36\n超时锁\n等待过程将\n只能等那么久。它\nT1\nT2\n读锁（Y）\n然后“超时”并且\n读取项目（Y）；\n放弃任何主动的\n读锁（X）；\n其持有的锁；那么它\n读取项目（X）；\n等待一些任意的\n写锁（X）；\n写锁（Y）；\n之前的时间长度\n尝试应用它的锁\n再次。"
  },
  "16-37": {
    "en": "37\nScript\nTransaction A\nTransaction B\n- Get lock for rec 1\nGet lock for rec 2\n-Get lockfor rec 2\nGet lock for rec 1\n-- Wait...\n- Wait ...\n- Timeout; drop all locks\nTimeout; drop all locks\n- Go to top\n- Go to top\nThe arbitrary amount of time waited should be different for each\ntransaction.\nCanbedifficulttodecideonwhatthisamountof timeshouldbe.",
    "zh": "37\n脚本\n交易A\n交易B\n- 获取记录 1 的锁定\n获取记录 2 的锁定\n- 获取记录 2 的锁定\n获取记录 1 的锁定\n——等等……\n- 等等...\n- 超时；放下所有锁\n超时；放下所有锁\n- 转到顶部\n- 转到顶部\n每个等待的任意时间量应该不同\n交易。\n可能很难决定这个时间应该是多少。"
  },
  "16-38": {
    "en": "38\nwaitaminute...\n·Why would the DBMS decide to abort a\ntransaction when it asks to commit?\nWe've seen how, when handling\ndeadlocks, the DBMS will abort\ntransactions (but those transactions are\nstill \"in the middle\" of their work, and\nhaven't reached the commit point).",
    "zh": "38\n等等...\n·为什么DBMS会决定中止一个\n当它要求提交时事务？\n我们已经看到了处理时如何\n死锁，DBMS 将中止\n交易（但这些交易是\n仍在工作“中间”，并且\n尚未到达提交点）。"
  },
  "16-39": {
    "en": "39\nTiming Out Locks : Broken Locks\n· Some form of timeout may be used to\nprevent clients from locking database\nresources forever.\n- What happens if a lock holder \"dies\"?\nIn combination with AT and the ability to\nabort a client's transaction, a DBMS can\nbreak a client's lock so that other, waiting\nclients can have a chance to access the\nlocked data.",
    "zh": "39\n超时锁：坏锁\n· 某种形式的超时可用于\n防止客户端锁定数据库\n资源永久。\n- 如果锁持有者“死亡”会发生什么？\n与 AT 结合并能够\nDBMS 可以中止客户端的事务\n打破客户端的锁定，以便其他正在等待的客户端\n客户可以有机会访问\n锁定数据。"
  },
  "16-40": {
    "en": "40\nTiming Out Locks : Broken Locks\nBreak locks only when they have timed out and\nsome other transaction is attempting to gain a\nconflicting lock. A lock whose time limit has been\nreached is called vulnerable because a request by\nanother transaction will cause it to be broken.\nA transaction, some of whose locks have been\nbroken, cannot commit because the transaction\nhas not seen a consistent view of the data. This is\nwhy a client request to commit a transaction may\nresult in its being aborted instead.",
    "zh": "40\n超时锁：坏锁\n仅当锁超时并且\n其他一些交易正试图获得\n冲突锁。超过时限的锁\n达到被称为易受攻击，因为请求\n另一笔交易将导致它被破坏。\n一笔交易，其部分锁已被\n损坏，无法提交，因为事务\n还没有看到一致的数据看法。这是\n为什么客户端请求提交事务可能会\n导致其被中止。"
  },
  "16-41": {
    "en": "41\n· This approach is known as \"pessimistic\".\n· We expect trouble, and so we put\nmechanisms in place to avoid it arising.\nThe \"timestamp\" approach is known as\n\"optimistic\".\nIf trouble arises, we detect it and deal with\nthe consequences.",
    "zh": "41\n· 这种方法被称为“悲观”。\n· 我们预计会有麻烦，所以我们把\n制定适当的机制来避免这种情况的发生。\n“时间戳”方法被称为\n“乐观”。\n如果出现问题，我们会发现并处理\n后果。"
  },
  "16-42": {
    "en": "42\nDon't Forget...\nPlease send me topics for the revision\nsession on Friday\nHad a few already!\n- Hashing\n- Access Routines\nm.broadbent@lancaster.ac.uk",
    "zh": "42\n别忘了...\n请给我发送修改主题\n周五会议\n已经有几个了！\n- 哈希\n- 访问例程\nm.broadbent@lancaster.ac.uk"
  },
  "16-43": {
    "en": "43\nTHEEND",
    "zh": "43\n最后"
  },
  "16-44": {
    "en": "44\nAPPENDIX:ANOTHERSTATEMENT\nOFTHELOCKALGORITHMS",
    "zh": "44\n附录：另一声明\n锁定算法"
  },
  "16-45": {
    "en": "45\nSharedandExclusiveLocks\nread lock (x)\nB:if LOCK(x) = “unlocked\"\nthen\nbegin\nLOcK(x) ← “read-locked\"\nno of reads(x)←1\nend;\nelse if LocK(x) = “read-locked\"\nthen no of reads(x)← no of reads(x)+ 1\nelse\nbegin\nwait (until LOCK(x) = “unlocked\" and\nthe lock manager wakes up the\ntransaction);\ngo to B\nend;",
    "zh": "45\n共享锁和独占锁\n读锁（x）\nB：如果 LOCK(x) =“解锁”\n那么\n开始\nLocK(x) ← “读锁定”\n读取数(x)←1\n结束；\n否则如果 LockK(x) = “读锁定”\n那么读取次数(x)← 读取次数(x)+ 1\n否则\n开始\n等待（直到 LOCK(x) =“解锁”并且\n锁管理器唤醒\n交易）；\n去B\n结束；"
  },
  "16-46": {
    "en": "46\nShared and Exclusive Locks\nwrite lock (x)\nB:if LOCK(x) = “unlocked\"\nthen LOCK (X)\n个\nwrite-locked\"\nelse\nbegin\nwait\nthe lock manager wakes up the\ntransaction) ;\ngo to B\nend;",
    "zh": "46\n共享锁和独占锁\n写锁（x）\nB：如果 LOCK(x) =“解锁”\n然后锁定（X）\n个\n写锁定”\n否则\n开始\n等待\n锁管理器唤醒\n交易）；\n去B\n结束；"
  },
  "16-47": {
    "en": "47\nShared and Exclusive Locks\nunlock(x)\nif LocK(x)=“write-locked\"\nthen\nbegin\nLOCK(x) ←“unlocked\"\nwakeup one of the waiting transactions, if any\nend;\nelse if LocK(x) =“read-locked\"\nthen\nbegin\nno_of_reads(x)← no_of_reads(x)-1\nif no_of_reads(x)=0\nthen\nbegin\nLOCK(x) =“unlocked\"\nwakeup one of the waiting transactions,\nif any\nend;\nend;",
    "zh": "47\n共享锁和独占锁\n解锁(x)\nif LockK(x)=“写锁定”\n那么\n开始\nLOCK(x) ←“解锁”\n唤醒正在等待的事务之一（如果有）\n结束；\nelse if LockK(x) =“读锁定”\n那么\n开始\nno_of_reads(x)← no_of_reads(x)-1\n如果 no_of_reads(x)=0\n那么\n开始\nLOCK(x) =“解锁”\n唤醒等待的交易之一，\n如果有的话\n结束；\n结尾;"
  }
};
