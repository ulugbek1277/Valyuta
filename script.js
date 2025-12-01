// ==================== TRANSLATIONS ====================
const translations = {
  uz: {
    Shahar: "Shahar",
    City: "Shahar",
    "Valyuta Kurslar": "Valyuta Kurslar",
    "Currency Rates": "Valyuta Kurslar",
    "Valyuta Diagramma": "Valyuta Diagramma",
    "Currency Chart": "Valyuta Diagramma",
    "© 2025 FutureCurrency | Futuristik Valyuta Bozori": "© 2025 FutureCurrency | Futuristik Valyuta Bozori",
    "© 2025 FutureCurrency | Futuristic Currency Market": "© 2025 FutureCurrency | Futuristik Valyuta Bozori",
  },
  en: {
    Shahar: "City",
    City: "City",
    "Valyuta Kurslar": "Currency Rates",
    "Currency Rates": "Currency Rates",
    "Valyuta Diagramma": "Currency Chart",
    "Currency Chart": "Currency Chart",
    "© 2025 FutureCurrency | Futuristik Valyuta Bozori": "© 2025 FutureCurrency | Futuristic Currency Market",
    "© 2025 FutureCurrency | Futuristic Currency Market": "© 2025 FutureCurrency | Futuristic Currency Market",
  },
}

const dayNames = {
  uz: ["Yakshanba", "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"],
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
}

const monthNames = {
  uz: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"],
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
}

let currentLanguage = "uz"

// ==================== DIGITAL CLOCK & DATE ====================
function updateClock() {
  const now = new Date()
  const hours = String(now.getHours()).padStart(2, "0")
  const minutes = String(now.getMinutes()).padStart(2, "0")
  const seconds = String(now.getSeconds()).padStart(2, "0")

  document.getElementById("digitalClock").textContent = `${hours}:${minutes}:${seconds}`

  // Update date and day
  const dayOfWeek = dayNames[currentLanguage][now.getDay()]
  const day = now.getDate()
  const month = monthNames[currentLanguage][now.getMonth()]
  const year = now.getFullYear()

  document.getElementById("dayOfWeek").textContent = dayOfWeek
  if (currentLanguage === "uz") {
    document.getElementById("fullDate").textContent = `${year}-yil ${day}-${month}`
  } else {
    document.getElementById("fullDate").textContent = `${month} ${day}, ${year}`
  }

  setTimeout(updateClock, 1000)
}

// ==================== WEATHER SYSTEM ====================
async function getWeather(city) {
  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=41.2995&longitude=69.2401&current=temperature_2m,weather_code&timezone=auto`,
    )
    const data = await response.json()

    const temp = Math.round(data.current.temperature_2m)
    const weatherCode = data.current.weather_code

    let icon = "☀️"
    let description = currentLanguage === "uz" ? "Ochiq" : "Clear"

    if (weatherCode >= 50 && weatherCode < 70) {
      icon = "🌧️"
      description = currentLanguage === "uz" ? "Yomg'ir" : "Rainy"
    } else if (weatherCode >= 70) {
      icon = "❄️"
      description = currentLanguage === "uz" ? "Qor" : "Snowy"
    } else if (weatherCode >= 4 && weatherCode < 50) {
      icon = "☁️"
      description = currentLanguage === "uz" ? "Bulutli" : "Cloudy"
    }

    document.getElementById("weatherIcon").textContent = icon
    document.getElementById("temperature").textContent = `${temp}°C`
    document.getElementById("weatherDesc").textContent = description
    document.getElementById("cityName").textContent = city
  } catch (error) {
    console.log("[v0] Weather fetch error:", error)
  }
}

// ==================== PARTICLE SYSTEM ====================
const canvas = document.getElementById("particleCanvas")
const ctx = canvas.getContext("2d")

canvas.width = window.innerWidth
canvas.height = window.innerHeight

const particles = []

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width
    this.y = Math.random() * canvas.height
    this.size = Math.random() * 2 + 0.5
    this.speedX = Math.random() * 0.8 - 0.4
    this.speedY = Math.random() * 0.8 - 0.4
    this.opacity = Math.random() * 0.4 + 0.2
  }

  update() {
    this.x += this.speedX
    this.y += this.speedY

    if (this.x > canvas.width) this.x = 0
    if (this.x < 0) this.x = canvas.width
    if (this.y > canvas.height) this.y = 0
    if (this.y < 0) this.y = canvas.height
  }

  draw(isDarkMode) {
    /* Kun rejimida particle rangini o'zgartirivchi */
    const color = isDarkMode ? "rgba(0, 212, 255, " : "rgba(0, 136, 204, "
    ctx.fillStyle = color + this.opacity + ")"
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
    ctx.fill()
  }
}

// Initialize particles
for (let i = 0; i < 80; i++) {
  particles.push(new Particle())
}

let mouseX = 0
let mouseY = 0

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX
  mouseY = e.clientY
})

function animateParticles() {
  const isDarkMode = true
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  particles.forEach((particle) => {
    particle.update()
    particle.draw(isDarkMode)

    // Mouse interaction
    const dx = mouseX - particle.x
    const dy = mouseY - particle.y
    const distance = Math.sqrt(dx * dx + dy * dy)

    if (distance < 150) {
      particle.speedX += dx * 0.008
      particle.speedY += dy * 0.008
    }
  })

  requestAnimationFrame(animateParticles)
}

animateParticles()

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
})

// ==================== LANGUAGE SYSTEM ====================
const languageSelect = document.getElementById("languageSelect")

languageSelect.addEventListener("change", (e) => {
  currentLanguage = e.target.value
  updatePageLanguage()
  updateClock()
})

function updatePageLanguage() {
  document.querySelectorAll("[data-uz]").forEach((el) => {
    if (currentLanguage === "uz") {
      el.textContent = el.getAttribute("data-uz")
    } else {
      el.textContent = el.getAttribute("data-en")
    }
  })
}

// ==================== CURRENCY RATES (AUTO-UPDATE) ====================
async function updateCurrencyRates() {
  try {
    const response = await fetch("https://api.exchangerate-api.com/v4/latest/UZS")
    const data = await response.json()
    const rates = data.rates

    // Sotsial rasmdagi kurslarni API dan olamiz
    document.getElementById("usdRate").textContent = (1 / rates.USD).toFixed(2)
    document.getElementById("eurRate").textContent = (1 / rates.EUR).toFixed(2)
    document.getElementById("gbpRate").textContent = (1 / rates.GBP).toFixed(2)
    document.getElementById("rubRate").textContent = (1 / rates.RUB).toFixed(2)
    document.getElementById("cnyRate").textContent = (1 / rates.CNY).toFixed(2)
    document.getElementById("jpyRate").textContent = (1 / rates.JPY).toFixed(2)
    document.getElementById("kztRate").textContent = (1 / rates.KZT).toFixed(2)

    // Bitcoin kursini alohida API dan olamiz
    const btcResponse = await fetch("https://api.coindesk.com/v1/bpi/currentprice/USD.json")
    const btcData = await btcResponse.json()
    document.getElementById("btcRate").textContent = Math.round(btcData.bpi.USD.rate_float).toLocaleString()
  } catch (error) {
    console.log("[v0] Currency fetch error:", error)
    // Xato bo'lsa statik kurslar qoladi
  }
}

// ==================== SIMPLE CURRENCY CHART ====================
function initChart() {
  const canvas = document.getElementById("currencyChart")
  const ctx = canvas.getContext("2d")
  const isDarkMode = true

  // Canvas size o'rnatish
  canvas.width = canvas.parentElement.clientWidth - 60
  canvas.height = canvas.parentElement.clientHeight - 60

  const data = [
    { name: "USD", value: 12285 },
    { name: "EUR", value: 14515 },
    { name: "GBP", value: 16761 },
    { name: "RUB", value: 149 },
    { name: "CNY", value: 1727 },
    { name: "JPY", value: 84 },
    { name: "KZT", value: 23 },
    { name: "BTC", value: 94500 },
  ]

  const colors = ["#00d4ff", "#8b5cf6", "#ff006e", "#ffa500", "#00ffaa", "#ff00ff", "#00ccff", "#ffaa00"]

  const maxValue = Math.max(...data.map((d) => d.value))
  const padding = 60
  const chartWidth = canvas.width - padding * 2
  const chartHeight = canvas.height - padding * 2
  const barWidth = chartWidth / (data.length * 2)
  const barSpacing = chartWidth / data.length

  // Draw background grid
  ctx.strokeStyle = "rgba(0, 212, 255, 0.1)"
  ctx.lineWidth = 1
  for (let i = 0; i <= 5; i++) {
    const y = padding + (chartHeight / 5) * i
    ctx.beginPath()
    ctx.moveTo(padding, y)
    ctx.lineTo(canvas.width - padding, y)
    ctx.stroke()
  }

  // Draw Y-axis labels
  ctx.fillStyle = "rgba(160, 160, 192, 0.8)"
  ctx.font = "12px Segoe UI"
  ctx.textAlign = "right"
  for (let i = 0; i <= 5; i++) {
    const value = Math.round((maxValue / 5) * i)
    const y = padding + chartHeight - (chartHeight / 5) * i
    ctx.fillText(value.toLocaleString(), padding - 15, y + 4)
  }

  // Draw bars
  data.forEach((item, index) => {
    const barHeight = (item.value / maxValue) * chartHeight
    const x = padding + index * barSpacing + (barSpacing - barWidth) / 2
    const y = padding + chartHeight - barHeight

    // Bar gradient
    const gradient = ctx.createLinearGradient(0, y, 0, y + barHeight)
    gradient.addColorStop(0, colors[index] + "40")
    gradient.addColorStop(1, colors[index])

    // Bar with rounded top
    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.moveTo(x, y + 10)
    ctx.arcTo(x, y, x + 10, y, 8)
    ctx.arcTo(x + barWidth, y, x + barWidth, y + 10, 8)
    ctx.lineTo(x + barWidth, y + barHeight)
    ctx.lineTo(x, y + barHeight)
    ctx.fill()

    // Border
    ctx.strokeStyle = colors[index]
    ctx.lineWidth = 2
    ctx.stroke()

    // Label
    ctx.fillStyle = "rgba(224, 224, 255, 0.9)"
    ctx.font = "bold 14px Segoe UI"
    ctx.textAlign = "center"
    ctx.fillText(item.name, x + barWidth / 2, canvas.height - 25)

    // Value label on top
    ctx.fillStyle = colors[index]
    ctx.font = "bold 13px Segoe UI"
    ctx.fillText(item.value.toLocaleString(), x + barWidth / 2, y - 10)
  })
}

// ==================== INITIALIZATION ====================
document.addEventListener("DOMContentLoaded", () => {
  updateClock()
  getWeather("Tashkent")
  updateCurrencyRates()
  initChart()

  setInterval(updateCurrencyRates, 60000)

  // Chart resize
  window.addEventListener("resize", () => {
    initChart()
  })
})

// Update weather on city input change
document.getElementById("cityInput").addEventListener("change", (e) => {
  getWeather(e.target.value)
})