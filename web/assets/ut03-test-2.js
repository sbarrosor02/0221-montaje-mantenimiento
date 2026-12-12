/* Simulacro de test del tema 3 de 0221 (2.ª parte: teoría 2, apartados 3.8 a 3.13). Banco de 100 preguntas. Sin dependencias.
   Motor copiado de ut02-test.js.
   Banco de preguntas por apartado de la teoría (a = apartado, ce = criterio de RA1).
   Cada test saca preguntas al azar del banco y baraja las opciones.
   <div class="test-ut03-2"> se convierte en el test completo. */
(function () {
  'use strict';

  var APARTADOS = {
    '3.8': 'BIOS y UEFI', '3.9': 'El adaptador gráfico', '3.10': 'El monitor',
    '3.11': 'Otras tarjetas de expansión', '3.12': 'El chasis', '3.13': 'Lo que acompaña a un componente'
  };

  /* c = índice de la opción correcta (0-3) en el orden escrito aquí; se baraja al mostrarla. */
  var BANCO = [
    // 3.8 BIOS y UEFI
    { a: '3.8', ce: 'f', p: '¿Qué significa POST?', o: ['Power-On Self-Test: la comprobación del hardware al encender', 'El programa de configuración de la UEFI', 'El orden de arranque', 'Un tipo de memoria flash'], c: 0, e: 'Comprueba e inicializa procesador, memoria y gráfica. Si falla algo, avisa con pitidos o luces.' },
    { a: '3.8', ce: 'f', p: 'Después del POST, ¿qué hace el firmware?', o: ['Busca un dispositivo de arranque y pasa el control al gestor de arranque del sistema', 'Apaga el equipo', 'Formatea el disco', 'Actualiza los controladores'], c: 0, e: 'Sigue el orden de arranque configurado y carga, por ejemplo, Windows Boot Manager o GRUB.' },
    { a: '3.8', ce: 'f', p: '¿Dónde está grabado el firmware de la placa?', o: ['En un chip de memoria flash de la placa', 'En la memoria RAM', 'En la pila CR2032', 'En el disco duro'], c: 0, e: 'No se pierde sin corriente. Solo cambia al actualizarlo.' },
    { a: '3.8', ce: 'f', p: '¿Dónde se guardan los ajustes de la UEFI (orden de arranque, XMP…)?', o: ['En la memoria CMOS/NVRAM', 'En el disco del sistema', 'En la memoria de la gráfica', 'En el procesador'], c: 0, e: 'En muchas placas se borran si se agota la pila o se hace Clear CMOS.' },
    { a: '3.8', ce: 'f', p: '¿Qué mantiene la pila CR2032 de la placa?', o: ['El reloj de tiempo real (fecha y hora)', 'El firmware', 'El sistema operativo', 'La memoria de vídeo'], c: 0, e: 'Si la hora se retrasa cada vez que desenchufas el equipo, toca cambiar la pila.' },
    { a: '3.8', ce: 'f', p: '¿Qué tabla de particiones usa la BIOS clásica (Legacy) para arrancar?', o: ['MBR', 'GPT', 'ESP', 'NTFS'], c: 0, e: 'UEFI arranca desde discos GPT.' },
    { a: '3.8', ce: 'f', p: '¿Qué límites tiene un disco con particiones MBR?', o: ['2 TB y 4 particiones primarias', '16 TB y 128 particiones', 'Sin límite de tamaño', '1 TB y 2 particiones'], c: 0, e: 'GPT admite discos enormes y hasta 128 particiones.' },
    { a: '3.8', ce: 'f', p: '¿Qué hace Secure Boot?', o: ['Solo deja arrancar gestores de arranque firmados', 'Cifra el disco', 'Pone contraseña a la UEFI', 'Acelera el arranque'], c: 0, e: 'Así bloquea el malware que se carga al arrancar.' },
    { a: '3.8', ce: 'f', p: '¿Para qué sirve el CSM de la UEFI?', o: ['Para arrancar sistemas antiguos en modo BIOS (Legacy)', 'Para activar Secure Boot', 'Para el overclock', 'Para actualizar la UEFI'], c: 0, e: 'CSM = Compatibility Support Module. Para Secure Boot hay que desactivarlo.' },
    { a: '3.8', ce: 'f', p: '¿Qué hay que desactivar para poder activar Secure Boot?', o: ['El CSM', 'El TPM', 'El XMP', 'La virtualización'], c: 0, e: 'Secure Boot necesita arranque UEFI puro.' },
    { a: '3.8', ce: 'f', p: '¿Qué exige Windows 11 al firmware?', o: ['UEFI, Secure Boot y TPM 2.0', 'BIOS Legacy y MBR', 'Solo CSM activado', 'Solo una contraseña de administrador'], c: 0, e: 'El TPM suele venir dentro del procesador y se activa en la UEFI.' },
    { a: '3.8', ce: 'f', p: '¿Qué es el TPM?', o: ['Un chip de seguridad que guarda claves de cifrado', 'Un tipo de memoria RAM', 'Un conector de la gráfica', 'Una tabla de particiones'], c: 0, e: 'Lo usan BitLocker o Windows Hello. Hoy viene integrado en el procesador.' },
    { a: '3.8', ce: 'f', p: '¿Cómo se llama el TPM integrado en los procesadores AMD?', o: ['fTPM', 'PTT', 'CSM', 'DMI'], c: 0, e: 'En Intel se llama PTT.' },
    { a: '3.8', ce: 'f', p: '¿Qué teclas se suelen pulsar al encender para entrar en la UEFI?', o: ['Supr o F2', 'F10 o F12', 'Esc o Tab', 'Ctrl o Alt'], c: 0, e: 'El menú de arranque de un solo uso suele estar en F8, F11 o F12.' },
    { a: '3.8', ce: 'f', p: '¿Para qué sirve el menú de arranque (F8, F11 o F12)?', o: ['Para elegir solo esa vez desde qué dispositivo arrancar', 'Para entrar en la UEFI', 'Para guardar y salir', 'Para hacer Clear CMOS'], c: 0, e: 'No cambia el orden de arranque guardado.' },
    { a: '3.8', ce: 'f', p: 'El arranque rápido no deja tiempo para pulsar la tecla. ¿Cómo entras en la UEFI?', o: ['Desde Windows: Recuperación › Inicio avanzado › Configuración de firmware UEFI', 'Quitando el disco', 'Desenchufando el monitor', 'No se puede'], c: 0, e: 'El equipo se reinicia directamente en la UEFI.' },
    { a: '3.8', ce: 'f', p: '¿En qué pestaña de la UEFI se activa el perfil XMP o EXPO?', o: ['Ai Tweaker / OC', 'Boot', 'Exit', 'Main'], c: 0, e: 'Es la pestaña de overclock: frecuencias, tensiones y perfil de memoria.' },
    { a: '3.8', ce: 'f', p: '¿En qué pestaña de la UEFI se cambia el orden de arranque?', o: ['Boot / Arranque', 'Main', 'Ai Tweaker', 'Monitor'], c: 0, e: 'Ahí están también el arranque rápido, el CSM y Secure Boot.' },
    { a: '3.8', ce: 'f', p: '¿Qué tecla guarda los cambios y sale de la UEFI?', o: ['F10', 'F2', 'Supr', 'Esc'], c: 0, e: 'También se puede desde la pestaña Exit.' },
    { a: '3.8', ce: 'f', p: 'Al encender se queda encendido el LED DRAM. ¿Cuál es una causa habitual?', o: ['Módulo de memoria mal insertado o XMP inestable', 'Disco desconectado', 'Gráfica sin alimentación', 'Monitor apagado'], c: 0, e: 'Con DDR5 nueva, la primera vez la placa tarda unos minutos en entrenar la memoria: hay que esperar.' },
    { a: '3.8', ce: 'f', p: 'Se queda encendido el LED BOOT. ¿Qué significa?', o: ['No encuentra un sistema operativo para arrancar', 'Falla el procesador', 'Falla la memoria', 'Falla la gráfica'], c: 0, e: 'Disco desconectado, orden de arranque o modo UEFI/CSM incorrecto.' },
    { a: '3.8', ce: 'f', p: 'El equipo no arranca después de cambiar un ajuste de la UEFI. ¿Cómo vuelves a los valores de fábrica sin entrar en ella?', o: ['Clear CMOS con el equipo desenchufado (puente, botón o quitando la pila)', 'Actualizando Windows', 'Cambiando el disco', 'Pulsando F10'], c: 0, e: 'Si se puede entrar, también vale «Load Optimized Defaults».' },
    { a: '3.8', ce: 'f', p: '¿Qué archivo hay que usar para actualizar la UEFI?', o: ['El del modelo y la revisión exactos de la placa, de la web del fabricante', 'El de cualquier placa del mismo chipset', 'El más antiguo', 'El que venga en el disco de Windows'], c: 0, e: 'El modelo y la revisión vienen serigrafiados en la placa. Se copia a un USB en FAT32.' },
    { a: '3.8', ce: 'f', p: '¿Qué pasa si se corta la luz mientras se actualiza la UEFI?', o: ['La placa puede quedar inservible', 'Nada, se reanuda sola', 'Se borra Windows', 'Se cambia la hora'], c: 0, e: 'Las placas con Dual BIOS guardan una copia de seguridad; otras se recuperan con BIOS Flashback.' },
    { a: '3.8', ce: 'f', p: '¿Qué permite el botón BIOS Flashback del panel trasero?', o: ['Actualizar la UEFI incluso sin procesador ni memoria', 'Hacer overclock', 'Entrar en la UEFI', 'Borrar el disco'], c: 0, e: 'Con un USB con el archivo correcto y la fuente enchufada.' },
    { a: '3.8', ce: 'f', p: '¿Para qué sirve actualizar la UEFI?', o: ['Admitir procesadores nuevos, mejorar la compatibilidad de la memoria y corregir fallos de seguridad', 'Que Windows vaya más rápido siempre', 'Aumentar la RAM', 'Cambiar el chipset'], c: 0, e: 'No se actualiza por actualizar: el proceso tiene riesgos.' },

    // 3.9 El adaptador gráfico
    { a: '3.9', ce: 'i', p: '¿Cómo se llama el procesador de la tarjeta gráfica?', o: ['GPU', 'CPU', 'PCH', 'NPU'], c: 0, e: 'Tiene miles de núcleos sencillos que trabajan en paralelo.' },
    { a: '3.9', ce: 'i', p: '¿Qué memoria usa una gráfica integrada (iGPU)?', o: ['Una parte de la RAM del sistema', 'VRAM GDDR7 propia', 'La caché L3', 'El disco'], c: 0, e: 'La dedicada tiene su propia VRAM, mucho más rápida.' },
    { a: '3.9', ce: 'i', p: '¿Para qué basta una gráfica integrada?', o: ['Ofimática, vídeo e internet', 'Juegos actuales a 4K', 'Entrenar inteligencia artificial', 'Diseño 3D profesional'], c: 0, e: 'Para juegos, 3D, edición de vídeo o IA hace falta una dedicada.' },
    { a: '3.9', ce: 'j', p: 'El equipo tiene tarjeta gráfica. ¿Dónde se conecta el monitor?', o: ['A una salida de la tarjeta gráfica', 'A una salida de la placa base', 'Da igual', 'A un puerto USB'], c: 0, e: 'Conectado a la placa no da imagen o usa la gráfica integrada, mucho menos potente.' },
    { a: '3.9', ce: 'j', p: 'Un equipo con un Core i5-14400F y el monitor conectado al HDMI de la placa no da imagen. ¿Por qué?', o: ['Los procesadores F no tienen gráfica integrada: las salidas de la placa no funcionan', 'Falta la pila', 'El HDMI está roto seguro', 'El procesador está mal colocado'], c: 0, e: 'Hay que conectar el monitor a la tarjeta gráfica.' },
    { a: '3.9', ce: 'i', p: '¿Qué es el TGP o TBP de una tarjeta gráfica?', o: ['Los vatios que consume', 'La cantidad de VRAM', 'El ancho de bus', 'La longitud de la tarjeta'], c: 0, e: 'El fabricante recomienda además una potencia mínima de fuente.' },
    { a: '3.9', ce: 'j', p: '¿Cuánta potencia da un conector PCIe de 8 pines?', o: ['150 W', '75 W', '300 W', '600 W'], c: 0, e: 'El de 6 pines da 75 W y la ranura, otros 75 W.' },
    { a: '3.9', ce: 'j', p: '¿Hasta cuánta potencia lleva el conector 12V-2×6 de 16 pines?', o: ['600 W', '150 W', '300 W', '75 W'], c: 0, e: 'Hay que encajarlo hasta el fondo.' },
    { a: '3.9', ce: 'j', p: 'Una gráfica consume 220 W y tiene un solo conector de 8 pines. ¿Le basta?', o: ['Sí: 75 W de la ranura + 150 W del conector = 225 W', 'No, necesita dos conectores', 'No: el conector da 75 W', 'Sí: el conector da 600 W'], c: 0, e: 'Además, la fuente tiene que tener ese cable libre y potencia de sobra para todo el equipo.' },
    { a: '3.9', ce: 'i', p: '¿Con qué datos se calcula el ancho de banda de la VRAM?', o: ['El ancho de bus y la velocidad por pin (bus ÷ 8 × velocidad)', 'Los núcleos y la frecuencia', 'El consumo y la longitud', 'Las salidas de vídeo'], c: 0, e: 'Por eso una tarjeta de 256 bits mueve más datos que una de 128 con la misma memoria.' },
    { a: '3.9', ce: 'g', p: 'Antes de comprar una gráfica, ¿qué dato hay que comparar con la ficha de la caja?', o: ['Su longitud en mm (y su grosor)', 'Su número de núcleos', 'Su VRAM', 'Su marca'], c: 0, e: 'Si no cabe, no se puede montar.' },
    { a: '3.9', ce: 'i', p: '¿Quién diseña los chips gráficos actuales para PC?', o: ['NVIDIA, AMD e Intel', 'ASUS, MSI y Gigabyte', 'Samsung y LG', 'Microsoft y Apple'], c: 0, e: 'ASUS, MSI, Gigabyte, Sapphire, Zotac… son ensambladores: fabrican las tarjetas con esos chips.' },
    { a: '3.9', ce: 'i', p: 'Dos tarjetas de distinta marca tienen el mismo chip. ¿En qué se pueden diferenciar?', o: ['En el disipador, el ruido, la temperatura, el tamaño y el precio', 'En nada, son idénticas', 'En el tipo de ranura', 'En la generación'], c: 0, e: 'Se comparan con análisis y pruebas.' },
    { a: '3.9', ce: 'i', p: 'En una GeForce RTX 5070 Ti, ¿qué indica el 50?', o: ['La generación', 'La gama', 'La VRAM', 'El consumo'], c: 0, e: 'El 70 es la gama (media-alta) y Ti, versión mejorada.' },
    { a: '3.9', ce: 'i', p: 'En una Radeon RX 9070 XT, ¿qué significa XT?', o: ['Versión mejorada del mismo modelo', 'Versión recortada', 'Para portátil', 'Con más VRAM siempre'], c: 0, e: 'GRE es la versión recortada.' },
    { a: '3.9', ce: 'i', p: '¿Qué indica la B de una Intel Arc B580?', o: ['La generación (Battlemage)', 'Que es básica', 'Bluetooth', 'Bus de 128 bits'], c: 0, e: 'La anterior era la A (Alchemist).' },
    { a: '3.9', ce: 'i', p: '¿Qué gráfica es más rápida, una RTX 4080 o una RTX 5060?', o: ['La RTX 4080: entre generaciones manda la gama', 'La RTX 5060, por ser más nueva', 'Son iguales', 'No se puede saber'], c: 0, e: 'Un número de gama más alto es una tarjeta más potente.' },
    { a: '3.9', ce: 'i', p: '¿Con qué gráfica de AMD compite la RTX 5070 Ti?', o: ['RX 9070 XT', 'RX 9060 XT', 'RX 9050', 'Con ninguna'], c: 0, e: 'Las dos son de gama alta. AMD no compite con la RTX 5080 ni la 5090.' },
    { a: '3.9', ce: 'i', p: '¿Cómo se comparan dos gráficas de marcas distintas?', o: ['Con pruebas de rendimiento (fps en juegos)', 'Por el número de núcleos', 'Por la frecuencia', 'Por el tamaño'], c: 0, e: 'Un núcleo CUDA, un procesador de flujo y un núcleo Xe no hacen el mismo trabajo.' },
    { a: '3.9', ce: 'i', p: 'El mismo modelo de gráfica se vende con 8 GB y con 16 GB. ¿Cuál conviene para juegos nuevos?', o: ['La de 16 GB', 'La de 8 GB', 'Da igual', 'La de 8 GB, porque es más rápida'], c: 0, e: 'Con 8 GB muchos juegos nuevos ya van justos.' },
    { a: '3.9', ce: 'i', p: 'En «MSI GeForce RTX 5060 Ti VENTUS 2X OC 16G», ¿qué es MSI?', o: ['El ensamblador que fabrica la tarjeta', 'El chip gráfico', 'El modelo de disipador', 'La VRAM'], c: 0, e: 'El chip es la RTX 5060 Ti, de NVIDIA. VENTUS 2X es el disipador.' },
    { a: '3.9', ce: 'i', p: 'En «MSI GeForce RTX 5060 Ti VENTUS 2X OC 16G», ¿qué significa OC?', o: ['Que viene con la frecuencia algo más alta de fábrica', 'Que tiene dos ventiladores', 'Que tiene 16 GB', 'Que no tiene salidas HDMI'], c: 0, e: '16G es la VRAM y VENTUS 2X, el disipador de 2 ventiladores.' },

    // 3.10 El monitor
    { a: '3.10', ce: 'i', p: '¿En qué unidad se mide el tamaño de un monitor?', o: ['En pulgadas de diagonal (1″ = 2,54 cm)', 'En centímetros de ancho', 'En píxeles', 'En hercios'], c: 0, e: '24″, 27″, 32″…' },
    { a: '3.10', ce: 'i', p: '¿Qué relación de aspecto es la habitual en los monitores?', o: ['16:9', '4:3', '21:9', '1:1'], c: 0, e: '21:9 es ultrapanorámico; 16:10, algo más alto.' },
    { a: '3.10', ce: 'i', p: '¿Qué resolución es Full HD?', o: ['1920 × 1080', '2560 × 1440', '3840 × 2160', '1280 × 720'], c: 0, e: 'QHD es 2560 × 1440 y 4K UHD, 3840 × 2160.' },
    { a: '3.10', ce: 'i', p: '¿Qué resolución es 4K UHD?', o: ['3840 × 2160', '2560 × 1440', '1920 × 1080', '4096 × 4096'], c: 0, e: 'Cuatro veces los píxeles de Full HD.' },
    { a: '3.10', ce: 'i', p: '¿Qué monitor tiene más densidad de píxeles (más nítido)?', o: ['27″ QHD (unos 109 ppp)', '24″ Full HD (unos 92 ppp)', 'Tienen la misma', '27″ Full HD'], c: 0, e: 'Densidad = diagonal en píxeles ÷ diagonal en pulgadas.' },
    { a: '3.10', ce: 'i', p: '¿Qué indica la frecuencia de refresco de un monitor?', o: ['Las imágenes por segundo que muestra (Hz)', 'Su brillo', 'Lo que tarda un píxel en cambiar', 'Su consumo'], c: 0, e: '60 Hz para oficina; 144, 165, 240 Hz o más para juegos.' },
    { a: '3.10', ce: 'i', p: '¿Qué es el tiempo de respuesta de un monitor?', o: ['Lo que tarda un píxel en cambiar de color (ms)', 'Lo que tarda en encenderse', 'Las imágenes por segundo', 'El retraso del ratón'], c: 0, e: 'Menos de 5 ms evita estelas en movimiento.' },
    { a: '3.10', ce: 'i', p: '¿Cuánto brillo hace falta para un HDR real?', o: ['Más de 600 cd/m² (nits)', '250 cd/m²', '100 cd/m²', 'El brillo no importa'], c: 0, e: 'En uso normal bastan 250–350 nits. La certificación DisplayHDR indica el brillo máximo.' },
    { a: '3.10', ce: 'i', p: '¿Para qué sirven FreeSync y G-SYNC?', o: ['Para que el monitor se adapte a la gráfica y no haya cortes (tearing)', 'Para subir el brillo', 'Para el HDR', 'Para conectar dos monitores'], c: 0, e: 'Es la sincronización adaptativa.' },
    { a: '3.10', ce: 'i', p: '¿Qué panel tiene buenos colores y ángulos de visión y es el más equilibrado?', o: ['IPS', 'TN', 'VA', 'Ninguno'], c: 0, e: 'Su punto débil son los negros grisáceos (contraste de unos 1000:1).' },
    { a: '3.10', ce: 'i', p: '¿Qué panel destaca por su contraste (unos 3000:1) y sus negros?', o: ['VA', 'IPS', 'TN', 'Mini-LED'], c: 0, e: 'Es algo más lento: puede dejar estelas en escenas oscuras.' },
    { a: '3.10', ce: 'i', p: '¿Qué inconveniente tienen los monitores OLED?', o: ['Son caros y pueden quedar marcas (burn-in) con imágenes fijas', 'Colores pobres', 'Son muy lentos', 'Negros grisáceos'], c: 0, e: 'A cambio, cada píxel emite su luz: negro perfecto y respuesta casi instantánea.' },
    { a: '3.10', ce: 'i', p: '¿Para qué sirve el anclaje VESA de un monitor?', o: ['Para poner un brazo o un soporte', 'Para conectar el sonido', 'Para el HDR', 'Para refrigerarlo'], c: 0, e: 'Tornillos traseros a 75 × 75 o 100 × 100 mm.' },
    { a: '3.10', ce: 'i', p: '¿Qué hace falta para mover la imagen de un monitor por un cable?', o: ['Suficiente ancho de banda: píxeles × imágenes por segundo × bits por píxel', 'Solo que el conector encaje', 'Que el cable sea corto', 'Una gráfica integrada'], c: 0, e: 'Cada versión de conector tiene un máximo.' },
    { a: '3.10', ce: 'i', p: 'Un monitor QHD a 240 Hz. ¿Qué conector lo mueve sin compresión?', o: ['DisplayPort 1.4', 'HDMI 2.0', 'VGA', 'DVI'], c: 0, e: 'HDMI 2.0 llega a 4K a 60 Hz o QHD a 144 Hz.' },
    { a: '3.10', ce: 'i', p: '¿Qué conector es el habitual en gráficas y televisores actuales para 4K a 144 Hz con HDR?', o: ['HDMI 2.1', 'HDMI 2.0', 'VGA', 'DVI'], c: 0, e: 'HDMI 2.1 da 42,6 Gbit/s útiles.' },

    // 3.11 Otras tarjetas de expansión (12)
    { a: '3.11', ce: 'j', p: '¿Cuándo se añade una tarjeta de red cableada?', o: ['Cuando la integrada falla o se necesita más velocidad (2,5, 5 o 10 Gbit/s)', 'Siempre', 'Para tener Wi-Fi', 'Para tener sonido'], c: 0, e: 'Van en PCIe x1 o x4 y tienen conector RJ45.' },
    { a: '3.11', ce: 'j', p: '¿En qué tipo de ranura M.2 va una tarjeta Wi-Fi?', o: ['Con llave E', 'Con llave M', 'Con llave B', 'En ninguna'], c: 0, e: 'También hay tarjetas Wi-Fi PCIe x1.' },
    { a: '3.11', ce: 'j', p: 'Una tarjeta Wi-Fi PCIe con Bluetooth: el Bluetooth no aparece. ¿Qué es lo más probable?', o: ['Falta conectar su cable al USB 2.0 interno de la placa', 'Faltan las antenas', 'Falta un conector de 8 pines', 'Hay que activar el CSM'], c: 0, e: 'Sin ese cable, el Bluetooth no funciona.' },
    { a: '3.11', ce: 'j', p: 'Una tarjeta Wi-Fi tiene muy poca señal y se corta. ¿Qué revisas primero?', o: ['Que las antenas estén puestas', 'La pila', 'La memoria', 'El monitor'], c: 0, e: 'Las antenas vienen en la caja y se enroscan en la parte trasera.' },
    { a: '3.11', ce: 'j', p: 'En la tarjeta de sonido, ¿qué es el jack rosa?', o: ['El micrófono', 'La salida de altavoces', 'La entrada de línea', 'La salida óptica'], c: 0, e: 'Verde: salida. Azul: entrada de línea.' },
    { a: '3.11', ce: 'j', p: '¿Qué dato de una tarjeta de sonido indica cuánto ruido tiene (más es mejor)?', o: ['La relación señal/ruido en dB', 'Los canales', 'La frecuencia en kHz', 'Los bits'], c: 0, e: 'Otros datos: resolución (24 bits / 192 kHz) y canales (2.0, 5.1, 7.1).' },
    { a: '3.11', ce: 'j', p: '¿Para qué sirve una capturadora?', o: ['Para grabar o emitir la señal HDMI de otro equipo o consola', 'Para añadir puertos USB', 'Para el Wi-Fi', 'Para el sonido 7.1'], c: 0, e: 'Muy usada para emitir en directo.' },
    { a: '3.11', ce: 'j', p: '¿Qué añade una tarjeta controladora?', o: ['Puertos USB, SATA o RAID, o ranuras M.2 extra', 'Más memoria RAM', 'Gráfica integrada', 'Un segundo procesador'], c: 0, e: 'Por ejemplo, un adaptador PCIe a M.2.' },
    { a: '3.11', ce: 'j', p: '¿Para qué se siguen usando las tarjetas de puertos serie y paralelo?', o: ['Para maquinaria e instrumentos industriales antiguos', 'Para juegos', 'Para el Wi-Fi', 'Para monitores 4K'], c: 0, e: 'Muchas máquinas siguen en uso con esos puertos.' },
    { a: '3.11', ce: 'j', p: '¿Qué es lo primero antes de instalar una tarjeta de expansión?', o: ['Apagar, desenchufar y ponerse la pulsera antiestática', 'Instalar el controlador', 'Quitar la chapa trasera', 'Abrir el Administrador de dispositivos'], c: 0, e: 'Después: elegir ranura, quitar la chapa e insertarla recta hasta el clic.' },
    { a: '3.11', ce: 'j', p: '¿Cómo se coge una tarjeta de expansión?', o: ['Por los bordes, sin tocar los contactos dorados', 'Por los contactos', 'Por el disipador', 'Da igual'], c: 0, e: 'Así se evitan daños por electricidad estática y suciedad en los contactos.' },
    { a: '3.11', ce: 'j', p: 'Después de instalar una tarjeta, ¿cómo compruebas en Windows que la detecta?', o: ['En el Administrador de dispositivos', 'En la papelera', 'En el Explorador de archivos', 'En el Bloc de notas'], c: 0, e: 'En Linux, con lspci. Después se instala el controlador más reciente del fabricante.' },

    // 3.12 El chasis (12)
    { a: '3.12', ce: 'g', p: 'Además de sujetar los componentes, ¿qué hace el chasis?', o: ['Organiza el flujo de aire, amortigua el ruido y apantalla interferencias', 'Alimenta los componentes', 'Guarda la configuración', 'Procesa la imagen'], c: 0, e: 'También lleva el panel frontal con botones y puertos.' },
    { a: '3.12', ce: 'g', p: '¿Cuál es el tipo de caja más vendido?', o: ['Semitorre (mid tower), de 40 a 60 litros', 'Torre completa', 'Rack', 'Formato pequeño (SFF)'], c: 0, e: 'Admite ATX y menores: equilibrio entre tamaño y capacidad.' },
    { a: '3.12', ce: 'g', p: '¿Qué caja usarías para una placa E-ATX con refrigeración líquida grande?', o: ['Torre completa (full tower)', 'Minitorre', 'SFF', 'HTPC'], c: 0, e: 'Más de 60 litros: espacio para radiadores, varias gráficas y discos.' },
    { a: '3.12', ce: 'g', p: '¿Qué placas admite una minitorre?', o: ['Micro-ATX y Mini-ITX', 'Solo E-ATX', 'Solo ATX', 'Placas de servidor'], c: 0, e: '25–40 litros: equipos de oficina y económicos.' },
    { a: '3.12', ce: 'g', p: '¿Qué fuente suelen usar las cajas de formato pequeño (SFF)?', o: ['SFX', 'ATX de 1000 W', 'Externa de portátil', 'Ninguna'], c: 0, e: 'Menos de 20 litros: hay que medir cada componente.' },
    { a: '3.12', ce: 'g', p: 'En un armario rack, ¿cuánto mide 1U?', o: ['44,45 mm de alto', '19 pulgadas', '10 cm', '1 pulgada'], c: 0, e: '19 pulgadas es el ancho del rack.' },
    { a: '3.12', ce: 'g', p: 'Una caja admite gráficas de hasta 330 mm. ¿Cabe una de 336 mm?', o: ['No', 'Sí', 'Sí, quitando el panel lateral', 'Depende del chip'], c: 0, e: 'Compara siempre las dos fichas antes de comprar.' },
    { a: '3.12', ce: 'g', p: 'Una caja admite disipadores de hasta 160 mm. ¿Cabe uno de torre de 155 mm?', o: ['Sí, con 5 mm de margen', 'No', 'Solo sin ventilador', 'Solo con la caja abierta'], c: 0, e: 'Es la altura máxima del disipador que indica la ficha de la caja.' },
    { a: '3.12', ce: 'g', p: '¿Qué dato de la caja hay que mirar si vas a montar una refrigeración líquida AIO?', o: ['Qué radiadores admite y dónde (frontal 240/280/360, superior…)', 'El color', 'El número de bahías de 5,25″', 'El peso'], c: 0, e: 'Y que no choque con la memoria o la gráfica.' },
    { a: '3.12', ce: 'g', p: 'La caja tiene un USB-C en el panel frontal. ¿Qué necesita la placa para que funcione?', o: ['El conector interno USB-C correspondiente', 'Nada', 'Una tarjeta gráfica', 'Un conector de 8 pines'], c: 0, e: 'Cada puerto del panel frontal necesita su conector interno en la placa.' },
    { a: '3.12', ce: 'g', p: '¿Qué ventaja tiene el cristal templado en una caja?', o: ['Es estético', 'Es ligero', 'Es irrompible', 'Mejora el flujo de aire'], c: 0, e: 'Pero es frágil. El acero es resistente y pesado; el aluminio, ligero y caro.' },
    { a: '3.12', ce: 'g', p: '¿Qué necesitan las placas con los conectores por detrás (ASUS BTF, MSI Project Zero)?', o: ['Una caja compatible con un hueco en la bandeja', 'Una fuente especial', 'Un procesador especial', 'Nada'], c: 0, e: 'Los cables quedan ocultos, pero no sirve cualquier caja.' },

    // 3.13 Lo que acompaña a un componente (12)
    { a: '3.13', ce: 'k', p: '¿Dónde se busca la distribución de pines y la tabla de carriles compartidos de una placa?', o: ['En el manual', 'En la caja de cartón', 'En Windows', 'En la factura'], c: 0, e: 'El manual también trae los códigos de error. Muchas veces solo en PDF en la web.' },
    { a: '3.13', ce: 'k', p: '¿Dónde está siempre actualizada la lista de procesadores que admite una placa?', o: ['En la web del fabricante', 'En el manual impreso', 'En la UEFI', 'En la pegatina de la caja'], c: 0, e: 'Indica también la versión de UEFI necesaria para cada procesador.' },
    { a: '3.13', ce: 'k', p: '¿Qué son los controladores (drivers)?', o: ['Programas para que el sistema operativo maneje el hardware', 'Cables de la caja', 'Tornillos de la placa', 'El manual'], c: 0, e: 'Chipset, red, Wi-Fi y Bluetooth, sonido, gráficos.' },
    { a: '3.13', ce: 'k', p: '¿De dónde es mejor instalar los controladores?', o: ['De la web del fabricante, la última versión', 'Del disco que viene en la caja', 'De cualquier web de descargas', 'No hace falta instalarlos'], c: 0, e: 'El disco o USB de la caja suele tener versiones antiguas.' },
    { a: '3.13', ce: 'k', p: 'En una placa base, ¿qué controlador se instala primero?', o: ['El del chipset', 'El de sonido', 'El de red', 'El de la gráfica'], c: 0, e: 'Después, el resto.' },
    { a: '3.13', ce: 'k', p: '¿Qué utilidad sirve para comprobar la memoria RAM?', o: ['MemTest86', 'CPU-Z', 'GPU-Z', 'Bloc de notas'], c: 0, e: 'CPU-Z, GPU-Z y HWiNFO identifican el hardware y muestran temperaturas.' },
    { a: '3.13', ce: 'k', p: '¿Qué utilidad muestra temperaturas, tensiones y velocidades de todo el equipo?', o: ['HWiNFO', 'MemTest86', 'Paint', 'mbr2gpt'], c: 0, e: 'También las utilidades del fabricante de la placa.' },
    { a: '3.13', ce: 'k', p: '¿Qué accesorios suele traer una placa base?', o: ['Cables SATA, tornillos M.2, antenas Wi-Fi', 'Un procesador', 'Memoria RAM', 'Una fuente'], c: 0, e: 'A veces también el adaptador del panel frontal y el embellecedor trasero.' },
    { a: '3.13', ce: 'k', p: '¿Qué accesorio suele traer una tarjeta gráfica grande?', o: ['Un soporte antipandeo', 'Pasta térmica', 'Cables SATA', 'Antenas'], c: 0, e: 'Y a veces un adaptador de alimentación.' },
    { a: '3.13', ce: 'k', p: '¿Qué trae un disipador de procesador?', o: ['Anclajes para cada zócalo y pasta térmica', 'Cables SATA', 'Antenas Wi-Fi', 'Un controlador'], c: 0, e: 'Muchos traen la pasta ya puesta.' },
    { a: '3.13', ce: 'k', p: '¿Cuánto dura la garantía legal en España de un producto nuevo?', o: ['3 años', '1 año', '2 años', '6 meses'], c: 0, e: 'No hay que quitar la pegatina del número de serie.' },
    { a: '3.13', ce: 'k', p: '¿Por qué hay que guardar la bolsa antiestática y las espumas?', o: ['Para transportar o devolver la pieza con seguridad', 'Para reciclarlas', 'Porque lo exige el IVA', 'No hace falta guardarlas'], c: 0, e: 'También forman parte de lo que acompaña al componente.' }
  ];


  /* '3.10' va después de '3.9': se ordena por el número tras el punto. */
  function numAp(k) { return parseInt(k.split('.')[1], 10); }

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { if (k === 'class') e.className = attrs[k]; else e.setAttribute(k, attrs[k]); });
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function barajar(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; }
    return a;
  }
  /* Reparte las n preguntas entre los apartados en proporción a su peso en el banco
     (método del mayor resto), para que ningún apartado quede casi sin preguntas. */
  function elegir(aps, n) {
    var grupos = aps.map(function (a) { return barajar(BANCO.filter(function (q) { return q.a === a; })); });
    var total = grupos.reduce(function (s, g) { return s + g.length; }, 0);
    if (!n || n >= total) return [].concat.apply([], grupos);
    var cuotas = grupos.map(function (g) { return n * g.length / total; });
    var cant = cuotas.map(Math.floor), resto = n - cant.reduce(function (s, x) { return s + x; }, 0);
    cuotas.map(function (q, i) { return [q - cant[i] + Math.random() * 1e-6, i]; })
      .sort(function (x, y) { return y[0] - x[0]; }).slice(0, resto).forEach(function (x) { cant[x[1]]++; });
    return [].concat.apply([], grupos.map(function (g, i) { return g.slice(0, cant[i]); }));
  }
  function num(v) { return v.toLocaleString('es-ES', { maximumFractionDigits: 2 }); }

  function test(raiz) {
    var opciones = el('form', { class: 'test-opciones', onsubmit: 'return false' });
    opciones.innerHTML =
      '<label>Número de preguntas <select data-k="n"><option value="10">10</option><option value="20">20</option><option value="30" selected>30</option><option value="0">Todas</option></select></label>' +
      '<label class="test-check"><input type="checkbox" data-k="penal"> Los fallos restan (1/3 de pregunta)</label>' +
      '<fieldset class="test-apartados"><legend>Apartados</legend>' +
      Object.keys(APARTADOS).map(function (k) {
        return '<label><input type="checkbox" value="' + k + '" checked> ' + k + ' ' + APARTADOS[k] + '</label>';
      }).join('') + '</fieldset>' +
      '<div class="acciones" style="margin:0"><button type="button" data-acc="empezar">Empezar el test</button></div>';
    raiz.appendChild(opciones);
    var zona = el('div', { class: 'test-zona' });
    raiz.appendChild(zona);
    var aviso = el('p', { class: 'resultado oculto', 'aria-live': 'polite' });
    opciones.appendChild(aviso);

    opciones.querySelector('[data-acc=empezar]').addEventListener('click', function () {
      var aps = Array.prototype.map.call(opciones.querySelectorAll('.test-apartados input:checked'), function (i) { return i.value; });
      if (!aps.length) { aviso.textContent = 'Marca al menos un apartado.'; aviso.classList.remove('oculto'); return; }
      aviso.classList.add('oculto');
      var n = +opciones.querySelector('[data-k=n]').value;
      var preguntas = elegir(aps, n).sort(function (x, y) { return numAp(x.a) - numAp(y.a); });
      empezar(preguntas, opciones.querySelector('[data-k=penal]').checked);
    });

    function empezar(preguntas, penal) {
      zona.innerHTML = '';
      var cab = el('div', { class: 'test-cabecera' }, '<span class="test-cuenta">0 de ' + preguntas.length + ' respondidas</span><span class="test-barra"><span></span></span>');
      zona.appendChild(cab);
      var form = el('form', { class: 'quiz', onsubmit: 'return false' });
      preguntas.forEach(function (q, i) {
        var orden = barajar([0, 1, 2, 3]);
        var d = el('div', { class: 'pregunta', 'data-i': i });
        d.innerHTML = '<p class="test-etq">Apartado ' + q.a + ' · ' + APARTADOS[q.a] + '</p>' +
          '<p class="enunciado"><span class="num">' + (i + 1) + '.</span> ' + q.p + '</p><ul class="opciones">' +
          orden.map(function (k) { return '<li><label><input type="radio" name="t' + i + '" value="' + k + '"> ' + q.o[k] + '</label></li>'; }).join('') +
          '</ul><span class="marca"></span><p class="explicacion" hidden>' + q.e + '</p>';
        form.appendChild(d);
      });
      var acc = el('div', { class: 'acciones' }, '<button type="button" data-acc="corregir">Corregir el test</button> <button type="button" class="sec" data-acc="nuevo">Hacer otro test</button>');
      form.appendChild(acc);
      zona.appendChild(form);
      var resumen = el('div', { class: 'test-resumen', hidden: '', 'aria-live': 'polite' });
      zona.appendChild(resumen);
      var corregido = false;

      form.addEventListener('change', function () {
        if (corregido) return;
        var r = form.querySelectorAll('input:checked').length;
        cab.querySelector('.test-cuenta').textContent = r + ' de ' + preguntas.length + ' respondidas';
        cab.querySelector('.test-barra span').style.width = (100 * r / preguntas.length) + '%';
      });
      acc.querySelector('[data-acc=nuevo]').addEventListener('click', function () {
        zona.innerHTML = '';
        opciones.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      acc.querySelector('[data-acc=corregir]').addEventListener('click', function () {
        if (corregido) return;
        var sinResp = preguntas.length - form.querySelectorAll('input:checked').length;
        if (sinResp && !acc.querySelector('[data-acc=corregir]').hasAttribute('data-avisado')) {
          acc.querySelector('[data-acc=corregir]').setAttribute('data-avisado', '');
          acc.querySelector('[data-acc=corregir]').textContent = 'Corregir igualmente (' + sinResp + ' sin responder)';
          return;
        }
        corregido = true;
        var bien = 0, mal = 0, porAp = {};
        preguntas.forEach(function (q, i) {
          var d = form.querySelector('[data-i="' + i + '"]'), m = d.querySelector('input:checked');
          var ap = porAp[q.a] = porAp[q.a] || { t: 0, b: 0 };
          ap.t++;
          d.querySelectorAll('input').forEach(function (x) {
            x.disabled = true;
            if (+x.value === q.c) x.parentNode.classList.add('es-correcta');
          });
          var marca = d.querySelector('.marca');
          if (!m) { d.classList.add('sin-respuesta'); marca.textContent = 'Sin responder'; }
          else if (+m.value === q.c) { bien++; ap.b++; d.classList.add('acierto'); marca.textContent = '✓ Correcto'; }
          else { mal++; d.classList.add('fallo'); m.parentNode.classList.add('elegida-mal'); marca.textContent = '✗ Incorrecto'; }
          d.querySelector('.explicacion').hidden = false;
        });
        var puntos = Math.max(0, bien - (penal ? mal / 3 : 0)), nota = 10 * puntos / preguntas.length;
        var flojos = Object.keys(porAp).sort(function (x, y) { return numAp(x) - numAp(y); }).filter(function (k) { return porAp[k].b / porAp[k].t < 0.6; });
        resumen.hidden = false;
        resumen.innerHTML = '<p class="test-nota">' + num(Math.round(nota * 100) / 100) + ' / 10</p>' +
          '<p>' + bien + ' aciertos, ' + mal + ' fallos y ' + (preguntas.length - bien - mal) + ' sin responder' + (penal ? ' (cada fallo resta 1/3)' : '') + '. Lee la explicación de cada pregunta.</p>' +
          '<table><thead><tr><th>Apartado</th><th>Aciertos</th></tr></thead><tbody>' +
          Object.keys(porAp).sort(function (x, y) { return numAp(x) - numAp(y); }).map(function (k) {
            return '<tr><td><a href="ut03-teoria-2.html#apartado-' + k.replace('.', '-') + '">' + k + ' ' + APARTADOS[k] + '</a></td><td>' + porAp[k].b + ' de ' + porAp[k].t + '</td></tr>';
          }).join('') + '</tbody></table>' +
          (flojos.length ? '<p style="margin-bottom:0">Repasa en la teoría: ' + flojos.map(function (k) { return k; }).join(', ') + '.</p>' : '<p style="margin-bottom:0">¡Buen trabajo en todos los apartados!</p>');
        acc.querySelector('[data-acc=corregir]').disabled = true;
        cab.querySelector('.test-cuenta').textContent = 'Corregido';
        resumen.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      zona.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  window.UT03_TEST_2 = { BANCO: BANCO, APARTADOS: APARTADOS };
  if (typeof document === 'undefined' || !document.createElement) return;
  function iniciar() { document.querySelectorAll('.test-ut03-2').forEach(test); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
