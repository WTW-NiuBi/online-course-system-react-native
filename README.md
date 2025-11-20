---

# 学生端线上课程预约系统前端技术方案

## 1. 背景与目标
- 服务对象：已报名线下课的兴趣班学生，线上仅提供信息展示与预约能力。
- 业务目标：提升课程信息透明度，统一预约入口，减少线下沟通成本。
- 技术目标：提供稳定、高性能、可扩展的 React Native 前端，支持 Android & iOS，未来易扩展到 Web。

## 2. 总体架构
- 技术栈：React Native + TypeScript；状态管理使用 Zustand（轻量、高性能）；路由使用 `@react-navigation/native`；网络层使用 `axios` + 自定义请求封装；图表使用 `react-native-svg` + `react-native-chart-kit`；日历/时间表使用 `react-native-calendars`。
- 项目结构（建议）：
  - `src/api`：接口定义与请求封装。
  - `src/components`：通用组件（CourseCard、TeacherCard、ScheduleChart、FilterBar 等）。
  - `src/features`：按业务模块划分（Courses、Purchase, Schedule, Profile...）。
  - `src/store`：Zustand 状态切片。
  - `src/navigation`：Stack & TabNavigator 定义。
  - `src/utils`：工具方法（日期格式化、价格计算等）。
  - `src/theme`：主题、色板、排版。
- 数据流：前端拉取 RESTful API（或 GraphQL），利用 Zustand 维护会话级状态（token、用户信息、课程缓存）。接口调用统一走 `apiClient`，支持重试、Token 刷新、错误兜底。

## 3. 功能模块设计
### 3.1 课程展示
- 页面：`CoursesHome`。包含 Banner、热门课程、正在报名课程模块。
- 交互：课程卡片展示标题、教师、上课校区、课时、价格、报名状态；支持标签过滤（年龄段、科目、校区）。
- 技术要点：列表使用 `FlashList` 提升长列表性能；骨架屏 & 下拉刷新。

### 3.2 课程搜索
- 页面：`CourseSearch`。
- 功能：关键字搜索、科目/老师/时间段/校区多维筛选；历史热搜。
- 技术：SearchBar + FilterSheet；搜索结果复用课程卡片组件；节流请求、防抖。

### 3.3 课程购买 & 预约
- 页面：`CourseDetail` -> `PurchaseFlow` -> `BookingConfirm`。
- 功能：查看详情、选择班级/时间段、确认信息、支付占位（若仅预约则跳过支付）。
- 技术要点：步骤条、表单校验（Form + yup）；调用支付/预约接口后展示结果页；处理并发（同一席位锁定状态从服务端返回）。

### 3.4 已购课程查看
- 页面：`MyCourses`。
- 功能：展示剩余课时、最近一次预约、退款/补课指引；支持按状态筛选（进行中/已结课）。
- 技术：分页列表 + 本地缓存；状态徽标组件。

### 3.5 课程表（图表展示）
- 页面：`ScheduleCalendar`。
- 视图：月视图（日历）+ 周视图（时间轴/柱状图展示课时分布）。
- 技术：`react-native-calendars` 标记课程日期；`react-native-chart-kit` 绘制周课时统计；支持切换周/月、导出到系统日历。

### 3.6 教师查看
- 页面：`Teachers`。
- 功能：教师列表、标签（科目/星级/校区）、教师详情（擅长课程、当前班级）。
- 技术：瀑布流/两列布局；头像缓存；详情页 Tab（简介 / 课程 / 评论）。

### 3.7 教师课程预约（时间表）
- 页面：`TeacherSchedule`。
- 功能：查看某教师可预约时间段，选择日期和时段提交预约，冲突提示。
- 技术：时间轴组件 + 拖拽/点击选择；实时拉取 availability；提交后更新缓存。

### 3.8 个人主页
- 页面：`Profile`。
- 功能：展示个人信息、会员/积分、常用联系人、消息通知、帮助中心、设置。
- 技术：`Zustand` 全局用户信息；上传头像使用 `react-native-image-picker`；通知开关与系统权限联动。

## 4. 关键交互流程
1. **课程浏览 -> 搜索 -> 详情 -> 预约/购买**：统一 CTA，前端在预约前校验必要信息并触发后端库存校验。
2. **课程表同步**：预约成功后提示“加入系统日历”；支持分享日程。
3. **教师时间表预约**：选择日期 -> 选择时段 -> 确认 -> 等待后端确认（可能需要轮询/推送反馈）。

## 5. 技术细节与非功能要求
- **性能**：使用 `react-native-reanimated` + `Gesture Handler` 优化复杂交互；长列表采用懒加载与分页；图片资源 CDN + WebP。
- **可用性**：夜间模式、字号自适应；弱网与无网模式（缓存最近课程、展示降级提示）。
- **安全性**：Token 加密存储（`react-native-mmkv`），接口统一签名；重要接口增加防重复提交机制。
- **质量保障**：单元测试（Jest + RTL）、集成测试（Detox）；CI 集成 `eslint`、`typescript --noEmit`、`jest --ci`。

## 6. 与后端协作约定
- API 风格：RESTful，JSON；统一返回 `code/message/data`。
- 鉴权：登录后返回 AccessToken + RefreshToken；前端过期自动刷新。
- 预约接口契约：需要传入课程/班级/时间段 ID，后端返回锁定状态与预约编号；若失败返回错误码（库存不足/时间冲突）。
- WebSocket/推送（可选）：用于预约结果通知、课程变动提醒。

## 7. 里程碑计划
1. **M1（1 周）**：完成项目初始化、导航框架、主题与基础组件。
2. **M2（2 周）**：实现课程展示、搜索、课程详情与预约流程。
3. **M3（1 周）**：完成已购课程、课程表、教师模块。
4. **M4（1 周）**：实现个人主页、消息通知、设置；打通端到端流程。
5. **M5（0.5 周）**：性能与兼容性优化、测试与发版。

## 8. 后续扩展
- Web/H5 端复用逻辑（通过 React Native Web 或单独 React 项目）。
- 推送服务（极光/FCM）用于重要提醒。
- 引入埋点（例如 `react-native-firebase analytics`) 监控转化漏斗。

> 以上方案覆盖学生端预约核心功能，可在 README 作为后续研发基线依据。
