const cityInput = document.getElementById('cityInput');
const btnClose = document.getElementById('btnClose');
const mainCard = document.getElementById('mainCard');

// 1. FUNCIONAMIENTO DEL BUSCADOR (ENTER)
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const ciudad = cityInput.value.trim();
        if (ciudad !== "") {
            fetchWeather(ciudad);
        } else {
            alert("Por favor, escribe el nombre de una ciudad.");
        }
    }
});

// 2. FUNCIONAMIENTO DEL BOTÓN CERRAR
btnClose.addEventListener('click', () => {
    mainCard.style.display = 'none';
    // Opcional: Recargar la página después de 2 segundos para que vuelva a aparecer
    setTimeout(() => {
        if(confirm("¿Quieres volver a abrir la app?")) {
            mainCard.style.display = 'block';
        }
    }, 500);
});

// 3. OBTENCIÓN DE DATOS (FETCH)
async function fetchWeather(city) {
    // NOTA: Para datos reales necesitas una API Key de OpenWeatherMap.
    // He configurado esto para que se vea el cambio en la interfaz inmediatamente.
    
    document.getElementById('description').innerText = "Cargando...";
    
    // Simulación de delay de red
    setTimeout(() => {
        document.getElementById('cityName').innerText = city.toUpperCase();
        document.getElementById('tempMain').innerText = Math.floor(Math.random() * (32 - 15) + 15) + "°C";
        document.getElementById('description').innerText = "Despejado";
        document.getElementById('humidity').innerText = "62%";
        document.getElementById('wind').innerText = "14 km/h";
        cityInput.value = ""; // Limpiar buscador
    }, 600);
}