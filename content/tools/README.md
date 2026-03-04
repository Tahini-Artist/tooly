# 工具注册（文件驱动）

每个工具对应一个 **JSON 文件**，放入本目录即可被站点自动收录并渲染。

## 添加新工具

1. **在 `content/tools/` 下新建 `{工具id}.json`**

   必填字段：

   | 字段 | 说明 |
   |------|------|
   | `id` | 唯一标识，用于路由与组件映射（如 `my-tool`） |
   | `nameZh` | 中文名称 |
   | `nameEn` | 英文名称 |
   | `category` | 分类：`developer` / `encode` / `data` / `network` / `reference` / `others` |
   | `descriptionZh` | 中文简介 |
   | `descriptionEn` | 英文简介 |

   示例：`content/tools/my-tool.json`

   ```json
   {
     "id": "my-tool",
     "nameZh": "我的工具",
     "nameEn": "My Tool",
     "category": "developer",
     "descriptionZh": "简短描述",
     "descriptionEn": "Short description"
   }
   ```

2. **若为全新类型的工具**，还需在代码中：

   - 在 `components/tools/` 下实现该工具的 React 组件；
   - 在 `components/ToolRunner.tsx` 的 `TOOL_MAP` 里注册 `"my-tool"` → 该组件。

3. **生成工具列表与热更新**

   - **开发**：`npm run dev` 会同时启动「工具列表监听」和 Next 开发服务器；修改或新增 `content/tools/*.json` 并保存后，会自动重新生成列表，页面热更新。
   - **构建**：`npm run build` 会先生成列表再构建。
   - 仅重新生成列表：`node scripts/generate-tools.mjs`

## 修改已有工具

直接编辑对应 JSON 中的名称、描述或分类，保存后重新 `npm run build` 即可，无需改代码。
