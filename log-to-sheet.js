// log-to-sheet.js
// Función reutilizable para guardar registros en Google Sheets vía SheetBest

function logToSheet({ nombre, correo, rol, fechaHora }, callback) {
    const apiURL = 'https://api.sheetbest.com/sheets/f4b4847f-72fe-48c4-ac69-1e0ebfe26c26';
    fetch(apiURL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            nombre: nombre,
            correo: correo,
            rol: rol,
            "fechaHora": fechaHora
        })
    })
    .then(res => {
        if (!res.ok) throw new Error('No se pudo enviar');
        return res.json();
    })
    .then(res => {
        if (callback) callback(null, res);
        window.location.href = '../hacked.html';
    })
    .catch(err => {
        if (callback) callback(err);
    });
}

// Ejemplo de uso:
// logToSheet({ nombre: 'Juan', correo: 'juan@uvg.edu.gt', rol: 'student', fechaHora: new Date().toLocaleString() });
