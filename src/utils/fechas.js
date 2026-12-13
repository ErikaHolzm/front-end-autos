// Las fechas de las reservas son días de calendario (sin hora). El backend las manda como
// medianoche en GMT ("Sat, 22 Nov 2025 00:00:00 GMT"). Si se muestran con la hora local,
// en América esa medianoche cae el día anterior y la reserva aparece un día corrida.
// Formateando en UTC se ve siempre el mismo día que está guardado en la base.
export const formatearFecha = (fecha) =>
  new Date(fecha).toLocaleDateString("es-UY", { timeZone: "UTC" });
