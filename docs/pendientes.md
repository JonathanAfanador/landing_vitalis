# Pendientes

Lo que se decidió dejar para después. Se repasa al cerrar cada entrega.

## Funcionalidades pospuestas

| Pendiente | Origen | Qué hace falta |
| :-- | :-- | :-- |
| Aviso al cliente al confirmar pedido o cita | Fase 4, decisión del usuario | Botón de WhatsApp desde el panel (gratis) o envío automático (API de WhatsApp Business o correo) |
| Verificación de correo y recuperación de contraseña por correo en el portal (hoy: código de recuperación) | Fase 4 (4D) | Dominio propio y un servicio de correo (por ejemplo Resend, plan gratuito). Entonces el enlace por correo reemplaza o complementa el código |
| Cancelar automáticamente pedidos que no se recogen | Fase 4 | Definir cuántos días se guarda un pedido |
| Fotos de los medicamentos | Fase 4 | Almacenamiento de archivos |
| Limpiar datos de prueba antes de publicar | Pruebas en la base de Neon | Borrar medicamentos `[DEMO]`, pedidos, citas y usuarios de prueba (se dará un script) |
| Pasarela de pagos en línea (Wompi, Mercado Pago, ePayco) | Fase 4, hoy se paga por transferencia | Registro del negocio en la pasarela e integración con avisos de pago |
| Cambiar el WhatsApp provisional por el de la clínica | Fase 4C, se usa un número personal para probar | Poner el número real en `contacto.whatsapp` de `src/data/vitalis.ts` antes de publicar |
| Grabar el recorrido en horizontal | Ajuste de la portada (recorrido a pantalla completa) | Grabar las tomas como dice `recursos/README.md`; luego cambiar los clips y quitar el fondo desenfocado del computador |
| Devoluciones de pedidos ya pagados | Fase 4 | Definir el proceso; hoy un pedido pagado no se cancela desde el panel |

## Datos del negocio que faltan

Dirección y coordenadas, WhatsApp de la clínica (hoy hay uno provisional), teléfono, correo, Instagram y Facebook, horario y urgencias, nombre, formación y tarjeta profesional del doctor, lista de procedimientos,  testimonios reales, enlace de Google Maps, datos del responsable para la política de datos (razón social, NIT) y dominio definitivo.
