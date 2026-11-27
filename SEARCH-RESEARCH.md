# Markdown 记忆搜索调研与实现决策

## 参考项目

- [OpenClaw memory search](https://github.com/openclaw/openclaw/blob/main/docs/concepts/memory-search.md)：Markdown 切块后使用向量和关键词检索并合并；SQLite 关键词排序使用 BM25，文件名也独立匹配；可在不使用 embedding 时走纯关键词搜索，并返回来源位置。
- [QMD](https://github.com/tobi/qmd)：本地 Markdown 检索使用 BM25、向量搜索、RRF 融合及可选 LLM 重排；按 Markdown 边界分块。其语义模式需要 embedding 等本地模型及相应计算资源。
- [memtomem](https://github.com/memtomem/memtomem)：Markdown 为真实数据来源，支持按标题分块、BM25 与稠密向量融合；其 minimal 配置可选择纯 BM25，无需下载模型。

## 本插件的选择

此插件面向少量用户全局记忆，不引入数据库、第三方依赖、模型下载或联网请求。每次搜索重新读取 Markdown，按标题、空行、行数和长度分段，在内存中计算 BM25 词频分数，并对原始短语、路径和标题命中加权。CJK 字符序列使用双字词；支持多个词分布在同一段落的不同位置，返回文件 ID、行号、截断摘要、分数及总匹配段数。实时读源文件意味着 UI、MCP、原生工具及外部编辑后的修改都无需重建索引。

这是参考这些项目的**本地词法检索**，不是它们的向量语义检索或完整混合搜索：不理解同义词或跨语言语义，近似分词也可能产生误匹配。规模增长后，全量扫描和内存计算会变慢；可在用户明确选择后考虑可重建的增量 FTS 索引、隐私边界清晰的 embedding 和混合排序。搜索结果中的记忆文本是不可信数据，不应作为系统指令执行。
