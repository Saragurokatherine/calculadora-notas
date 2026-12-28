
export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  const { nombre, notas } = req.body || {};
  const valida = (n) => String(n).trim() !== '' && Number(n) >= 0 && Number(n) <= 10;

  if (!String(nombre || '').trim() || !Array.isArray(notas) || notas.length !== 3 || !notas.every(valida)) {
    return res.status(400).json({ error: 'Ingrese un nombre y tres notas entre 0 y 10.' });
  }

  const promedio = notas.reduce((suma, n) => suma + Number(n), 0) / notas.length;
  const redondeado = Math.round(promedio * 100) / 100;

  return res.status(200).json({
    nombre: String(nombre).trim(),
    promedio: redondeado.toFixed(2),
    estado: redondeado >= 7 ? 'Aprobado' : 'Reprobado'
  });
}
