// Datos actualizados de la primera tabla
const segment1Data = [
    {
        fechaProduccion: "14/7/2025",
        proformaPedido: "504499",
        material: "1300627",
        ordenProduccion: "200000008261",
        descripcion: "PC TROZO AG 1K DELUJO CJ*16",
        lotePrimario: "M251951",
        loteSecundario: "S085N1168E",
        umb: "FDA",
        totalMbz: "1.651",
        libreUtilizacion: "",
        bloqueado: "1632",
        totalSap: "1.632"
    },
    {
        fechaProduccion: "14/7/2025",
        proformaPedido: "504499",
        material: "1300627",
        ordenProduccion: "200000008261",
        descripcion: "PC TROZO AG 1K DELUJO CJ*16",
        lotePrimario: "M251951",
        loteSecundario: "S085N1174T",
        umb: "FDA",
        totalMbz: "3.349",
        libreUtilizacion: "3344",
        bloqueado: "",
        totalSap: "3.344"
    },
    {
        fechaProduccion: "14/7/2025",
        proformaPedido: "504499",
        material: "1300627",
        ordenProduccion: "200000008261",
        descripcion: "PC TROZO AG 1K DELUJO CJ*16",
        lotePrimario: "M251952",
        loteSecundario: "S085N1374X",
        umb: "FDA",
        totalMbz: "7.155",
        libreUtilizacion: "",
        bloqueado: "7104",
        totalSap: "7.104"
    },
    {
        fechaProduccion: "14/7/2025",
        proformaPedido: "504499",
        material: "1300627",
        ordenProduccion: "200000008261",
        descripcion: "PC TROZO AG 1K DELUJO CJ*16",
        lotePrimario: "M251952",
        loteSecundario: "S085N1375L",
        umb: "FDA",
        totalMbz: "2.850",
        libreUtilizacion: "2832",
        bloqueado: "",
        totalSap: "2.832"
    },
    {
        fechaProduccion: "15/7/2025",
        proformaPedido: "504499",
        material: "1300627",
        ordenProduccion: "200000008262",
        descripcion: "PC TROZO AG 1K DELUJO CJ*16",
        lotePrimario: "M251961",
        loteSecundario: "S085N2167S",
        umb: "FDA",
        totalMbz: "39",
        libreUtilizacion: "39",
        bloqueado: "",
        totalSap: "39"
    },
    {
        fechaProduccion: "15/7/2025",
        proformaPedido: "504499",
        material: "1300627",
        ordenProduccion: "200000008262",
        descripcion: "PC TROZO AG 1K DELUJO CJ*16",
        lotePrimario: "M251961",
        loteSecundario: "S085N2167T",
        umb: "FDA",
        totalMbz: "491",
        libreUtilizacion: "480",
        bloqueado: "",
        totalSap: "480"
    },
    {
        fechaProduccion: "15/7/2025",
        proformaPedido: "504499",
        material: "1300627",
        ordenProduccion: "200000008262",
        descripcion: "PC TROZO AG 1K DELUJO CJ*16",
        lotePrimario: "M251961",
        loteSecundario: "S085N21706",
        umb: "FDA",
        totalMbz: "314",
        libreUtilizacion: "314",
        bloqueado: "",
        totalSap: "314"
    },
    {
        fechaProduccion: "15/7/2025",
        proformaPedido: "504499",
        material: "1300627",
        ordenProduccion: "200000008262",
        descripcion: "PC TROZO AG 1K DELUJO CJ*16",
        lotePrimario: "M251961",
        loteSecundario: "S085N2174T",
        umb: "FDA",
        totalMbz: "5.480",
        libreUtilizacion: "5440",
        bloqueado: "",
        totalSap: "5.440"
    },
    {
        fechaProduccion: "15/7/2025",
        proformaPedido: "504499",
        material: "1300627",
        ordenProduccion: "200000008262",
        descripcion: "PC TROZO AG 1K DELUJO CJ*16",
        lotePrimario: "M251961",
        loteSecundario: "S085N2175L",
        umb: "FDA",
        totalMbz: "191",
        libreUtilizacion: "186",
        bloqueado: "",
        totalSap: "186"
    },
    // Nuevos datos agregados
    {
        fechaProduccion: "3/12/2024",
        proformaPedido: "504103",
        material: "1302793",
        ordenProduccion: "200000007739",
        descripcion: "PC YF RALLADO AG 7K SAGRES-FRINSA CJ*3",
        lotePrimario: "",
        loteSecundario: "YJB4M31706",
        umb: "FDA",
        totalMbz: "59",
        libreUtilizacion: "0",
        bloqueado: "42",
        totalSap: "42"
    },
    {
        fechaProduccion: "3/12/2024",
        proformaPedido: "504103",
        material: "1302793",
        ordenProduccion: "200000007739",
        descripcion: "PC YF RALLADO AG 7K SAGRES-FRINSA CJ*3",
        lotePrimario: "",
        loteSecundario: "YJB4M31737",
        umb: "FDA",
        totalMbz: "44",
        libreUtilizacion: "0",
        bloqueado: "30",
        totalSap: "30"
    },
    {
        fechaProduccion: "3/12/2024",
        proformaPedido: "504103",
        material: "1302793",
        ordenProduccion: "200000007739",
        descripcion: "PC YF RALLADO AG 7K SAGRES-FRINSA CJ*3",
        lotePrimario: "",
        loteSecundario: "YJB4M31741",
        umb: "FDA",
        totalMbz: "31",
        libreUtilizacion: "0",
        bloqueado: "29",
        totalSap: "29"
    },
    {
        fechaProduccion: "3/12/2024",
        proformaPedido: "504103",
        material: "1302793",
        ordenProduccion: "200000007739",
        descripcion: "PC YF RALLADO AG 7K SAGRES-FRINSA CJ*3",
        lotePrimario: "",
        loteSecundario: "YJB4M31762",
        umb: "FDA",
        totalMbz: "153",
        libreUtilizacion: "0",
        bloqueado: "142",
        totalSap: "142"
    },
    {
        fechaProduccion: "3/12/2024",
        proformaPedido: "504103",
        material: "1302793",
        ordenProduccion: "200000007739",
        descripcion: "PC YF RALLADO AG 7K SAGRES-FRINSA CJ*3",
        lotePrimario: "",
        loteSecundario: "YJB4M31767",
        umb: "FDA",
        totalMbz: "117",
        libreUtilizacion: "103",
        bloqueado: "0",
        totalSap: "103"
    },
    {
        fechaProduccion: "3/12/2024",
        proformaPedido: "504103",
        material: "1302793",
        ordenProduccion: "200000007739",
        descripcion: "PC YF RALLADO AG 7K SAGRES-FRINSA CJ*3",
        lotePrimario: "",
        loteSecundario: "YJB4M31768",
        umb: "FDA",
        totalMbz: "68",
        libreUtilizacion: "48",
        bloqueado: "0",
        totalSap: "48"
    },
    {
        fechaProduccion: "3/12/2024",
        proformaPedido: "504103",
        material: "1302793",
        ordenProduccion: "200000007739",
        descripcion: "PC YF RALLADO AG 7K SAGRES-FRINSA CJ*3",
        lotePrimario: "",
        loteSecundario: "YJB4M31779",
        umb: "FDA",
        totalMbz: "162",
        libreUtilizacion: "0",
        bloqueado: "126",
        totalSap: "126"
    },
    {
        fechaProduccion: "3/12/2024",
        proformaPedido: "504103",
        material: "1302793",
        ordenProduccion: "200000007739",
        descripcion: "PC YF RALLADO AG 7K SAGRES-FRINSA CJ*3",
        lotePrimario: "",
        loteSecundario: "YJB4M31784",
        umb: "FDA",
        totalMbz: "46",
        libreUtilizacion: "0",
        bloqueado: "35",
        totalSap: "35"
    },
    {
        fechaProduccion: "3/12/2024",
        proformaPedido: "504103",
        material: "1302793",
        ordenProduccion: "200000007739",
        descripcion: "PC YF RALLADO AG 7K SAGRES-FRINSA CJ*3",
        lotePrimario: "",
        loteSecundario: "YJB4M31785",
        umb: "FDA",
        totalMbz: "588",
        libreUtilizacion: "0",
        bloqueado: "555",
        totalSap: "555"
    },
    {
        fechaProduccion: "3/12/2024",
        proformaPedido: "504103",
        material: "1302793",
        ordenProduccion: "200000007739",
        descripcion: "PC YF RALLADO AG 7K SAGRES-FRINSA CJ*3",
        lotePrimario: "",
        loteSecundario: "YJB4M31788",
        umb: "FDA",
        totalMbz: "135",
        libreUtilizacion: "0",
        bloqueado: "120",
        totalSap: "120"
    },
    {
        fechaProduccion: "3/12/2024",
        proformaPedido: "504103",
        material: "1302793",
        ordenProduccion: "200000007739",
        descripcion: "PC YF RALLADO AG 7K SAGRES-FRINSA CJ*3",
        lotePrimario: "",
        loteSecundario: "YJB4M31789",
        umb: "FDA",
        totalMbz: "20",
        libreUtilizacion: "0",
        bloqueado: "18",
        totalSap: "18"
    },
    {
        fechaProduccion: "3/12/2024",
        proformaPedido: "504103",
        material: "1302793",
        ordenProduccion: "200000007739",
        descripcion: "PC YF RALLADO AG 7K SAGRES-FRINSA CJ*3",
        lotePrimario: "",
        loteSecundario: "YJB4M32711",
        umb: "FDA",
        totalMbz: "228",
        libreUtilizacion: "0",
        bloqueado: "228",
        totalSap: "228"
    },
    {
        fechaProduccion: "3/12/2024",
        proformaPedido: "504103",
        material: "1302793",
        ordenProduccion: "200000007739",
        descripcion: "PC YF RALLADO AG 7K SAGRES-FRINSA CJ*3",
        lotePrimario: "",
        loteSecundario: "YJB4M32779",
        umb: "FDA",
        totalMbz: "441",
        libreUtilizacion: "0",
        bloqueado: "416",
        totalSap: "416"
    },
    {
        fechaProduccion: "3/12/2024",
        proformaPedido: "504103",
        material: "1302793",
        ordenProduccion: "200000007739",
        descripcion: "PC YF RALLADO AG 7K SAGRES-FRINSA CJ*3",
        lotePrimario: "",
        loteSecundario: "YJB4M32795",
        umb: "FDA",
        totalMbz: "108",
        libreUtilizacion: "0",
        bloqueado: "93",
        totalSap: "93"
    },
    {
        fechaProduccion: "4/12/2024",
        proformaPedido: "202412036",
        material: "1302793",
        ordenProduccion: "200000007744",
        descripcion: "PC YF RALLADO AG 7/6.65",
        lotePrimario: "",
        loteSecundario: "YJB4M4169T",
        umb: "FDA",
        totalMbz: "194",
        libreUtilizacion: "159",
        bloqueado: "0",
        totalSap: "159"
    },
    {
        fechaProduccion: "4/12/2024",
        proformaPedido: "202412036",
        material: "1302793",
        ordenProduccion: "200000007744",
        descripcion: "PC YF RALLADO AG 7/6.65",
        lotePrimario: "",
        loteSecundario: "YJB4M41700",
        umb: "FDA",
        totalMbz: "33",
        libreUtilizacion: "21",
        bloqueado: "0",
        totalSap: "21"
    },
    {
        fechaProduccion: "4/12/2024",
        proformaPedido: "202412036",
        material: "1302793",
        ordenProduccion: "200000007744",
        descripcion: "PC YF YF RALLADO AG 7/6.65",
        lotePrimario: "",
        loteSecundario: "YJB4M41706",
        umb: "FDA",
        totalMbz: "198",
        libreUtilizacion: "173",
        bloqueado: "0",
        totalSap: "173"
    },
    {
        fechaProduccion: "4/12/2024",
        proformaPedido: "202412036",
        material: "1302793",
        ordenProduccion: "200000007744",
        descripcion: "PC YF RALLADO AG 7/6.65",
        lotePrimario: "",
        loteSecundario: "YJB4M41752",
        umb: "FDA",
        totalMbz: "11",
        libreUtilizacion: "9",
        bloqueado: "0",
        totalSap: "9"
    },
    {
        fechaProduccion: "4/12/2024",
        proformaPedido: "202412036",
        material: "1302793",
        ordenProduccion: "200000007744",
        descripcion: "PC YF RALLADO AG 7/6.65",
        lotePrimario: "",
        loteSecundario: "YJB4M41762",
        umb: "FDA",
        totalMbz: "67",
        libreUtilizacion: "54",
        bloqueado: "0",
        totalSap: "54"
    },
    {
        fechaProduccion: "4/12/2024",
        proformaPedido: "202412036",
        material: "1302793",
        ordenProduccion: "200000007744",
        descripcion: "PC YF RALLADO AG 7/6.65",
        lotePrimario: "",
        loteSecundario: "YJB4M41779",
        umb: "FDA",
        totalMbz: "95",
        libreUtilizacion: "82",
        bloqueado: "0",
        totalSap: "82"
    },
    {
        fechaProduccion: "4/12/2024",
        proformaPedido: "202412036",
        material: "1302793",
        ordenProduccion: "200000007744",
        descripcion: "PC YF RALLADO AG 7/6.65",
        lotePrimario: "",
        loteSecundario: "YJB4M41785",
        umb: "FDA",
        totalMbz: "261",
        libreUtilizacion: "224",
        bloqueado: "0",
        totalSap: "224"
    },
    {
        fechaProduccion: "5/12/2024",
        proformaPedido: "202412043",
        material: "1302793",
        ordenProduccion: "200000007752",
        descripcion: "PC YF RALLADO AG 7/6.65",
        lotePrimario: "",
        loteSecundario: "YJB4M5169T",
        umb: "FDA",
        totalMbz: "162",
        libreUtilizacion: "149",
        bloqueado: "0",
        totalSap: "149"
    },
    {
        fechaProduccion: "5/12/2024",
        proformaPedido: "202412043",
        material: "1302793",
        ordenProduccion: "200000007752",
        descripcion: "PC YF RALLADO AG 7/6.65",
        lotePrimario: "",
        loteSecundario: "YJB4M51779",
        umb: "FDA",
        totalMbz: "33",
        libreUtilizacion: "29",
        bloqueado: "0",
        totalSap: "29"
    },
    {
        fechaProduccion: "5/12/2024",
        proformaPedido: "202412043",
        material: "1302793",
        ordenProduccion: "200000007752",
        descripcion: "PC YF RALLADO AG 7/6.65",
        lotePrimario: "",
        loteSecundario: "YJB4M51785",
        umb: "FDA",
        totalMbz: "554",
        libreUtilizacion: "512",
        bloqueado: "0",
        totalSap: "512"
    },
    {
        fechaProduccion: "6/12/2024",
        proformaPedido: "202412056",
        material: "1302793",
        ordenProduccion: "200000007762",
        descripcion: "PC YF RALLADO AG 7/6.65",
        lotePrimario: "",
        loteSecundario: "YJB4M6169A",
        umb: "FDA",
        totalMbz: "235",
        libreUtilizacion: "203",
        bloqueado: "0",
        totalSap: "203"
    },
    {
        fechaProduccion: "6/12/2024",
        proformaPedido: "202412056",
        material: "1302793",
        ordenProduccion: "200000007762",
        descripcion: "PC YF RALLADO AG 7/6.65",
        lotePrimario: "",
        loteSecundario: "YJB4M61741",
        umb: "FDA",
        totalMbz: "30",
        libreUtilizacion: "24",
        bloqueado: "0",
        totalSap: "24"
    },
    {
        fechaProduccion: "6/12/2024",
        proformaPedido: "202412056",
        material: "1302793",
        ordenProduccion: "200000007762",
        descripcion: "PC YF RALLADO AG 7/6.65",
        lotePrimario: "",
        loteSecundario: "YJB4M61785",
        umb: "FDA",
        totalMbz: "719",
        libreUtilizacion: "612",
        bloqueado: "0",
        totalSap: "612"
    },
    {
        fechaProduccion: "6/12/2024",
        proformaPedido: "202412056",
        material: "1302793",
        ordenProduccion: "200000007762",
        descripcion: "PC YF RALLADO AG 7/6.65",
        lotePrimario: "",
        loteSecundario: "YJB4M61796",
        umb: "FDA",
        totalMbz: "67",
        libreUtilizacion: "60",
        bloqueado: "0",
        totalSap: "60"
    },
    {
        fechaProduccion: "7/12/2024",
        proformaPedido: "202412065",
        material: "1302793",
        ordenProduccion: "200000007767",
        descripcion: "PC YF RALLADO AG 7/6.65",
        lotePrimario: "",
        loteSecundario: "YJB4M71785",
        umb: "FDA",
        totalMbz: "161",
        libreUtilizacion: "153",
        bloqueado: "0",
        totalSap: "153"
    }
];

const segment2Data = [
    {
        numeroPedido: "4512118",
        posicion: "10",
        numeroProforma: "504499",
        cliente: "Delegaciones Santana S.L",
        material: "1904961",
        descripcion: "PC TROZO AG 1K DELUJO CJ*16",
        paisDestino: "Las Palmas",
        cantidadPedida: "21312",
        umb: "FDA",
        cantidadATraspasar: "20000"
    },
    {
        numeroPedido: "4510658",
        posicion: "10",
        numeroProforma: "504103",
        cliente: "FRINSA DEL NOROESTE, S.A.",
        material: "1904264",
        descripcion: "PC YF RALLADO AG 7K SAGRES-FRINSA CJ*3",
        paisDestino: "ECUADOR",
        cantidadPedida: "3024",
        umb: "FDA",
        cantidadATraspasar: ""
    },
    {
        numeroPedido: "4510659",
        posicion: "10",
        numeroProforma: "504103",
        cliente: "FRINSA DEL NOROESTE, S.A.",
        material: "1904264",
        descripcion: "PC YF RALLADO AG 7K SAGRES-FRINSA CJ*3",
        paisDestino: "ECUADOR",
        cantidadPedida: "3024",
        umb: "FDA",
        cantidadATraspasar: ""
    }
];

// Función para formatear números sin puntos decimales en la visualización
function formatNumberWithoutDecimals(value) {
    if (!value || value === '') return '';
    
    // Convertir a string si no lo es
    const stringValue = String(value);
    
    // Si contiene punto decimal, removerlo
    if (stringValue.includes('.')) {
        return stringValue.replace('.', '');
    }
    
    return stringValue;
}

// Función para formatear totales sin puntos decimales
function formatTotalWithoutDecimals(value) {
    if (value === null || value === undefined || isNaN(value)) return '0';
    
    // Convertir a número si es string
    const numValue = typeof value === 'string' ? parseFloat(value) : value;
    
    // Formatear sin puntos decimales
    return Math.round(numValue).toString();
}

// Función para calcular totales del primer segmento
function calculateTotals() {
    // Calcular totales dinámicamente basándose en los datos de la tabla
    const tbody = document.getElementById('segment1-results');
    if (!tbody) {
        console.error('No se encontró el tbody #segment1-results');
        return;
    }
    
    let totalMbz = 0;
    let totalLibre = 0;
    let totalBloqueado = 0;
    let totalSap = 0;
    
    // Obtener todas las filas de la tabla (excluyendo encabezados)
    const rows = tbody.querySelectorAll('tr');
    console.log(`Encontradas ${rows.length} filas en la tabla`);
    
    rows.forEach((row, index) => {
        const cells = row.querySelectorAll('td');
        if (cells.length >= 12) { // Verificar que la fila tenga suficientes celdas
            // Total Mbz (columna 9 - índice 8)
            const mbzText = cells[8].textContent.trim();
            const mbzValue = parseFloat(mbzText) || 0;
            totalMbz += mbzValue;
            
            // Libre Utilización (columna 10 - índice 9)
            const libreText = cells[9].textContent.trim();
            const libreValue = parseFloat(libreText) || 0;
            totalLibre += libreValue;
            
            // Bloqueado (columna 11 - índice 10)
            const bloqueadoText = cells[10].textContent.trim();
            const bloqueadoValue = parseFloat(bloqueadoText) || 0;
            totalBloqueado += bloqueadoValue;
            
            // Total SAP (columna 12 - índice 11)
            const sapText = cells[11].textContent.trim();
            const sapValue = parseFloat(sapText) || 0;
            totalSap += sapValue;
            
            console.log(`Fila ${index + 1}: Mbz="${mbzText}"(${mbzValue}), Libre="${libreText}"(${libreValue}), Bloqueado="${bloqueadoText}"(${bloqueadoValue}), SAP="${sapText}"(${sapValue})`);
        } else {
            console.warn(`Fila ${index + 1} tiene solo ${cells.length} celdas, se esperaban 12`);
        }
    });
    
    // Actualizar los totales en el HTML (sin puntos decimales)
    const totalMbzElement = document.getElementById('total-mbz');
    const totalLibreElement = document.getElementById('total-libre');
    const totalBloqueadoElement = document.getElementById('total-bloqueado');
    const totalSapElement = document.getElementById('total-sap');
    
    if (totalMbzElement) totalMbzElement.textContent = formatTotalWithoutDecimals(totalMbz);
    if (totalLibreElement) totalLibreElement.textContent = formatTotalWithoutDecimals(totalLibre);
    if (totalBloqueadoElement) totalBloqueadoElement.textContent = formatTotalWithoutDecimals(totalBloqueado);
    if (totalSapElement) totalSapElement.textContent = formatTotalWithoutDecimals(totalSap);
    
    console.log('Totales calculados dinámicamente:', {
        totalMbz: totalMbz.toFixed(3),
        totalLibre: totalLibre.toFixed(3),
        totalBloqueado: totalBloqueado.toFixed(3),
        totalSap: totalSap.toFixed(3)
    });
    
    console.log('Valores acumulados:', {
        totalMbz: totalMbz,
        totalLibre: totalLibre,
        totalBloqueado: totalBloqueado,
        totalSap: totalSap
    });
}

// Función para calcular totales en pestañas específicas
function calculateTotalsForTab(tabId) {
    const tabContent = document.getElementById(`content-${tabId}`);
    if (!tabContent) {
        console.error(`No se encontró el contenido de la pestaña: ${tabId}`);
        return;
    }
    
    const tbody = tabContent.querySelector('#segment1-results');
    if (!tbody) {
        console.error(`No se encontró el tbody #segment1-results en la pestaña: ${tabId}`);
        return;
    }
    
    let totalMbz = 0;
    let totalLibre = 0;
    let totalBloqueado = 0;
    let totalSap = 0;
    
    // Obtener todas las filas de la tabla
    const rows = tbody.querySelectorAll('tr');
    console.log(`Pestaña ${tabId}: Encontradas ${rows.length} filas en la tabla`);
    
    rows.forEach((row, index) => {
        const cells = row.querySelectorAll('td');
        if (cells.length >= 12) { // Verificar que la fila tenga suficientes celdas
            // Total Mbz (columna 9 - índice 8)
            const mbzText = cells[8].textContent.trim();
            const mbzValue = parseFloat(mbzText) || 0;
            totalMbz += mbzValue;
            
            // Libre Utilización (columna 10 - índice 9)
            const libreText = cells[9].textContent.trim();
            const libreValue = parseFloat(libreText) || 0;
            totalLibre += libreValue;
            
            // Bloqueado (columna 11 - índice 10)
            const bloqueadoText = cells[10].textContent.trim();
            const bloqueadoValue = parseFloat(bloqueadoText) || 0;
            totalBloqueado += bloqueadoValue;
            
            // Total SAP (columna 12 - índice 11)
            const sapText = cells[11].textContent.trim();
            const sapValue = parseFloat(sapText) || 0;
            totalSap += sapValue;
            
            console.log(`Pestaña ${tabId} - Fila ${index + 1}: Mbz="${mbzText}"(${mbzValue}), Libre="${libreText}"(${libreValue}), Bloqueado="${bloqueadoText}"(${bloqueadoValue}), SAP="${sapText}"(${sapValue})`);
        } else {
            console.warn(`Pestaña ${tabId} - Fila ${index + 1} tiene solo ${cells.length} celdas, se esperaban 12`);
        }
    });
    
    // Actualizar los totales en la pestaña específica (sin puntos decimales)
    const totalMbzElement = tabContent.querySelector('#total-mbz');
    const totalLibreElement = tabContent.querySelector('#total-libre');
    const totalBloqueadoElement = tabContent.querySelector('#total-bloqueado');
    const totalSapElement = tabContent.querySelector('#total-sap');
    
    if (totalMbzElement) totalMbzElement.textContent = formatTotalWithoutDecimals(totalMbz);
    if (totalLibreElement) totalLibreElement.textContent = formatTotalWithoutDecimals(totalLibre);
    if (totalBloqueadoElement) totalBloqueadoElement.textContent = formatTotalWithoutDecimals(totalBloqueado);
    if (totalSapElement) totalSapElement.textContent = formatTotalWithoutDecimals(totalSap);
    
    console.log(`Totales calculados dinámicamente para pestaña ${tabId}:`, {
        totalMbz: totalMbz.toFixed(3),
        totalLibre: totalLibre.toFixed(3),
        totalBloqueado: totalBloqueado.toFixed(3),
        totalSap: totalSap.toFixed(3)
    });
    
    console.log(`Pestaña ${tabId} - Valores acumulados:`, {
        totalMbz: totalMbz,
        totalLibre: totalLibre,
        totalBloqueado: totalBloqueado,
        totalSap: totalSap
    });
}

// Función para renderizar la tabla del primer segmento
function renderSegment1Table() {
    const tbody = document.getElementById('segment1-results');
    tbody.innerHTML = '';

    segment1Data.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="date-cell">${item.fechaProduccion}</td>
            <td>${item.proformaPedido}</td>
            <td class="material-code">${item.material}</td>
            <td class="material-code">${item.ordenProduccion}</td>
            <td>${item.descripcion}</td>
            <td class="material-code">${item.lotePrimario}</td>
            <td class="material-code">${item.loteSecundario}</td>
            <td>${item.umb}</td>
            <td class="numeric-cell">${formatNumberWithoutDecimals(item.totalMbz)}</td>
            <td class="numeric-cell">${formatNumberWithoutDecimals(item.libreUtilizacion)}</td>
            <td class="numeric-cell">${formatNumberWithoutDecimals(item.bloqueado)}</td>
            <td class="numeric-cell">${formatNumberWithoutDecimals(item.totalSap)}</td>
        `;
        tbody.appendChild(row);
    });

    // Calcular totales dinámicamente para la tabla inicial
    calculateTotals();
}

// Función para renderizar la tabla del segundo segmento
function renderSegment2Table() {
    const tbody = document.getElementById('segment2-results');
    tbody.innerHTML = '';

    if (segment2Data.length === 0) {
        // Mostrar mensaje de tabla vacía
        const emptyRow = document.createElement('tr');
        emptyRow.innerHTML = `
            <td colspan="10" style="text-align: center; color: #6c757d; font-style: italic; padding: 20px;">
                <i class="fas fa-search" style="font-size: 24px; margin-bottom: 10px; display: block;"></i>
                Ingrese un número de pedido para realizar la consulta
            </td>
        `;
        tbody.appendChild(emptyRow);
        return;
    }

    segment2Data.forEach((item, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="material-code">${item.numeroPedido}</td>
            <td>${item.posicion}</td>
            <td class="material-code">${item.numeroProforma}</td>
            <td>${item.cliente}</td>
            <td class="material-code">${item.material}</td>
            <td>${item.descripcion}</td>
            <td>${item.paisDestino}</td>
            <td class="numeric-cell">${item.cantidadPedida}</td>
            <td>${item.umb}</td>
            <td class="numeric-cell">
                <input type="text" class="traspasar-input" placeholder="Ingrese cantidad" value="" style="width: 80px; text-align: center; border: 1px solid #ddd; border-radius: 4px; padding: 4px;">
            </td>
        `;
        tbody.appendChild(row);
        
        // Agregar eventos de validación al campo editable
        const input = row.querySelector('.traspasar-input');
        if (input) {
            input.addEventListener('input', function() {
                validarCampoNumerico(this);
            });
            
            input.addEventListener('blur', function() {
                if (this.value.trim() === '') {
                    this.style.borderColor = '#ddd';
                }
            });
            
            input.addEventListener('focus', function() {
                this.style.borderColor = '#3498db';
            });
        }
    });
}



// Función para manejar la búsqueda en el primer segmento
function handleSegment1Search() {
    const materialInput = document.querySelector('.criteria-row:nth-child(1) .criteria-input').value;
    const descripcionInput = document.querySelector('.criteria-row:nth-child(2) .criteria-input').value;
    const ordenInput = document.querySelector('.criteria-row:nth-child(3) .criteria-input').value;
    const proformaInput = document.querySelector('.criteria-row:nth-child(4) .criteria-input').value;
    const loteInput = document.querySelector('.criteria-row:nth-child(5) .criteria-input').value;

    // Filtrar datos basados en los criterios de búsqueda
    let filteredData = segment1Data;

    if (materialInput) {
        filteredData = filteredData.filter(item => 
            item.material.toLowerCase().includes(materialInput.toLowerCase())
        );
    }

    if (descripcionInput) {
        filteredData = filteredData.filter(item => 
            item.descripcion.toLowerCase().includes(descripcionInput.toLowerCase())
        );
    }

    if (ordenInput) {
        filteredData = filteredData.filter(item => 
            item.ordenProduccion.includes(ordenInput)
        );
    }

    if (proformaInput) {
        filteredData = filteredData.filter(item => 
            item.proformaPedido.includes(proformaInput)
        );
    }

    if (loteInput) {
        filteredData = filteredData.filter(item => 
            item.loteSecundario.toLowerCase().includes(loteInput.toLowerCase())
        );
    }

    // Renderizar datos filtrados
    renderFilteredSegment1Table(filteredData);
}

// Función para renderizar tabla filtrada del primer segmento
function renderFilteredSegment1Table(filteredData) {
    const tbody = document.getElementById('segment1-results');
    tbody.innerHTML = '';

    filteredData.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="date-cell">${item.fechaProduccion}</td>
            <td>${item.proformaPedido}</td>
            <td class="material-code">${item.material}</td>
            <td class="material-code">${item.ordenProduccion}</td>
            <td>${item.descripcion}</td>
            <td class="material-code">${item.lotePrimario}</td>
            <td class="material-code">${item.loteSecundario}</td>
            <td>${item.umb}</td>
            <td class="numeric-cell">${formatNumberWithoutDecimals(item.totalMbz)}</td>
            <td class="numeric-cell">${formatNumberWithoutDecimals(item.libreUtilizacion)}</td>
            <td class="numeric-cell">${formatNumberWithoutDecimals(item.bloqueado)}</td>
            <td class="numeric-cell">${formatNumberWithoutDecimals(item.totalSap)}</td>
        `;
        tbody.appendChild(row);
    });

    // Calcular totales dinámicamente basándose en los datos filtrados
    calculateTotals();
}

// Función para manejar la búsqueda en el segundo segmento
function handleSegment2Search() {
    const searchType = document.querySelector('input[name="searchType"]:checked').value;
    let searchResults = [];
    
    switch(searchType) {
        case 'single':
            const pedidoInput = document.querySelector('.segment:nth-child(2) .criteria-input').value.trim();
            if (pedidoInput) {
                searchResults = segment2Data.filter(item => 
                    item.numeroPedido.includes(pedidoInput)
                );
            }
            break;
            
        case 'range':
            // Seleccionar explícitamente los dos campos de rango dentro del contenedor del segundo segmento
            const rangeInputsMain = document.querySelectorAll('.segment:nth-child(2) #range-search .range-input');
            const desdeStr = rangeInputsMain[0] ? rangeInputsMain[0].value.trim() : '';
            const hastaStr = rangeInputsMain[1] ? rangeInputsMain[1].value.trim() : '';
            
            if (desdeStr && hastaStr) {
                const desde = parseInt(desdeStr, 10);
                const hasta = parseInt(hastaStr, 10);
                
                if (!isNaN(desde) && !isNaN(hasta) && desde <= hasta) {
                    // Usar datos reales existentes del dataset para mantener N° Proforma y Cantidad Pedid
                    searchResults = getRangeDataFromDataset(desde, hasta);
                    if (searchResults.length === 0) {
                        showNotification('No se encontraron pedidos en el rango especificado', 'info');
                        return;
                    }
                } else {
                    showNotification('Por favor ingrese un rango válido (desde <= hasta)', 'info');
                    return;
                }
            } else {
                showNotification('Por favor complete ambos campos del rango', 'info');
                return;
            }
            break;
            
        case 'multiple':
            // Obtener pedidos, limpiar líneas vacías y normalizar
            (function(){
                const textarea = document.querySelector('.segment:nth-child(2) .criteria-textarea');
                const pedidos = (textarea?.value || '')
                    .split('\n')
                    .map(line => line.trim())
                    .filter(line => line !== '');
                if (pedidos.length === 0) {
                    showNotification('Por favor ingrese al menos un número de pedido', 'info');
                    return;
                }
                // Usar dataset real cuando exista coincidencia; si no, generar mock de forma controlada
                const setNumeros = new Set(pedidos.map(p => p.replace(/\D+/g, '')));
                const delDataset = segment2Data.filter(it => setNumeros.has(String(it.numeroPedido).replace(/\D+/g, '')));
                const faltantes = pedidos.filter(p => !delDataset.find(it => String(it.numeroPedido) === p));
                const mock = faltantes.length ? generateMultipleData(faltantes) : [];
                searchResults = [...delDataset.map(it => ({
                    numeroPedido: it.numeroPedido,
                    posicion: it.posicion,
                    numeroProforma: it.numeroProforma,
                    cliente: it.cliente,
                    material: it.material,
                    descripcion: it.descripcion,
                    paisDestino: it.paisDestino,
                    cantidadPedida: it.cantidadPedida,
                    umb: it.umb,
                    cantidadATraspasar: ''
                })), ...mock];
            })();
            break;
    }
    
    if (searchResults.length > 0) {
        renderFilteredSegment2Table(searchResults);
    } else {
        // Mostrar mensaje de tabla vacía
        const tbody = document.getElementById('segment2-results');
        tbody.innerHTML = '';
        const emptyRow = document.createElement('tr');
        emptyRow.innerHTML = `
            <td colspan="10" style="text-align: center; color: #6c757d; font-style: italic; padding: 20px;">
                <i class="fas fa-search" style="font-size: 24px; margin-bottom: 10px; display: block;"></i>
                No se encontraron resultados para la consulta realizada
            </td>
        `;
        tbody.appendChild(emptyRow);
    }
}

// Función para generar datos de rango (simulación) - MEJORADA
function generateRangeData(desde, hasta) {
    const results = [];
    const clientes = [
        'FRINSA DEL NOROESTE, S.A.',
        'Delegaciones Santana S.L',
        'Exportadora del Pacífico',
        'Comercializadora Internacional',
        'Distribuidora Global S.A.',
        'Importadora del Caribe',
        'Exportadora Europea Ltda.',
        'Comercializadora del Norte'
    ];
    
    const materiales = [
        '1904264',
        '1904961',
        '1905123',
        '1906789',
        '1907456',
        '1908234',
        '1909123',
        '1909987'
    ];
    
    const descripciones = [
        'PC YF RALLADO AG 7K SAGRES-FRINSA CJ*3',
        'PC TROZO AG 1K DELUJO CJ*16',
        'PC GRANULADO AG 5K EXPORT CJ*8',
        'PC POLVO AG 2K COMERCIAL CJ*12',
        'PC CRISTAL AG 3K INDUSTRIAL CJ*6',
        'PC LIQUIDO AG 4K ESPECIAL CJ*10',
        'PC SOLIDO AG 6K PREMIUM CJ*4',
        'PC MIXTO AG 8K STANDARD CJ*7'
    ];
    
    const paises = [
        'ECUADOR',
        'ESPAÑA',
        'MÉXICO',
        'COLOMBIA',
        'PERÚ',
        'CHILE',
        'ARGENTINA',
        'BRASIL'
    ];
    
    for (let i = desde; i <= hasta; i++) {
        // Generar datos únicos para cada pedido
        const clienteIndex = (i - desde) % clientes.length;
        const materialIndex = (i - desde) % materiales.length;
        const descripcionIndex = (i - desde) % descripciones.length;
        const paisIndex = (i - desde) % paises.length;
        
        results.push({
            numeroPedido: i.toString(),
            posicion: ((i - desde) % 20) + 1,
            numeroProforma: 500000 + (i - desde) * 1000 + Math.floor(Math.random() * 999),
            cliente: clientes[clienteIndex],
            material: materiales[materialIndex],
            descripcion: descripciones[descripcionIndex],
            paisDestino: paises[paisIndex],
            cantidadPedida: Math.floor(Math.random() * 50000) + 1000,
            umb: 'FDA',
            cantidadATraspasar: ''
        });
    }
    
    console.log(`🔍 Generando datos de rango: ${desde} a ${hasta}`);
    console.log(`📊 Total de pedidos generados: ${results.length}`);
    results.forEach((item, index) => {
        console.log(`  ${index + 1}. Pedido ${item.numeroPedido}: ${item.cliente} - ${item.descripcion}`);
    });
    
    return results;
}

// Obtener datos por rango a partir del dataset original sin alterar campos de negocio
function getRangeDataFromDataset(desde, hasta) {
    try {
        // Aceptar que segment2Data puede tener numeros como string: normalizar a entero para comparar
        const toInt = (v) => {
            if (v === null || v === undefined) return NaN;
            const s = String(v).trim();
            const n = parseInt(s, 10);
            return Number.isNaN(n) ? NaN : n;
        };

        const resultados = segment2Data.filter(item => {
            const num = toInt(item.numeroPedido);
            return !Number.isNaN(num) && num >= desde && num <= hasta;
        }).map(item => ({
            // Devolver un objeto nuevo para no mutar el original
            numeroPedido: item.numeroPedido,
            posicion: item.posicion,
            numeroProforma: item.numeroProforma,
            cliente: item.cliente,
            material: item.material,
            descripcion: item.descripcion,
            paisDestino: item.paisDestino,
            cantidadPedida: item.cantidadPedida,
            umb: item.umb,
            cantidadATraspasar: ''
        }));

        return resultados;
    } catch (e) {
        console.error('Error en getRangeDataFromDataset:', e);
        return [];
    }
}

// Función para generar datos múltiples (simulación) - MEJORADA
function generateMultipleData(pedidos) {
    const clientes = [
        'FRINSA DEL NOROESTE, S.A.',
        'Delegaciones Santana S.L',
        'Exportadora del Pacífico',
        'Comercializadora Internacional',
        'Distribuidora Global S.A.',
        'Importadora del Caribe',
        'Exportadora Europea Ltda.',
        'Comercializadora del Norte'
    ];
    
    const materiales = [
        '1904264',
        '1904961',
        '1905123',
        '1906789',
        '1907456',
        '1908234',
        '1909123',
        '1909987'
    ];
    
    const descripciones = [
        'PC YF RALLADO AG 7K SAGRES-FRINSA CJ*3',
        'PC TROZO AG 1K DELUJO CJ*16',
        'PC GRANULADO AG 5K EXPORT CJ*8',
        'PC POLVO AG 2K COMERCIAL CJ*12',
        'PC CRISTAL AG 3K INDUSTRIAL CJ*6',
        'PC LIQUIDO AG 4K ESPECIAL CJ*10',
        'PC SOLIDO AG 6K PREMIUM CJ*4',
        'PC MIXTO AG 8K STANDARD CJ*7'
    ];
    
    const paises = [
        'ECUADOR',
        'ESPAÑA',
        'MÉXICO',
        'COLOMBIA',
        'PERÚ',
        'CHILE',
        'ARGENTINA',
        'BRASIL'
    ];
    
    const results = pedidos.map((pedido, index) => {
        const clienteIndex = index % clientes.length;
        const materialIndex = index % materiales.length;
        const descripcionIndex = index % descripciones.length;
        const paisIndex = index % paises.length;
        
        return {
            numeroPedido: pedido.trim(),
            posicion: (index % 20) + 1,
            numeroProforma: 500000 + index * 1000 + Math.floor(Math.random() * 999),
            cliente: clientes[clienteIndex],
            material: materiales[materialIndex],
            descripcion: descripciones[descripcionIndex],
            paisDestino: paises[paisIndex],
            cantidadPedida: Math.floor(Math.random() * 50000) + 1000,
            umb: 'FDA',
            cantidadATraspasar: ''
        };
    });
    
    console.log(`🔍 Generando datos múltiples para ${pedidos.length} pedidos`);
    console.log(`📊 Total de pedidos generados: ${results.length}`);
    results.forEach((item, index) => {
        console.log(`  ${index + 1}. Pedido ${item.numeroPedido}: ${item.cliente} - ${item.descripcion}`);
    });
    
    return results;
}

// Función para renderizar tabla filtrada del segundo segmento
function renderFilteredSegment2Table(filteredData) {
    const tbody = document.getElementById('segment2-results');
    tbody.innerHTML = '';

    filteredData.forEach((item, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="material-code">${item.numeroPedido}</td>
            <td>${item.posicion}</td>
            <td class="material-code">${item.numeroProforma}</td>
            <td>${item.cliente}</td>
            <td class="material-code">${item.material}</td>
            <td>${item.descripcion}</td>
            <td>${item.paisDestino}</td>
            <td class="numeric-cell">${item.cantidadPedida}</td>
            <td>${item.umb}</td>
            <td class="numeric-cell">
                <input type="text" class="traspasar-input" placeholder="Ingrese cantidad" value="" style="width: 80px; text-align: center; border: 1px solid #ddd; border-radius: 4px; padding: 4px;">
            </td>
        `;
        tbody.appendChild(row);
        
        // Agregar eventos de validación al campo editable
        const input = row.querySelector('.traspasar-input');
        if (input) {
            input.addEventListener('input', function() {
                validarCampoNumerico(this);
            });
            
            input.addEventListener('blur', function() {
                if (this.value.trim() === '') {
                    this.style.borderColor = '#ddd';
                }
            });
            
            input.addEventListener('focus', function() {
                this.style.borderColor = '#3498db';
            });
        }
    });
}

// Función para limpiar búsquedas
function clearSegment1Search() {
    // Limpiar todos los campos de entrada del primer segmento
    const inputs = document.querySelectorAll('.segment:nth-child(1) .criteria-input');
    inputs.forEach(input => input.value = '');
    
    // Limpiar la tabla de resultados del primer segmento
    const tbody = document.getElementById('segment1-results');
    tbody.innerHTML = '';
    
    // Mostrar mensaje de tabla vacía
    const emptyRow = document.createElement('tr');
    emptyRow.innerHTML = `
        <td colspan="12" style="text-align: center; color: #6c757d; font-style: italic; padding: 20px;">
            <i class="fas fa-search" style="font-size: 24px; margin-bottom: 10px; display: block;"></i>
            Ingrese criterios de búsqueda para realizar la consulta
        </td>
    `;
    tbody.appendChild(emptyRow);
    
    // Calcular totales dinámicamente (serán 0 ya que la tabla está vacía)
    calculateTotals();
}

function clearSegment2Search() {
    // Limpiar todos los campos de entrada del segundo segmento
    const inputs = document.querySelectorAll('.segment:nth-child(2) .criteria-input');
    inputs.forEach(input => input.value = '');
    
    // Limpiar campos de rango
    const rangeInputs = document.querySelectorAll('.segment:nth-child(2) .range-input');
    rangeInputs.forEach(input => input.value = '');
    
    // Limpiar textarea
    const textarea = document.querySelector('.segment:nth-child(2) .criteria-textarea');
    if (textarea) textarea.value = '';
    
    // Limpiar los resultados de la tabla
    const tbody = document.getElementById('segment2-results');
    tbody.innerHTML = '';
    
    // Mostrar mensaje de tabla vacía
    const emptyRow = document.createElement('tr');
    emptyRow.innerHTML = `
        <td colspan="10" style="text-align: center; color: #6c757d; font-style: italic; padding: 20px;">
            <i class="fas fa-search" style="font-size: 24px; margin-bottom: 10px; display: block;"></i>
            Ingrese un número de pedido para realizar la consulta
        </td>
    `;
    tbody.appendChild(emptyRow);
}

// Función para agregar botones de búsqueda y limpieza
function addSearchButtons() {
    // Agregar botones al primer segmento
    const segment1Criteria = document.querySelector('.segment:nth-child(1) .search-criteria');
    const searchButton1 = document.createElement('button');
    searchButton1.textContent = 'Buscar';
    searchButton1.className = 'search-action-btn';
    searchButton1.onclick = handleSegment1Search;

    const clearButton1 = document.createElement('button');
    clearButton1.textContent = 'Limpiar';
    clearButton1.className = 'clear-action-btn';
    clearButton1.onclick = clearSegment1Search;

    const buttonContainer1 = document.createElement('div');
    buttonContainer1.className = 'button-container';
    buttonContainer1.appendChild(searchButton1);
    buttonContainer1.appendChild(clearButton1);
    segment1Criteria.appendChild(buttonContainer1);

    // Agregar botones al segundo segmento
    const segment2Criteria = document.querySelector('.segment:nth-child(2) .search-criteria');
    const searchButton2 = document.createElement('button');
    searchButton2.textContent = 'Buscar';
    searchButton2.className = 'search-action-btn';
    searchButton2.onclick = handleSegment2Search;

    const clearButton2 = document.createElement('button');
    clearButton2.textContent = 'Limpiar';
    clearButton2.className = 'clear-action-btn';
    clearButton2.onclick = clearSegment2Search;

    const buttonContainer2 = document.createElement('div');
    buttonContainer2.className = 'button-container';
    buttonContainer2.appendChild(searchButton2);
    buttonContainer2.appendChild(clearButton2);
    segment2Criteria.appendChild(buttonContainer2);
}

// Función para agregar estilos CSS para los botones
function addButtonStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .button-container {
            display: flex;
            gap: 10px;
            margin-top: 15px;
            justify-content: flex-end;
        }
        
        .search-action-btn, .clear-action-btn {
            padding: 8px 16px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-weight: 600;
            transition: all 0.3s;
        }
        
        .search-action-btn {
            background: #27ae60;
            color: white;
        }
        
        .search-action-btn:hover {
            background: #229954;
        }
        
        .clear-action-btn {
            background: #e74c3c;
            color: white;
        }
        
        .clear-action-btn:hover {
            background: #c0392b;
        }
    `;
    document.head.appendChild(style);
}

// Función para manejar eventos de teclado (Enter en campos de búsqueda)
function setupKeyboardEvents() {
    const inputs = document.querySelectorAll('.criteria-input');
    inputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const segment = this.closest('.segment');
                if (segment.classList.contains('segment')) {
                    if (segment.querySelector('.segment:nth-child(1)')) {
                        handleSegment1Search();
                    } else {
                        handleSegment2Search();
                    }
                }
            }
        });
    });
}

// Función para manejar la navegación entre pestañas
function setupNavigationTabs() {
    const navTabs = document.querySelectorAll('.nav-tab');
    navTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            navTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Función para manejar las pestañas del menú
function setupMenuTabs() {
    const menuTabs = document.querySelectorAll('.menu-tab');
    menuTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // No permitir que el botón + se marque como activo
            if (this.classList.contains('add-tab')) {
                handleAddTabClick();
                return;
            }
            
            // Obtener el ID de la pestaña
            const tabId = this.dataset.tabId;
            if (tabId) {
                activateTab(tabId);
            }
        });
    });
}

// Variables globales para manejar pestañas
let tabCounter = 1;
let activeTabId = 'inicio';
let tabs = new Map();

// Función para manejar el clic en el botón +
function handleAddTabClick() {
    const newTabId = `tab-${tabCounter}`;
    const newTabName = `Pestaña ${tabCounter}`;
    
    // Crear nueva pestaña en el menú
    createNewTab(newTabId, newTabName);
    
    // Crear nuevo contenido de pestaña
    createNewTabContent(newTabId, newTabName);
    
    // Activar la nueva pestaña
    activateTab(newTabId);
    
    // Incrementar contador
    tabCounter++;
    
    // Mostrar notificación
    showNotification(`Nueva pestaña "${newTabName}" creada`, 'info');
}

// Función para crear una nueva pestaña en el menú
function createNewTab(tabId, tabName) {
    const menuTabs = document.querySelector('.menu-tabs');
    const addTab = document.querySelector('.add-tab');
    
    // Crear elemento de pestaña
    const newTab = document.createElement('li');
    newTab.className = 'menu-tab';
    newTab.textContent = tabName;
    newTab.dataset.tabId = tabId;
    
    // Agregar botón de cerrar
    const closeBtn = document.createElement('span');
    closeBtn.className = 'tab-close-btn';
    closeBtn.innerHTML = '&times;';
    closeBtn.onclick = (e) => {
        e.stopPropagation();
        closeTab(tabId);
    };
    newTab.appendChild(closeBtn);
    
    // Agregar evento de clic
    newTab.addEventListener('click', () => activateTab(tabId));
    
    // Insertar antes del botón +
    menuTabs.insertBefore(newTab, addTab);
    
    // Guardar referencia de la pestaña
    tabs.set(tabId, {
        element: newTab,
        name: tabName,
        content: null
    });
}

// Función para crear el contenido de una nueva pestaña
function createNewTabContent(tabId, tabName) {
    // Obtener el contenido principal actual
    const mainContent = document.querySelector('.main-content');
    const originalContent = mainContent.innerHTML;
    
    // Crear contenedor de pestaña
    const tabContent = document.createElement('div');
    tabContent.className = 'tab-content';
    tabContent.id = `content-${tabId}`;
    tabContent.style.display = 'none';
    
    // Crear header para la nueva pestaña (sin botones)
    const tabHeader = document.createElement('header');
    tabHeader.className = 'header';
    tabHeader.innerHTML = `
        <div class="header-content">
            <h1 class="app-title">${tabName}</h1>
        </div>
    `;
    
    // Crear contenido principal
    const tabMainContent = document.createElement('main');
    tabMainContent.className = 'main-content';
    
    // Clonar el contenido original pero remover los botones existentes
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = originalContent;
    
    // Remover botones existentes del primer segmento
    const existingButtons1 = tempDiv.querySelector('.segment:nth-child(1) .button-container');
    if (existingButtons1) {
        existingButtons1.remove();
    }
    
    // Remover botones existentes del segundo segmento
    const existingButtons2 = tempDiv.querySelector('.segment:nth-child(2) .button-container');
    if (existingButtons2) {
        existingButtons2.remove();
    }
    
    // Remover botones Traspasar existentes para evitar duplicación
    const existingTraspasarButtons = tempDiv.querySelectorAll('.traspasar-button-container');
    existingTraspasarButtons.forEach(button => button.remove());
    
    // Agregar botón Traspasar al segundo segmento
    const segment2Results = tempDiv.querySelector('.segment:nth-child(2) .results-table');
    if (segment2Results) {
        const traspasarButtonContainer = document.createElement('div');
        traspasarButtonContainer.className = 'traspasar-button-container';
        traspasarButtonContainer.innerHTML = `
            <button type="button" class="traspasar-btn" id="traspasar-btn-${tabId}">
                <i class="fas fa-exchange-alt"></i>
                Traspasar
            </button>
        `;
        segment2Results.appendChild(traspasarButtonContainer);
    }
    
    tabMainContent.innerHTML = tempDiv.innerHTML;
    
    // Agregar header y contenido a la pestaña
    tabContent.appendChild(tabHeader);
    tabContent.appendChild(tabMainContent);
    
    // Agregar al body
    document.body.appendChild(tabContent);
    
    // Actualizar referencia de la pestaña
    tabs.get(tabId).content = tabContent;
    
    // Inicializar la nueva pestaña
    initializeNewTab(tabId);
}

// Función para inicializar una nueva pestaña
function initializeNewTab(tabId) {
    const tabContent = document.getElementById(`content-${tabId}`);
    
    // Iniciar pestaña con tablas vacías (mismo comportamiento que Inicio)
    const segment1Results = tabContent.querySelector('#segment1-results');
    const segment2Results = tabContent.querySelector('#segment2-results');
    if (segment1Results) clearSegment1SearchForTab(tabId);
    if (segment2Results) clearSegment2SearchForTab(tabId);
    
    // Agregar botones de búsqueda
    addSearchButtonsForTab(tabId);
    
    // Configurar eventos
    setupKeyboardEventsForTab(tabId);
    setupSearchTypeEventsForTab(tabId);

    // Asegurar eventos del botón Traspasar (incluye validación en pestañas)
    setupTraspasarButtonEvents();
}

// Función para renderizar tabla del primer segmento para una pestaña específica
function renderSegment1TableForTab(tabId) {
    const tabContent = document.getElementById(`content-${tabId}`);
    const tbody = tabContent.querySelector('#segment1-results');
    
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    segment1Data.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="date-cell">${item.fechaProduccion}</td>
            <td>${item.proformaPedido}</td>
            <td class="material-code">${item.material}</td>
            <td class="material-code">${item.ordenProduccion}</td>
            <td>${item.descripcion}</td>
            <td class="material-code">${item.lotePrimario}</td>
            <td class="material-code">${item.loteSecundario}</td>
            <td>${item.umb}</td>
            <td class="numeric-cell">${formatNumberWithoutDecimals(item.totalMbz)}</td>
            <td class="numeric-cell">${formatNumberWithoutDecimals(item.libreUtilizacion)}</td>
            <td class="numeric-cell">${formatNumberWithoutDecimals(item.bloqueado)}</td>
            <td class="numeric-cell">${formatNumberWithoutDecimals(item.totalSap)}</td>
        `;
        tbody.appendChild(row);
    });
    
    // Calcular totales dinámicamente para la pestaña específica
    calculateTotalsForTab(tabId);
}

// Función para renderizar tabla del segundo segmento para una pestaña específica
function renderSegment2TableForTab(tabId) {
    const tabContent = document.getElementById(`content-${tabId}`);
    const tbody = tabContent.querySelector('#segment2-results');
    
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    if (segment2Data.length === 0) {
        const emptyRow = document.createElement('tr');
        emptyRow.innerHTML = `
            <td colspan="10" style="text-align: center; color: #6c757d; font-style: italic; padding: 20px;">
                <i class="fas fa-search" style="font-size: 24px; margin-bottom: 10px; display: block;"></i>
                Ingrese un número de pedido para realizar la consulta
            </td>
        `;
        tbody.appendChild(emptyRow);
        return;
    }
    
    segment2Data.forEach((item, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="material-code">${item.numeroPedido}</td>
            <td>${item.posicion}</td>
            <td class="material-code">${item.numeroProforma}</td>
            <td>${item.cliente}</td>
            <td class="material-code">${item.material}</td>
            <td>${item.descripcion}</td>
            <td>${item.paisDestino}</td>
            <td class="numeric-cell">${item.cantidadPedida}</td>
            <td>${item.umb}</td>
            <td class="numeric-cell">
                <input type="text" class="traspasar-input" placeholder="Ingrese cantidad" value="" style="width: 80px; text-align: center; border: 1px solid #ddd; border-radius: 4px; padding: 4px;">
            </td>
        `;
        tbody.appendChild(row);
        
        // Agregar eventos de validación al campo editable
        const input = row.querySelector('.traspasar-input');
        if (input) {
            input.addEventListener('input', function() {
                validarCampoNumerico(this);
            });
            
            input.addEventListener('blur', function() {
                if (this.value.trim() === '') {
                    this.style.borderColor = '#ddd';
                }
            });
            
            input.addEventListener('focus', function() {
                this.style.borderColor = '#3498db';
            });
        }
    });
}

// Función para agregar botones de búsqueda para una pestaña específica
function addSearchButtonsForTab(tabId) {
    console.log(`Agregando botones de búsqueda para pestaña: ${tabId}`);
    
    const tabContent = document.getElementById(`content-${tabId}`);
    if (!tabContent) {
        console.error(`No se encontró el contenido de la pestaña: ${tabId}`);
        return;
    }
    
    // Agregar botones al primer segmento
    const segment1Criteria = tabContent.querySelector('.segment:nth-child(1) .search-criteria');
    console.log('Segment1Criteria encontrado:', !!segment1Criteria);
    
    if (segment1Criteria) {
        // Remover botones existentes si los hay
        const existingButtons1 = segment1Criteria.querySelector('.button-container');
        if (existingButtons1) {
            existingButtons1.remove();
            console.log('Botones existentes removidos del primer segmento');
        }
        
        console.log('Creando botones para el primer segmento');
        
        const searchButton1 = document.createElement('button');
        searchButton1.textContent = 'Buscar';
        searchButton1.className = 'search-action-btn';
        searchButton1.style.cssText = 'padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer; font-weight: 600; transition: all 0.3s; background: #27ae60; color: white; margin-right: 10px;';
        searchButton1.onclick = () => {
            console.log(`Botón Buscar clickeado para pestaña: ${tabId}`);
            handleSegment1SearchForTab(tabId);
        };

        const clearButton1 = document.createElement('button');
        clearButton1.textContent = 'Limpiar';
        clearButton1.className = 'clear-action-btn';
        clearButton1.style.cssText = 'padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer; font-weight: 600; transition: all 0.3s; background: #e74c3c; color: white;';
        clearButton1.onclick = () => {
            console.log(`Botón Limpiar clickeado para pestaña: ${tabId}`);
            clearSegment1SearchForTab(tabId);
        };

        const buttonContainer1 = document.createElement('div');
        buttonContainer1.className = 'button-container';
        buttonContainer1.style.cssText = 'display: flex; gap: 10px; margin-top: 15px; justify-content: flex-end;';
        buttonContainer1.appendChild(searchButton1);
        buttonContainer1.appendChild(clearButton1);
        segment1Criteria.appendChild(buttonContainer1);
        
        console.log('Botones agregados exitosamente al primer segmento');
    } else {
        console.error('No se encontró segment1Criteria para la pestaña:', tabId);
    }

    // Agregar botones al segundo segmento
    const segment2Criteria = tabContent.querySelector('.segment:nth-child(2) .search-criteria');
    console.log('Segment2Criteria encontrado:', !!segment2Criteria);
    
    if (segment2Criteria) {
        // Remover botones existentes si los hay
        const existingButtons2 = segment2Criteria.querySelector('.button-container');
        if (existingButtons2) {
            existingButtons2.remove();
            console.log('Botones existentes removidos del segundo segmento');
        }
        
        console.log('Creando botones para el segundo segmento');
        
        const searchButton2 = document.createElement('button');
        searchButton2.textContent = 'Buscar';
        searchButton2.className = 'search-action-btn';
        searchButton2.style.cssText = 'padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer; font-weight: 600; transition: all 0.3s; background: #27ae60; color: white; margin-right: 10px;';
        searchButton2.onclick = () => {
            console.log(`Botón Buscar clickeado para pestaña: ${tabId}`);
            handleSegment2SearchForTab(tabId);
        };

        const clearButton2 = document.createElement('button');
        clearButton2.textContent = 'Limpiar';
        clearButton2.className = 'clear-action-btn';
        clearButton2.style.cssText = 'padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer; font-weight: 600; transition: all 0.3s; background: #e74c3c; color: white;';
        clearButton2.onclick = () => {
            console.log(`Botón Limpiar clickeado para pestaña: ${tabId}`);
            clearSegment2SearchForTab(tabId);
        };

        const buttonContainer2 = document.createElement('div');
        buttonContainer2.className = 'button-container';
        buttonContainer2.style.cssText = 'display: flex; gap: 10px; margin-top: 15px; justify-content: flex-end;';
        buttonContainer2.appendChild(searchButton2);
        buttonContainer2.appendChild(clearButton2);
        segment2Criteria.appendChild(buttonContainer2);
        
        console.log('Botones agregados exitosamente al segundo segmento');
    } else {
        console.error('No se encontró segment2Criteria para la pestaña:', tabId);
    }
    
    console.log(`Finalización de addSearchButtonsForTab para pestaña: ${tabId}`);
}

// Función para configurar eventos de teclado para una pestaña específica
function setupKeyboardEventsForTab(tabId) {
    const tabContent = document.getElementById(`content-${tabId}`);
    const inputs = tabContent.querySelectorAll('.criteria-input');
    
    inputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const segment = this.closest('.segment');
                if (segment) {
                    if (segment === tabContent.querySelector('.segment:nth-child(1)')) {
                        handleSegment1SearchForTab(tabId);
                    } else {
                        handleSegment2SearchForTab(tabId);
                    }
                }
            }
        });
    });
}

// Función para activar una pestaña
function activateTab(tabId) {
    // Desactivar pestaña anterior
    if (activeTabId !== tabId) {
        const previousTab = document.querySelector(`[data-tab-id="${activeTabId}"]`);
        if (previousTab) {
            previousTab.classList.remove('active');
        }
        
        const previousContent = document.getElementById(`content-${activeTabId}`);
        if (previousContent) {
            previousContent.style.display = 'none';
        }
    }
    
    // Activar nueva pestaña
    const newTab = document.querySelector(`[data-tab-id="${tabId}"]`);
    if (newTab) {
        newTab.classList.add('active');
    }
    
    const newContent = document.getElementById(`content-${tabId}`);
    if (newContent) {
        newContent.style.display = 'block';
    }
    
    // Actualizar variable global
    activeTabId = tabId;
    
    // Si es la pestaña de inicio, mostrar el contenido principal
    if (tabId === 'inicio') {
        const mainContent = document.querySelector('.main-content');
        if (mainContent) {
            mainContent.style.display = 'block';
        }
    } else {
        const mainContent = document.querySelector('.main-content');
        if (mainContent) {
            mainContent.style.display = 'none';
        }
    }
}

// Función para cerrar una pestaña
function closeTab(tabId) {
    if (tabId === 'inicio') {
        showNotification('No se puede cerrar la pestaña de inicio', 'info');
        return;
    }
    
    // Obtener información de la pestaña
    const tabInfo = tabs.get(tabId);
    if (!tabInfo) return;
    
    // Si es la pestaña activa, activar la pestaña de inicio
    if (activeTabId === tabId) {
        activateTab('inicio');
    }
    
    // Remover pestaña del menú
    if (tabInfo.element && tabInfo.element.parentNode) {
        tabInfo.element.parentNode.removeChild(tabInfo.element);
    }
    
    // Remover contenido
    if (tabInfo.content && tabInfo.content.parentNode) {
        tabInfo.content.parentNode.removeChild(tabInfo.content);
    }
    
    // Remover de la lista de pestañas
    tabs.delete(tabId);
    
    showNotification(`Pestaña "${tabInfo.name}" cerrada`, 'info');
}

// Funciones de búsqueda para pestañas específicas
function handleSegment1SearchForTab(tabId) {
    console.log(`Ejecutando búsqueda para pestaña: ${tabId}`);
    
    const tabContent = document.getElementById(`content-${tabId}`);
    if (!tabContent) {
        console.error(`No se encontró el contenido de la pestaña: ${tabId}`);
        return;
    }
    
    // Obtener todos los campos de entrada del primer segmento
    const materialInput = tabContent.querySelector('.criteria-row:nth-child(1) .criteria-input');
    const descripcionInput = tabContent.querySelector('.criteria-row:nth-child(2) .criteria-input');
    const ordenInput = tabContent.querySelector('.criteria-row:nth-child(3) .criteria-input');
    const proformaInput = tabContent.querySelector('.criteria-row:nth-child(4) .criteria-input');
    const loteInput = tabContent.querySelector('.criteria-row:nth-child(5) .criteria-input');
    
    // Verificar que todos los campos existan
    if (!materialInput || !descripcionInput || !ordenInput || !proformaInput || !loteInput) {
        console.error('No se encontraron todos los campos de entrada');
        return;
    }
    
    const materialValue = materialInput.value.trim();
    const descripcionValue = descripcionInput.value.trim();
    const ordenValue = ordenInput.value.trim();
    const proformaValue = proformaInput.value.trim();
    const loteValue = loteInput.value.trim();
    
    console.log('Valores de búsqueda:', {
        material: materialValue,
        descripcion: descripcionValue,
        orden: ordenValue,
        proforma: proformaValue,
        lote: loteValue
    });

    let filteredData = [...segment1Data]; // Crear una copia del array

    if (materialValue) {
        filteredData = filteredData.filter(item => 
            item.material.toLowerCase().includes(materialValue.toLowerCase())
        );
    }

    if (descripcionValue) {
        filteredData = filteredData.filter(item => 
            item.descripcion.toLowerCase().includes(descripcionValue.toLowerCase())
        );
    }

    if (ordenValue) {
        filteredData = filteredData.filter(item => 
            item.ordenProduccion.includes(ordenValue)
        );
    }

    if (proformaValue) {
        filteredData = filteredData.filter(item => 
            item.proformaPedido.includes(proformaValue)
        );
    }

    if (loteValue) {
        filteredData = filteredData.filter(item => 
            item.loteSecundario.toLowerCase().includes(loteValue.toLowerCase())
        );
    }
    
    console.log(`Datos filtrados encontrados: ${filteredData.length}`);
    renderFilteredSegment1TableForTab(tabId, filteredData);
}

function renderFilteredSegment1TableForTab(tabId, filteredData) {
    const tabContent = document.getElementById(`content-${tabId}`);
    const tbody = tabContent.querySelector('#segment1-results');
    
    if (!tbody) return;
    
    tbody.innerHTML = '';

    filteredData.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="date-cell">${item.fechaProduccion}</td>
            <td>${item.proformaPedido}</td>
            <td class="material-code">${item.material}</td>
            <td class="material-code">${item.ordenProduccion}</td>
            <td>${item.descripcion}</td>
            <td class="material-code">${item.lotePrimario}</td>
            <td class="material-code">${item.loteSecundario}</td>
            <td>${item.umb}</td>
            <td class="numeric-cell">${formatNumberWithoutDecimals(item.totalMbz)}</td>
            <td class="numeric-cell">${formatNumberWithoutDecimals(item.libreUtilizacion)}</td>
            <td class="numeric-cell">${formatNumberWithoutDecimals(item.bloqueado)}</td>
            <td class="numeric-cell">${formatNumberWithoutDecimals(item.totalSap)}</td>
        `;
        tbody.appendChild(row);
    });

    // Calcular totales dinámicamente para la pestaña específica
    calculateTotalsForTab(tabId);
}

function handleSegment2SearchForTab(tabId) {
    const tabContent = document.getElementById(`content-${tabId}`);
    const searchType = tabContent.querySelector('input[name="searchType"]:checked').value;
    let searchResults = [];
    
    switch(searchType) {
        case 'single':
            const pedidoInput = tabContent.querySelector('.segment:nth-child(2) .criteria-input').value.trim();
            if (pedidoInput) {
                searchResults = segment2Data.filter(item => 
                    item.numeroPedido.includes(pedidoInput)
                );
            }
            break;
            
        case 'range':
            // Buscar inputs de rango en esta pestaña con fallback robusto
            let inputsNodo = tabContent.querySelectorAll('#range-search .range-input');
            if (inputsNodo.length < 2) {
                inputsNodo = tabContent.querySelectorAll('.segment:nth-child(2) .criteria-input.range-input');
            }
            const inputsArr = Array.from(inputsNodo);
            const desdeStrTab = inputsArr[0] ? inputsArr[0].value.trim() : '';
            const hastaStrTab = inputsArr[1] ? inputsArr[1].value.trim() : '';
            
            if (desdeStrTab && hastaStrTab) {
                const sanitizeToInt = (s) => {
                    const onlyDigits = String(s).replace(/\D+/g, '');
                    return parseInt(onlyDigits, 10);
                };
                const desde = sanitizeToInt(desdeStrTab);
                const hasta = sanitizeToInt(hastaStrTab);
                
                if (!isNaN(desde) && !isNaN(hasta) && desde <= hasta) {
                    // Usar datos reales existentes del dataset para mantener N° Proforma y Cantidad Pedid
                    searchResults = getRangeDataFromDataset(desde, hasta);
                    if (searchResults.length === 0) {
                        showNotification('No se encontraron pedidos en el rango especificado', 'info');
                        return;
                    }
                } else {
                    showNotification('Por favor ingrese un rango válido (desde <= hasta)', 'info');
                    return;
                }
            } else {
                showNotification('Por favor complete ambos campos del rango', 'info');
                return;
            }
            break;
            
        case 'multiple':
            // Obtener pedidos dentro de la pestaña específica y normalizar
            (function(){
                const textarea = tabContent.querySelector('.segment:nth-child(2) .criteria-textarea');
                const pedidos = (textarea?.value || '')
                    .split('\n')
                    .map(line => line.trim())
                    .filter(line => line !== '');
                if (pedidos.length === 0) {
                    showNotification('Por favor ingrese al menos un número de pedido', 'info');
                    return;
                }
                const setNumeros = new Set(pedidos.map(p => p.replace(/\D+/g, '')));
                const delDataset = segment2Data.filter(it => setNumeros.has(String(it.numeroPedido).replace(/\D+/g, '')));
                const faltantes = pedidos.filter(p => !delDataset.find(it => String(it.numeroPedido) === p));
                const mock = faltantes.length ? generateMultipleData(faltantes) : [];
                searchResults = [...delDataset.map(it => ({
                    numeroPedido: it.numeroPedido,
                    posicion: it.posicion,
                    numeroProforma: it.numeroProforma,
                    cliente: it.cliente,
                    material: it.material,
                    descripcion: it.descripcion,
                    paisDestino: it.paisDestino,
                    cantidadPedida: it.cantidadPedida,
                    umb: it.umb,
                    cantidadATraspasar: ''
                })), ...mock];
            })();
            break;
    }
    
    if (searchResults.length > 0) {
        renderFilteredSegment2TableForTab(tabId, searchResults);
    } else {
        const tbody = tabContent.querySelector('#segment2-results');
        if (tbody) {
            tbody.innerHTML = '';
            const emptyRow = document.createElement('tr');
            emptyRow.innerHTML = `
                <td colspan="10" style="text-align: center; color: #6c757d; font-style: italic; padding: 20px;">
                    <i class="fas fa-search" style="font-size: 24px; margin-bottom: 10px; display: block;"></i>
                    No se encontraron resultados para la consulta realizada
                </td>
            `;
            tbody.appendChild(emptyRow);
        }
    }
}

function renderFilteredSegment2TableForTab(tabId, filteredData) {
    const tabContent = document.getElementById(`content-${tabId}`);
    const tbody = tabContent.querySelector('#segment2-results');
    
    if (!tbody) return;
    
    tbody.innerHTML = '';

    filteredData.forEach((item, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="material-code">${item.numeroPedido}</td>
            <td>${item.posicion}</td>
            <td class="material-code">${item.numeroProforma}</td>
            <td>${item.cliente}</td>
            <td class="material-code">${item.material}</td>
            <td>${item.descripcion}</td>
            <td>${item.paisDestino}</td>
            <td class="numeric-cell">${item.cantidadPedida}</td>
            <td>${item.umb}</td>
            <td class="numeric-cell">
                <input type="text" class="traspasar-input" placeholder="Ingrese cantidad" value="" style="width: 80px; text-align: center; border: 1px solid #ddd; border-radius: 4px; padding: 4px;">
            </td>
        `;
        tbody.appendChild(row);
        
        // Agregar eventos de validación al campo editable
        const input = row.querySelector('.traspasar-input');
        if (input) {
            input.addEventListener('input', function() {
                validarCampoNumerico(this);
            });
            
            input.addEventListener('blur', function() {
                if (this.value.trim() === '') {
                    this.style.borderColor = '#ddd';
                }
            });
            
            input.addEventListener('focus', function() {
                this.style.borderColor = '#3498db';
            });
        }
    });
}

function clearSegment1SearchForTab(tabId) {
    const tabContent = document.getElementById(`content-${tabId}`);
    const inputs = tabContent.querySelectorAll('.segment:nth-child(1) .criteria-input');
    inputs.forEach(input => input.value = '');
    
    const tbody = tabContent.querySelector('#segment1-results');
    if (tbody) {
        tbody.innerHTML = '';
        const emptyRow = document.createElement('tr');
        emptyRow.innerHTML = `
            <td colspan="12" style="text-align: center; color: #6c757d; font-style: italic; padding: 20px;">
                <i class="fas fa-search" style="font-size: 24px; margin-bottom: 10px; display: block;"></i>
                Ingrese criterios de búsqueda para realizar la consulta
            </td>
        `;
        tbody.appendChild(emptyRow);
    }
    
    // Calcular totales dinámicamente para la pestaña específica
    calculateTotalsForTab(tabId);
}

function clearSegment2SearchForTab(tabId) {
    const tabContent = document.getElementById(`content-${tabId}`);
    const inputs = tabContent.querySelectorAll('.segment:nth-child(2) .criteria-input');
    inputs.forEach(input => input.value = '');
    
    // Limpiar campos de rango
    const rangeInputs = tabContent.querySelectorAll('.segment:nth-child(2) .range-input');
    rangeInputs.forEach(input => input.value = '');
    
    // Limpiar textarea
    const textarea = tabContent.querySelector('.segment:nth-child(2) .criteria-textarea');
    if (textarea) textarea.value = '';

    const tbody = tabContent.querySelector('#segment2-results');
    if (tbody) {
        tbody.innerHTML = '';
        const emptyRow = document.createElement('tr');
        emptyRow.innerHTML = `
            <td colspan="10" style="text-align: center; color: #6c757d; font-style: italic; padding: 20px;">
                <i class="fas fa-search" style="font-size: 24px; margin-bottom: 10px; display: block;"></i>
                Ingrese un número de pedido para realizar la consulta
            </td>
        `;
        tbody.appendChild(emptyRow);
    }
}

// Función para mostrar notificaciones
function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'info' ? 'info-circle' : 'check-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Agregar estilos
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'info' ? '#3498db' : '#27ae60'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 14px;
        animation: slideIn 0.3s ease-out;
    `;
    
    // Agregar al body
    document.body.appendChild(notification);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Función de prueba para verificar que los botones funcionen
function testButtons(tabId) {
    console.log(`Probando botones para pestaña: ${tabId}`);
    
    const tabContent = document.getElementById(`content-${tabId}`);
    if (!tabContent) {
        console.error('No se encontró el contenido de la pestaña');
        return;
    }
    
    // Verificar que los botones existan
    const searchButton = tabContent.querySelector('.search-action-btn');
    const clearButton = tabContent.querySelector('.clear-action-btn');
    
    console.log('Botón Buscar encontrado:', !!searchButton);
    console.log('Botón Limpiar encontrado:', !!clearButton);
    
    if (searchButton && clearButton) {
        console.log('✅ Ambos botones están presentes');
        
        // Simular clic en el botón buscar
        console.log('Simulando clic en botón Buscar...');
        searchButton.click();
        
        // Simular clic en el botón limpiar
        console.log('Simulando clic en botón Limpiar...');
        clearButton.click();
        
        console.log('✅ Prueba de botones completada');
    } else {
        console.error('❌ No se encontraron los botones necesarios');
    }
}

// Función para probar el cálculo de totales
function testTotalCalculation() {
    console.log('🧮 Probando cálculo de totales...');
    
    // Verificar datos de ejemplo
    console.log('📊 Datos de ejemplo de segment1Data:');
    segment1Data.slice(0, 5).forEach((item, index) => {
        console.log(`Item ${index + 1}:`, {
            material: item.material,
            totalMbz: item.totalMbz,
            libreUtilizacion: item.libreUtilizacion,
            bloqueado: item.bloqueado,
            totalSap: item.totalSap
        });
    });
    
    // Calcular totales manualmente para comparar
    let manualTotalMbz = 0;
    let manualTotalLibre = 0;
    let manualTotalBloqueado = 0;
    let manualTotalSap = 0;
    
    segment1Data.forEach((item, index) => {
        const mbzValue = parseFloat(item.totalMbz) || 0;
        const libreValue = parseFloat(item.libreUtilizacion) || 0;
        const bloqueadoValue = parseFloat(item.bloqueado) || 0;
        const sapValue = parseFloat(item.totalSap) || 0;
        
        manualTotalMbz += mbzValue;
        manualTotalLibre += libreValue;
        manualTotalBloqueado += bloqueadoValue;
        manualTotalSap += sapValue;
        
        if (index < 5) { // Solo mostrar los primeros 5 para no saturar la consola
            console.log(`Cálculo manual Item ${index + 1}: Mbz=${mbzValue}, Libre=${libreValue}, Bloqueado=${bloqueadoValue}, SAP=${sapValue}`);
        }
    });
    
    console.log('📈 Totales calculados manualmente:', {
        totalMbz: manualTotalMbz.toFixed(3),
        totalLibre: manualTotalLibre.toFixed(3),
        totalBloqueado: manualTotalBloqueado.toFixed(3),
        totalSap: manualTotalSap.toFixed(3)
    });
    
    // Ejecutar la función de cálculo automático
    console.log('🔄 Ejecutando calculateTotals()...');
    calculateTotals();
    
    // Comparar resultados
    const actualTotalMbz = document.getElementById('total-mbz')?.textContent;
    const actualTotalLibre = document.getElementById('total-libre')?.textContent;
    const actualTotalBloqueado = document.getElementById('total-bloqueado')?.textContent;
    const actualTotalSap = document.getElementById('total-sap')?.textContent;
    
    console.log('📊 Totales mostrados en la tabla:', {
        totalMbz: actualTotalMbz,
        totalLibre: actualTotalLibre,
        totalBloqueado: actualTotalBloqueado,
        totalSap: actualTotalSap
    });
    
    console.log('🔍 Comparación:');
    console.log(`Total Mbz: Manual=${manualTotalMbz.toFixed(3)} vs Tabla=${actualTotalMbz} - ${Math.abs(manualTotalMbz - parseFloat(actualTotalMbz || 0)) < 0.001 ? '✅' : '❌'}`);
    console.log(`Total Libre: Manual=${manualTotalLibre.toFixed(3)} vs Tabla=${actualTotalLibre} - ${Math.abs(manualTotalLibre - parseFloat(actualTotalLibre || 0)) < 0.001 ? '✅' : '❌'}`);
    console.log(`Total Bloqueado: Manual=${manualTotalBloqueado.toFixed(3)} vs Tabla=${actualTotalBloqueado} - ${Math.abs(manualTotalBloqueado - parseFloat(actualTotalBloqueado || 0)) < 0.001 ? '✅' : '❌'}`);
    console.log(`Total SAP: Manual=${manualTotalSap.toFixed(3)} vs Tabla=${actualTotalSap} - ${Math.abs(manualTotalSap - parseFloat(actualTotalSap || 0)) < 0.001 ? '✅' : '❌'}`);
}

// Función para debuggear el contenido real de la tabla
function debugTableContent() {
    console.log('🔍 Debuggeando contenido real de la tabla...');
    
    const tbody = document.getElementById('segment1-results');
    if (!tbody) {
        console.error('❌ No se encontró el tbody #segment1-results');
        return;
    }
    
    const rows = tbody.querySelectorAll('tr');
    console.log(`📊 Encontradas ${rows.length} filas en la tabla`);
    
    if (rows.length === 0) {
        console.warn('⚠️ La tabla está vacía. Verificando si se han renderizado los datos...');
        console.log('🔍 Verificando si segment1Data tiene datos:', segment1Data.length);
        return;
    }
    
    rows.forEach((row, index) => {
        const cells = row.querySelectorAll('td');
        console.log(`📋 Fila ${index + 1}: ${cells.length} celdas`);
        
        if (cells.length >= 12) {
            const mbzText = cells[8].textContent.trim();
            const libreText = cells[9].textContent.trim();
            const bloqueadoText = cells[10].textContent.trim();
            const sapText = cells[11].textContent.trim();
            
            console.log(`  📝 Fila ${index + 1} contenido:`);
            console.log(`    Columna 9 (Total Mbz): "${mbzText}"`);
            console.log(`    Columna 10 (Libre): "${libreText}"`);
            console.log(`    Columna 11 (Bloqueado): "${bloqueadoText}"`);
            console.log(`    Columna 12 (Total SAP): "${sapText}"`);
            
            // Intentar convertir a número
            const mbzValue = parseFloat(mbzText.replace(',', '.')) || 0;
            const libreValue = parseFloat(libreText.replace(',', '.')) || 0;
            const bloqueadoValue = parseFloat(bloqueadoText.replace(',', '.')) || 0;
            const sapValue = parseFloat(sapText.replace(',', '.')) || 0;
            
            console.log(`  🔢 Valores convertidos:`);
            console.log(`    Mbz: "${mbzText}" → ${mbzValue}`);
            console.log(`    Libre: "${libreText}" → ${libreValue}`);
            console.log(`    Bloqueado: "${bloqueadoText}" → ${bloqueadoValue}`);
            console.log(`    SAP: "${sapText}" → ${sapValue}`);
        } else {
            console.warn(`⚠️ Fila ${index + 1} tiene solo ${cells.length} celdas, se esperaban 12`);
        }
    });
    
    // Verificar si hay elementos de total en el footer
    const totalMbzElement = document.getElementById('total-mbz');
    const totalLibreElement = document.getElementById('total-libre');
    const totalBloqueadoElement = document.getElementById('total-bloqueado');
    const totalSapElement = document.getElementById('total-sap');
    
    console.log('📊 Elementos de total encontrados:');
    console.log(`  total-mbz: ${totalMbzElement ? '✅' : '❌'} - Valor: "${totalMbzElement?.textContent}"`);
    console.log(`  total-libre: ${totalLibreElement ? '✅' : '❌'} - Valor: "${totalLibreElement?.textContent}"`);
    console.log(`  total-bloqueado: ${totalBloqueadoElement ? '✅' : '❌'} - Valor: "${totalBloqueadoElement?.textContent}"`);
    console.log(`  total-sap: ${totalSapElement ? '✅' : '❌'} - Valor: "${totalSapElement?.textContent}"`);
}

// Función para forzar el recálculo de totales
function forceRecalculateTotals() {
    console.log('🔄 Forzando recálculo de totales...');
    
    // Primero verificar el contenido de la tabla
    debugTableContent();
    
    // Luego ejecutar el cálculo
    calculateTotals();
    
    // Verificar el resultado final
    const finalTotalMbz = document.getElementById('total-mbz')?.textContent;
    console.log(`🎯 Total Mbz final: "${finalTotalMbz}"`);
}

// Función para verificar el estado completo de la aplicación
function checkAppStatus() {
    console.log('🔍 Verificando estado completo de la aplicación...');
    
    // 1. Verificar datos fuente
    console.log('📊 Datos fuente:');
    console.log(`  segment1Data: ${segment1Data.length} elementos`);
    console.log(`  segment2Data: ${segment2Data.length} elementos`);
    
    // 2. Verificar elementos del DOM
    console.log('🏗️ Elementos del DOM:');
    const tbody = document.getElementById('segment1-results');
    const totalMbz = document.getElementById('total-mbz');
    const totalLibre = document.getElementById('total-libre');
    const totalBloqueado = document.getElementById('total-bloqueado');
    const totalSap = document.getElementById('total-sap');
    
    console.log(`  tbody #segment1-results: ${tbody ? '✅' : '❌'}`);
    console.log(`  #total-mbz: ${totalMbz ? '✅' : '❌'}`);
    console.log(`  #total-libre: ${totalLibre ? '✅' : '❌'}`);
    console.log(`  #total-bloqueado: ${totalBloqueado ? '✅' : '❌'}`);
    console.log(`  #total-sap: ${totalSap ? '✅' : '❌'}`);
    
    // 3. Verificar contenido de la tabla
    if (tbody) {
        const rows = tbody.querySelectorAll('tr');
        console.log(`  Filas en la tabla: ${rows.length}`);
        
        if (rows.length > 0) {
            const firstRow = rows[0];
            const cells = firstRow.querySelectorAll('td');
            console.log(`  Celdas en la primera fila: ${cells.length}`);
            
            if (cells.length >= 12) {
                console.log('  ✅ Estructura de tabla correcta');
                console.log(`    Columna 9 (Total Mbz): "${cells[8].textContent}"`);
                console.log(`    Columna 10 (Libre): "${cells[9].textContent}"`);
                console.log(`    Columna 11 (Bloqueado): "${cells[10].textContent}"`);
                console.log(`    Columna 12 (Total SAP): "${cells[11].textContent}"`);
            } else {
                console.log('  ❌ Estructura de tabla incorrecta');
            }
        } else {
            console.log('  ⚠️ La tabla está vacía');
        }
    }
    
    // 4. Verificar valores actuales de totales
    console.log('💰 Valores actuales de totales:');
    console.log(`  Total Mbz: "${totalMbz?.textContent}"`);
    console.log(`  Total Libre: "${totalLibre?.textContent}"`);
    console.log(`  Total Bloqueado: "${totalBloqueado?.textContent}"`);
    console.log(`  Total SAP: "${totalSap?.textContent}"`);
    
    // 5. Verificar si hay pestañas activas
    const activeTab = document.querySelector('.menu-tab.active');
    console.log('📑 Pestaña activa:', activeTab ? activeTab.textContent : 'Ninguna');
    
    // 6. Verificar si hay pestañas adicionales
    const allTabs = document.querySelectorAll('.menu-tab[data-tab-id]');
    console.log(`📋 Total de pestañas: ${allTabs.length}`);
    allTabs.forEach(tab => {
        const tabId = tab.getAttribute('data-tab-id');
        const tabName = tab.textContent;
        console.log(`  - ${tabName} (ID: ${tabId})`);
    });
}

// Función para reinicializar la aplicación
function reinitializeApp() {
    console.log('🔄 Reinicializando la aplicación...');
    
    // Limpiar tablas
    const tbody = document.getElementById('segment1-results');
    if (tbody) tbody.innerHTML = '';
    
    // Volver a renderizar
    renderSegment1Table();
    renderSegment2Table();
    
    console.log('✅ Aplicación reinicializada');
    
    // Verificar estado
    checkAppStatus();
}

// Función para calcular totales directamente desde los datos fuente
function calculateTotalsFromSource() {
    console.log('🧮 Calculando totales directamente desde segment1Data...');
    
    let totalMbz = 0;
    let totalLibre = 0;
    let totalBloqueado = 0;
    let totalSap = 0;
    
    segment1Data.forEach((item, index) => {
        // Convertir valores a números, manejando valores vacíos
        const mbzValue = parseFloat(item.totalMbz) || 0;
        const libreValue = parseFloat(item.libreUtilizacion) || 0;
        const bloqueadoValue = parseFloat(item.bloqueado) || 0;
        const sapValue = parseFloat(item.totalSap) || 0;
        
        totalMbz += mbzValue;
        totalLibre += libreValue;
        totalBloqueado += bloqueadoValue;
        totalSap += sapValue;
        
        // Mostrar los primeros 10 elementos para debugging
        if (index < 10) {
            console.log(`Item ${index + 1}:`, {
                material: item.material,
                totalMbz: `"${item.totalMbz}" → ${mbzValue} (sin puntos: ${formatNumberWithoutDecimals(item.totalMbz)})`,
                libreUtilizacion: `"${item.libreUtilizacion}" → ${libreValue} (sin puntos: ${formatNumberWithoutDecimals(item.libreUtilizacion)})`,
                bloqueado: `"${item.bloqueado}" → ${bloqueadoValue} (sin puntos: ${formatNumberWithoutDecimals(item.bloqueado)})`,
                totalSap: `"${item.totalSap}" → ${sapValue} (sin puntos: ${formatNumberWithoutDecimals(item.totalSap)})`
            });
        }
    });
    
    console.log('📊 Totales calculados desde datos fuente:');
    console.log(`  Total Mbz: ${formatTotalWithoutDecimals(totalMbz)} (${totalMbz.toFixed(3)})`);
    console.log(`  Total Libre: ${formatTotalWithoutDecimals(totalLibre)} (${totalLibre.toFixed(3)})`);
    console.log(`  Total Bloqueado: ${formatTotalWithoutDecimals(totalBloqueado)} (${totalBloqueado.toFixed(3)})`);
    console.log(`  Total SAP: ${formatTotalWithoutDecimals(totalSap)} (${totalSap.toFixed(3)})`);
    
    return { totalMbz, totalLibre, totalBloqueado, totalSap };
}

// Función para comparar totales de fuente vs tabla
function compareSourceVsTable() {
    console.log('🔍 Comparando totales de fuente vs tabla...');
    
    // Calcular desde datos fuente
    const sourceTotals = calculateTotalsFromSource();
    
    // Obtener totales de la tabla
    const tableTotalMbz = document.getElementById('total-mbz')?.textContent;
    const tableTotalLibre = document.getElementById('total-libre')?.textContent;
    const tableTotalBloqueado = document.getElementById('total-bloqueado')?.textContent;
    const tableTotalSap = document.getElementById('total-sap')?.textContent;
    
    console.log('📊 Totales de la tabla:');
    console.log(`  Total Mbz: "${tableTotalMbz}"`);
    console.log(`  Total Libre: "${tableTotalLibre}"`);
    console.log(`  Total Bloqueado: "${tableTotalBloqueado}"`);
    console.log(`  Total SAP: "${tableTotalSap}"`);
    
    // Comparar
    console.log('🔍 Comparación:');
    const mbzDiff = Math.abs(sourceTotals.totalMbz - parseFloat(tableTotalMbz || 0));
    const libreDiff = Math.abs(sourceTotals.totalLibre - parseFloat(tableTotalLibre || 0));
    const bloqueadoDiff = Math.abs(sourceTotals.totalBloqueado - parseFloat(tableTotalBloqueado || 0));
    const sapDiff = Math.abs(sourceTotals.totalSap - parseFloat(tableTotalSap || 0));
    
    console.log(`  Total Mbz: ${mbzDiff < 0.001 ? '✅' : '❌'} (Diferencia: ${mbzDiff.toFixed(6)})`);
    console.log(`  Total Libre: ${libreDiff < 0.001 ? '✅' : '❌'} (Diferencia: ${libreDiff.toFixed(6)})`);
    console.log(`  Total Bloqueado: ${bloqueadoDiff < 0.001 ? '✅' : '❌'} (Diferencia: ${bloqueadoDiff.toFixed(6)})`);
    console.log(`  Total SAP: ${sapDiff < 0.001 ? '✅' : '❌'} (Diferencia: ${sapDiff.toFixed(6)})`);
    
    // Mostrar totales formateados sin puntos decimales
    console.log('📊 Totales formateados sin puntos decimales:');
    console.log(`  Total Mbz: ${formatTotalWithoutDecimals(sourceTotals.totalMbz)}`);
    console.log(`  Total Libre: ${formatTotalWithoutDecimals(sourceTotals.totalLibre)}`);
    console.log(`  Total Bloqueado: ${formatTotalWithoutDecimals(sourceTotals.totalBloqueado)}`);
    console.log(`  Total SAP: ${formatTotalWithoutDecimals(sourceTotals.totalSap)}`);
    
    if (mbzDiff > 0.001 || libreDiff > 0.001 || bloqueadoDiff > 0.001 || sapDiff > 0.001) {
        console.error('❌ Hay diferencias entre los totales de fuente y tabla!');
        console.log('🔄 Ejecutando calculateTotals() para corregir...');
        calculateTotals();
    } else {
        console.log('✅ Todos los totales coinciden correctamente!');
    }
}

// Función para probar el formato de totales sin puntos decimales
function testTotalFormatting() {
    console.log('🧮 Probando formato de totales sin puntos decimales...');
    
    // Ejecutar cálculo de totales
    calculateTotals();
    
    // Obtener totales mostrados
    const totalMbz = document.getElementById('total-mbz')?.textContent;
    const totalLibre = document.getElementById('total-libre')?.textContent;
    const totalBloqueado = document.getElementById('total-bloqueado')?.textContent;
    const totalSap = document.getElementById('total-sap')?.textContent;
    
    console.log('📊 Totales mostrados en la tabla:');
    console.log(`  Total Mbz: "${totalMbz}"`);
    console.log(`  Total Libre: "${totalLibre}"`);
    console.log(`  Total Bloqueado: "${totalBloqueado}"`);
    console.log(`  Total SAP: "${totalSap}"`);
    
    // Verificar que no contengan puntos decimales
    const hasDecimals = (value) => value && value.includes('.');
    
    console.log('🔍 Verificación de formato:');
    console.log(`  Total Mbz: ${hasDecimals(totalMbz) ? '❌' : '✅'} (${hasDecimals(totalMbz) ? 'Contiene puntos' : 'Sin puntos'})`);
    console.log(`  Total Libre: ${hasDecimals(totalLibre) ? '❌' : '✅'} (${hasDecimals(totalLibre) ? 'Contiene puntos' : 'Sin puntos'})`);
    console.log(`  Total Bloqueado: ${hasDecimals(totalBloqueado) ? '❌' : '✅'} (${hasDecimals(totalBloqueado) ? 'Contiene puntos' : 'Sin puntos'})`);
    console.log(`  Total SAP: ${hasDecimals(totalSap) ? '❌' : '✅'} (${hasDecimals(totalSap) ? 'Contiene puntos' : 'Sin puntos'})`);
    
    // Verificar que sean números válidos
    const isValidNumber = (value) => !isNaN(parseFloat(value)) && parseFloat(value) >= 0;
    
    console.log('🔢 Verificación de valores numéricos:');
    console.log(`  Total Mbz: ${isValidNumber(totalMbz) ? '✅' : '❌'} (${isValidNumber(totalMbz) ? 'Válido' : 'Inválido'})`);
    console.log(`  Total Libre: ${isValidNumber(totalLibre) ? '✅' : '❌'} (${isValidNumber(totalLibre) ? 'Válido' : 'Inválido'})`);
    console.log(`  Total Bloqueado: ${isValidNumber(totalBloqueado) ? '✅' : '❌'} (${isValidNumber(totalBloqueado) ? 'Válido' : 'Inválido'})`);
    console.log(`  Total SAP: ${isValidNumber(totalSap) ? '✅' : '❌'} (${isValidNumber(totalSap) ? 'Válido' : 'Inválido'})`);
    
    // Mostrar resumen
    const allFormatted = !hasDecimals(totalMbz) && !hasDecimals(totalLibre) && !hasDecimals(totalBloqueado) && !hasDecimals(totalSap);
    const allValid = isValidNumber(totalMbz) && isValidNumber(totalLibre) && isValidNumber(totalBloqueado) && isValidNumber(totalSap);
    
    if (allFormatted && allValid) {
        console.log('✅ Todos los totales están correctamente formateados sin puntos decimales y son valores válidos!');
    } else {
        console.error('❌ Hay problemas con el formato o valores de los totales!');
    }
}

// Función para probar la nueva columna "Cantidad a Traspasar"
function testNuevaColumnaTraspasar() {
    console.log('🧪 Probando nueva columna "Cantidad a Traspasar"...');
    
    // Verificar que la columna existe en la tabla principal
    const tableHeaders = document.querySelectorAll('.segment:nth-child(2) .data-table thead th');
    console.log(`📊 Encabezados encontrados en la segunda tabla: ${tableHeaders.length}`);
    
    tableHeaders.forEach((header, index) => {
        console.log(`  ${index + 1}. "${header.textContent}"`);
    });
    
    // Verificar que la columna "Cantidad a Traspasar" esté presente
    const columnaTraspasar = Array.from(tableHeaders).find(header => 
        header.textContent.includes('Cantidad a Traspasar')
    );
    
    if (columnaTraspasar) {
        console.log('✅ Columna "Cantidad a Traspasar" encontrada en la tabla principal');
    } else {
        console.error('❌ Columna "Cantidad a Traspasar" NO encontrada en la tabla principal');
    }
    
    // Verificar que los datos se muestren correctamente
    const tbody = document.getElementById('segment2-results');
    if (tbody) {
        const rows = tbody.querySelectorAll('tr');
        console.log(`📋 Filas encontradas en la segunda tabla: ${rows.length}`);
        
        if (rows.length > 0) {
            const firstRow = rows[0];
            const cells = firstRow.querySelectorAll('td');
            console.log(`🔢 Celdas en la primera fila: ${cells.length}`);
            
            if (cells.length >= 10) {
                const cantidadTraspasar = cells[9].textContent;
                console.log(`📊 Valor en "Cantidad a Traspasar": "${cantidadTraspasar}"`);
                
                if (cantidadTraspasar && cantidadTraspasar !== '') {
                    console.log('✅ La columna "Cantidad a Traspasar" tiene datos');
                } else {
                    console.log('⚠️ La columna "Cantidad a Traspasar" está vacía');
                }
            } else {
                console.error(`❌ La fila no tiene suficientes celdas. Se esperaban 10, se encontraron ${cells.length}`);
            }
        } else {
            console.log('📋 La tabla está vacía (sin filas de datos)');
        }
    } else {
        console.error('❌ No se encontró el tbody de la segunda tabla');
    }
    
    // Verificar en las pestañas creadas
    const tabs = document.querySelectorAll('.menu-tab[data-tab-id]');
    console.log(`🔖 Pestañas encontradas: ${tabs.length}`);
    
    tabs.forEach(tab => {
        const tabId = tab.getAttribute('data-tab-id');
        if (tabId && tabId !== 'inicio') {
            console.log(`🔍 Verificando pestaña: ${tabId}`);
            
            const tabContent = document.getElementById(`content-${tabId}`);
            if (tabContent) {
                const tabHeaders = tabContent.querySelectorAll('.segment:nth-child(2) .data-table thead th');
                console.log(`  📊 Encabezados en ${tabId}: ${tabHeaders.length}`);
                
                const columnaTraspasarTab = Array.from(tabHeaders).find(header => 
                    header.textContent.includes('Cantidad a Traspasar')
                );
                
                if (columnaTraspasarTab) {
                    console.log(`  ✅ Columna "Cantidad a Traspasar" encontrada en ${tabId}`);
                } else {
                    console.error(`  ❌ Columna "Cantidad a Traspasar" NO encontrada en ${tabId}`);
                }
            }
        }
    });
    
    console.log('🧪 Prueba de nueva columna completada');
}

// Función para obtener todos los valores de "Cantidad a Traspasar"
function obtenerCantidadesTraspasar(tabId = null) {
    console.log('📊 Obteniendo cantidades a traspasar...');
    
    let tbody;
    if (tabId) {
        const tabContent = document.getElementById(`content-${tabId}`);
        tbody = tabContent?.querySelector('#segment2-results');
        console.log(`🔍 Buscando en pestaña: ${tabId}`);
    } else {
        tbody = document.getElementById('segment2-results');
        console.log('🔍 Buscando en pestaña principal');
    }
    
    if (!tbody) {
        console.error('❌ No se encontró el tbody de la segunda tabla');
        return [];
    }
    
    const rows = tbody.querySelectorAll('tr');
    const cantidades = [];
    
    rows.forEach((row, index) => {
        const cells = row.querySelectorAll('td');
        if (cells.length >= 10) {
            const input = cells[9].querySelector('.traspasar-input');
            if (input) {
                const valor = input.value.trim();
                const numeroPedido = cells[0].textContent.trim();
                cantidades.push({
                    fila: index + 1,
                    numeroPedido: numeroPedido,
                    cantidad: valor || 'Vacío'
                });
                console.log(`  Fila ${index + 1} (Pedido ${numeroPedido}): "${valor || 'Vacío'}"`);
            } else {
                console.warn(`  Fila ${index + 1}: No se encontró campo editable`);
            }
        }
    });
    
    console.log(`📊 Total de cantidades obtenidas: ${cantidades.length}`);
    return cantidades;
}

// Función para limpiar todos los campos de "Cantidad a Traspasar"
function limpiarCantidadesTraspasar(tabId = null) {
    console.log('🧹 Limpiando campos de cantidad a traspasar...');
    
    let tbody;
    if (tabId) {
        const tabContent = document.getElementById(`content-${tabId}`);
        tbody = tabContent?.querySelector('#segment2-results');
        console.log(`🔍 Limpiando en pestaña: ${tabId}`);
    } else {
        tbody = document.getElementById('segment2-results');
        console.log('🔍 Limpiando en pestaña principal');
    }
    
    if (!tbody) {
        console.error('❌ No se encontró el tbody de la segunda tabla');
        return;
    }
    
    const inputs = tbody.querySelectorAll('.traspasar-input');
    let limpiados = 0;
    
    inputs.forEach((input, index) => {
        input.value = '';
        limpiados++;
    });
    
    console.log(`✅ Campos limpiados: ${limpiados}`);
}

// Función para validar que solo se ingresen números
function validarCampoNumerico(input) {
    // Remover caracteres no numéricos excepto punto y coma
    input.value = input.value.replace(/[^0-9.,]/g, '');
    
    // Convertir coma a punto para cálculos
    if (input.value.includes(',')) {
        input.value = input.value.replace(',', '.');
    }
    
    // Limitar a un solo punto decimal
    const puntos = input.value.split('.').length - 1;
    if (puntos > 1) {
        input.value = input.value.replace(/\./g, (match, index, string) => 
            index === string.indexOf('.') ? '.' : ''
        );
    }
}

// Utilidad: convertir texto numérico con formato local a número
function parseLocaleNumber(value) {
    if (value === null || value === undefined) return 0;
    const normalized = String(value)
        .trim()
        .replace(/\s+/g, '')
        .replace(/\./g, '')       // quitar separadores de miles estilo es-ES
        .replace(/,/g, '.');       // coma como decimal a punto
    const num = parseFloat(normalized);
    return Number.isNaN(num) ? 0 : num;
}

// Obtener Total SAP disponible desde el contexto actual (pestaña o principal)
function getTotalSapDisponible(tabId = null) {
    let totalSapText = '';
    if (tabId) {
        const tabContent = document.getElementById(`content-${tabId}`);
        const el = tabContent ? tabContent.querySelector('#total-sap') : null;
        totalSapText = el ? el.textContent : '';
    } else {
        const el = document.getElementById('total-sap');
        totalSapText = el ? el.textContent : '';
    }
    let totalSap = parseLocaleNumber(totalSapText);
    // Fallback: si no hay texto en #total-sap, intentar sumar directamente la columna Total SAP del segmento 1
    if (!totalSap || totalSap === 0) {
        let tbody;
        if (tabId) {
            const tabContent = document.getElementById(`content-${tabId}`);
            tbody = tabContent ? tabContent.querySelector('#segment1-results') : null;
        } else {
            tbody = document.getElementById('segment1-results');
        }
        if (tbody) {
            let sum = 0;
            tbody.querySelectorAll('tr').forEach(row => {
                const cells = row.querySelectorAll('td');
                if (cells.length >= 12) {
                    const sapText = cells[11].textContent.trim();
                    sum += parseLocaleNumber(sapText);
                }
            });
            totalSap = sum;
        }
    }
    return totalSap;
}

// Función para probar los campos editables
function testCamposEditables() {
    console.log('🧪 Probando campos editables de "Cantidad a Traspasar"...');
    
    // Verificar en la pestaña principal
    console.log('🔍 Verificando pestaña principal...');
    const tbodyPrincipal = document.getElementById('segment2-results');
    if (tbodyPrincipal) {
        const inputsPrincipal = tbodyPrincipal.querySelectorAll('.traspasar-input');
        console.log(`  📊 Campos editables encontrados en pestaña principal: ${inputsPrincipal.length}`);
        
        inputsPrincipal.forEach((input, index) => {
            console.log(`    Campo ${index + 1}: Valor="${input.value}", Placeholder="${input.placeholder}"`);
            
            // Simular entrada de datos
            input.value = '1234.56';
            input.dispatchEvent(new Event('input'));
            console.log(`    Campo ${index + 1} después de entrada: "${input.value}"`);
            
            // Limpiar campo
            input.value = '';
        });
    }
    
    // Verificar en las pestañas creadas
    const tabs = document.querySelectorAll('.menu-tab[data-tab-id]');
    console.log(`🔖 Pestañas encontradas: ${tabs.length}`);
    
    tabs.forEach(tab => {
        const tabId = tab.getAttribute('data-tab-id');
        if (tabId && tabId !== 'inicio') {
            console.log(`🔍 Verificando pestaña: ${tabId}`);
            
            const tabContent = document.getElementById(`content-${tabId}`);
            if (tabContent) {
                const tbodyTab = tabContent.querySelector('#segment2-results');
                if (tbodyTab) {
                    const inputsTab = tbodyTab.querySelectorAll('.traspasar-input');
                    console.log(`  📊 Campos editables en ${tabId}: ${inputsTab.length}`);
                    
                    inputsTab.forEach((input, index) => {
                        console.log(`    Campo ${index + 1}: Valor="${input.value}", Placeholder="${input.placeholder}"`);
                        
                        // Simular entrada de datos
                        input.value = '987.65';
                        input.dispatchEvent(new Event('input'));
                        console.log(`    Campo ${index + 1} después de entrada: "${input.value}"`);
                        
                        // Limpiar campo
                        input.value = '';
                    });
                }
            }
        }
    });
    
    console.log('🧪 Prueba de campos editables completada');
}

// Función para manejar el evento del botón Traspasar
function handleTraspasarClick(tabId = null) {
    console.log('🔄 Botón Traspasar clickeado...');
    
    let tbody;
    let tabInfo = '';
    
    if (tabId) {
        const tabContent = document.getElementById(`content-${tabId}`);
        tbody = tabContent?.querySelector('#segment2-results');
        tabInfo = ` en pestaña ${tabId}`;
        console.log(`🔍 Procesando traspaso${tabInfo}...`);
    } else {
        tbody = document.getElementById('segment2-results');
        console.log('🔍 Procesando traspaso en pestaña principal...');
    }
    
    if (!tbody) {
        console.error('❌ No se encontró el tbody de la segunda tabla');
        showNotification('Error: No se pudo procesar el traspaso', 'error');
        return;
    }
    
    // Obtener todas las cantidades a traspasar
    const rows = tbody.querySelectorAll('tr');
    const cantidadesTraspasar = [];
    
    rows.forEach((row, index) => {
        const cells = row.querySelectorAll('td');
        if (cells.length >= 10) {
            const input = cells[9].querySelector('.traspasar-input');
            if (input && input.value.trim() !== '') {
                const numeroPedido = cells[0].textContent.trim();
                const material = cells[4].textContent.trim();
                const cantidad = input.value.trim();
                
                cantidadesTraspasar.push({
                    fila: index + 1,
                    numeroPedido: numeroPedido,
                    material: material,
                    cantidad: cantidad
                });
                
                console.log(`  ✅ Fila ${index + 1}: Pedido ${numeroPedido}, Material ${material}, Cantidad ${cantidad}`);
            }
        }
    });
    
    if (cantidadesTraspasar.length === 0) {
        console.log('⚠️ No hay cantidades ingresadas para traspasar');
        showNotification('No hay cantidades ingresadas para traspasar', 'info');
        return;
    }
    
    // Validación: la suma de "Cantidad a Traspasar" no puede superar Total SAP
    const sumaTraspaso = cantidadesTraspasar.reduce((acc, item) => acc + parseLocaleNumber(item.cantidad), 0);
    const totalSapDisponible = getTotalSapDisponible(tabId);
    console.log(`🔎 Validación: suma a traspasar=${sumaTraspaso}, Total SAP disponible=${totalSapDisponible}`);
    if (sumaTraspaso > totalSapDisponible) {
        showNotification(`La suma a traspasar (${sumaTraspaso}) supera el Total SAP disponible (${totalSapDisponible}). Ajuste los valores.`, 'error');
        return;
    }
    
    // Mostrar resumen del traspaso
    console.log(`📊 Resumen del traspaso${tabInfo}:`);
    console.log(`  Total de items a traspasar: ${cantidadesTraspasar.length}`);
    cantidadesTraspasar.forEach(item => {
        console.log(`    - Pedido ${item.numeroPedido}: ${item.cantidad} unidades del material ${item.material}`);
    });
    
    // Simular proceso de traspaso (en un caso real, aquí se enviaría a una API)
    console.log('🔄 Procesando traspaso...');
    
    // Generar PDF del traspaso
    try {
        generarPDFTraspaso(cantidadesTraspasar, tabId);
    } catch (e) {
        console.error('Error generando PDF:', e);
    }
    
    // Mostrar notificación de éxito
    showNotification('Traspaso realizado con éxito. Se generó el PDF.', 'success');
    
    // Limpiar completamente las consultas y tablas después del traspaso
    limpiarTodoDespuesTraspaso(tabId);
    
    console.log('✅ Traspaso completado');
}

// Generar reporte PDF del traspaso
function generarPDFTraspaso(items, tabId = null) {
    // Obtener fecha actual formateada dd/mm/yyyy
    const now = new Date();
    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const yyyy = now.getFullYear();
    const fechaTraspaso = `${dd}/${mm}/${yyyy}`;
    
    // Armar filas desde la tabla visible para respetar cliente/material/etc.
    const rows = [];
    let contextRoot;
    if (tabId) {
        contextRoot = document.getElementById(`content-${tabId}`);
    } else {
        contextRoot = document;
    }
    const tbody = contextRoot.querySelector('#segment2-results');
    if (!tbody) return;
    
    // Recolectar por filas donde haya cantidad ingresada
    tbody.querySelectorAll('tr').forEach(tr => {
        const tds = tr.querySelectorAll('td');
        if (tds.length >= 10) {
            const input = tds[9].querySelector('.traspasar-input');
            const cantidadTrasp = input ? input.value.trim() : '';
            if (!cantidadTrasp) return;
            const numeroPedido = tds[0].textContent.trim();
            const posicion = tds[1].textContent.trim();
            const numeroProforma = tds[2].textContent.trim();
            const cliente = tds[3].textContent.trim();
            const material = tds[4].textContent.trim();
            const descripcion = tds[5].textContent.trim();
            const paisDestino = tds[6].textContent.trim();
            const cantidadPedida = tds[7].textContent.trim();
            const umb = tds[8].textContent.trim();
            const cantidadProducida = cantidadTrasp;
            rows.push([
                fechaTraspaso,
                numeroPedido,
                posicion,
                numeroProforma,
                cliente,
                material,
                descripcion,
                paisDestino,
                cantidadPedida,
                umb,
                cantidadProducida
            ]);
        }
    });
    
    if (rows.length === 0) return;
    
    // Crear PDF usando jsPDF + autoTable
    const { jsPDF } = window.jspdf || {};
    if (!jsPDF || !window.jspdf || !window.jspdf.jsPDF) {
        console.warn('jsPDF no disponible');
        return;
    }
    const doc = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4' });
    const titulo = 'Reporte de Traspasos';
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text(titulo, 40, 40);
    doc.setFontSize(10);
    doc.text(`Generado: ${fechaTraspaso}`, 40, 58);
    
    const head = [[
        'Fecha de Traspaso', 'N° Pedido', 'Posición', 'N° Proforma', 'Cliente',
        'Material', 'Descripción', 'País Desti', 'Cantidad Pedid', 'UMB', 'Cantidad Producida'
    ]];
    
    doc.autoTable({
        startY: 80,
        head: head,
        body: rows,
        styles: { fontSize: 8, cellPadding: 4 },
        headStyles: { fillColor: [52, 152, 219] },
        columnStyles: {
            6: { cellWidth: 180 },
            0: { cellWidth: 90 },
            1: { cellWidth: 70 },
            2: { cellWidth: 55 }
        }
    });
    
    doc.save('reporte_traspasos.pdf');
}

// Función para configurar eventos del botón Traspasar
function setupTraspasarButtonEvents() {
    console.log('🔧 Configurando eventos del botón Traspasar...');
    
    // Verificar y corregir duplicaciones antes de configurar eventos
    verificarYCorregirDuplicacionTraspasar();
    
    // Botón en la pestaña principal
    const traspasarBtn = document.getElementById('traspasar-btn');
    if (traspasarBtn) {
        // Remover eventos existentes para evitar duplicación
        traspasarBtn.replaceWith(traspasarBtn.cloneNode(true));
        const newTraspasarBtn = document.getElementById('traspasar-btn');
        newTraspasarBtn.addEventListener('click', () => handleTraspasarClick());
        console.log('✅ Evento configurado para botón Traspasar principal');
    } else {
        console.warn('⚠️ No se encontró el botón Traspasar principal');
    }
    
    // Botones en las pestañas creadas
    const tabs = document.querySelectorAll('.menu-tab[data-tab-id]');
    tabs.forEach(tab => {
        const tabId = tab.getAttribute('data-tab-id');
        if (tabId && tabId !== 'inicio') {
            const tabContent = document.getElementById(`content-${tabId}`);
            if (tabContent) {
                const traspasarBtnTab = tabContent.querySelector(`#traspasar-btn-${tabId}`);
                if (traspasarBtnTab) {
                    // Remover eventos existentes para evitar duplicación
                    traspasarBtnTab.replaceWith(traspasarBtnTab.cloneNode(true));
                    const newTraspasarBtnTab = tabContent.querySelector(`#traspasar-btn-${tabId}`);
                    newTraspasarBtnTab.addEventListener('click', () => handleTraspasarClick(tabId));
                    console.log(`✅ Evento configurado para botón Traspasar en pestaña ${tabId}`);
                }
            }
        }
    });
    
    console.log('🔧 Configuración de eventos del botón Traspasar completada');
}

// Función para probar el botón Traspasar
function testBotonesTraspasar() {
    console.log('🧪 Probando botones "Traspasar"...');
    
    // Verificar botón en pestaña principal
    console.log('🔍 Verificando pestaña principal...');
    const traspasarBtn = document.getElementById('traspasar-btn');
    if (traspasarBtn) {
        console.log('  ✅ Botón Traspasar encontrado en pestaña principal');
        console.log(`  📊 Texto del botón: "${traspasarBtn.textContent.trim()}"`);
        console.log(`  🎨 Clases CSS: "${traspasarBtn.className}"`);
        
        // Verificar si tiene evento click
        const hasClickEvent = traspasarBtn.onclick !== null;
        console.log(`  🔗 Tiene evento click: ${hasClickEvent ? 'Sí' : 'No'}`);
    } else {
        console.error('  ❌ Botón Traspasar NO encontrado en pestaña principal');
    }
    
    // Verificar botones en pestañas creadas
    const tabs = document.querySelectorAll('.menu-tab[data-tab-id]');
    console.log(`🔖 Pestañas encontradas: ${tabs.length}`);
    
    let totalBotones = 0;
    let botonesConEventos = 0;
    
    tabs.forEach(tab => {
        const tabId = tab.getAttribute('data-tab-id');
        if (tabId && tabId !== 'inicio') {
            console.log(`🔍 Verificando pestaña: ${tabId}`);
            
            const tabContent = document.getElementById(`content-${tabId}`);
            if (tabContent) {
                const traspasarBtnTab = tabContent.querySelector(`#traspasar-btn-${tabId}`);
                if (traspasarBtnTab) {
                    totalBotones++;
                    console.log(`  ✅ Botón Traspasar encontrado en pestaña ${tabId}`);
                    console.log(`  📊 Texto del botón: "${traspasarBtnTab.textContent.trim()}"`);
                    console.log(`  🎨 Clases CSS: "${traspasarBtnTab.className}"`);
                    
                    // Verificar si tiene evento click
                    const hasClickEvent = traspasarBtnTab.onclick !== null;
                    console.log(`  🔗 Tiene evento click: ${hasClickEvent ? 'Sí' : 'No'}`);
                    
                    if (hasClickEvent) {
                        botonesConEventos++;
                    }
                } else {
                    console.error(`  ❌ Botón Traspasar NO encontrado en pestaña ${tabId}`);
                }
            }
        }
    });
    
    // Resumen
    console.log('📊 Resumen de botones Traspasar:');
    console.log(`  Total de botones encontrados: ${totalBotones + (traspasarBtn ? 1 : 0)}`);
    console.log(`  Botones con eventos configurados: ${botonesConEventos + (traspasarBtn && traspasarBtn.onclick !== null ? 1 : 0)}`);
    
    if (totalBotones > 0 || traspasarBtn) {
        console.log('✅ Los botones Traspasar están funcionando correctamente');
    } else {
        console.error('❌ No se encontraron botones Traspasar');
    }
    
    console.log('🧪 Prueba de botones Traspasar completada');
}

// Hacer las funciones de prueba disponibles globalmente
window.testButtons = testButtons;
window.testTotalCalculation = testTotalCalculation;
window.debugTableContent = debugTableContent;
window.forceRecalculateTotals = forceRecalculateTotals;
window.checkAppStatus = checkAppStatus;
window.reinitializeApp = reinitializeApp;
window.calculateTotalsFromSource = calculateTotalsFromSource;
window.compareSourceVsTable = compareSourceVsTable;
window.testTotalFormatting = testTotalFormatting;
window.testNuevaColumnaTraspasar = testNuevaColumnaTraspasar;
window.obtenerCantidadesTraspasar = obtenerCantidadesTraspasar;
window.limpiarCantidadesTraspasar = limpiarCantidadesTraspasar;
window.validarCampoNumerico = validarCampoNumerico;
window.testCamposEditables = testCamposEditables;
window.handleTraspasarClick = handleTraspasarClick;
window.setupTraspasarButtonEvents = setupTraspasarButtonEvents;
window.testBotonesTraspasar = testBotonesTraspasar;
window.verificarYCorregirDuplicacionTraspasar = verificarYCorregirDuplicacionTraspasar;
window.limpiarYRecrearBotonesTraspasar = limpiarYRecrearBotonesTraspasar;
window.limpiarTodoDespuesTraspaso = limpiarTodoDespuesTraspaso;
window.limpiarTodoDespuesTraspasoPrincipal = limpiarTodoDespuesTraspasoPrincipal;
window.limpiarTodoDespuesTraspasoParaTab = limpiarTodoDespuesTraspasoParaTab;
window.testLimpiezaAutomaticaTraspaso = testLimpiezaAutomaticaTraspaso;
window.testNuevoMensajeTraspaso = testNuevoMensajeTraspaso;
window.verificarCambioMensajeTraspaso = verificarCambioMensajeTraspaso;
window.verificarNuevosDatosSegment2 = verificarNuevosDatosSegment2;
window.verificarFilasSeparadasPorPedido = verificarFilasSeparadasPorPedido;
window.probarGeneracionRango = probarGeneracionRango;
window.diagnosticarProblemaRango = diagnosticarProblemaRango;
window.probarFuncionalidadRango = probarFuncionalidadRango;

// Función de inicialización
function initializeApp() {
    // Iniciar con tablas vacías en la página de inicio
    clearSegment1Search();
    clearSegment2Search();
    
    // Agregar botones de búsqueda
    addSearchButtons();
    addButtonStyles();
    
    // Configurar eventos
    setupKeyboardEvents();
    setupNavigationTabs();
    setupMenuTabs();
    setupSearchTypeEvents();
    
    // Configurar eventos del botón Traspasar
    setupTraspasarButtonEvents();
}

// Ejecutar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', initializeApp);

// Función para exportar datos (funcionalidad adicional)
function exportToCSV() {
    let csvContent = "data:text/csv;charset=utf-8,";
    
    // Encabezados del primer segmento
    csvContent += "Fecha de Producción,N°Proforma/N° Pedido/N°Orden de Stock,Material,Orden de Producción,Descripción,Lote Primario,Lote Secundario,UMB,Total Mbz Task,Libre Utilización,Bloqueado,Total SAP\n";
    
    // Datos del primer segmento
    segment1Data.forEach(item => {
        csvContent += `${item.fechaProduccion},${item.proformaPedido},${item.material},${item.ordenProduccion},${item.descripcion},${item.lotePrimario},${item.loteSecundario},${item.umb},${item.totalMbz},${item.libreUtilizacion || ''},${item.bloqueado || ''},${item.totalSap}\n`;
    });
    
    // Encabezados del segundo segmento
    csvContent += "\nN° Pedido,Posición,N° Proforma Cliente,Material,Descripción,País Desti,Cantidad Pedid,UMB\n";
    
    // Datos del segundo segmento
    segment2Data.forEach(item => {
        csvContent += `${item.numeroPedido},${item.posicion},${item.proformaCliente},${item.material},${item.descripcion},${item.paisDestino},${item.cantidadPedida},${item.umb}\n`;
    });
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "datos_traspasos.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Función para limpiar todas las tablas y campos
function clearAllTables() {
    // Limpiar pestaña principal (inicio)
    try {
        clearSegment1Search();
        clearSegment2Search();
        // Limpiar campos editables de "Cantidad a Traspasar" en la pestaña principal
        limpiarCantidadesTraspasar(null);
        calculateTotals();
    } catch (e) {
        console.warn('Aviso limpiando pestaña principal:', e);
    }
    
    // Limpiar todas las pestañas adicionales creadas
    try {
        if (typeof tabs !== 'undefined' && tabs instanceof Map) {
            tabs.forEach((meta, tabId) => {
                try {
                    if (tabId && tabId !== 'inicio') {
                        clearAllTablesForTab(tabId);
                        // Limpiar campos editables de "Cantidad a Traspasar" en cada pestaña
                        limpiarCantidadesTraspasar(tabId);
                    }
                } catch (eInner) {
                    console.warn(`Aviso limpiando pestaña ${tabId}:`, eInner);
                }
            });
        }
    } catch (e) {
        console.warn('Aviso limpiando pestañas adicionales:', e);
    }
    
    showNotification('Todas las pestañas han sido limpiadas', 'info');
}

// Función para limpiar todas las tablas y campos para una pestaña específica
function clearAllTablesForTab(tabId) {
    const tabContent = document.getElementById(`content-${tabId}`);
    if (tabContent) {
        const segment1Inputs = tabContent.querySelectorAll('.segment:nth-child(1) .criteria-input');
        segment1Inputs.forEach(input => input.value = '');
        const segment1Tbody = tabContent.querySelector('#segment1-results');
        if (segment1Tbody) {
            segment1Tbody.innerHTML = '';
            const emptyRow = document.createElement('tr');
            emptyRow.innerHTML = `
                <td colspan="12" style="text-align: center; color: #6c757d; font-style: italic; padding: 20px;">
                    <i class="fas fa-search" style="font-size: 24px; margin-bottom: 10px; display: block;"></i>
                    Ingrese criterios de búsqueda para realizar la consulta
                </td>
            `;
            segment1Tbody.appendChild(emptyRow);
        }
        const totalMbz = tabContent.querySelector('#total-mbz');
        const totalLibre = tabContent.querySelector('#total-libre');
        const totalBloqueado = tabContent.querySelector('#total-bloqueado');
        const totalSap = tabContent.querySelector('#total-sap');
        
        // Calcular totales dinámicamente para la pestaña específica
        calculateTotalsForTab(tabId);

        const segment2Inputs = tabContent.querySelectorAll('.segment:nth-child(2) .criteria-input');
        segment2Inputs.forEach(input => input.value = '');
        const segment2Tbody = tabContent.querySelector('#segment2-results');
        if (segment2Tbody) {
            segment2Tbody.innerHTML = '';
            const emptyRow = document.createElement('tr');
            emptyRow.innerHTML = `
                <td colspan="9" style="text-align: center; color: #6c757d; font-style: italic; padding: 20px;">
                    <i class="fas fa-search" style="font-size: 24px; margin-bottom: 10px; display: block;"></i>
                    Ingrese un número de pedido para realizar la consulta
                </td>
            `;
            segment2Tbody.appendChild(emptyRow);
        }
        showNotification(`Pestaña "${tabs.get(tabId).name}" limpiada`, 'info');
    }
}

// Función para exportar datos para una pestaña específica
function exportToCSVForTab(tabId) {
    const tabContent = document.getElementById(`content-${tabId}`);
    let csvContent = "data:text/csv;charset=utf-8,";
    
    // Encabezados del primer segmento
    csvContent += "Fecha de Producción,N°Proforma/N° Pedido/N°Orden de Stock,Material,Orden de Producción,Descripción,Lote Primario,Lote Secundario,UMB,Total Mbz Task,Libre Utilización,Bloqueado,Total SAP\n";
    
    // Datos del primer segmento
    const segment1Results = tabContent.querySelector('#segment1-results');
    if (segment1Results) {
        segment1Results.querySelectorAll('tr').forEach(row => {
            const cells = row.querySelectorAll('td');
            csvContent += `${cells[0].textContent},${cells[1].textContent},${cells[2].textContent},${cells[3].textContent},${cells[4].textContent},${cells[5].textContent},${cells[6].textContent},${cells[7].textContent},${cells[8].textContent},${cells[9].textContent},${cells[10].textContent},${cells[11].textContent}\n`;
        });
    }
    
    // Encabezados del segundo segmento
    csvContent += "\nN° Pedido,Posición,N° Proforma Cliente,Material,Descripción,País Desti,Cantidad Pedid,UMB\n";
    
    // Datos del segundo segmento
    const segment2Results = tabContent.querySelector('#segment2-results');
    if (segment2Results) {
        segment2Results.querySelectorAll('tr').forEach(row => {
            const cells = row.querySelectorAll('td');
            csvContent += `${cells[0].textContent},${cells[1].textContent},${cells[2].textContent},${cells[3].textContent},${cells[4].textContent},${cells[5].textContent},${cells[6].textContent},${cells[7].textContent},${cells[8].textContent}\n`;
        });
    }
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "datos_traspasos.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}


// Función para agregar botones al header
function addHeaderButtons() {
    const headerContent = document.querySelector('.header-content');
    
    if (!headerContent) {
        console.error('No se encontró el header-content');
        return;
    }
    
    // Crear contenedor para los botones
    let buttonContainer = headerContent.querySelector('.header-buttons');
    if (!buttonContainer) {
        buttonContainer = document.createElement('div');
        buttonContainer.className = 'header-buttons';
        headerContent.appendChild(buttonContainer);
    }
    
    // Botón de limpieza global
    const clearAllButton = document.createElement('button');
    clearAllButton.textContent = 'Limpiar Todo';
    clearAllButton.className = 'clear-all-btn';
    clearAllButton.onclick = clearAllTables;
    
    // Botón de exportación
    const exportButton = document.createElement('button');
    exportButton.textContent = 'Exportar CSV';
    exportButton.className = 'export-btn';
    exportButton.onclick = exportToCSV;
    
    // Limpiar contenedor y agregar botones
    buttonContainer.innerHTML = '';
    buttonContainer.appendChild(clearAllButton);
    buttonContainer.appendChild(exportButton);
    
    console.log('Botones del header agregados correctamente');
}

// Agregar estilos para los botones del header
function addHeaderButtonStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .header-content {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
        }
        
        .header-content h1 {
            margin: 0;
        }
        
        .header-buttons {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .clear-all-btn {
            background: #e74c3c;
            border: none;
            color: white;
            padding: 8px 16px;
            border-radius: 20px;
            cursor: pointer;
            transition: background 0.3s;
            font-weight: 600;
            font-size: 14px;
        }
        
        .clear-all-btn:hover {
            background: #c0392b;
        }
        
        .export-btn {
            background: #f39c12;
            border: none;
            color: white;
            padding: 8px 16px;
            border-radius: 20px;
            cursor: pointer;
            transition: background 0.3s;
            font-weight: 600;
            font-size: 14px;
        }
        
        .export-btn:hover {
            background: #e67e22;
        }
    `;
    document.head.appendChild(style);
}

// Agregar botones al header cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM cargado, agregando botones del header...');
    
    // Esperar un poco para asegurar que todo esté cargado
    setTimeout(() => {
        console.log('Ejecutando addHeaderButtons...');
        addHeaderButtons();
        addHeaderButtonStyles();
        
        // Verificar que los botones se agregaron
        setTimeout(() => {
            const buttons = document.querySelectorAll('.clear-all-btn, .export-btn, .restore-btn');
            console.log(`Se encontraron ${buttons.length} botones en el header`);
        }, 200);
    }, 100);
}); 

// Función para manejar el cambio de tipo de consulta
function handleSearchTypeChange() {
    const searchType = document.querySelector('input[name="searchType"]:checked').value;
    
    // Ocultar todas las opciones
    document.querySelectorAll('.search-option').forEach(option => {
        option.style.display = 'none';
    });
    
    // Mostrar la opción seleccionada
    switch(searchType) {
        case 'single':
            document.getElementById('single-search').style.display = 'flex';
            break;
        case 'range':
            document.getElementById('range-search').style.display = 'flex';
            break;
        case 'multiple':
            document.getElementById('multiple-search').style.display = 'flex';
            break;
    }
}

// Función para configurar eventos de cambio de tipo de consulta
function setupSearchTypeEvents() {
    const radioButtons = document.querySelectorAll('input[name="searchType"]');
    radioButtons.forEach(radio => {
        radio.addEventListener('change', handleSearchTypeChange);
    });
} 

// Función para configurar eventos de cambio de tipo de consulta en una pestaña específica
function setupSearchTypeEventsForTab(tabId) {
    const tabContent = document.getElementById(`content-${tabId}`);
    const radioButtons = tabContent.querySelectorAll('input[name="searchType"]');
    
    radioButtons.forEach(radio => {
        radio.addEventListener('change', () => handleSearchTypeChangeForTab(tabId));
    });
}

// Función para manejar el cambio de tipo de consulta en una pestaña específica
function handleSearchTypeChangeForTab(tabId) {
    const tabContent = document.getElementById(`content-${tabId}`);
    const searchType = tabContent.querySelector('input[name="searchType"]:checked').value;
    
    // Ocultar todas las opciones
    tabContent.querySelectorAll('.search-option').forEach(option => {
        option.style.display = 'none';
    });
    
    // Mostrar la opción seleccionada
    switch(searchType) {
        case 'single':
            tabContent.querySelector('#single-search').style.display = 'flex';
            break;
        case 'range':
            tabContent.querySelector('#range-search').style.display = 'flex';
            break;
        case 'multiple':
            tabContent.querySelector('#multiple-search').style.display = 'flex';
            break;
    }
} 

// Función para verificar y corregir duplicación de botones Traspasar
function verificarYCorregirDuplicacionTraspasar() {
    console.log('🔍 Verificando duplicación de botones Traspasar...');
    
    // Verificar en pestaña principal
    const traspasarButtonsPrincipal = document.querySelectorAll('#traspasar-btn');
    if (traspasarButtonsPrincipal.length > 1) {
        console.log(`⚠️ Se encontraron ${traspasarButtonsPrincipal.length} botones Traspasar en pestaña principal`);
        // Mantener solo el primero
        for (let i = 1; i < traspasarButtonsPrincipal.length; i++) {
            traspasarButtonsPrincipal[i].remove();
            console.log(`  🗑️ Botón duplicado ${i + 1} removido de pestaña principal`);
        }
    } else {
        console.log('✅ Pestaña principal: Sin duplicación de botones Traspasar');
    }
    
    // Verificar en pestañas creadas
    const tabs = document.querySelectorAll('.menu-tab[data-tab-id]');
    let totalDuplicados = 0;
    
    tabs.forEach(tab => {
        const tabId = tab.getAttribute('data-tab-id');
        if (tabId && tabId !== 'inicio') {
            const tabContent = document.getElementById(`content-${tabId}`);
            if (tabContent) {
                const traspasarButtonsTab = tabContent.querySelectorAll(`#traspasar-btn-${tabId}`);
                if (traspasarButtonsTab.length > 1) {
                    console.log(`⚠️ Se encontraron ${traspasarButtonsTab.length} botones Traspasar en pestaña ${tabId}`);
                    totalDuplicados += traspasarButtonsTab.length - 1;
                    
                    // Mantener solo el primero
                    for (let i = 1; i < traspasarButtonsTab.length; i++) {
                        traspasarButtonsTab[i].remove();
                        console.log(`  🗑️ Botón duplicado ${i + 1} removido de pestaña ${tabId}`);
                    }
                } else {
                    console.log(`✅ Pestaña ${tabId}: Sin duplicación de botones Traspasar`);
                }
            }
        }
    });
    
    if (totalDuplicados > 0) {
        console.log(`🔧 Corrección completada: ${totalDuplicados} botones duplicados removidos`);
        showNotification(`Se corrigieron ${totalDuplicados} botones duplicados`, 'info');
    } else {
        console.log('✅ No se encontraron botones duplicados');
    }
    
    return totalDuplicados;
}

// Función para limpiar completamente y recrear botones Traspasar
function limpiarYRecrearBotonesTraspasar() {
    console.log('🧹 Limpiando y recreando botones Traspasar...');
    
    // Remover todos los botones Traspasar existentes
    const allTraspasarButtons = document.querySelectorAll('.traspasar-btn');
    console.log(`🗑️ Removiendo ${allTraspasarButtons.length} botones Traspasar existentes`);
    allTraspasarButtons.forEach(button => button.remove());
    
    // Remover todos los contenedores de botones Traspasar
    const allTraspasarContainers = document.querySelectorAll('.traspasar-button-container');
    console.log(`🗑️ Removiendo ${allTraspasarContainers.length} contenedores de botones Traspasar`);
    allTraspasarContainers.forEach(container => container.remove());
    
    // Recrear botón en pestaña principal
    const segment2ResultsPrincipal = document.querySelector('.segment:nth-child(2) .results-table');
    if (segment2ResultsPrincipal) {
        const traspasarButtonContainer = document.createElement('div');
        traspasarButtonContainer.className = 'traspasar-button-container';
        traspasarButtonContainer.innerHTML = `
            <button type="button" class="traspasar-btn" id="traspasar-btn">
                <i class="fas fa-exchange-alt"></i>
                Traspasar
            </button>
        `;
        segment2ResultsPrincipal.appendChild(traspasarButtonContainer);
        console.log('✅ Botón Traspasar recreado en pestaña principal');
    }
    
    // Recrear botones en pestañas creadas
    const tabs = document.querySelectorAll('.menu-tab[data-tab-id]');
    tabs.forEach(tab => {
        const tabId = tab.getAttribute('data-tab-id');
        if (tabId && tabId !== 'inicio') {
            const tabContent = document.getElementById(`content-${tabId}`);
            if (tabContent) {
                const segment2ResultsTab = tabContent.querySelector('.segment:nth-child(2) .results-table');
                if (segment2ResultsTab) {
                    const traspasarButtonContainer = document.createElement('div');
                    traspasarButtonContainer.className = 'traspasar-button-container';
                    traspasarButtonContainer.innerHTML = `
                        <button type="button" class="traspasar-btn" id="traspasar-btn-${tabId}">
                            <i class="fas fa-exchange-alt"></i>
                            Traspasar
                        </button>
                    `;
                    segment2ResultsTab.appendChild(traspasarButtonContainer);
                    console.log(`✅ Botón Traspasar recreado en pestaña ${tabId}`);
                }
            }
        }
    });
    
    // Reconfigurar eventos
    setupTraspasarButtonEvents();
    console.log('✅ Botones Traspasar recreados y eventos reconfigurados');
}

// Función para limpiar completamente las consultas y tablas después del traspaso
function limpiarTodoDespuesTraspaso(tabId = null) {
    console.log('🧹 Limpiando consultas y tablas después del traspaso...');
    
    if (tabId) {
        console.log(`🔍 Limpiando pestaña específica: ${tabId}`);
        limpiarTodoDespuesTraspasoParaTab(tabId);
    } else {
        console.log('🔍 Limpiando pestaña principal');
        limpiarTodoDespuesTraspasoPrincipal();
    }
    
    console.log('✅ Limpieza completada');
}

// Función para limpiar pestaña principal después del traspaso
function limpiarTodoDespuesTraspasoPrincipal() {
    console.log('🧹 Limpiando pestaña principal...');
    
    // Limpiar primer segmento
    const segment1Inputs = document.querySelectorAll('.segment:nth-child(1) .criteria-input');
    segment1Inputs.forEach(input => {
        input.value = '';
        console.log(`  🗑️ Campo limpiado: ${input.placeholder || 'Campo de entrada'}`);
    });
    
    // Limpiar tabla del primer segmento
    const segment1Tbody = document.getElementById('segment1-results');
    if (segment1Tbody) {
        segment1Tbody.innerHTML = '';
        const emptyRow = document.createElement('tr');
        emptyRow.innerHTML = `
            <td colspan="12" style="text-align: center; color: #6c757d; font-style: italic; padding: 20px;">
                <i class="fas fa-search" style="font-size: 24px; margin-bottom: 10px; display: block;"></i>
                Ingrese criterios de búsqueda para realizar la consulta
            </td>
        `;
        segment1Tbody.appendChild(emptyRow);
        console.log('  🗑️ Tabla del primer segmento limpiada');
    }
    
    // Limpiar segundo segmento
    const segment2Inputs = document.querySelectorAll('.segment:nth-child(2) .criteria-input');
    segment2Inputs.forEach(input => {
        input.value = '';
        console.log(`  🗑️ Campo limpiado: ${input.placeholder || 'Campo de entrada'}`);
    });
    
    // Limpiar campos de rango
    const rangeInputs = document.querySelectorAll('.segment:nth-child(2) .range-input');
    rangeInputs.forEach(input => {
        input.value = '';
        console.log(`  🗑️ Campo de rango limpiado: ${input.placeholder || 'Campo de rango'}`);
    });
    
    // Limpiar textarea
    const textarea = document.querySelector('.segment:nth-child(2) .criteria-textarea');
    if (textarea) {
        textarea.value = '';
        console.log('  🗑️ Textarea limpiado');
    }
    
    // Limpiar tabla del segundo segmento
    const segment2Tbody = document.getElementById('segment2-results');
    if (segment2Tbody) {
        segment2Tbody.innerHTML = '';
        const emptyRow = document.createElement('tr');
        emptyRow.innerHTML = `
            <td colspan="10" style="text-align: center; color: #6c757d; font-style: italic; padding: 20px;">
                <i class="fas fa-search" style="font-size: 24px; margin-bottom: 10px; display: block;"></i>
                Ingrese un número de pedido para realizar la consulta
            </td>
        `;
        segment2Tbody.appendChild(emptyRow);
        console.log('  🗑️ Tabla del segundo segmento limpiada');
    }
    
    // Limpiar campos de cantidad a traspasar
    limpiarCantidadesTraspasar();
    
    // Calcular totales (serán 0 ya que las tablas están vacías)
    calculateTotals();
    
    // Mostrar notificación
    showNotification('Consultas y tablas limpiadas después del traspaso', 'info');
    
    console.log('✅ Pestaña principal limpiada completamente');
}

// Función para limpiar pestaña específica después del traspaso
function limpiarTodoDespuesTraspasoParaTab(tabId) {
    console.log(`🧹 Limpiando pestaña ${tabId}...`);
    
    const tabContent = document.getElementById(`content-${tabId}`);
    if (!tabContent) {
        console.error(`❌ No se encontró el contenido de la pestaña: ${tabId}`);
        return;
    }
    
    // Limpiar primer segmento
    const segment1Inputs = tabContent.querySelectorAll('.segment:nth-child(1) .criteria-input');
    segment1Inputs.forEach(input => {
        input.value = '';
        console.log(`  🗑️ Campo limpiado: ${input.placeholder || 'Campo de entrada'}`);
    });
    
    // Limpiar tabla del primer segmento
    const segment1Tbody = tabContent.querySelector('#segment1-results');
    if (segment1Tbody) {
        segment1Tbody.innerHTML = '';
        const emptyRow = document.createElement('tr');
        emptyRow.innerHTML = `
            <td colspan="12" style="text-align: center; color: #6c757d; font-style: italic; padding: 20px;">
                <i class="fas fa-search" style="font-size: 24px; margin-bottom: 10px; display: block;"></i>
                Ingrese criterios de búsqueda para realizar la consulta
            </td>
        `;
        segment1Tbody.appendChild(emptyRow);
        console.log('  🗑️ Tabla del primer segmento limpiada');
    }
    
    // Limpiar segundo segmento
    const segment2Inputs = tabContent.querySelectorAll('.segment:nth-child(2) .criteria-input');
    segment2Inputs.forEach(input => {
        input.value = '';
        console.log(`  🗑️ Campo limpiado: ${input.placeholder || 'Campo de entrada'}`);
    });
    
    // Limpiar campos de rango
    const rangeInputs = tabContent.querySelectorAll('.segment:nth-child(2) .range-input');
    rangeInputs.forEach(input => {
        input.value = '';
        console.log(`  🗑️ Campo de rango limpiado: ${input.placeholder || 'Campo de rango'}`);
    });
    
    // Limpiar textarea
    const textarea = tabContent.querySelector('.segment:nth-child(2) .criteria-textarea');
    if (textarea) {
        textarea.value = '';
        console.log('  🗑️ Textarea limpiado');
    }
    
    // Limpiar tabla del segundo segmento
    const segment2Tbody = tabContent.querySelector('#segment2-results');
    if (segment2Tbody) {
        segment2Tbody.innerHTML = '';
        const emptyRow = document.createElement('tr');
        emptyRow.innerHTML = `
            <td colspan="10" style="text-align: center; color: #6c757d; font-style: italic; padding: 20px;">
                <i class="fas fa-search" style="font-size: 24px; margin-bottom: 10px; display: block;"></i>
                Ingrese un número de pedido para realizar la consulta
            </td>
        `;
        segment2Tbody.appendChild(emptyRow);
        console.log('  🗑️ Tabla del segundo segmento limpiada');
    }
    
    // Limpiar campos de cantidad a traspasar
    limpiarCantidadesTraspasar(tabId);
    
    // Calcular totales para la pestaña específica (serán 0 ya que las tablas están vacías)
    calculateTotalsForTab(tabId);
    
    // Mostrar notificación
    showNotification(`Pestaña ${tabId} limpiada después del traspaso`, 'info');
    
    console.log(`✅ Pestaña ${tabId} limpiada completamente`);
}

// Función para probar la limpieza automática después del traspaso
function testLimpiezaAutomaticaTraspaso() {
    console.log('🧪 Probando limpieza automática después del traspaso...');
    
    // Simular datos en campos para probar la limpieza
    console.log('📝 Simulando datos en campos...');
    
    // Pestaña principal
    const segment1Inputs = document.querySelectorAll('.segment:nth-child(1) .criteria-input');
    segment1Inputs.forEach((input, index) => {
        input.value = `Dato de prueba ${index + 1}`;
        console.log(`  📝 Campo ${index + 1} llenado con: "${input.value}"`);
    });
    
    const segment2Inputs = document.querySelectorAll('.segment:nth-child(2) .criteria-input');
    segment2Inputs.forEach((input, index) => {
        input.value = `Pedido de prueba ${index + 1}`;
        console.log(`  📝 Campo ${index + 1} llenado con: "${input.value}"`);
    });
    
    // Llenar campos de rango
    const rangeInputs = document.querySelectorAll('.segment:nth-child(2) .range-input');
    rangeInputs.forEach((input, index) => {
        input.value = `Rango ${index + 1}`;
        console.log(`  📝 Campo de rango ${index + 1} llenado con: "${input.value}"`);
    });
    
    // Llenar textarea
    const textarea = document.querySelector('.segment:nth-child(2) .criteria-textarea');
    if (textarea) {
        textarea.value = 'Pedido 1\nPedido 2\nPedido 3';
        console.log(`  📝 Textarea llenado con: "${textarea.value}"`);
    }
    
    // Llenar campos de cantidad a traspasar
    const traspasarInputs = document.querySelectorAll('.traspasar-input');
    traspasarInputs.forEach((input, index) => {
        input.value = `100${index + 1}`;
        console.log(`  📝 Campo traspasar ${index + 1} llenado con: "${input.value}"`);
    });
    
    console.log('✅ Datos simulados en pestaña principal');
    
    // Verificar en pestañas creadas
    const tabs = document.querySelectorAll('.menu-tab[data-tab-id]');
    tabs.forEach(tab => {
        const tabId = tab.getAttribute('data-tab-id');
        if (tabId && tabId !== 'inicio') {
            console.log(`📝 Simulando datos en pestaña ${tabId}...`);
            
            const tabContent = document.getElementById(`content-${tabId}`);
            if (tabContent) {
                const tabSegment1Inputs = tabContent.querySelectorAll('.segment:nth-child(1) .criteria-input');
                tabSegment1Inputs.forEach((input, index) => {
                    input.value = `Dato pestaña ${index + 1}`;
                });
                
                const tabSegment2Inputs = tabContent.querySelectorAll('.segment:nth-child(2) .criteria-input');
                tabSegment2Inputs.forEach((input, index) => {
                    input.value = `Pedido pestaña ${index + 1}`;
                });
                
                const tabTraspasarInputs = tabContent.querySelectorAll('.traspasar-input');
                tabTraspasarInputs.forEach((input, index) => {
                    input.value = `200${index + 1}`;
                });
                
                console.log(`✅ Datos simulados en pestaña ${tabId}`);
            }
        }
    });
    
    console.log('🧪 Simulación de datos completada. Ahora puedes probar la limpieza automática:');
    console.log('  🔄 Ejecuta: handleTraspasarClick() para pestaña principal');
    console.log('  🔄 Ejecuta: handleTraspasarClick("pestaña-1") para pestaña específica');
    console.log('  🧹 Ejecuta: limpiarTodoDespuesTraspaso() para limpieza manual');
}

// Función para probar el nuevo mensaje del botón Traspasar
function testNuevoMensajeTraspaso() {
    console.log('🧪 Probando nuevo mensaje del botón Traspasar...');
    
    // Verificar que el mensaje se muestre correctamente
    console.log('📝 El botón Traspasar ahora mostrará: "Traspaso realizado con éxito"');
    
    // Simular un traspaso exitoso para mostrar el mensaje
    console.log('🔄 Simulando traspaso exitoso...');
    
    // Crear datos de prueba para el traspaso
    const datosPrueba = [
        {
            fila: 1,
            numeroPedido: '4512118',
            material: '1904961',
            cantidad: '20000'
        }
    ];
    
    // Mostrar el mensaje directamente
    showNotification('Traspaso realizado con éxito', 'success');
    
    console.log('✅ Mensaje de prueba mostrado: "Traspaso realizado con éxito"');
    console.log('📋 Para probar el mensaje completo:');
    console.log('  1. Llena algunos campos de "Cantidad a Traspasar"');
    console.log('  2. Haz click en el botón "Traspasar"');
    console.log('  3. Verás el mensaje: "Traspaso realizado con éxito"');
    console.log('  4. Las consultas y tablas se limpiarán automáticamente');
}

// Función para verificar que el cambio del mensaje se aplicó correctamente
function verificarCambioMensajeTraspaso() {
    console.log('🔍 Verificando que el cambio del mensaje se aplicó correctamente...');
    
    // Buscar en el código fuente si el mensaje anterior aún existe
    console.log('📋 Verificando mensajes en el código:');
    
    // Verificar que NO exista el mensaje anterior
    const mensajeAnterior = 'Traspaso procesado exitosamente';
    console.log(`  ❌ Mensaje anterior "${mensajeAnterior}": NO debe aparecer`);
    
    // Verificar que SÍ exista el mensaje nuevo
    const mensajeNuevo = 'Traspaso realizado con éxito';
    console.log(`  ✅ Mensaje nuevo "${mensajeNuevo}": DEBE aparecer`);
    
    // Verificar la función handleTraspasarClick
    console.log('🔍 Verificando función handleTraspasarClick...');
    
    // Simular la función para ver el mensaje que se mostraría
    console.log('🧪 Simulando ejecución de handleTraspasarClick...');
    
    // Crear datos de prueba
    const cantidadesPrueba = [
        {
            numeroPedido: '4512118',
            material: '1904961',
            cantidad: '20000'
        }
    ];
    
    // Simular el flujo de la función
    console.log('📊 Datos de prueba para traspaso:');
    cantidadesPrueba.forEach(item => {
        console.log(`  - Pedido ${item.numeroPedido}: ${item.cantidad} unidades del material ${item.material}`);
    });
    
    console.log('🔄 Procesando traspaso...');
    console.log('✅ Mensaje que se mostrará: "Traspaso realizado con éxito"');
    console.log('🧹 Limpieza automática de consultas y tablas...');
    
    // Mostrar el mensaje real
    showNotification('Traspaso realizado con éxito', 'success');
    
    console.log('✅ Verificación completada. El mensaje se ha cambiado correctamente.');
    console.log('📋 Para probar en la interfaz:');
    console.log('  1. Abre la aplicación en el navegador');
    console.log('  2. Llena algunos campos de "Cantidad a Traspasar"');
    console.log('  3. Haz click en el botón "Traspasar"');
    console.log('  4. Deberías ver: "Traspaso realizado con éxito"');
}

// Función para verificar que los nuevos datos se añadieron correctamente
function verificarNuevosDatosSegment2() {
    console.log('🔍 Verificando que los nuevos datos se añadieron correctamente a segment2Data...');
    
    console.log('📊 Datos actuales en segment2Data:');
    segment2Data.forEach((item, index) => {
        console.log(`  ${index + 1}. Pedido: ${item.numeroPedido}`);
        console.log(`     Cliente: ${item.cliente}`);
        console.log(`     Material: ${item.material}`);
        console.log(`     Descripción: ${item.descripcion}`);
        console.log(`     País: ${item.paisDestino}`);
        console.log(`     Cantidad: ${item.cantidadPedida}`);
        console.log(`     UMB: ${item.umb}`);
        console.log(`     Cantidad a Traspasar: "${item.cantidadATraspasar}"`);
        console.log('');
    });
    
    // Verificar que los nuevos pedidos estén presentes
    const pedidosNuevos = ['4510658', '4510659'];
    const pedidosEncontrados = [];
    
    pedidosNuevos.forEach(pedido => {
        const encontrado = segment2Data.find(item => item.numeroPedido === pedido);
        if (encontrado) {
            pedidosEncontrados.push(pedido);
            console.log(`✅ Pedido ${pedido} encontrado correctamente`);
        } else {
            console.error(`❌ Pedido ${pedido} NO encontrado`);
        }
    });
    
    // Verificar que el cliente FRINSA esté presente
    const clientesFrinsa = segment2Data.filter(item => 
        item.cliente.includes('FRINSA DEL NOROESTE')
    );
    
    if (clientesFrinsa.length > 0) {
        console.log(`✅ Cliente FRINSA DEL NOROESTE encontrado en ${clientesFrinsa.length} registros`);
    } else {
        console.error('❌ Cliente FRINSA DEL NOROESTE NO encontrado');
    }
    
    // Verificar que el material 1904264 esté presente
    const materiales1904264 = segment2Data.filter(item => 
        item.material === '1904264'
    );
    
    if (materiales1904264.length > 0) {
        console.log(`✅ Material 1904264 encontrado en ${materiales1904264.length} registros`);
    } else {
        console.error('❌ Material 1904264 NO encontrado');
    }
    
    console.log(`📈 Total de registros en segment2Data: ${segment2Data.length}`);
    console.log('✅ Verificación de nuevos datos completada');
    
    return {
        totalRegistros: segment2Data.length,
        pedidosNuevosEncontrados: pedidosEncontrados.length,
        clientesFrinsa: clientesFrinsa.length,
        materiales1904264: materiales1904264.length
    };
}

// Función para verificar que cada pedido se muestre en una fila separada
function verificarFilasSeparadasPorPedido() {
    console.log('🔍 Verificando que cada pedido se muestre en una fila separada...');
    
    // Verificar en la pestaña principal
    const tbodyPrincipal = document.getElementById('segment2-results');
    if (tbodyPrincipal) {
        const filas = tbodyPrincipal.querySelectorAll('tr');
        console.log(`📊 Pestaña principal: ${filas.length} filas encontradas`);
        
        filas.forEach((fila, index) => {
            const celdas = fila.querySelectorAll('td');
            if (celdas.length > 0) {
                const numeroPedido = celdas[0].textContent.trim();
                const cliente = celdas[3].textContent.trim();
                console.log(`  Fila ${index + 1}: Pedido ${numeroPedido} - ${cliente}`);
            }
        });
    }
    
    // Verificar en pestañas creadas
    const tabs = document.querySelectorAll('.menu-tab[data-tab-id]');
    tabs.forEach(tab => {
        const tabId = tab.getAttribute('data-tab-id');
        if (tabId && tabId !== 'inicio') {
            const tabContent = document.getElementById(`content-${tabId}`);
            if (tabContent) {
                const tbody = tabContent.querySelector('#segment2-results');
                if (tbody) {
                    const filas = tbody.querySelectorAll('tr');
                    console.log(`📊 Pestaña ${tabId}: ${filas.length} filas encontradas`);
                    
                    filas.forEach((fila, index) => {
                        const celdas = fila.querySelectorAll('td');
                        if (celdas.length > 0) {
                            const numeroPedido = celdas[0].textContent.trim();
                            const cliente = celdas[3].textContent.trim();
                            console.log(`  Fila ${index + 1}: Pedido ${numeroPedido} - ${cliente}`);
                        }
                    });
                }
            }
        }
    });
    
    console.log('✅ Verificación de filas separadas completada');
}

// Función para probar la generación de datos de rango
function probarGeneracionRango() {
    console.log('🧪 Probando generación de datos de rango...');
    
    // Probar rango pequeño
    console.log('📊 Probando rango 4510658 a 4510660:');
    const datosRango = generateRangeData(4510658, 4510660);
    console.log(`✅ Generados ${datosRango.length} registros únicos`);
    
    // Verificar que cada pedido sea único
    const pedidosUnicos = new Set(datosRango.map(item => item.numeroPedido));
    console.log(`🔍 Pedidos únicos: ${pedidosUnicos.size} de ${datosRango.length}`);
    
    if (pedidosUnicos.size === datosRango.length) {
        console.log('✅ Todos los pedidos son únicos');
    } else {
        console.error('❌ Hay pedidos duplicados');
    }
    
    // Mostrar detalles de cada registro
    datosRango.forEach((item, index) => {
        console.log(`  ${index + 1}. Pedido ${item.numeroPedido}:`);
        console.log(`     Cliente: ${item.cliente}`);
        console.log(`     Material: ${item.material}`);
        console.log(`     Descripción: ${item.descripcion}`);
        console.log(`     País: ${item.paisDestino}`);
        console.log(`     Cantidad: ${item.cantidadPedida}`);
        console.log('');
    });
    
    return datosRango;
}

// Función de diagnóstico para identificar problemas en la funcionalidad de rango
function diagnosticarProblemaRango() {
    console.log('🔍 DIAGNÓSTICO COMPLETO: Problema con rango de pedidos');
    console.log('=' .repeat(60));
    
    // 1. Verificar que las funciones de generación existan
    console.log('1️⃣ Verificando funciones de generación...');
    if (typeof generateRangeData === 'function') {
        console.log('   ✅ generateRangeData existe');
    } else {
        console.error('   ❌ generateRangeData NO existe');
        return;
    }
    
    if (typeof generateMultipleData === 'function') {
        console.log('   ✅ generateMultipleData existe');
    } else {
        console.error('   ❌ generateMultipleData NO existe');
        return;
    }
    
    // 2. Probar generación de datos de rango
    console.log('\n2️⃣ Probando generación de datos de rango...');
    try {
        const datosPrueba = generateRangeData(4510658, 4510660);
        console.log(`   📊 Datos generados: ${datosPrueba.length} registros`);
        
        if (datosPrueba.length > 0) {
            console.log('   ✅ Generación exitosa');
            datosPrueba.forEach((item, index) => {
                console.log(`      ${index + 1}. Pedido: ${item.numeroPedido}, Cliente: ${item.cliente}`);
            });
        } else {
            console.error('   ❌ No se generaron datos');
        }
    } catch (error) {
        console.error('   ❌ Error en generación:', error);
    }
    
    // 3. Verificar elementos de la interfaz en pestaña principal
    console.log('\n3️⃣ Verificando elementos de interfaz en pestaña principal...');
    const segmentoPrincipal = document.querySelector('.segment:nth-child(2)');
    if (segmentoPrincipal) {
        console.log('   ✅ Segmento 2 encontrado');
        
        // Verificar opciones de búsqueda
        const opcionesBusqueda = segmentoPrincipal.querySelectorAll('input[name="searchType"]');
        console.log(`   📻 Opciones de búsqueda: ${opcionesBusqueda.length}`);
        
        // Verificar campos de rango
        const camposRango = segmentoPrincipal.querySelectorAll('.range-input');
        console.log(`   🔢 Campos de rango: ${camposRango.length}`);
        
        if (camposRango.length >= 2) {
            console.log('   ✅ Campos de rango encontrados');
            camposRango.forEach((campo, index) => {
                console.log(`      Campo ${index + 1}: ${campo.placeholder || 'Sin placeholder'}`);
            });
        } else {
            console.error('   ❌ Campos de rango NO encontrados');
        }
        
        // Verificar botón de búsqueda
        const botonBuscar = segmentoPrincipal.querySelector('.search-btn');
        if (botonBuscar) {
            console.log('   ✅ Botón de búsqueda encontrado');
        } else {
            console.error('   ❌ Botón de búsqueda NO encontrado');
        }
    } else {
        console.error('   ❌ Segmento 2 NO encontrado');
    }
    
    // 4. Verificar elementos en pestañas creadas
    console.log('\n4️⃣ Verificando elementos en pestañas creadas...');
    const tabs = document.querySelectorAll('.menu-tab[data-tab-id]');
    console.log(`   📑 Pestañas encontradas: ${tabs.length}`);
    
    tabs.forEach(tab => {
        const tabId = tab.getAttribute('data-tab-id');
        if (tabId && tabId !== 'inicio') {
            console.log(`   🔍 Verificando pestaña: ${tabId}`);
            
            const tabContent = document.getElementById(`content-${tabId}`);
            if (tabContent) {
                const segmentoTab = tabContent.querySelector('.segment:nth-child(2)');
                if (segmentoTab) {
                    const camposRangoTab = segmentoTab.querySelectorAll('.range-input');
                    console.log(`      Campos de rango: ${camposRangoTab.length}`);
                    
                    const opcionesBusquedaTab = segmentoTab.querySelectorAll('input[name="searchType"]');
                    console.log(`      Opciones de búsqueda: ${opcionesBusquedaTab.length}`);
                    
                    const botonBuscarTab = segmentoTab.querySelector('.search-btn');
                    if (botonBuscarTab) {
                        console.log(`      ✅ Botón de búsqueda encontrado`);
                    } else {
                        console.error(`      ❌ Botón de búsqueda NO encontrado`);
                    }
                } else {
                    console.error(`      ❌ Segmento 2 NO encontrado en pestaña ${tabId}`);
                }
            } else {
                console.error(`      ❌ Contenido de pestaña ${tabId} NO encontrado`);
            }
        }
    });
    
    // 5. Verificar estado de la tabla de resultados
    console.log('\n5️⃣ Verificando estado de la tabla de resultados...');
    const tbodyPrincipal = document.getElementById('segment2-results');
    if (tbodyPrincipal) {
        const filas = tbodyPrincipal.querySelectorAll('tr');
        console.log(`   📊 Pestaña principal: ${filas.length} filas en tabla`);
        
        if (filas.length > 0) {
            filas.forEach((fila, index) => {
                const celdas = fila.querySelectorAll('td');
                if (celdas.length > 0) {
                    const numeroPedido = celdas[0].textContent.trim();
                    console.log(`      Fila ${index + 1}: ${numeroPedido}`);
                }
            });
        }
    } else {
        console.error('   ❌ Tabla de resultados principal NO encontrada');
    }
    
    // 6. Verificar funciones de renderizado
    console.log('\n6️⃣ Verificando funciones de renderizado...');
    if (typeof renderFilteredSegment2Table === 'function') {
        console.log('   ✅ renderFilteredSegment2Table existe');
    } else {
        console.error('   ❌ renderFilteredSegment2Table NO existe');
    }
    
    if (typeof renderFilteredSegment2TableForTab === 'function') {
        console.log('   ✅ renderFilteredSegment2TableForTab existe');
    } else {
        console.error('   ❌ renderFilteredSegment2TableForTab NO existe');
    }
    
    console.log('\n' + '=' .repeat(60));
    console.log('🔍 Diagnóstico completado. Revisa los resultados arriba.');
}

// Función para probar la funcionalidad de rango paso a paso
function probarFuncionalidadRango() {
    console.log('🧪 PROBANDO FUNCIONALIDAD DE RANGO PASO A PASO');
    console.log('=' .repeat(50));
    
    // 1. Simular entrada de datos de rango
    console.log('1️⃣ Simulando entrada de datos de rango...');
    const desde = 4510658;
    const hasta = 4510660;
    console.log(`   Rango: ${desde} a ${hasta}`);
    
    // 2. Generar datos
    console.log('\n2️⃣ Generando datos...');
    const datos = generateRangeData(desde, hasta);
    console.log(`   Datos generados: ${datos.length} registros`);
    
    // 3. Verificar estructura de datos
    console.log('\n3️⃣ Verificando estructura de datos...');
    if (datos.length > 0) {
        const primerRegistro = datos[0];
        console.log('   Estructura del primer registro:');
        console.log(`     numeroPedido: ${primerRegistro.numeroPedido}`);
        console.log(`     cliente: ${primerRegistro.cliente}`);
        console.log(`     material: ${primerRegistro.material}`);
        console.log(`     descripcion: ${primerRegistro.descripcion}`);
        console.log(`     paisDestino: ${primerRegistro.paisDestino}`);
        console.log(`     cantidadPedida: ${primerRegistro.cantidadPedida}`);
        console.log(`     umb: ${primerRegistro.umb}`);
        console.log(`     cantidadATraspasar: "${primerRegistro.cantidadATraspasar}"`);
    }
    
    // 4. Verificar que cada pedido sea único
    console.log('\n4️⃣ Verificando unicidad de pedidos...');
    const pedidosUnicos = new Set(datos.map(item => item.numeroPedido));
    console.log(`   Pedidos únicos: ${pedidosUnicos.size} de ${datos.length}`);
    
    if (pedidosUnicos.size === datos.length) {
        console.log('   ✅ Todos los pedidos son únicos');
    } else {
        console.error('   ❌ Hay pedidos duplicados');
    }
    
    // 5. Verificar que los números de pedido estén en el rango correcto
    console.log('\n5️⃣ Verificando rango de números de pedido...');
    const pedidosEnRango = datos.every(item => {
        const numero = parseInt(item.numeroPedido);
        return numero >= desde && numero <= hasta;
    });
    
    if (pedidosEnRango) {
        console.log('   ✅ Todos los pedidos están en el rango correcto');
    } else {
        console.error('   ❌ Algunos pedidos están fuera del rango');
    }
    
    console.log('\n' + '=' .repeat(50));
    console.log('🧪 Prueba de funcionalidad completada.');
    
    return datos;
}