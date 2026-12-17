# 🌤️ Weather App – تطبيق الطقس

تطبيق ويب لمعرفة حالة الطقس في مجموعة من المدن العربية والعالمية، تم تطويره باستخدام React وTailwind CSS، مع دعم اللغتين العربية والإنجليزية.

## 🚀 Live Demo
https://dreamy-longma-bab729.netlify.app/

## ✨ Features

- عرض حالة الطقس الحالية.
- اختيار المدينة من قائمة منسدلة.
- دعم 14 مدينة عربية وعالمية.
- عرض درجة الحرارة الحالية.
- عرض درجات الحرارة العظمى والصغرى.
- عرض وصف حالة الطقس وأيقونة الطقس.
- عرض سرعة الرياح والرطوبة.
- دعم اللغتين العربية والإنجليزية.
- تغيير اتجاه الواجهة تلقائياً (RTL / LTR).
- تحديث بيانات الطقس تلقائياً عند تغيير المدينة أو اللغة.
- تصميم متجاوب مع مختلف أحجام الشاشات.

## 🌍 Supported Cities

- Aleppo
- Damascus
- Homs
- Latakia
- Istanbul
- Cairo
- Riyadh
- Mecca
- Beirut
- Amman
- Jerusalem
- Baghdad
- Erbil
- Medina

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- Tailwind CSS
- Axios
- React i18next
- i18next
- Moment.js
- OpenWeatherMap API
- Vite

## 📂 Project Structure

```text
src/
├── locales/
│   ├── ar/
│   │   └── translation.json
│   └── en/
│       └── translation.json
├── App.jsx
├── i18n.js
├── main.jsx
└── index.css

.env
.gitignore
package.json
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the project folder

```bash
cd weather-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure API Key

Create a `.env` file in the root directory:

```env
VITE_WEATHER_API_KEY=YOUR_API_KEY
```

Get your API key from:

https://openweathermap.org/api

### 5. Run the development server

```bash
npm run dev
```

## 🌐 API

Weather data is provided by OpenWeatherMap API.

The application uses geographic coordinates (latitude and longitude) to retrieve weather information for the selected city.

## 🎨 UI & Design

The application features a clean and responsive interface with a dark color palette, designed to provide a simple and intuitive weather-checking experience.

## 👨‍💻 Author

Developed as a React learning project to practice API integration, state management, internationalization, and responsive UI development.

---

**Built with React & ❤️**
