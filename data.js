window.REVIEW_CHAPTERS = [
  {
    id: 1,
    part: "I",
    file: "1 Relational Model.pdf",
    title: "Relational Model",
    zhTitle: "关系模型",
    pages: 41,
    focus: [
      "把数据库理解为一组 relation/table；每张表由 attributes/columns 和 tuples/rows 构成。",
      "掌握 relation schema 与 relation instance 的区别：schema 是结构，instance 是某一时刻的数据。",
      "重点看 key、candidate key、primary key、foreign key，以及 integrity constraints 如何保证数据正确。",
      "关系模型的考试题常让你从业务描述中识别表、属性、主键、外键和约束。"
    ],
    english: [
      "Relation, attribute, tuple, domain, schema, instance.",
      "Candidate key, primary key, foreign key, referential integrity.",
      "Relational databases separate logical structure from physical storage.",
      "Constraints are part of the model, not only application code."
    ],
    terms: [
      ["relation", "关系/表"],
      ["tuple", "元组/一行记录"],
      ["attribute", "属性/列"],
      ["domain", "属性取值域"],
      ["candidate key", "候选键"],
      ["primary key", "主键"],
      ["foreign key", "外键"],
      ["referential integrity", "参照完整性"]
    ],
    ranges: [
      ["1-8", "关系模型的基本概念：表、行、列、域。"],
      ["9-20", "键与完整性约束：候选键、主键、外键。"],
      ["21-33", "从现实业务到关系结构的表达方式。"],
      ["34-41", "复习时尝试自己画 schema，并标出约束。"]
    ],
    quiz: [
      "What is the difference between a schema and an instance?",
      "Why can a table have several candidate keys but only one chosen primary key?",
      "How does a foreign key enforce referential integrity?"
    ]
  },
  {
    id: 2,
    part: "I",
    file: "2 Relational Algebra.pdf",
    title: "Relational Algebra",
    zhTitle: "关系代数",
    pages: 81,
    focus: [
      "关系代数是 SQL 的理论基础，题目通常考你用 operators 表达查询逻辑。",
      "必须熟练区分 selection σ（选行）和 projection π（选列）。",
      "join、cartesian product、union、difference、rename 是组合查询的核心。",
      "复习时把自然语言查询先拆成过滤、连接、投影三步。"
    ],
    english: [
      "Selection filters rows; projection chooses columns.",
      "Join combines tuples that satisfy a condition.",
      "Union, intersection and difference require compatible schemas.",
      "Rename is useful for self-joins and disambiguating attributes."
    ],
    terms: [
      ["selection", "选择/筛选行"],
      ["projection", "投影/选择列"],
      ["cartesian product", "笛卡尔积"],
      ["theta join", "条件连接"],
      ["natural join", "自然连接"],
      ["union compatible", "并相容"],
      ["rename", "重命名"],
      ["division", "除法运算"]
    ],
    ranges: [
      ["1-12", "运算符总览与查询表达式读法。"],
      ["13-36", "selection、projection、rename、set operations。"],
      ["37-62", "product 与 join 的推导，尤其注意连接条件。"],
      ["63-81", "复杂查询组合；考前多练从英文题目写表达式。"]
    ],
    quiz: [
      "How is selection different from projection?",
      "When are two relations union compatible?",
      "Why is rename needed in a self-join?"
    ]
  },
  {
    id: 3,
    part: "I",
    file: "3 SQL.pdf",
    title: "Structured Query Language (SQL)",
    zhTitle: "SQL 结构化查询语言",
    pages: 69,
    focus: [
      "SQL 复习按 SELECT-FROM-WHERE-GROUP BY-HAVING-ORDER BY 的执行含义来记。",
      "重点掌握 join、subquery、aggregation、NULL、constraint 和 view。",
      "GROUP BY 后 SELECT 中只能放分组列或聚合结果；HAVING 过滤组，WHERE 过滤行。",
      "期末常考把自然语言需求写成 SQL，以及解释查询结果为什么包含或排除某些行。"
    ],
    english: [
      "SELECT projects values, FROM forms row sources, WHERE filters rows.",
      "GROUP BY partitions rows; HAVING filters groups.",
      "INNER JOIN removes non-matching rows; OUTER JOIN preserves unmatched rows.",
      "NULL uses three-valued logic: true, false and unknown."
    ],
    terms: [
      ["SELECT", "选择输出列/表达式"],
      ["WHERE", "行级过滤"],
      ["GROUP BY", "分组"],
      ["HAVING", "组级过滤"],
      ["aggregate function", "聚合函数"],
      ["subquery", "子查询"],
      ["outer join", "外连接"],
      ["NULL", "空值/未知值"]
    ],
    ranges: [
      ["1-10", "SQL 语法框架与关系模型对应关系。"],
      ["11-30", "单表查询、过滤、排序、聚合。"],
      ["31-50", "多表连接、子查询、集合操作。"],
      ["51-69", "约束、更新、视图和常见陷阱。"]
    ],
    quiz: [
      "What is the difference between WHERE and HAVING?",
      "How does an OUTER JOIN differ from an INNER JOIN?",
      "Why can NULL make comparisons return UNKNOWN?"
    ]
  },
  {
    id: 4,
    part: "I",
    file: "4 Why Databases.pdf",
    title: "Why Databases?",
    zhTitle: "为什么需要数据库",
    pages: 46,
    focus: [
      "理解数据库相对文件系统的优势：共享、并发、持久化、完整性、安全和恢复。",
      "DBMS 管理数据定义、查询、事务、权限和备份恢复。",
      "考试常让你解释为什么不用普通文件，或者说明 DBMS 解决了哪些数据管理问题。",
      "把 data independence 作为核心思想：应用不必知道底层存储细节。"
    ],
    english: [
      "A DBMS provides controlled, shared and persistent access to data.",
      "Data independence reduces coupling between applications and storage.",
      "Transactions protect correctness during concurrent access and failures.",
      "Databases support integrity, security, recovery and efficient queries."
    ],
    terms: [
      ["DBMS", "数据库管理系统"],
      ["data independence", "数据独立性"],
      ["concurrency", "并发"],
      ["transaction", "事务"],
      ["recovery", "恢复"],
      ["integrity", "完整性"],
      ["security", "安全性"],
      ["metadata", "元数据"]
    ],
    ranges: [
      ["1-12", "数据库解决的问题与文件系统局限。"],
      ["13-28", "DBMS 的核心能力：查询、约束、共享和安全。"],
      ["29-39", "并发、事务和故障恢复的必要性。"],
      ["40-46", "从应用开发角度理解数据独立性。"]
    ],
    quiz: [
      "What problems arise when many users update shared file data?",
      "What does data independence mean?",
      "Why is recovery a database responsibility?"
    ]
  },
  {
    id: 5,
    part: "I",
    file: "5 Schemas and Views.pdf",
    title: "Schemas and Views",
    zhTitle: "模式与视图",
    pages: 21,
    focus: [
      "区分 external、conceptual、internal 三层 schema。",
      "view 是从基本表导出的虚拟表，常用于简化查询和控制访问。",
      "理解 logical data independence：概念结构变化时，外部视图和应用尽量不受影响。",
      "复习视图时要问：它隐藏了什么？它能不能更新？它提升了什么安全性？"
    ],
    english: [
      "The three-schema architecture separates user views, logical design and storage.",
      "A view is a derived relation defined by a query.",
      "Views simplify access and can restrict what users see.",
      "Some views are not directly updatable."
    ],
    terms: [
      ["external schema", "外模式/用户视图"],
      ["conceptual schema", "概念模式"],
      ["internal schema", "内模式/存储模式"],
      ["view", "视图"],
      ["logical data independence", "逻辑数据独立性"],
      ["physical data independence", "物理数据独立性"]
    ],
    ranges: [
      ["1-7", "三层模式结构。"],
      ["8-14", "视图的定义、用途和查询方式。"],
      ["15-21", "数据独立性与视图更新限制。"]
    ],
    quiz: [
      "How is a view different from a base table?",
      "Which schema level describes physical storage?",
      "Why can views improve security?"
    ]
  },
  {
    id: 6,
    part: "I",
    file: "6 JDBC.pdf",
    title: "JDBC",
    zhTitle: "JDBC 数据库连接",
    pages: 44,
    focus: [
      "JDBC 是 Java 程序访问数据库的标准接口。",
      "典型流程：加载驱动/建立连接、创建 statement、执行 SQL、处理 result set、关闭资源。",
      "PreparedStatement 用参数占位符，能减少 SQL injection 风险并提升可维护性。",
      "考试常考代码顺序、异常处理和 ResultSet 的读取方式。"
    ],
    english: [
      "JDBC connects Java applications to relational databases.",
      "A Connection represents a session with the database.",
      "PreparedStatement separates SQL structure from parameter values.",
      "ResultSet is traversed row by row."
    ],
    terms: [
      ["JDBC", "Java 数据库连接"],
      ["Connection", "连接对象"],
      ["Statement", "SQL 执行对象"],
      ["PreparedStatement", "预编译语句"],
      ["ResultSet", "结果集"],
      ["SQL injection", "SQL 注入"],
      ["transaction control", "事务控制"]
    ],
    ranges: [
      ["1-10", "JDBC 角色与连接流程。"],
      ["11-24", "Statement、PreparedStatement 与参数。"],
      ["25-36", "ResultSet 读取与异常处理。"],
      ["37-44", "事务提交、回滚和资源关闭。"]
    ],
    quiz: [
      "Why is PreparedStatement preferred for user input?",
      "What does ResultSet.next() do?",
      "When should a JDBC program commit or rollback?"
    ]
  },
  {
    id: 7,
    part: "I",
    file: "7 Normalisation.pdf",
    title: "Normalisation",
    zhTitle: "规范化",
    pages: 43,
    focus: [
      "规范化的目标是减少 redundancy 和 update anomaly。",
      "Functional dependency 是判断范式的基础：X -> Y 表示 X 的值决定 Y 的值。",
      "理解 partial dependency、transitive dependency 和 lossless decomposition。",
      "题目常给一个关系和依赖集，让你判断是否满足 1NF/2NF/3NF。"
    ],
    english: [
      "Normalisation structures relations to reduce redundancy and anomalies.",
      "A functional dependency X -> Y means X determines Y.",
      "A decomposition should be lossless and preferably dependency preserving.",
      "Keys and dependencies drive normal form analysis."
    ],
    terms: [
      ["normalisation", "规范化"],
      ["functional dependency", "函数依赖"],
      ["redundancy", "冗余"],
      ["update anomaly", "更新异常"],
      ["partial dependency", "部分依赖"],
      ["transitive dependency", "传递依赖"],
      ["lossless decomposition", "无损分解"]
    ],
    ranges: [
      ["1-10", "为什么需要规范化：异常与冗余。"],
      ["11-24", "函数依赖、键和闭包思路。"],
      ["25-35", "分解关系时检查无损和依赖保持。"],
      ["36-43", "范式判断题的解题流程。"]
    ],
    quiz: [
      "What is an update anomaly?",
      "What does X -> Y mean in a functional dependency?",
      "Why is lossless decomposition important?"
    ]
  },
  {
    id: 8,
    part: "I",
    file: "8 Second Normal Form.pdf",
    title: "Second Normal Form",
    zhTitle: "第二范式",
    pages: 70,
    focus: [
      "2NF 建立在 1NF 基础上，要求非主属性完全依赖于整个候选键。",
      "只有复合键时 partial dependency 才是主要风险。",
      "如果非主属性只依赖复合键的一部分，就违反 2NF。",
      "复习时先找候选键，再标出每个非主属性依赖哪些属性。"
    ],
    english: [
      "Second normal form removes partial dependencies on a candidate key.",
      "Partial dependency matters when a key is composite.",
      "A non-prime attribute must depend on the whole key.",
      "Decomposition separates facts about different entities."
    ],
    terms: [
      ["1NF", "第一范式"],
      ["2NF", "第二范式"],
      ["composite key", "复合键"],
      ["prime attribute", "主属性"],
      ["non-prime attribute", "非主属性"],
      ["partial dependency", "部分依赖"],
      ["full dependency", "完全依赖"]
    ],
    ranges: [
      ["1-15", "从 1NF 到 2NF 的动机。"],
      ["16-38", "复合键与部分依赖的识别。"],
      ["39-58", "把违反 2NF 的关系分解。"],
      ["59-70", "练习：从依赖集判断 2NF。"]
    ],
    quiz: [
      "When can partial dependency occur?",
      "What is a non-prime attribute?",
      "How do you fix a relation that violates 2NF?"
    ]
  },
  {
    id: 9,
    part: "I",
    file: "9 3NF and BCNF.pdf",
    title: "3NF and BCNF",
    zhTitle: "第三范式与 BCNF",
    pages: 43,
    focus: [
      "3NF 主要处理 transitive dependency：非主属性不应依赖另一个非主属性。",
      "BCNF 更严格：每个非平凡函数依赖 X -> Y 中，X 都必须是 superkey。",
      "3NF 分解通常更容易保持依赖，BCNF 分解可能牺牲 dependency preservation。",
      "考试要能判断某个依赖是否违反 3NF/BCNF，并给出分解。"
    ],
    english: [
      "3NF removes problematic transitive dependencies.",
      "BCNF requires every determinant to be a superkey.",
      "BCNF is stricter than 3NF.",
      "A decomposition can be lossless but not dependency preserving."
    ],
    terms: [
      ["3NF", "第三范式"],
      ["BCNF", "Boyce-Codd 范式"],
      ["superkey", "超键"],
      ["determinant", "决定因素"],
      ["transitive dependency", "传递依赖"],
      ["dependency preservation", "依赖保持"],
      ["non-trivial FD", "非平凡函数依赖"]
    ],
    ranges: [
      ["1-10", "3NF 的定义与传递依赖。"],
      ["11-24", "BCNF 的定义与更严格之处。"],
      ["25-35", "分解策略：无损与依赖保持。"],
      ["36-43", "3NF/BCNF 判断练习。"]
    ],
    quiz: [
      "Why is BCNF stricter than 3NF?",
      "What is a superkey?",
      "Can a BCNF decomposition lose dependency preservation?"
    ]
  },
  {
    id: 10,
    part: "I",
    file: "10 ER model.pdf",
    title: "ER Model",
    zhTitle: "ER 模型",
    pages: 42,
    focus: [
      "ER 模型把现实世界抽象为 entities、attributes 和 relationships。",
      "重点掌握 cardinality、participation、weak entity 和 identifying relationship。",
      "从 ER 图转关系表：实体变表，关系按一对一/一对多/多对多选择外键或新表。",
      "期末常考根据文字画 ER 图，或把 ER 图转换成 relational schema。"
    ],
    english: [
      "Entities have attributes; relationships connect entity sets.",
      "Cardinality describes how many instances can participate.",
      "Weak entities depend on owner entities.",
      "Many-to-many relationships usually become separate relations."
    ],
    terms: [
      ["entity", "实体"],
      ["attribute", "属性"],
      ["relationship", "联系"],
      ["cardinality", "基数"],
      ["participation", "参与约束"],
      ["weak entity", "弱实体"],
      ["identifying relationship", "标识联系"],
      ["ER diagram", "实体联系图"]
    ],
    ranges: [
      ["1-9", "ER 模型元素：实体、属性、联系。"],
      ["10-24", "基数、参与、弱实体。"],
      ["25-35", "ER 图到关系模式的转换。"],
      ["36-42", "综合建模题复习。"]
    ],
    quiz: [
      "How do you map a many-to-many relationship to tables?",
      "What makes an entity weak?",
      "What is the difference between cardinality and participation?"
    ]
  },
  {
    id: 11,
    part: "II",
    file: "11 Files.pdf",
    title: "Physical Access: Files",
    zhTitle: "物理访问：文件",
    pages: 37,
    focus: [
      "从逻辑表进入物理存储：记录如何放在 blocks/pages 中。",
      "理解 heap file、sorted file、record layout、blocking factor 和 I/O cost。",
      "数据库性能题通常把磁盘 I/O 次数作为主要成本。",
      "顺序扫描、插入、删除、查找在不同文件组织下成本不同。"
    ],
    english: [
      "Files store records in disk blocks or pages.",
      "Heap files are simple for insertion but expensive for search.",
      "Sorted files help range queries but make insertion harder.",
      "I/O cost dominates many physical access algorithms."
    ],
    terms: [
      ["block/page", "磁盘块/页"],
      ["record", "记录"],
      ["heap file", "堆文件"],
      ["sorted file", "有序文件"],
      ["blocking factor", "块因子"],
      ["I/O cost", "输入输出成本"],
      ["record layout", "记录布局"]
    ],
    ranges: [
      ["1-8", "物理存储的基本单位。"],
      ["9-20", "记录布局、页、块因子。"],
      ["21-31", "heap/sorted file 的操作成本。"],
      ["32-37", "用 I/O 次数比较策略。"]
    ],
    quiz: [
      "Why is disk I/O often the main cost?",
      "How does a heap file differ from a sorted file?",
      "What is blocking factor?"
    ]
  },
  {
    id: 12,
    part: "II",
    file: "12 Secondary Files.pdf",
    title: "Secondary Files",
    zhTitle: "辅助文件与索引基础",
    pages: 39,
    focus: [
      "Secondary access structures 用来避免全表扫描。",
      "索引项通常包含 search key 和 pointer。",
      "Primary、clustering、secondary index 的区别要按数据文件是否有序、索引是否决定记录物理顺序来理解。",
      "稠密索引和稀疏索引的空间与查找成本不同。"
    ],
    english: [
      "Indexes map search keys to record locations.",
      "Dense indexes have an entry for every search-key value or record.",
      "Sparse indexes have entries for some keys, often one per block.",
      "Secondary indexes improve lookup but add update overhead."
    ],
    terms: [
      ["index", "索引"],
      ["search key", "搜索键"],
      ["pointer", "指针"],
      ["primary index", "主索引"],
      ["clustering index", "聚簇索引"],
      ["secondary index", "二级索引"],
      ["dense index", "稠密索引"],
      ["sparse index", "稀疏索引"]
    ],
    ranges: [
      ["1-10", "索引为什么能提升访问效率。"],
      ["11-24", "主索引、聚簇索引、二级索引。"],
      ["25-34", "稠密与稀疏索引。"],
      ["35-39", "索引维护成本与适用场景。"]
    ],
    quiz: [
      "What does an index entry contain?",
      "How is a dense index different from a sparse index?",
      "Why can indexes slow down updates?"
    ]
  },
  {
    id: 13,
    part: "II",
    file: "13 Search and B-Trees.pdf",
    title: "Search and B-Trees",
    zhTitle: "搜索与 B 树",
    pages: 41,
    focus: [
      "B-tree/B+ tree 是数据库索引的经典结构，核心目标是降低树高从而减少 I/O。",
      "理解节点 fan-out、balanced tree、leaf level 和 range query。",
      "B+ tree 的数据指针通常在叶子层，叶子节点可链式支持范围查询。",
      "插入和删除会引发 split、redistribution 或 merge。"
    ],
    english: [
      "B-trees keep search paths short and balanced.",
      "Fan-out determines how many children fit in one node.",
      "B+ tree leaves support efficient range scans.",
      "Insertions may split nodes; deletions may merge or redistribute."
    ],
    terms: [
      ["B-tree", "B 树"],
      ["B+ tree", "B+ 树"],
      ["fan-out", "扇出"],
      ["balanced tree", "平衡树"],
      ["leaf node", "叶节点"],
      ["range query", "范围查询"],
      ["split", "分裂"],
      ["merge", "合并"]
    ],
    ranges: [
      ["1-10", "搜索成本与树形索引动机。"],
      ["11-24", "B-tree/B+ tree 结构。"],
      ["25-34", "插入、删除、分裂和合并。"],
      ["35-41", "范围查询和 I/O 估算。"]
    ],
    quiz: [
      "Why do B+ trees work well on disk?",
      "What is fan-out?",
      "Why are B+ tree leaves useful for range queries?"
    ]
  },
  {
    id: 14,
    part: "II",
    file: "14 Hashing.pdf",
    title: "Hashing",
    zhTitle: "哈希访问",
    pages: 51,
    focus: [
      "Hashing 用 hash function 把 search key 映射到 bucket，适合等值查询。",
      "静态哈希要处理 overflow，动态哈希通过扩展目录或桶分裂适应增长。",
      "Hash index 不适合范围查询，因为键的顺序被打散。",
      "重点比较 hashing 与 B+ tree：等值查找快，范围查询弱。"
    ],
    english: [
      "A hash function maps search keys to buckets.",
      "Collisions and overflow need handling.",
      "Extendible hashing grows by splitting buckets and expanding a directory.",
      "Hashing is strong for equality search but weak for range search."
    ],
    terms: [
      ["hash function", "哈希函数"],
      ["bucket", "桶"],
      ["collision", "冲突"],
      ["overflow", "溢出"],
      ["static hashing", "静态哈希"],
      ["extendible hashing", "可扩展哈希"],
      ["linear hashing", "线性哈希"],
      ["equality search", "等值查找"]
    ],
    ranges: [
      ["1-12", "哈希函数、桶和冲突。"],
      ["13-26", "静态哈希与溢出处理。"],
      ["27-42", "可扩展/线性哈希。"],
      ["43-51", "Hashing 与 B+ tree 的适用场景。"]
    ],
    quiz: [
      "Why is hashing poor for range queries?",
      "What causes overflow buckets?",
      "How does extendible hashing grow?"
    ]
  },
  {
    id: 15,
    part: "II",
    file: "15 Concurrency and Transactions.pdf",
    title: "Concurrency and Transactions",
    zhTitle: "并发与事务处理",
    pages: 60,
    focus: [
      "事务是数据库并发和恢复的基本单位。",
      "ACID：Atomicity、Consistency、Isolation、Durability 是高频考点。",
      "并发异常包括 lost update、dirty read、unrepeatable read、phantom read。",
      "调度 serializability 用来判断并发执行是否等价于某个串行顺序。"
    ],
    english: [
      "A transaction is a sequence of database operations treated as one logical unit.",
      "ACID describes atomicity, consistency, isolation and durability.",
      "Concurrent schedules can cause anomalies if not controlled.",
      "Serializability is the correctness criterion for schedules."
    ],
    terms: [
      ["transaction", "事务"],
      ["ACID", "原子性、一致性、隔离性、持久性"],
      ["schedule", "调度"],
      ["serial schedule", "串行调度"],
      ["serializability", "可串行化"],
      ["lost update", "丢失更新"],
      ["dirty read", "脏读"],
      ["phantom read", "幻读"]
    ],
    ranges: [
      ["1-12", "事务概念与 ACID。"],
      ["13-30", "并发异常与隔离需求。"],
      ["31-48", "调度、冲突、可串行化。"],
      ["49-60", "恢复和事务状态复习。"]
    ],
    quiz: [
      "What does each letter of ACID mean?",
      "What is a dirty read?",
      "What does it mean for a schedule to be serializable?"
    ]
  },
  {
    id: 16,
    part: "II",
    file: "16 Concurrency (Locking).pdf",
    title: "Concurrency (Locking)",
    zhTitle: "并发控制：锁",
    pages: 47,
    focus: [
      "Locking 用共享锁和排他锁控制读写冲突。",
      "Two-phase locking (2PL) 分为 growing phase 和 shrinking phase，可保证冲突可串行化。",
      "Strict 2PL 持有写锁直到事务结束，减少级联回滚。",
      "要会分析死锁：等待图中有环通常表示 deadlock。"
    ],
    english: [
      "Shared locks allow concurrent reads; exclusive locks protect writes.",
      "Two-phase locking has a growing phase and a shrinking phase.",
      "Strict 2PL helps avoid cascading aborts.",
      "Deadlocks occur when transactions wait for each other in a cycle."
    ],
    terms: [
      ["shared lock", "共享锁/S 锁"],
      ["exclusive lock", "排他锁/X 锁"],
      ["lock compatibility", "锁兼容性"],
      ["two-phase locking", "两阶段锁协议"],
      ["strict 2PL", "严格两阶段锁"],
      ["deadlock", "死锁"],
      ["wait-for graph", "等待图"],
      ["cascading abort", "级联回滚"]
    ],
    ranges: [
      ["1-10", "锁的类型与兼容矩阵。"],
      ["11-24", "2PL、Strict 2PL 与可串行化。"],
      ["25-37", "死锁检测、等待图和处理。"],
      ["38-47", "调度题：给出锁请求并判断是否安全。"]
    ],
    quiz: [
      "When are shared and exclusive locks compatible?",
      "How does two-phase locking work?",
      "How can a wait-for graph reveal deadlock?"
    ]
  }
];
