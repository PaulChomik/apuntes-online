// js/include.js
async function include(file, targetId) {
  try {
    // Calcular la raíz del proyecto (hasta antes de /pages/)
    const pathParts = window.location.pathname.split("/pages");
    const rootPath = pathParts[0] || "";
    const baseUrl = window.location.origin + rootPath;

    // Construir ruta completa al archivo
    const fullPath = baseUrl + "/" + file;

    const res = await fetch(fullPath);
    if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);

    const html = await res.text();
    document.getElementById(targetId).innerHTML = html;
  } catch (error) {
    console.error("Error cargando:", file, error);
  }
}

