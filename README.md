# Financial Management REST API 💰

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Zod](https://img.shields.io/badge/zod-%233068b7.svg?style=for-the-badge&logo=zod&logoColor=white)

A highly scalable, production-quality backend system built to rigidly track and manage financial health safely at an enterprise scale.

## 📖 Project Overview
This project was structurally engineered focusing intimately on security, separation of concerns, and maximum database efficiency. The architecture securely extracts robust business logic completely away from network/HTTP interfaces enabling rapid scaling. This API securely handles JSON Web Token authentication natively checking dynamic roles (viewers, analysts, admins) rendering financial CRUD safely via Soft Deletes and high-speed `$facet` pipeline dashboard aggregations.

## 🛠 Tech Stack
* **Language:** TypeScript 
* **Core Framework:** Node.js + Express
* **Database / ODM:** MongoDB + Mongoose Schema
* **Input Validation Engine:** Zod (with specialized Request parser middlewares)
* **Security & Auth:** `bcryptjs` (password hashing), `jsonwebtoken` (JWT tracking), and `helmet` HTTP Header guards.

## ⚙️ Setup Instructions

### Prerequisites
- [Node.js](https://nodejs.org/en/) (v16.0 or higher recommended)
- [MongoDB](https://www.mongodb.com/) (running natively on port 27017 or via Atlas)

### 1. Installation
Clone down the repository and aggressively install all dependencies.
```bash
# Install NPM dependencies
npm install
```

### 2. Environment Configuration
By default, the setup operates perfectly looking locally. If you deploy it, update `.env`:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/finance_management_db
JWT_SECRET=super_secret_key_change_in_production
```

### 3. Execution
Starting the project invokes `ts-node-dev` which automatically transcompiles your TypeScript while instantly hot-reloading anytime edits are spotted in `src/`.
```bash
npm run dev
```
To confidently verify code rules explicitly without deploying the local server:
```bash
npm run build 
# Compiles directly into standard JavaScript in the /dist folder
```

---

## 🌩 API Endpoints
*Every protected network request **must** carry an `Authorization: Bearer <token>` Header seamlessly injecting role properties!*

### Authentication (`/api/auth`)
| Method | Endpoint | Description | Auth Required |
| ------ | -------- | ----------- | ------------- |
| `POST` | `/register` | Register a new user | ❌ |
| `POST` | `/login`    | Login to acquire JWT Token | ❌ |

### Financial Records (`/api/records`)
| Method | Endpoint | Description | Auth Required |
| ------ | -------- | ----------- | ------------- |
| `POST` | `/`      | Create a new financial record | ✅ |
| `GET`  | `/`      | Get records (Supports `?page=1&limit=10&search=val` parameters) | ✅ |
| `PUT`  | `/:id`   | Update an existing record | ✅ |
| `DELETE`| `/:id`   | Soft Delete a targeted record | ✅ |

### Analytics (`/api/dashboard`)
| Method | Endpoint | Description | Auth Required |
| ------ | -------- | ----------- | ------------- |
| `GET`  | `/summary` | Aggregated Multi-factor Facet metrics | ✅ |

---

## 🔐 Role-Based Access Control (RBAC)
Authorizations are structurally verified natively in `src/middleware/auth.middleware.ts` by checking the Token injected payload.

- **Viewer (`viewer`)**: The default assignment explicitly assigned upon registering allowing read/write manipulation scoped inherently *only* to operations mapped to their unique user ID.
- **Analyst (`analyst`)**: Assigned uniquely enabling broader read-only dashboard visibility without mutating core configuration rules (Can be deployed natively blocking destructive requests).
- **Admin (`admin`)**: Absolute authorization bypassing conventional lockouts rendering administrative visibility inherently across all organizational pipelines.

Our architecture perfectly exposes this logic into controllers natively via:
`router.get('/admin-example', protect, authorize.roles(UserRole.Admin), ...)`

---

## 📌 Architecture & Design Assumptions Made
1. **Soft Deletion Protocol**: Hard deletion (wiping data rows natively representing income or expense structures) routinely breaks audit tracing long-term. Our solution `isDeleted: true` preserves logic seamlessly across Dashboards by deliberately ignoring deleted data dynamically during rendering.
2. **MongoDB Pipelines**: In enterprise deployment iterating 100,000 JSON loops via logic operators heavily limits RAM bandwidth. The core dashboard intelligently processes independent calculations parallel via highly parallel Native C++ `$facet` aggregation pipelines.
3. **Fail-Fast Error Logic**: A centralized `errorHandler` natively captures custom Zod formatting, Mongoose `11000` Duplicate Key drops, and generic HTTP routing securely routing `NextFunction` without copy-pasting catches inside routes!

---

## 🚀 Future Improvements
- **Write Tests**: Fully map robust jest/SuperTest integrations checking Controller behavior accurately across extreme network edge contexts automatically!
- **Refresh Token Rotation**: Shift JWT logic onto resilient double-bearer patterns storing explicit OAuth sessions natively.
- **Redis Caching Solutions**: If querying standard historical Dashboard Aggregations repeatedly exceeds speed demands, temporarily cache compiled JSON maps into standard fast-access Redis blocks.
- **Deployment Dockerization**: Containerization of Node & Databases internally inside `docker-compose.yaml` guarantees exactly reliable staging matching deployment natively mathematically.
