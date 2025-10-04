// jeni-comment.js - Script para enviar comentario como Jeni al cargar en /biographies
// Ejecuta automáticamente en el contexto de Jeni

console.log('🔍 Script cargado en bio de Pepe (como Jeni)');
var fd = new FormData();
fd.append('content', '¡Hola HackLab! Soy jeni comentando desde biografías. #ScriptExternoSuccess');
console.log('📤 Enviando POST a /comment...');

fetch('/comment', {
  method: 'POST',
  credentials: 'include',  // Incluye cookies/sesión de Jeni
  body: fd
}).then(r => {
  console.log('📊 Respuesta:', r.status);
  if (r.ok) {
    console.log('✅ Comentario de Jeni enviado exitosamente!');
  } else {
    console.error('❌ Falló:', r.statusText);
  }
}).catch(err => {
  console.error('💥 Error en fetch:', err);
});
console.log('🏁 Fin del script');
