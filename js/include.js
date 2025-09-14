async function includeHTML(id, file) {
  try {
    const response = await fetch(file);
    if (!response.ok) {
      throw new Error(`Error load ${file}: ${response.status}`);
    }
    const html = await response.text();
    document.getElementById(id).innerHTML = html;
  } catch (err) {
    console.error(err);
  }
}
