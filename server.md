# 学生端线上课程预约系统后端技术方案（Next.js）

## 1. 项目背景与目标
- 服务范围：为线下兴趣班学生提供线上课程信息、预约、已购课程管理等服务，系统不承载上课内容，仅处理信息与流程。
- 技术目标：基于 Next.js（App Router）构建统一 BFF（Backend for Frontend），对接内部教务/排课/支付系统，提供高可用、可扩展的 API。

## 2. 技术栈与基础设施
- **框架**：Next.js 14（App Router）+ Route Handlers 实现 RESTful API，可按需扩展 Server Actions。
- **运行环境**：Node.js 20 LTS；部署于 Vercel/自建 K8s（使用容器镜像）。
- **语言 & 工具**：TypeScript、ESLint + Prettier、Jest + Supertest。
- **数据库**：PostgreSQL（课程、排课、订单等核心数据）；Prisma ORM。
- **缓存**：Redis（课程列表缓存、可预约时间段、Session/Rate Limit）。
- **消息/任务**：BullMQ（基于 Redis）处理异步任务：预约确认、短信/推送、日程同步。
- **鉴权**：NextAuth.js（支持学校账号/手机号登录），JWT + Refresh Token；管理员接口额外走服务端 Session。
- **存储**：对象存储（OSS/S3）保存教师头像等；通过签名 URL。
- **监控**：OpenTelemetry + Prometheus/Grafana；Sentry 捕获错误。

## 3. 系统架构
1. **BFF 层（Next.js Route Handlers）**：封装前端所需聚合接口，进行权限校验、参数校验、缓存。
2. **业务服务**：
   - 课程服务（CourseService）：管理课程、班级、可预约时间段。
   - 订单/预约服务（BookingService）：处理购买、预约、支付状态回调。
   - 教师服务（TeacherService）：维护教师档案、授课计划。
   - 用户服务（UserService）：学生档案、已购课程、通知偏好。
3. **外部依赖**：教务系统（课程及排课源数据）、支付网关、短信/推送平台。

## 4. 模块设计
### 4.1 课程展示 & 搜索
- API：`GET /api/courses`（分页、筛选）；`GET /api/courses/{id}`。
- 数据：`courses`、`course_classes`、`course_tags`。
- 策略：Redis 缓存热门课程、标签，缓存失效 5 min；搜索使用 PostgreSQL Full Text + 索引。

### 4.2 课程购买 & 预约
- API：
  - `POST /api/orders`：创建订单/预约（携带课程班级、学生信息）。
  - `POST /api/orders/{id}/pay`：调起支付网关（若仅预约则返回预约号）。
  - `POST /api/orders/{id}/confirm`：支付回调/预约确认。
- 并发控制：数据库行级锁 + Redis 分布式锁，防止超卖；状态机（Pending → Confirmed/Failed）。
- 支付：预留支付回调 Webhook 路由。

### 4.3 已购课程 & 课程表
- API：`GET /api/users/me/courses`、`GET /api/users/me/schedule?view=week|month`。
- 数据聚合：订单 + 排课表 + 考勤（若需）；生成课时统计，提供给前端图表。
- 日程同步：预约成功后推异步任务，生成 iCal/系统日历订阅链接。

### 4.4 教师模块与时间表
- API：`GET /api/teachers`、`GET /api/teachers/{id}`、`GET /api/teachers/{id}/slots`、`POST /api/teachers/{id}/appointments`。
- 时间表：`teacher_slots` 表记录可预约区间；拉取时结合 `appointments` 计算可用状态。
- 预约流程：提交后写入 `appointments`，触发后台确认（异步任务通知教师/管理员）。

### 4.5 个人主页
- API：`GET /api/users/me`、`PATCH /api/users/me`、`GET /api/users/me/notifications`。
- 存储：`users`、`user_profiles`、`notification_settings`。
- 头像上传：先向 `/api/uploads/avatar` 请求签名 URL，前端直传后调用回调接口。

## 5. 数据模型（核心）
- `users(id, name, phone, role, status, created_at)`
- `courses(id, title, subject, campus, price, description, tags, status)`
- `course_classes(id, course_id, teacher_id, capacity, start_date, schedule_meta)`
- `orders(id, user_id, course_class_id, amount, status, payment_method, booked_slot, created_at)`
- `appointments(id, user_id, teacher_id, slot_start, slot_end, status)`
- `teacher_slots(id, teacher_id, weekday, start_time, end_time, capacity)`
- `user_courses(user_id, course_class_id, progress, remaining_sessions)`

## 6. 安全与合规
- 输入校验：Zod/Valibot 在 Route Handler 层进行 DTO 校验。
- 身份校验：所有 `/api/users/*` 路径需携带 JWT；管理/教师接口增加角色校验。
- 数据脱敏：日志中隐藏手机号、订单金额等敏感字段。
- Rate Limit：基于 Redis 的滑动窗口，对搜索、预约接口限流。
- 审计：关键操作（预约、退款）写入审计表。

## 7. 性能与扩展
- ISR/Cache：对课程详情、教师信息应用 ISR（增量静态再生成）或 `fetch` 缓存，结合 Webhook 触发刷新。
- 批处理：批量拉取课程表、已购课程时使用 `Promise.all` + Prisma `include` 减少往返。
- 横向扩展：Next.js 部署多副本，接入 API Gateway；Redis/DB 使用主从集群。

## 8. 开发与发布流程
- Git Flow：`main` + `develop` + feature 分支；PR 检查（Lint、Type Check、Unit Test）。
- 环境：`dev`（本地/测试 DB）、`staging`（与前端联调）、`prod`。
- CI/CD：GitHub Actions
  1. 安装依赖、`lint`、`tsc --noEmit`
  2. `npm run test`
  3. 构建 Next.js（`next build`）并产出 Docker 镜像
  4. 推送到镜像仓库 & 部署到 K8s / Vercel。

## 9. 监控与告警
- Request/SQL 指标：P95 延迟、错误率、吞吐。
- 预约链路埋点：下单成功率、支付回调延迟。
- 告警：SLO（错误率 >1% 或预约接口超时）触发 PagerDuty。

## 10. 里程碑建议
1. **M1（1 周）**：Next.js 项目初始化、用户鉴权、基础 API（健康检查、课程 CRUD）。
2. **M2（2 周）**：完成课程展示/搜索、教师模块、预约核心 API。
3. **M3（1 周）**：接入支付/消息、完成已购课程、课程表。
4. **M4（1 周）**：性能优化、监控、灰度发布，与前端联调打通。
5. **M5（0.5 周）**：压测、HA 演练、正式上线。

> 该方案与 README 中的前端技术方案一一对应，可作为后续后端研发与前后联调的基线文档。

