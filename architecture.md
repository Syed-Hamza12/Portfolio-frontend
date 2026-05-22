# Portfolio Frontend Architecture (React + Vite)

## 1. Overview

This is a **production-grade AI Engineer Portfolio Website** built with:

- React (Vite)
- Component-based architecture
- REST API backend integration
- Chatbot-driven interaction system
- Dynamic project storytelling UI

Goal:
👉 Not a demo portfolio  
👉 A **senior AI engineer product-grade system UI**

---

## 2. High-Level System Design

Frontend Structure:


App
├── Layout (Navbar + Footer + Floating Chatbot)
├── Pages
│ ├── HomePage
│ ├── ProjectPage/:id
├── Components
│ ├── HeroSection
│ ├── AIArchitectureGraph
│ ├── ProjectsGrid
│ ├── ExperienceTimeline
│ ├── SkillsGrid
│ ├── Certifications
│ ├── ContactForm
│ ├── ProjectViewer
│ ├── ProjectChatbot
│ ├── HomeChatbot


---

## 3. API Layer Design

Centralized API client:


/src/api/client.js


Base URL:
```env
VITE_API_URL=http://localhost:5000

Rules:

NEVER hardcode backend URL
All endpoints use env variable
Axios preferred (or fetch wrapper)
4. Chatbot Architecture (Critical System)
Home Chatbot Flow

States:

Idle → Chat Mode → Meeting Trigger → Form Mode → Submit → Confirmation

Backend contract:

Normal chat:
{
  "input": "",
  "history": [],
  "is_filled": "False"
}
Meeting triggered:
{
  "is_meeting": "True"
}
Form submission:
{
  "is_filled": "True",
  "form": {},
  "history": [],
  "input": ""
}
5. Project Chatbot
Scoped per project ID
Always send:
{
  "id": 1,
  "input": "",
  "history": []
}

UI Behavior:

Streaming-like typing animation
Markdown-style rendering
Shift + Enter = newline (important UX rule)
6. UI Design Philosophy
Dark futuristic AI engineer aesthetic
Glassmorphism panels
Grid-based layout
Animated upward "performance graph"
Minimal but premium UI
7. Data Flow Strategy
API-driven UI (no static content)
Sort all lists by order
Handle null safely
Normalize API responses before UI render
8. Performance Rules
Lazy load Project pages
Memoize heavy components
Avoid unnecessary re-renders in chatbot


## homeChatbot UI State Machine:
Chatbot has 3 UI states:

1. CHAT_MODE
   - show message input

2. MEETING_FORM_MODE
   - replace input with form UI
   - disable chat input completely
   - show cancel button above form

3. SUBMIT_LOADING_MODE
   - show spinner on form submit

Rules:
- Only one mode active at a time
- Form replaces input field (not popup)
- Cancel restores CHAT_MODE
📱 Responsive Behavior Update
Desktop:
- Floating chatbot bottom-right
- Expandable drawer panel

Mobile:
- Chatbot becomes full screen page
- No floating widget
- Optimized for touch input