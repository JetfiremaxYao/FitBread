# FitBread 小程序

## 项目定位
FitBread 是一个品牌面包饮食管理小程序，目标是把「记录饮食」从高门槛操作变成低成本、可坚持的日常行为。

核心方向：
- 品牌面包数据标准化（产品库可维护、可追踪）
- 日记页高频操作优化（快速添加、快速确认）
- 以轻量数据反馈提升连续使用率（打卡、进度、体重趋势）

## 文档入口
完整产品与设计文档请从以下文件开始：
- [doc/files/document_index.md](doc/files/document_index.md)
- [doc/files/executive_summary.md](doc/files/executive_summary.md)
- [doc/files/quick_reference_guide.md](doc/files/quick_reference_guide.md)
- [doc/files/prd_specification.md](doc/files/prd_specification.md)
- [doc/files/ui_design_spec.md](doc/files/ui_design_spec.md)
- [doc/files/user_interaction_flow.md](doc/files/user_interaction_flow.md)

## 当前实现范围
- 小程序主流程页面：日记、排班、数据、我的
- 注册三步流程与详情页
- 日记页双路径添加：品牌面包 / 自定义食物
- 自定义食物历史记忆与快速回填
- 品牌面包库来自项目内置数据源（已从外部模板迁移到项目内）

## 目录说明
- [pages](pages)：小程序页面
- [utils](utils)：页面数据适配与辅助逻辑
- [vendor/xingle-fit](vendor/xingle-fit)：项目内置的品牌面包与饮食生成基础数据文件
- [doc/files](doc/files)：产品、设计与交互文档
- [web](web)：外部模板来源目录（不纳入版本管理）

## 本地运行
1. 打开微信开发者工具
2. 选择「导入项目」
3. 项目目录选择当前仓库根目录
4. AppID 使用游客模式或你自己的 AppID
5. 点击「编译」

## 后端状态
当前仓库为前端与本地数据版本：
- 暂未接入业务后端 API
- 本地持久化依赖小程序 Storage

## 开发日志
开发过程与里程碑请查看独立日志文件：
- [doc/development_log.md](doc/development_log.md)
