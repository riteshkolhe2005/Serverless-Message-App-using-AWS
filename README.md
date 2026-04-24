# 🚀 Serverless Message App using AWS

A real-time chat application built using **AWS Serverless Architecture**. This project enables users to communicate instantly using **WebSocket-based messaging** without managing any backend servers.

---

## 📌 Overview

This project demonstrates how to build a **scalable, real-time messaging system** using cloud-native technologies. It eliminates traditional server dependencies by leveraging AWS services like API Gateway, Lambda, and DynamoDB.

---

## ✨ Features

* 💬 Real-time messaging using WebSockets
* ☁️ Fully serverless backend (AWS Lambda)
* 🔗 Connection management using DynamoDB
* ⚡ Low latency communication
* 🎯 Simple login system (username-based)
* 🌙 Clean modern UI with chat interface
* 💸 Free-tier friendly architecture

---

## 🧠 Architecture

```
Frontend (HTML/CSS/JS)
        ↓
API Gateway (WebSocket)
        ↓
AWS Lambda (Message Processing)
        ↓
DynamoDB (Connection Storage)
```

---

## 📸 Screenshots

### 🔐 Login Interface

![Login](Screenshots/login.png)

---

### 💬 Chat Interface

![Chat UI](Screenshots/chat-ui.png)

---

### ☁️ AWS Architecture

![Architecture](Screenshots/architecture.png)

---

### 🔗 API / WebSocket Setup

![API](Screenshots/api.png)

---

## 🛠️ Tech Stack

* **Frontend:** HTML, CSS, JavaScript
* **Backend:** AWS Lambda (Node.js)
* **API:** Amazon API Gateway (WebSocket API)
* **Database:** Amazon DynamoDB
* **Cloud Platform:** AWS

---

## ⚙️ How It Works

1. User logs in with a username
2. WebSocket connection is established via API Gateway
3. Lambda stores user's connection ID in DynamoDB
4. When a message is sent:

   * Lambda retrieves receiver’s connection ID
   * Sends message via WebSocket
5. Receiver gets message instantly

---

## 🚀 Setup Instructions

### 1. Backend (AWS)

* Create Lambda function
* Create DynamoDB table (`connections`)
* Create WebSocket API in API Gateway
* Add routes:

  * `$connect`
  * `$disconnect`
  * `sendMessage`
* Connect all routes to Lambda
* Deploy API

---

### 2. Frontend

* Update WebSocket URL:

```js
const ws = new WebSocket("wss://YOUR_API_ID.execute-api.REGION.amazonaws.com/dev?username=YourName");
```

* Open `index.html` in browser

---

### 3. Test

* Open 2 browsers
* Login with different usernames
* Start chatting in real-time

---

## 📊 Key Concepts Used

* Serverless Computing
* WebSocket Communication
* Event-driven Architecture
* NoSQL Database (DynamoDB)
* Real-time Data Streaming

---

## 🔐 Limitations

* No message persistence (stateless system)
* No authentication system (basic username login)
* Users must be online to receive messages

---

## 🚀 Future Improvements

* 🔑 User authentication (AWS Cognito)
* 💾 Chat history storage
* 🟢 Online/offline indicators
* 📱 Mobile app support
* 🔔 Push notifications

---

## 🧑‍💻 Author

**Ritesh Kolhe**

---

## ⭐ Conclusion

This project showcases how modern cloud technologies can be used to build **real-time, scalable applications** without managing infrastructure. It is a strong example of practical implementation of **AWS serverless architecture**.

---
# Serverless-Message-App-using-AWS
