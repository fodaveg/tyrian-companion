# Changelog

## Release beta 0.7.11 - Tyrian reutiliza las carpetas que acaban de llegar por sincronización

- En Hebra, al guardar una nota o un fichero, Tyrian reutiliza la carpeta si la sincronización u otra
  operación la creó en ese momento. El guardado continúa en la carpeta existente.

## Release beta 0.7.10 - Las preferencias del inventario se leen aunque el guardado esté bloqueado

Se actualiza desde la 0.7.9 publicada. Instalación y carga en los clientes reales pendientes.

- Las preferencias se leen sin abrir una transacción de escritura. En Hebra para Linux, cuando el motor de
  almacenamiento dejaba de aceptar guardados, esa lectura fallaba y el inventario se bloqueaba con
  `preferences_unavailable`.
- Un registro antiguo se migra en un guardado aparte, que no pisa lo que haya guardado el editor. Si ese guardado
  falla, la lectura funciona igual y lo reintenta la siguiente vez.
- Esta versión no arregla los guardados que Hebra para Linux deja sin confirmar: ese arreglo va en Hebra.

## Release beta 0.7.9 - Reintentar vuelve a pedir el histórico de precios

Se actualiza desde la 0.7.8 publicada. Instalación y carga en los clientes reales pendientes.

- Si la carga del histórico de un objeto lanzaba una excepción, Reintentar repetía ese error sin volver a pedir nada
  hasta recargar el plugin. Ahora hace una petición nueva.
- Esa excepción queda en el registro de diagnóstico con su motivo.
- Si la serie ya está en memoria, se muestra el gráfico aunque la última carga haya fallado.
- Todavía no se conoce la excepción que provocó el aviso de descarga de datawars2, así que esta versión no garantiza
  que el aviso desaparezca.

## Release beta 0.7.8 - Las instalaciones nuevas respetan al recolector existente

Se actualiza desde la 0.7.7 publicada. Instalación y carga en los clientes reales pendientes.

- Si una instalación nueva detecta la huella de otro recolector en la carpeta compartida, empieza en Consulta sin
  avisar de dos recolectores. También respeta al recolector si está apagado y su huella es antigua.
- Los modos ya guardados se conservan. Si la lectura falla, el arranque queda en Consulta provisional y una elección
  manual posterior se guarda para los siguientes reinicios.
- La detección necesita que la huella haya llegado por sincronización a la misma carpeta de salida.

## Release beta 0.7.7 - El oro por hora de la vista en vivo deja de salir siempre como un guion

Se actualiza desde la 0.7.6 publicada. Va con el addon de Nexus 0.8.14 o 0.8.15. No se ha visto todavía con el juego abierto.
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- «Oro por hora» no salía nunca: se ocultaba en cuanto un objeto de la sesión no tenía precio en el bazar (ligados a
  cuenta, basura de mercader), y casi todas las sesiones tienen alguno.
- Ahora es el mismo valor que se enseña en grande, que ya cuenta solo los objetos con precio, dividido por el tiempo
  observado. Sigue oculto durante los primeros 15 minutos observados.

## Release beta 0.7.6 - Un parche de Guild Wars 2 ya no apaga la sesión en vivo

Se actualiza desde la 0.7.5 publicada. Va con el addon de Nexus 0.8.14. No se ha visto todavía con el juego abierto.
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Cada parche del juego dejaba la sesión en vivo en «juego no compatible» hasta sacar otra versión del plugin y del
  addon, aunque el parche no tocara nada de lo que lee el addon. Pasó el 13, el 15 y el 16 de octubre.
- Ahora el plugin acepta la build que le diga el addon, y el addon comprueba por su cuenta, en cada arranque del juego,
  que el código que lee sigue siendo el mismo. Si lo es, lee; si un parche lo cambia, sigue diciendo «juego no compatible».

## Release beta 0.7.5 - Tyrian vuelve a arrancar al abrir Hebra

Se actualiza desde la 0.7.4 publicada. No se ha visto todavía en una app de Hebra real.
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Al abrir Hebra con Tyrian ya instalado, Tyrian no arrancaba: Hebra lo retiraba a los 15 segundos. Pasaba porque el
  arranque esperaba a releer el registro de diagnóstico del plugin, que crece durante el día y llegó a tardar más que eso.
- Ahora ese registro se carga en segundo plano y Tyrian se activa sin esperarlo. En Obsidian la carga también termina antes.

## Release beta 0.7.4 - Tyrian toma los colores del tema de Hebra

Se actualiza desde la 0.7.3. No se ha visto todavía en una app de Hebra real.
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- En Hebra 2.x, el fondo de las vistas y de los ajustes de Tyrian salía gris (`#1e1e1e`) en vez del color de tu tema.
  Ahora los ajustes usan el panel del tema y la pantalla principal, la hoja, como antes de la 0.7.0.
- Los desplegables dejan el control gris del sistema y usan los colores del tema.
- En Obsidian no cambia nada.

## Release beta 0.7.3 - Tyrian acepta el ejecutable de GW2 del parche del 15 oct

Se actualiza desde la 0.7.2 publicada. No se ha visto todavía en una app de Hebra real.
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- GW2 se actualizó el 15 oct (build 208704). La sesión en vivo decía «Versión del juego no compatible» y no contaba nada.
  El plugin acepta ahora el ejecutable nuevo; los dos anteriores siguen valiendo para tus sesiones guardadas.
- Esta versión sola no devuelve las lecturas: hace falta también el addon de Nexus que lea esa build.

## Release beta 0.7.2 - Las notas de sesión largas vuelven a sincronizar en Hebra

Se actualiza desde la 0.7.1 publicada. No se ha visto todavía en una app de Hebra real.
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- La nota «… · Sesión completa» llevaba dentro el registro entero de la sesión. En una sesión larga pasaba de 3 MB, y el
  relé de Hebra la rechazaba («Una nota supera el tamaño del relé»): no llegaba a tus otros dispositivos.
- Ahora ese registro va en un fichero aparte que gestiona el plugin, `sessions/data/<id>.json` dentro de tu carpeta de
  salida. La nota pesa unos pocos kB.
- Las notas de sesión que ya tienes se pasan solas al formato nuevo la primera vez que abres «Sesiones anteriores» o
  terminas una sesión. Tu título y «Mis notas» no se tocan.
- Una versión anterior del plugin deja aparte las notas nuevas sin tocarlas.

## Release beta 0.7.1 - El bloque de histórico de precios se ve entero en Hebra

Se actualiza desde la 0.7.0 publicada. No se ha visto todavía en una app de Hebra real.
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- En Hebra con la API 2.x, el bloque `tyrian-price-history` de una nota perdía los últimos 12 px, con su borde
  inferior. Ahora se ve entero.
- En Obsidian no cambia nada.

## Release beta 0.7.0 - Tyrian pasa a la API 2.0 de plugins de Hebra

Se actualiza desde la 0.6.63 publicada. No se ha visto todavía en un Obsidian ni en un Hebra reales.
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- En Hebra, Tyrian funciona ahora aislado en su propio marco, con la API de plugins 2.x. Necesita un Hebra con la 2.x
  encendida. Un Hebra sin ella se queda en la 0.6.63, que sigue funcionando igual.
- Tus datos (historial de precios, Halloween, preferencias del asesor, catálogo, ficheros locales) los copia Hebra al
  almacén nuevo la primera vez que arranca la 0.7.0. No hace falta hacer nada.
- Al actualizar, Hebra te pide permiso por dos cosas nuevas, las dos opcionales: reproducir el sonido de los avisos
  («notify.sound») y cargar los iconos del juego desde render.guildwars2.com.
- El sonido de los avisos lo reproduce Hebra. Se puede silenciar en Ajustes, en la ficha del plugin.
- Copiar al portapapeles y abrir enlaces externos pasan por Hebra. Un enlace a un dominio nuevo pide confirmación la
  primera vez.
- Sin permiso de notificaciones del sistema, Tyrian ya no intenta una notificación del navegador por su cuenta.
- En Obsidian no cambia nada.

## Release beta 0.6.63 - El panel «En vivo» mantiene la pantalla encendida en iPhone y iPad

Se actualiza desde la 0.6.62 publicada. No se ha visto todavía en un Obsidian ni en un Hebra reales.
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- En Hebra para iPhone e iPad, mientras la sección «En vivo» está a la vista, la pantalla no se apaga. Al cambiar de
  sección, salir de la vista o pasar a segundo plano, se apaga como siempre.
- Necesita un Hebra con la API de plugins 1.8. En un Hebra anterior el panel funciona igual que hoy, pero al actualizar
  Tyrian te vuelve a pedir permiso por la capacidad nueva «screen.awake», que es opcional.

## Release beta 0.6.62 - Arreglos de dos revisiones de bugs

Se actualiza desde la 0.6.61 publicada. No se ha visto todavía en un Obsidian ni en un Hebra reales.
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Asesor de inventario. La copia de tus metas y excepciones de «Conservar» ya no pierde las de otra cuenta al guardar, y
  una que se corrompa se repara desde la copia. En una línea con parte para descartar y parte para conservar, el descarte
  ya no sale inválido.
- Filtros del asesor. Las casillas de Banco, Materiales y Entrega guardan tu elección mientras cargan los datos; ya no
  desaparecen filas al escribir en la búsqueda.
- Hebra. El final de Venta ya no queda bajo la barra de estado y el icono de «Conservar» tiene su espacio. Una nota de
  Tyrian que restauras de la papelera vuelve a verse y no se duplica. Al elegir carpeta, una lista vieja ya no pisa la
  nueva.
- Ajustes. El webhook de avisos se guarda al terminar de escribir y no se muestra en claro.
- Textos. Plurales corregidos («1 objeto», «1 segundo»…). Al copiar un detalle técnico que falla, lo dice.
- Recomendaciones. Arreglos de cálculo con precios de 1 cobre, con varias bolsas y varios niveles de órdenes, y con
  fechas de festival.
- Diagnóstico. El log local conserva las líneas válidas que siguen a una corrupta, y un error del puerto del addon en
  Obsidian queda registrado.
- Con el addon de Nexus 0.8.12, el panel del juego corrige el estado en pantallas de carga, el precio caducado, el aviso
  de bajada del hallazgo mágico y el cambio de personaje.

## Release beta 0.6.61 - El panel «En vivo» se lee mejor en el móvil

Se actualiza desde la 0.6.60 publicada. No se ha visto todavía en un Obsidian ni en un Hebra reales.
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- El valor de la sesión cabe siempre en una línea y encoge con la pantalla; ya no enseña las monedas a cero de la
  izquierda («46 plata 52 cobre»).
- Bolsas y Bolsas por hora van una debajo de la otra.
- El estado y el botín llevan el mismo margen que las tarjetas.
- La duración se lee con unidades: «10 min 5 s», «1 h 12 min». Al terminar la sesión sin botín dice «Sin botín.».
- La sección «En vivo» tiene icono en Hebra, y «Abrir panel en vivo» está en el menú del botón lateral.
- Las líneas de botín llevan el icono del objeto. Un dispositivo con la 0.6.59 o la 0.6.60 sigue leyendo el panel.
- Si el addon deja de mandar el hallazgo mágico del juego, a los dos minutos el panel del PC vuelve al de la cuenta.

## Release beta 0.6.60 - El panel «En vivo» muestra el hallazgo mágico del juego

Se actualiza desde la 0.6.59 publicada. No se ha visto todavía en un Obsidian ni en un Hebra reales.
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Panel «En vivo». La tarjeta del hallazgo mágico enseña el del juego, con los buffs que lleves, el mismo que pinta el
  panel del addon. Hace falta el addon de Nexus 0.8.11. Sin él, o si el addon lleva más de dos minutos sin leerlo, la
  tarjeta vuelve al de la cuenta y lo dice.
- Con el addon 0.8.10 todo sigue funcionando como antes.

## Release beta 0.6.59 - Panel «En vivo» dentro del plugin, con cifras grandes para el móvil

Se actualiza desde la 0.6.58 publicada. No se ha visto todavía en un Obsidian ni en un Hebra reales.
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Panel «En vivo». Una sección nueva del plugin con el valor de la sesión, el oro por hora, las bolsas, las bolsas por
  hora, el hallazgo mágico de la cuenta y la duración en tarjetas grandes, y debajo las cinco líneas de botín que más
  valen. En Hebra ocupa la pantalla entera del iPhone o del iPad; en Obsidian se abre en su propia pestaña. Se abre con
  el comando «Abrir panel en vivo». Sin personaje, cuenta ni mapa.
- En el PC que juega, el panel lee la sesión directamente. En otro dispositivo lee la nota «Live panel» que escribe el
  PC y se repinta cuando la sincronización la cambia; la nota pasa a llevar esas cifras en sus propiedades.
- Las bolsas y las bolsas por hora salen de la misma lectura que el panel del juego, y la nota también las toma de ahí.

## Release beta 0.6.58 - Panel en vivo para el móvil, «1 semana» en la gráfica y «Detalles» en Venta

Se actualiza desde la 0.6.57 publicada. No se ha visto todavía en un Obsidian ni en un Hebra reales.
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Panel en vivo. Durante una sesión, el recolector mantiene una nota «Tyrian en vivo» con el valor, el oro por hora,
  la duración y el botín de la sesión, en grande y legible en móvil, tableta y escritorio. Se reescribe como mucho
  cada 10 segundos y solo si algo cambió; al acabar la sesión dice «Sesión terminada». No lleva personaje, cuenta ni
  mapa. Se apaga en Ajustes, «Panel en vivo para el móvil». Lo rápido que llega a otro dispositivo depende de la
  sincronización de Hebra.
- Gráfica de precios. Botón «1 semana» con un punto por hora y la hora local, para ver cómo se mueve un precio durante
  un evento. La gráfica sigue abriéndose en 3 meses.
- Venta. Cada fila tiene «Detalles» con lo mismo que la fila del Inventario, gráfica de precios incluida.
- Sesión. La sesión terminada que se ve en grande tiene su enlace «Ver resumen».
- Inventario. Un objeto conservado a medias o con «la reserva manda» por error vuelve a ofrecer quitar «Conservar».
- Arreglos. Las escrituras de Hebra a conexiones ya cerradas dejan de contarse como error. Una vista cerrada deja de
  repintarse. Si un lote de precios responde 404, los demás lotes se conservan. Una línea de venta por debajo de la
  comisión mínima vale cero en vez de invalidar la sesión. Ante un 429 agotado se respeta solo el `Retry-After` del
  servidor. Un contador de logro por encima de su umbral ya no invalida la lectura. Las sesiones ya terminadas no
  reciben botín que llega tarde de la red. Al descargar el plugin, el latido de la sesión se para siempre.
- Diagnóstico. El registro de depuración local anota más fallos con vocabulario cerrado y frena las ráfagas de líneas
  repetidas. `npm run diag:summary` resume ese registro.

## Release beta 0.6.57 - El plugin acepta la versión de Guild Wars 2 del 13 de octubre

Se actualiza desde la 0.6.56 publicada. No se ha visto todavía en un Obsidian ni en un Hebra reales.
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Sesión en vivo. El parche del juego del 13 de octubre cambió su ejecutable y las sesiones dejaron de recibir el
  inventario. El plugin acepta ahora también ese ejecutable. Para volver a contar hace falta además la versión del
  addon de Nexus que lo lee.
- Cuando el addon no reconoce la versión del juego, la pestaña Sesión lo dice («Versión del juego no compatible») en
  vez de «Falta la fuente del lector».

## Release beta 0.6.56 - «Conservado» se puede deshacer desde la fila

Se actualiza desde la 0.6.55 publicada. No se ha visto todavía en un Obsidian real.
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Asesor de inventario. Al conservar un objeto y volver a analizar, su fila decía «la reserva manda» y no dejaba
  deshacerlo. Ahora un objeto que conservaste tú muestra siempre el botón «Conservado», y al pulsarlo vuelve a
  evaluarse para la venta. «La reserva manda» solo sale cuando lo conserva una reserva.
- El icono del botón «Conservar» queda centrado con su texto, y la fila ya no cambia de alto al pulsarlo.

## Release beta 0.6.55 - Los huecos de la gráfica de la nota resumen salen de la cobertura real

Se actualiza desde la 0.6.54 publicada. No se ha visto todavía en un Obsidian ni en un Hebra reales.
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Nota resumen de sesión. La frase «Sin datos entre el minuto…» bajo la gráfica de valor listaba tramos solapados,
  repetidos o falsos: los sacaba del punto anterior de la gráfica, que puede estar minutos antes del último dato
  válido. Ahora sale de los huecos de cobertura que guarda la sesión, fusiona los que se solapan o se tocan y no
  nombra los de menos de un minuto. La gráfica no cambia.

## Release beta 0.6.54 - La nota resumen lleva la gráfica de valor de la sesión

Se actualiza desde la 0.6.53 publicada. No se ha visto todavía en un Obsidian ni en un Hebra reales.
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Nota resumen de sesión (plantilla v5). Después de «Resultado» hay una sección «Valor durante la sesión» con la misma
  gráfica que el panel muestra durante la sesión: el valor estimado acumulado (oro de la cartera más objetos cuando se
  conocen los dos). Va como un bloque Mermaid de texto, no como imagen, con el eje horizontal en minutos; Hebra y
  Obsidian lo dibujan. Como mucho 120 puntos: en una sesión larga cada punto cubre varios minutos. El eje del oro baja
  de cero si la sesión perdió valor. Si faltan datos en un tramo, la línea sigue plana y una frase debajo dice en qué
  minutos. Con menos de dos puntos no hay sección. Las notas ya escritas no se reescriben.

## Release beta 0.6.53 - Nota resumen v4, Base «Sesiones» nueva e iconos en las sesiones anteriores

Se actualiza desde la 0.6.52 publicada. No se ha visto todavía en un Obsidian ni en un Hebra reales.
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Nota resumen de sesión. El titular pasa a ser el cambio neto estimado observado: cambio de oro de la cartera más
  cambio de valor de los objetos, con las dos partes a la vista y su tasa por hora (con 15 minutos observados o más).
  Una frase aclara que incluye todos los movimientos de bolsas y cartera y que el oro del bazar cuenta al recogerlo.
  «Objetos de más valor» separa aumentos, disminuciones y total, y cuadra con el cambio de valor de objetos. Hay una
  sección para los objetos y monedas que disminuyeron. «Mapas» se ordena por valor, con la parte del valor de cada
  mapa, y agrupa en una fila las visitas sin cambios de objetos; un mapa con cambios sin valor de bazar no muestra un
  ritmo de cero. El dinero se escribe sin ceros delante («98s 4c»), «Cobertura» solo aparece con menos del 90 %
  observado y las otras monedas van en una línea. «Tramos de mapa» y la comparación con tus sesiones del mismo mapa
  principal, en objetos por hora, no cambian. Las notas ya escritas no se reescriben.
- Base «Sesiones». Columnas Nota, Fecha, Mapas (el mapa con más tiempo y cuántos más), Personajes, Duración, Cambio
  neto, Por hora, Oro, Objetos, Icono, Objeto destacado y % observado, y dos vistas nuevas: «Mejores por hora» y
  «Por mapa». En las notas anteriores el cambio neto se calcula con una fórmula. Una Base instalada sin editar se
  actualiza sola; una editada no se toca.
- Sesiones anteriores. En un dispositivo que no grabó la sesión (modo consulta, o sesiones llegadas por
  sincronización), las monedas salían como «?» y algunos objetos también. Ahora el plugin pide al catálogo público de
  la API el nombre y el icono de los que no tiene guardados, solo esos y como mucho una vez cada 5 minutos.

## Release beta 0.6.52 - «Ver resumen» en las sesiones anteriores, también en Hebra de otro dispositivo

Se actualiza desde la 0.6.51 publicada. No se ha visto todavía en un Obsidian ni en un Hebra reales.
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Sesiones anteriores en Hebra. En un dispositivo que recibe las sesiones por sincronización (por ejemplo, el Mac
  cuando se jugó en Fedora), ninguna sesión enlazaba a su nota resumen: el plugin no reconocía esas notas como suyas.
  Ahora las reconoce al arrancar, también las ya sincronizadas, sin hacer nada.
- Sesiones anteriores. La fecha y las horas vuelven a ser texto y cada sesión con nota resumen lleva un «Ver resumen».
  Cada sesión tiene ahora su título (día y horas), una línea con duración, valor y objetos, y una separación con la
  siguiente. Los iconos de objetos y monedas tienen tamaño fijo con la cantidad debajo, el «+N» de los que no caben es
  un recuento, y un objeto o moneda sin icono sale como un hueco neutro con «?» en vez de un recuadro discontinuo.

## Release beta 0.6.51 - El enlace de cada sesión anterior se ve como texto

Se actualiza desde la 0.6.50 publicada. No se ha visto todavía en un Obsidian ni en un Hebra reales.
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Sesiones anteriores. En Hebra, el enlace a la nota resumen salía como una caja con borde, sin espacio entre la
  fecha y las horas («11 oct14:41») y descolocando la fila. Ahora es texto con el color de enlace, subrayado al pasar
  el ratón, y la fila tiene la misma altura y separación que una sin enlace.
- Addon de Nexus 0.8.8. Tras terminar una sesión a mano y empezar otra, el addon vuelve a enviar datos en unos 5 s en
  vez de hasta 30 s o más. Las guías de instalación pasan a la 0.8.8.

## Release beta 0.6.50 - Cada sesión anterior enlaza a su nota resumen

Se actualiza desde la 0.6.49 publicada. No se ha visto todavía en un Obsidian ni en un Hebra reales.
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Sesiones anteriores. En el bloque plegado «Sesiones anteriores» de la pestaña Sesión, la fecha y las horas de cada
  sesión abren su nota resumen. Vale también para las sesiones guardadas antes de esta versión. Si la nota no está en
  la carpeta de salida, la fila sale sin enlace; si se borra después de listarla, el panel lo avisa en vez de abrir una
  nota vacía.

## Release beta 0.6.49 - Arreglos de la QA de año normal: asesor, legendarias, cierre de sesión y caducidades

Se actualiza desde la 0.6.48 publicada. Los fallos salen de la QA de año normal del 11 oct (pruebas 1 a 10 sin el
juego, en un Obsidian desechable); los arreglos no se han visto todavía en un Obsidian ni en un Hebra reales.
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Asesor de inventario. Una fila «Vender ya» de una posición repartida (reserva o depósito parcial) salía como «No
  disponible» y sin valor de venta; ahora muestra el neto de sus propias unidades, la misma cifra que la tarjeta.
- Legendarias objetivo. «Cargar lista» siempre fallaba: la API devuelve una lista de ids y el plugin esperaba
  objetos. Ahora carga.
- Cierre de sesión. Si la nota no se puede guardar al terminar, el panel ya no dice que la sesión no puede terminar
  ni ofrece descartarla: dice que se reintenta sola y que se compruebe la carpeta de salida. El texto de la barra roja
  vuelve a leerse.
- Caducidades. La tabla de materiales de legendarias caduca el 10 dic 2026: desde entonces sus reservas salen como
  inciertas y el asesor lo avisa. La regla de reciclaje de equipo que caduca el 25 feb 2027 ya no marca como obsoletos
  materiales que no son equipo.
- Documentación. La matriz de QA (pruebas 3 a 8) y la guía de sincronización del inventario se ponen al día.

## Release beta 0.6.48 - El panel de sesión ya no afirma bloqueos que no existen y Hebra no abre una sesión sin carpeta

Se actualiza desde la 0.6.47 publicada. Los dos fallos se encontraron el 11 oct midiendo la 0.6.47 en un Hebra de Linux
desechable; los arreglos no se han visto todavía en un Obsidian ni en un Hebra reales. [ESTADO](ESTADO.md) separa lo
medido de lo pendiente.

- Sesión. Tras recuperar el almacén de sesiones al pasar a recolector, el panel decía «Una sesión antigua impide abrir
  otra» aunque iniciar sí estaba permitido. Ahora el panel y el arranque usan la misma regla.
- Hebra, carpeta de salida. En una biblioteca donde aún no se ha pulsado «Aplicar», una sesión en vivo se abría, no
  podía escribir su nota, registraba dos errores cada 5 s y bloqueaba la siguiente. Ahora no se abre ninguna sesión
  mientras falte la carpeta y el panel dice que hay que pulsar «Aplicar» en Ajustes. En Obsidian no cambia nada.

## Release beta 0.6.47 - La sesión se recupera al pasar a recolector con el almacén mudo

Se actualiza desde la 0.6.46 publicada. Nada de esto se ha visto todavía en un Obsidian ni en un Hebra reales de un
usuario; [ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Sesión. Si en modo consulta el almacén de sesiones no contestaba al arrancar y el dispositivo pasaba a recolector
  antes de que contestara, la sesión no se volvía a leer hasta iniciar otra. Ahora la lee sola el primer latido tras el
  cambio, y en modo consulta ese latido no lee ni escribe nada.
- Interno: `hebra:verify-install` usa el campo `window` que Hebra añade a sus eventos de carga desde el rpm 0.2.0-23 y
  juzga el último arranque de la ventana principal; con una Hebra anterior sigue usando la última sesión con eventos
  `plugins.*`.

## Release beta 0.6.46 - La sección Sesión vuelve en Hebra de Linux y el almacén mudo se recupera en consulta

Se actualiza desde la 0.6.45 publicada. Nada de esto se ha visto todavía en un Obsidian ni en un Hebra reales de un
usuario; [ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Hebra de escritorio en Linux. La sección Sesión salía vacía desde la 0.6.43: la política de seguridad de Hebra
  (Trusted Types, que aplica WebKitGTK) rechazaba el fragmento vacío con el que el plugin creaba la raíz del panel.
  Ahora se crea sin pasar por ese punto y un test de arquitectura prohíbe volver a hacerlo. Medido el 11 oct en un
  Hebra 0.2.0-21 de Linux desechable: con el arreglo pinta «Sin sesión»; la 0.6.45 en la misma máquina la dejaba vacía.
- Sesión. En un equipo en modo consulta, si el almacén de sesiones no contestaba al arrancar, el panel se quedaba en
  «Error de sesión» hasta recargar el plugin. Ahora se vuelve a leer solo, a los 5 s y con espera creciente hasta 5
  min, sin reintentar un almacén corrupto ni una sesión atascada, y se para al cerrar el plugin.
- Diario. Se podan los diarios de sesiones selladas antes de la 0.6.13 que ninguna cola nombraba, y solo si la nota
  del vault corresponde a esa sesión. Descartar una sesión atascada cuando su registro no está en memoria ya no deja
  su diario sin podar.
- Iconos. Si un icono remoto no carga, el panel de la sesión en vivo, Venta, el asesor de inventario, el historial de
  precios y Logros muestran el marcador «?». El panel de la sesión en vivo ya no envía el referente al pedir iconos.
- Token del juego. «Copiar token» lo copia al portapapeles antes de guardar los ajustes; si no se guardan, se repone
  el token anterior y se vacía el portapapeles.
- Hebra, candado de vida. Se queda activo en Linux: Hebra 0.2.0-21 no deja dos procesos sobre la misma biblioteca, y
  tras matar al proceso que lo tiene, el siguiente lo toma en menos de un segundo.
- Hebra, avisos del sistema. Con una Hebra que tenga la API 1.5 (rpm 0.2.0-22), los avisos piden urgencia crítica en
  Linux, para que GNOME los enseñe encima del juego a pantalla completa, y silencio en todas las plataformas, porque el
  sonido ya lo pone el plugin; igual que en Obsidian. Con una Hebra anterior, el aviso sale como hasta ahora.
- Sesiones en modo consulta que pasan a recolector. Una sesión cargada en consulta se recupera al pasar el dispositivo
  a recolector: la activa se reclama y la terminada verifica su nota antes de que su diario se pueda podar.
- Historial. Borrar el historial no se permite mientras la sesión en vivo no se ha podido leer.
- Hebra, ajustes. El panel de ajustes ya no deja un selector de carpetas vivo por cada apertura. Al cerrar el plugin,
  las escrituras pendientes del llavero terminan aunque el cierre falle.
- Diagnóstico. El registro exportado conserva la clase del error de la sesión in-game, de la escritura de la nota y de
  los logros de Leyspring.
- Interno: la sesión del juego y la nota y exportación de la sesión salen del núcleo a piezas propias (el núcleo baja
  de 3.940 a 3.596 líneas), la vista previa del borrado del historial dice «arrancando» antes del arranque en vez de
  fallar, se quita un test duplicado, y `hebra:verify-install` lee ahora los eventos `plugins.*` del registro de
  diagnóstico de Hebra para decir si cargó (`loaded`, `failed`, `version-mismatch`; `no-data` es un aviso, no un fallo). `hebra:verify-install` juzga el último
  arranque de la ventana principal (la última sesión con eventos `plugins.*`) y lee también `diagnostico.1.jsonl`; el
  contrato BRAT con `--assets-dir` comprueba el `manifest.json` publicado y el `.zip.sha256`.

## Release beta 0.6.45 - Estilos de Hebra con respaldo y addon que vuelve tras un cierre cancelado

Se actualiza desde la 0.6.44 publicada. Nada de esto se ha visto todavía en un Obsidian ni en un Hebra reales;
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Hebra. Las siete variables de estilo de Hebra que el plugin usaba sin valor de respaldo (animación, tamaño táctil,
  texto sobre peligro, radio de píldora y aviso suave) lo llevan ahora, así que el panel se ve igual en un Hebra que
  no las defina. El documento de variables las recoge.
- Addon de Nexus 0.8.7. Si se cancela el cierre del juego (por ejemplo, con el diálogo de salir), el addon vuelve a
  conectar en unos 5 s en lugar de quedarse mudo hasta recargarlo. Se actualiza solo desde Nexus.
- Interno: tests de los ids repetidos que rechaza Hebra 1.4.0 y un test de rendimiento del asesor que ya no depende
  del reloj.

## Release beta 0.6.44 - Arreglos del audit de bugs del 11 oct

Se actualiza desde la 0.6.43 publicada. Arregla 33 fallos de un audit revisado por Codex. Nada de esto se ha visto
todavía en un Obsidian ni en un Hebra reales; [ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Sesión en vivo. Si una sesión termina y empieza otra antes de escribir su resumen, el resumen sale con los personajes
  de la sesión que terminó, no marca como escrito el de la siguiente y se reintenta si falló. El estado final de un
  aviso se guarda en la sesión que lo lanzó.
- Sesión. Si el almacén de sesiones no responde al arrancar, se vuelve a leer antes de iniciar una sesión desde el
  addon o de borrar el historial. La nota de logros ya no cuenta como una sesión con conflicto. Borrar el historial
  ya no deja que la sesión terminada vuelva a escribir su nota al recargar; también quita la tarjeta de su resumen.
- Precios. Un fallo pasajero del almacén ya no para el histórico hasta reiniciar: se vuelve a abrir con espera
  creciente. El aviso de precio de Halloween se activa solo al empezar la temporada con Obsidian abierto. La lista de
  vigilancia guarda sitio para los objetos de más capital y para los que se acaban de ver.
- Cuenta e inventario. Si la lista de personajes llega incompleta, la captura no se da por estable. El asesor
  reintenta un 401 o 403 pasajero y, al cambiar de clave, descarta la captura que iba con la clave anterior. Las
  posiciones se ordenan siempre igual: las reservas se toman primero del inventario compartido, luego del banco, del
  almacén de materiales y de las bolsas, lo que puede cambiar una vez el reparto que se ve.
- Avisos y red. Un 502 o 503 con una página de error se reintenta y conserva su código. Una espera de Retry-After de
  más de 60 s ya no deja la operación colgada. Al cerrar el plugin con el puerto del juego ocupado ya no se esperan
  los reintentos. El registro local dice qué canal de aviso falló. «Repetible · hecho 1 vez» en singular.
- Arranque y cierre. Cerrar el plugin mientras arranca ya no deja servicios vivos. Un fallo al vaciar el puente con el
  juego ya no impide liberar lo demás. En Hebra, los oyentes de errores y de conexión se quitan al cerrar, «Quitar»
  los assets gestionados ya no se deshace con el siguiente cambio de ajustes, un cierre de puerto fallido se reintenta
  y un guardado fallido de ajustes no se toma como guardado.
- Interfaz. «Carpeta de salida» se guarda al salir del campo, no en cada tecla. Marcar dos legendarios seguidos guarda
  los dos. Venta ya no dice «en curso» fuera de Halloween y escribe «falta 1 día». La gráfica de precios, «Actualizar»
  en Logros y en Venta conservan el foco del teclado; «Actualizar» ocupado se ve atenuado en vez de desactivado. La
  próxima captura de mañana muestra la hora. El aviso de una sesión terminada se quita cuando deja de ser cierto.

## Release beta 0.6.43 - Orden interno: el núcleo del plugin, partido en siete fachadas más

Se actualiza desde la 0.6.42 publicada. No cambia nada visible. Nada de esto se ha visto todavía en un Obsidian ni en
un Hebra reales; [ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Orden interno: los avisos y el puente con el juego, los assets gestionados, el inventario y la cartera, la bóveda y
  el modo colector, el registro local, el historial de precios y Halloween salen del núcleo del plugin a piezas propias.
- Paneles: los paneles de farming y de la sesión en vivo crean su elemento raíz en la ventana donde se abren, sin usar
  `document.createElement`, como pide la revisión automática del catálogo de Obsidian.

## Release beta 0.6.42 - La reserva de una sesión se devuelve al cerrar y el registro de sesión pesa menos

Se actualiza desde la 0.6.41 publicada. Nada de esto se ha visto todavía en un Obsidian ni en un Hebra reales;
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Sesión. Al cerrar el plugin con una reserva de sesión a medio conceder, el cierre espera hasta 3 s a que llegue y la
  devuelve en el momento, en vez de dejarla ocupada 15 s. Ninguna reserva nueva empieza después de cerrar.
- Sesión. Si durante una sesión se reordena el banco, el registro guardado ya no copia cada pila movida: con 1 000 pilas
  pasa de unos 850 kB a unos 450 kB. Los registros guardados por versiones anteriores se siguen leyendo. Al volver a la
  0.6.41 con una sesión abierta en la que se movieron más de 8 pilas, esa versión rechazaría el registro de la sesión.
- Orden interno, sin cambio visible: la vista en vivo y el contexto de farming de la sesión salen del núcleo del plugin.

## Release beta 0.6.41 - Una sesión concedida después de cerrar ya no hace nada

Se actualiza desde la 0.6.40 publicada. Nada de esto se ha visto todavía en un Obsidian ni en un Hebra reales;
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Sesión. Si la reserva de una sesión llega cuando el plugin ya se está cerrando (al arrancar, recuperar, finalizar al
  abrir o retomar), se rechaza: no se guarda nada ni se arma ningún temporizador con ella, y se intenta devolverla.

## Release beta 0.6.40 - Orden interno: nota de sesión y servicio de inicio partidos

Se actualiza desde la 0.6.39 publicada. No cambia nada visible. Nada de esto se ha visto todavía en un Obsidian ni en
un Hebra reales; [ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Limpieza interna, sin cambios visibles. La nota y el resumen de la sesión (guardar, restaurar, reintentar, abrir)
  salen del núcleo a su propio módulo; el arranque, la parada, la recuperación y la reclamación del servicio de inicio
  manual de sesión salen a su propio módulo. Las comprobaciones que leían el texto del código para la búsqueda de la
  nota de un resumen pasan a ejecutarlo.

## Release beta 0.6.39 - Un temporizador menos al cerrar y más orden interno

Se actualiza desde la 0.6.38 publicada. Nada de esto se ha visto todavía en un Obsidian ni en un Hebra reales;
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Sesión. Si una recuperación o un arranque de sesión terminaba justo después de cerrar el plugin, el latido de la
  sesión volvía a quedar armado en un servicio ya cerrado. Ya no se arma.
- Limpieza interna, sin cambios visibles. Las propuestas de sesión y la detección asistida pasan al módulo de la sesión
  en vivo, y los comandos de sesión (cinta, menú y paleta) a su propio módulo; el servicio de inicio manual de sesión se
  parte en piezas (vigilancia y reintentos, latido, modelo, errores y evidencia).

## Release beta 0.6.38 - Restaurar una sesión larga lee su diario de una vez

Se actualiza desde la 0.6.37 publicada. Nada de esto se ha visto todavía en un Obsidian ni en un Hebra reales;
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Sesión. Al reabrir con una sesión en vivo guardada, el diario se lee con una sola petición a IndexedDB en vez de
  entrada a entrada. Medido en Chromium con una sesión de 3 h: unos 147 ms menos por arranque en sesiones antiguas
  (formato 1) y unos 12 ms en las nuevas. Una entrada inválida sigue haciendo rechazar la lectura.
- Limpieza interna, sin cambios visibles. El ciclo de la sesión en vivo (empezar, parar, finalizar, recuperar,
  descartar, limpiar, abandonar) sale del núcleo a su propio módulo, y las comprobaciones que solo leían el texto del
  código pasan a comprobar el comportamiento ejecutándolo.

## Release beta 0.6.37 - Orden interno del núcleo y dos arreglos de la copia de preferencias

Se actualiza desde la 0.6.36 publicada. No cambia nada visible salvo un caso raro al cerrar el plugin. Nada de esto se
ha visto todavía en un Obsidian ni en un Hebra reales; [ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Inventario. Si se cierra el plugin justo mientras se guarda la copia de las preferencias, esa copia ya no se pierde:
  se escribe una última vez al descargar, sin hacer esperar al cierre.
- Limpieza interna, sin cambios visibles. 35 métodos de sesión del núcleo pasan a su propio módulo (`SessionRuntime`);
  280 símbolos de sesiones y economía dejan de exportarse porque solo se usan en su fichero; un test más vigila que el
  módulo de reglas del asesor no use `setImmediate`.

## Release beta 0.6.36 - Hebra arranca antes, copia de las preferencias de inventario y ajustes propios de cada equipo

Se actualiza desde la 0.6.35 publicada. Nada de esto se ha visto todavía en un Obsidian ni en un Hebra reales;
[ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- AVISO. Los ajustes pasan al esquema 16. Un equipo con la 0.6.29 a la 0.6.35 que reciba por sync un `data.json` de
  esquema 16 deja sus ajustes en solo lectura, con aviso, hasta que se actualice. Un build anterior a la 0.6.29 borraría
  la copia de las preferencias. Conviene actualizar todos los equipos de la misma biblioteca.
- Hebra. Con el almacén de datos mudo, el plugin queda listo a los 10 s en vez de a los 20 (a los 30 s en vez de a los
  40 si ninguna base contesta). El índice de rutas se guarda en segundo plano: ni el arranque ni crear una nota esperan.
- Hebra. Los ajustes de la alerta en el juego (activada, puerto y nombre de la entrada del llavero), el registro de
  diagnóstico (activado y nivel) y la última pasada del inventario se guardan por equipo. Cada equipo adopta una vez los
  valores compartidos que hubiera; un equipo sin valor propio arranca con el registro apagado. Obsidian no cambia.
- Inventario. Los objetivos y las excepciones de «conservar» tienen copia en los ajustes del host. Si la base del
  vault está vacía al arrancar y la copia es válida, se restauran una vez. Una copia corrupta o de una versión futura
  no se restaura, y la futura no se pisa. La copia lleva el `accountId` de GW2.
- Inventario. Un personaje con una bolsa sin tamaño válido da «espacio desconocido» en vez de un falso «poco espacio».
- Carpeta vigilada. Vigilar «Tyrian» ya no avisa de cambios en «Tyrian Old», ni en Obsidian ni en Hebra.
- Diagnóstico. Si a una base de datos le falta un almacén o un índice, el arranque falla con el código `schema_incomplete`
  en «Último fallo» de Ajustes. El registro guarda el uso del almacenamiento y un tramo de cuota, nunca la cuota exacta.
  Con el registro activado, los veredictos del candado de vida se ven con el nivel por defecto «Avisos».
- QA y limpieza interna. Herramienta nueva `npm run hebra:verify-install`, guion `docs/QA-HEBRA.md` y matriz de QA
  actualizada; `verify-beta-runtime` y `smoke:live` más estrictos. Menos avisos de lint, seis modales fuera de la vista
  principal y comprobaciones de comportamiento nuevas. Sin cambios visibles.

## Release beta 0.6.35 - Logros que leen el progreso, iconos en las recompensas y carpeta de salida que se crea sola

Se actualiza desde la 0.6.34 publicada. Corrige lo que se vio usando la 0.6.34. Nada de esto se ha visto todavía en un
Obsidian ni en un Hebra reales; [ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Logros. Un rechazo de la API al leer el progreso ya no se presenta como «falta el permiso progression»: el plugin lo
  reintenta una vez y, si sigue, pregunta a la API qué permisos tiene la clave antes de decirlo. Si el permiso está,
  el aviso es «no se pudo leer» con «Reintentar». El diagnóstico guarda el motivo del rechazo como un código cerrado
  (clave inválida, falta un permiso, hace falta autenticación u otro), nunca el texto de la API ni la clave.
- Logros. Los elementos que no se han leído se cuentan aparte («Hechos: 1 de 24 · 23 sin leer») y una línea explica
  el círculo punteado y qué hacer. Al cambiar de clave desaparece el aviso del fallo anterior, y sin clave la barra
  pide una en vez de mandar a un botón deshabilitado.
- Logros. Todas las recompensas llevan icono: el del objeto, la moneda oficial, o una marca propia para título, puntos
  de logro y maestría, que la API no ilustra.
- Assets gestionados. En Hebra, si la carpeta de salida no existe, «Aplicar», «Reparar» y «Reemplazar» la crean con
  sus intermedias y siguen. Las aplicaciones automáticas, la vista previa, «Mover» y «Quitar» no crean nada; estos dos
  dicen que pulses «Aplicar» para crearla. El selector de carpeta de Ajustes avisa de que se creará y deja de avisar
  en cuanto existe.

## Release beta 0.6.34 - Terminar sesión sin bloqueos, «Aplicar» de los assets en Hebra y Logros con todos sus elementos

Se actualiza desde la 0.6.33 publicada. Corrige los fallos que se vieron usando la 0.6.33. Nada de esto se ha visto
todavía en un Obsidian ni en un Hebra reales; [ESTADO](ESTADO.md) separa lo medido de lo pendiente.

- Sesión en vivo. Con el reloj del equipo atrasado, «Terminar sesión» ya no falla ni deja la reserva bloqueada: la
  sesión se cierra, se escribe la nota de resumen y el addon de Nexus puede volver a conectarse. Si al recargar queda
  una reserva de otra instancia ya cerrada, se libera sola en 15 s (o en 5 min como mucho si el host no da candados),
  y el aviso dice que es el reloj, no «otra ventana». Una instancia abierta nunca pierde su reserva.
- Sesión en vivo. Nuevo «Descartar sesión» para una sesión que no puede terminar: solo borra si esta instancia tiene la
  reserva, nunca un registro que no pudo leer ni la sesión manual, y dice por qué cuando no puede.
- Ajustes. El token del addon de Nexus ya no se pega a mano: un botón «Crear token» lo genera, «Copiar token» lo copia
  y «Crear token nuevo» pide una segunda pulsación.
- Assets. En Hebra, «Aplicar» instala en la carpeta de salida nueva tras cambiarla (antes respondía conflicto para
  siempre), y mover los assets sigue funcionando cuando la carpeta nueva contiene a la vieja. La fila de Assets dice el
  motivo cuando no escribe nada: modo consulta, plugin arrancando, ficheros aún sin sincronizar, Bases tuyas, carpeta
  inexistente o escritura bloqueada; el diagnóstico guarda el código real.
- Logros. Las metas muestran los elementos que cuentan según la wiki (108 metas revisadas una a una contra la API y la
  wiki, entre ellas «Temporadas de los dragones» con sus 24). Los logros con el mismo nombre salen todos, con su número.
  Ninguna meta queda sin explicación bajo la barra: lista, «la barra cuenta más», piezas, elementos ocultos,
  periódicos o «la API no los lista». Las casillas ✓ se pintan con CSS y «Actualizar progreso» ya no se queda en curso.
- Venta. Mientras carga hay una animación, el texto de carga sale una vez, un fallo o un plazo de 60 s acaban con aviso
  y «Reintentar», y «Actualizar» queda en la cabecera, por encima de la barra de estado.

## Release beta 0.6.33 - el icono de Logros se ve en Hebra

Se actualiza desde la 0.6.32 publicada. La sección Logros usa el icono `circle-check`, que Hebra sí pinta; con `trophy`
la fila salía con un hueco en la pantalla principal de Hebra. Publicada sin el gate local completo, a petición de David;
la CI de GitHub sí la comprueba.

## Release beta 0.6.32 - Logros con sus elementos, nombres e iconos, e iconos en el resumen de sesión

Se actualiza desde la 0.6.31 publicada. Lo que más se nota: cada logro seguido muestra dentro sus elementos con casilla y
enlace a la wiki, como la nota de Leyspring Hollows, y las recompensas y objetivos salen por su nombre y con su icono en
vez de por su número. [ESTADO](ESTADO.md) separa lo medido de lo que nadie ha visto en un cliente real.

- Logros. Dentro de cada logro seguido aparece la lista de sus elementos: hecho, pendiente o sin leer, con el nombre
  enlazado a la wiki y el progreso de los que van a medias; primero los pendientes. En una maestría de mapa sin
  subobjetivos propios, como la de Leyspring Hollows, los elementos son los logros de su categoría en la API, sin los
  diarios ni los semanales; su recuento va aparte del de la maestría, porque la API no dice cuáles cuentan para ella.
- Logros. Las recompensas y los objetivos salen por su nombre en el idioma del plugin, y los objetos, minimascotas y
  aspectos llevan su icono. Los nombres se guardan en el equipo y se renuevan cada 7 días, sin usar la clave de API.
- Resumen de sesión. En Obsidian, y en Hebra con la API de plugins 1.4, la tabla de objetos de más valor lleva el icono
  de cada objeto delante de su nombre, sacado de la caché del catálogo. Solo los resúmenes nuevos llevan iconos; las
  notas ya escritas no cambian.
- Hebra. El fichero del plugin para Hebra pesa un 25 % menos (de 2,8 MB a 2,1 MB).
- Diagnóstico. Una acción cancelada ya no cuenta como aviso, y abrir los almacenes locales tiene un plazo: si el
  navegador no responde, el plugin lo dice en vez de quedarse esperando.
- Interno. La parte de Venta sale del núcleo a su propio módulo, y más tests de la red de seguridad comprueban
  comportamiento en vez de texto del código.

## Release beta 0.6.31 - Halloween sin esperas al comprobar la conexión, sesión en vivo que aguanta un reloj atrasado y datos locales protegidos

Se actualiza desde la 0.6.30 publicada. Lo que más se nota: «Comprobar conexión» ya no espera a las notas de sesión de
Halloween, la sesión en vivo no se queda en error si el reloj del sistema retrocede y el plugin pide al navegador que no
borre sus datos locales. [ESTADO](ESTADO.md) separa lo medido de lo que nadie ha visto en un cliente real.

- Halloween. «Comprobar conexión» ya no espera a leer las notas de sesión de Halloween. El primer botín sí espera a esa
  lectura, para no contarse dos veces. Si la conexión cae mientras se leen, el panel sigue diciendo «sin conexión».
- Sesión en vivo. Si el reloj del sistema retrocede, la sesión ya no se queda en error: el plugin usa un reloj que no
  retrocede para su propia reserva.
- Almacenamiento. Al arrancar, el plugin pide al navegador que no borre sus datos locales cuando falte disco, y el
  diagnóstico dice si lo concedió.
- Interno. Parte del núcleo se divide en módulos más pequeños: funciones de venta y de resultados, y el modelo de vista
  del asesor de inventario. El compilador exige marcar los métodos sobrescritos.

## Release beta 0.6.30 - sección Logros en Obsidian y en Hebra, historial que solo lee las notas de Tyrian y almacenes locales que se recuperan solos

Se actualiza desde la 0.6.29 publicada. Lo que más se nota: llega la cuarta sección, Logros, con buscador y seguimiento de
hasta 100 logros; abrir el historial en Obsidian ya no recorre todo el vault y los almacenes locales se recuperan solos si
el motor cierra la conexión. [ESTADO](ESTADO.md) separa lo medido de lo que nadie ha visto en un cliente real.

- Logros (nuevo). Cuarta sección «Logros» en Obsidian y en Hebra, debajo de las tres actuales. Tiene un buscador por texto
  y por categoría, permite seguir y dejar de seguir logros (hasta 100) y lista los que sigues con su progreso. En Hebra, la
  sección muestra un contador con cuántos sigues.
- Logros y tu clave de API. Abrir la sección, buscar o seguir un logro no consulta la API con tu clave; solo el botón
  «Actualizar» lee tu progreso. Si cambias la clave, el progreso guardado se borra.
- Ajustes. Pasan a la versión 15. Al actualizar desde una versión anterior se conservan la cadencia y el diagnóstico.
- Historial. Abrir el historial o el comparador en Obsidian solo lee las notas de sesión de Tyrian, no todo el vault, y cada
  nota se lee una vez por pasada. El panel deja de quedarse en «arrancando» cuando ya está listo. Si un decodificador falla
  durante la lectura del historial, queda registrado.
- Almacenamiento local. Ocho almacenes secundarios se recuperan solos si el motor de IndexedDB cierra la conexión. La
  calidad de detección queda separada por vault, con un tope de 2000 eventos, y una fila ilegible ya no la desactiva. Un
  aviso de precio de Halloween ya no se pierde si el guardado tarda. El diagnóstico distingue «tiempo agotado», y desactivar
  el plugin justo después de arrancar ya no deja fallos de almacenamiento falsos en él.
- Herramientas para desarrolladores. `dev:install` y `smoke:live` ya no apuntan por defecto a la bóveda canónica: piden
  carpeta. El artifact de CI trae el verificador de runtime. El gate de cierre pasa el lint sin caché y se amplía la
  capacidad del lint para ficheros fuera del proyecto.
- Tests. Arranque de punta a punta en Obsidian y en Hebra. Los tests de red ya no dependen de plazos de milisegundos.
- Interno. Queda documentado el plan medido para dividir el núcleo.

## Release beta 0.6.29 - fecha de cada sesión que abre su nota, ajustes de una versión más nueva que no se pisan y una cola de confirmaciones por vault

Se actualiza desde la 0.6.28 publicada. Lo que más se nota: en el historial de sesiones la fecha de cada sesión abre su
nota de resumen, un Tyrian más antiguo ya no pisa los ajustes que guardó uno más nuevo y cada vault tiene su propia cola
de confirmaciones. [ESTADO](ESTADO.md) separa lo medido de lo que nadie ha visto en un cliente real.

- Historial de sesiones. La fecha de cada sesión abre su nota de resumen. Si la nota ya no existe donde se guardó, lo avisa
  («Esa nota de sesión ya no está donde se guardó. Actualiza el historial») en vez de abrir una nota vacía.
- Ajustes de una versión más nueva (DU-04). Si un Tyrian más antiguo encuentra ajustes guardados por una versión más
  nueva, arranca usándolos sin escribirlos y lo avisa. Al guardar desde Ajustes explica por qué no se guarda; para
  editarlos hay que actualizar el plugin.
- Confirmaciones por vault (DU-03). Cada vault tiene su propia cola de confirmaciones, así que un vault ya no anula las
  propuestas de otro. La primera vez, cada vault copia las propuestas pendientes de la cola común antigua.
- Interno. Se retiran exports sin uso y los que solo usan los tests quedan marcados (DE-09). Las fixtures de economía se
  mueven a `src/test/fixtures/economy` (DE-14). ARCHITECTURE se corrige con la matriz de imports entre carpetas generada
  desde el código (DE-15). Los tests de arranque con motor silencioso tienen un plazo de 15 s por encima de sus esperas
  (GR-09). ESTADO deja de arrastrar líneas previas a la publicación de la 0.6.24 (RT-11).
- Fuera de esta versión. La sección Logros va en la 0.6.30.

## Release beta 0.6.28 - aviso cuando el vault cambia de ruta, cursor de la gráfica de sesión que no salta, aviso de puerto del juego ocupado y poda del historial de precios que no se atasca

Se actualiza desde la 0.6.27 publicada. Lo que más se nota: Tyrian Companion avisa si el vault se ha renombrado o movido
y pregunta si es el mismo antes de adoptar sus datos, la línea de la gráfica de sesión deja de saltar al mover el ratón y
la app dice cuándo otra app tiene el puerto del juego. [ESTADO](ESTADO.md) separa lo medido de lo que nadie ha visto en un
cliente real.

- Vault renombrado o movido (DU-02). Si la ruta del vault cambia, Tyrian Companion arranca en modo consulta, avisa de que
  no ve los datos locales de la ruta anterior y, en Ajustes, pregunta si es el mismo vault antes de adoptar sus datos:
  puedes adoptar las preferencias de inventario y el modo de esa instalación, o empezar de cero. La sesión, el historial
  de precios y Halloween no se adoptan; siguen guardados bajo la ruta anterior, sin borrar. Mientras se aplica la
  respuesta se ve «Aplicando…» y los botones quedan desactivados. También reconoce un vault movido fuera de Obsidian.
- Gráfica de sesión (N8). El cursor ya no salta al mover el ratón: la línea sigue al puntero con la lectura anterior a él
  y la burbuja conserva su lado y su altura. Funciona también cuando la gráfica está en una ventana emergente.
- Puerto del juego (HP-05). Si otra app tiene ya el puerto del puente del juego (por ejemplo Hebra con Obsidian en el mismo
  equipo), sale un aviso al arrancar y una nota bajo la fila del aviso en el juego en Ajustes. Usa solo una como
  recolector y deja la otra en Consulta; lo explica [BETA](BETA.md).
- Historial de precios (DU-07). La poda ya no se detiene ante una fila ilegible: la retira como el resto y lo deja en los
  diagnósticos, en vez de bloquear todas las podas siguientes.
- Interno. THREAT-MODEL lista las nueve bases de datos que le faltaban, con qué guarda cada una y cómo comprobar que la
  lista está completa (DU-10). ARCHITECTURE escribe la dirección permitida entre capas de `src/` y un test la congela
  (DE-02). Se retira el panel de alertas de sesión en vivo, que no se montaba en ninguna parte, con su texto y un script de
  benchmark que nadie referenciaba (DE-05, GR-12).

## Release beta 0.6.27 - logros de Leyspring Hollows en una nota, notas de sesión en vivo más legibles, gráfica de sesión con línea y burbuja, Hebra en castellano e inglés y sesiones que se restauran más rápido

Se actualiza desde la 0.6.26 publicada. Lo que más se nota: un comando nuevo que escribe tus logros de Leyspring
Hollows en una nota, las notas de las sesiones en vivo con tramos de mapa y horas locales, y la gráfica de sesión que
enseña el valor al pasar el ratón. [ESTADO](ESTADO.md) separa lo medido de lo que nadie ha visto en un cliente real.

- Logros de Leyspring Hollows. El comando «Actualizar logros de Leyspring» escribe `Achievements/Leyspring Hollows.md`
  bajo la carpeta de salida, con los 46 logros, los pendientes y los hechos, el enlace a la wiki de cada uno y la
  maestría. Necesita que la clave de API tenga el permiso `progression`. Funciona también en modo Consulta: es una
  excepción explícita, igual que las acciones manuales de inventario y cartera de la 0.3.1, porque solo escribe esa nota
  y no cambia nada en tu cuenta. No toca tus notas propias; las casillas las reescribe la API en cada actualización, así
  que no marques ahí lo que quieras conservar.
- Notas de sesión en vivo. El resumen y la nota completa muestran ahora los tramos de mapa de la sesión. La nota
  completa usa horas locales, pone el id junto a cada nombre, coloca «Mis notas» antes de los datos y enlaza con su
  resumen. Las cifras y los datos no cambian.
- Gráfica de sesión. Al pasar el ratón sale una línea y una burbuja con el valor en ese punto; también funciona con el
  táctil y con el teclado.
- Hebra en castellano e inglés. Los avisos, el panel de notas no adoptadas, el selector de carpeta y el diálogo de
  secretos salen en el idioma que elijas, y los títulos de las vistas cambian con él.
- Rendimiento. La gráfica de sesión valora cada objeto una sola vez por reconstrucción, y restaurar una sesión en vivo
  reconstruye la gráfica una sola vez en vez de varias, sin copiar entradas del diario que no tienen nada que liquidar.
- Durabilidad. Una base de sesión que una versión anterior dejó en la versión 1 recibe ahora el almacén del diario en
  vivo, y una base dañada a la que le falta se repara.
- Interno. `hebra-plugin-api` pasa a la 1.4.0 y los dobles de pruebas de Hebra deshacen los registros del plugin al
  descargarlo, como hace Hebra. En CI y publicación: el test del bundle de Hebra corre tras construirlo, los
  guardarraíles corren antes de publicar, el contrato de release exige que no sea prerelease y que `hebra.json` sea
  coherente, CI y release usan el Node de `.nvmrc`, el spike de H8 solo corre si cambia `spikes/` y hay un paso de CI con
  motor lento. Las reglas de lint de Obsidian sobre temporizadores y DOM quedan apagadas en los tests.

## Release beta 0.6.26 - las sesiones en vivo nuevas guardan notas mucho más pequeñas (formato 2, sin vuelta atrás a la 0.6.24), el hallazgo mágico por logros cuenta las repeticiones, las notas de inventario respetan tus comentarios y el catálogo guarda cada lote de una vez

[Canal 0.6.26 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.26) el 10 oct 2026; **instalación/runtime
pendiente**. Tag `0.6.26` sobre `af030b0` (commit de atestación). El workflow de release (run 38031373642) terminó en
`success`, y `release:brat-verify` contra la salida real de `gh release view 0.6.26` dio «BRAT release contract: PASS
(version=0.6.26; assets=8)». La CI de GitHub sobre `af030b0` (run 38030787443) terminó en `success`, con
`bench:h6-live-session` incluido (p95 al final de la sesión 70,7 ms en el CI, máximo 100). La CI de `670ead5` salió roja
por ese benchmark y por eso no se etiquetó. Assets (bytes): `hebra-main.mjs` 2698729, `hebra-styles.css` 122387,
`hebra.json` 29593, `main.js` 1977888, `manifest.json` 237, `styles.css` 96405, `tyrian-companion-0.6.26.zip` 2074840 y
su `.sha256` 94.

La 0.6.25 nunca se publicó ni se etiquetó: esta versión contiene todo lo suyo,
y se actualiza desde la 0.6.24 publicada. Lo que más se nota es que las sesiones en vivo que empiecen con esta versión
se guardan en un formato nuevo (formato 2) y no se puede volver a la 0.6.24 sin perder la posibilidad de empezar
sesiones nuevas (ver «Límites conocidos de lo que venía en la 0.6.25»). Además hay arreglos de datos que salían mal o se
reescribían de más, y una mejora de escritura en el catálogo. [ESTADO](ESTADO.md) separa lo medido de lo que nadie ha
visto en un cliente real.

- Sin verificar, y es lo primero que hay que saber: nada de la 0.6.26 se ha ejecutado en un Hebra ni en un Obsidian
  reales. Todo lo que sigue está medido en tests.
- Sesión en vivo, gráfico: cada cambio de precios revalora el gráfico entero; en formato 2 cada valoración calcula la
  comisión del bazar. `b6e8656` evita valorar dos veces un objeto del que no ha salido nada del inventario (p95 al final
  de una sesión larga de 85 a 66-72 ms en las pruebas; formato 1, 48 ms). El resto queda como tarea (Z34).
- Hallazgo mágico por puntos de logro. Ahora cuenta las repeticiones de los logros repetibles, hasta el tope de puntos
  de cada logro (`point_cap`). Medido con una cuenta real el 10 oct 2026: el plugin sumaba 19 986 puntos (11 %), el
  juego muestra 21 369 (13 %), y ahora suma 21 376 (13 %). Los puntos mensuales (`monthly_ap`) no se suman: en esa cuenta
  valen 0 y no se pudo validar. Sin un tope válido no se cuentan repeticiones.
- Notas de inventario, comentarios. Un comentario YAML que escribas en la cabecera de una nota de inventario cuenta como
  contenido tuyo: se conserva al reescribir la nota y evita que vaya a la papelera cuando la posición desaparece.
  Límites: un `#` suelto sin texto y las líneas en blanco dentro de un bloque de comentarios se pierden; un comentario en
  línea al final de una clave gestionada se conserva, pero pasa a una línea propia, detrás de las claves del usuario.
- Notas de inventario, valor. Una fila con pilas de distinta vinculación se valora solo por las pilas que se pueden
  vender; antes se aplicaba la vinculación de la primera pila a toda la cantidad. `complete` en la profundidad de venta
  pasa a significar «la parte vendible está cubierta».
- Notas de inventario, catálogo. Si el catálogo responde con un dato rechazado para un objeto, su nota existente conserva
  nombre, tipo, rareza e icono y actualiza lo demás (cantidad, estado, precios); antes podía reescribirse con el nombre
  de reserva. Un objeto así que aún no tiene nota se crea con los datos de reserva. Con esto se cierra el límite
  conocido 3 de la 0.6.25.
- Hebra. Un índice de rutas guardado con estructura dañada se descarta y se reconstruye en vez de impedir el arranque.
- Bazar. Una orden repetida dentro de una misma página ya no se cuenta dos veces.
- Cartera. Dos aplicaciones simultáneas con planes distintos ya no reciben el mismo resultado.
- Ajustes, registro de depuración. El tamaño del registro se muestra como «al menos» hasta que se miden los ficheros
  antiguos, y esa línea solo aparece con el registro activado.
- Catálogo. Cada lote resuelto (hasta 200 objetos) se guarda en la caché en una sola transacción en vez de una por objeto
  (200 → 1). Si la escritura falla, el lote entero no se guarda y se vuelve a pedir en la siguiente resolución; la
  respuesta al usuario no cambia. Medido solo con IndexedDB simulado (mediana de 10,2 ms a 5,0 ms para 200 objetos); no
  hay medida en un cliente real.

**Lo que venía en la 0.6.25, que no llegó a publicarse**

Quien actualiza desde la 0.6.24 recibe también todo esto. Nada de ello se ha ejecutado en un Hebra ni en un Obsidian
reales: está medido en tests y en un arnés de medida con almacenamiento y reloj simulados.

- Nota de sesión en vivo en formato 2. Las sesiones que empiezan con esta versión no guardan una entrada por cada
  muestra que no observó nada, y guardan el precio bruto (la mejor orden de compra, sin descontar la comisión del bazar)
  en vez del neto por unidad. La nota de una sesión de 4 609 muestras de las que 75 cambian algo pasa de 766 544 bytes a
  83 224 en las pruebas. Las sesiones ya empezadas, y las notas ya escritas, siguen en formato 1 y se leen y valoran
  exactamente como antes. La exportación lleva la versión de su formato en el nombre del fichero.
- Resumen de sesiones. «Tu media en sesiones parecidas» lee como mucho las 200 sesiones más recientes y lo dice, pero
  solo cuando de verdad quedaron más de 200 sin leer. El resumen guarda dos claves nuevas (el objeto más valioso y los
  mapas de la sesión), y las columnas de su Base se renombran para llamarse igual que las etiquetas de la nota, con la
  unidad de oro (versión de contenido 3 de la Base).
- Ajustes. Guardar los ajustes, y el resultado de una sincronización de inventario, vuelve a leer antes de escribir y
  solo cambia lo suyo: lo que otro dispositivo hubiera sincronizado entre medias ya no se pisa. Solo lo hace con el mismo
  número de esquema.
- Bases. Una Base en una ruta del plugin que no es reconocible como suya (editada a mano o de una versión sin publicar)
  tiene ahora un botón «Reemplazar» en ajustes, con confirmación, que nombra las Bases que va a sobrescribir y solo
  reemplaza esas. Está siempre disponible; si no encuentra nada lo dice, y si el listado falla lo registra y lo muestra.
- Cartera. La sincronización ya no reescribe las más de 100 notas de divisa cuando ningún saldo cambió: se quita
  `tc_captured_at` de las notas y la columna «Actualizado» de la Base lee la fecha de modificación del fichero. Las notas
  escritas por una versión anterior se reescriben una sola vez, sin ese campo. Una nota editada a mano sigue sin
  tocarse.
- Inventario y bazar. Si una parte del catálogo no se pudo cargar, el inventario no reescribe notas con lo que falte. Si
  una página de órdenes del bazar falla, las ya leídas quedan como cobertura parcial en vez de perderse. El historial de
  precios se lee solo para los objetos con precio y unas pocas lecturas a la vez, con un tope.
- Arranque más ligero. Al arrancar se lee solo el fichero más reciente del registro de depuración (los demás, cuando
  hacen falta); el índice de rutas de Hebra no se reescribe si no cambió; y las tablas fijas de la economía ya no se
  calculan al importar el módulo. Si el host de Hebra no llega a crearse, se cierran las conexiones del índice de rutas
  y de los ficheros locales.
- Línea de tiempos de arranque. Cada arranque escribe en el registro de depuración una sola línea (`plugin_load`,
  `boot_timings`) con las marcas de cada fase. Los valores son milisegundos acumulados desde el origen de la traza, no
  duraciones por fase, y ninguna marca mide el primer pintado visible: la última, `renderRequested`, dice que la
  inicialización terminó y que se pidió el repintado.
- README. Aviso («Disclaimer»): el proyecto es no oficial, el plugin no lee la memoria del juego pero el addon de Nexus
  sí (solo lee), y se usa sin garantía.

**Límites conocidos de lo que venía en la 0.6.25**

1. Después de una sesión en formato 2 no se puede volver a la 0.6.24 ni a una anterior: esa versión deja de poder
   empezar sesiones en vivo (basta con que la última sesión sea de formato 2, aunque esté cerrada y guardada) hasta que
   se instale de nuevo una versión que entienda el formato. Es un límite aceptado, porque son versiones ya publicadas; el
   detalle está en [SPEC-live-loot](SPEC-live-loot.md) §6.0, límite 1.
2. El tamaño del registro de depuración que se muestra en ajustes sale como «al menos» hasta que se miden los ficheros
   antiguos (la primera rotación o la primera exportación); hasta entonces puede quedar por debajo del real.
3. El límite de la 0.6.25 sobre una nota de inventario con el nombre de reserva cuando el catálogo responde con un dato
   rechazado (`invalid` o `malformed`) queda cerrado en esta versión (ver «Notas de inventario, catálogo»).

## Release beta 0.6.25 - las sesiones en vivo nuevas guardan notas mucho más pequeñas y con el precio bruto, el resumen de sesiones y la Base cambian de forma, y varios sitios dejan de reescribir o pisar datos sin motivo

Nunca publicada ni etiquetada; su contenido salió en la 0.6.26. Se conserva como historial. Parte de la 0.6.24
publicada y reúne nueve lotes. Lo que más se nota: las
sesiones en vivo que empiecen con esta versión se guardan en un formato nuevo (formato 2) y no se puede volver atrás sin
perder la posibilidad de empezar sesiones nuevas (ver «Límites conocidos»). El resto son arreglos de datos que se
reescribían de más o se pisaban, y un arranque más ligero. [ESTADO](ESTADO.md) separa lo medido de lo que nadie ha visto
en un cliente real.

- Sin verificar, y es lo primero que hay que saber: nada de la 0.6.25 se ha ejecutado en un Hebra ni en un Obsidian
  reales. Lo que sigue está medido en tests y en un arnés de medida con almacenamiento y reloj simulados.
- Nota de sesión en vivo en formato 2. Las sesiones que empiezan con esta versión no guardan una entrada por cada
  muestra que no observó nada, y guardan el precio bruto (la mejor orden de compra, sin descontar la comisión del bazar)
  en vez del neto por unidad. La nota de una sesión de 4 609 muestras de las que 75 cambian algo pasa de 766 544 bytes a
  83 224 en las pruebas. Las sesiones ya empezadas, y las notas ya escritas, siguen en formato 1 y se leen y valoran
  exactamente como antes. La exportación lleva la versión de su formato en el nombre del fichero.
- Resumen de sesiones. «Tu media en sesiones parecidas» lee como mucho las 200 sesiones más recientes y lo dice, pero
  solo cuando de verdad quedaron más de 200 sin leer. El resumen guarda dos claves nuevas (el objeto más valioso y los
  mapas de la sesión), y las columnas de su Base se renombran para llamarse igual que las etiquetas de la nota, con la
  unidad de oro (versión de contenido 3 de la Base).
- Ajustes. Guardar los ajustes, y el resultado de una sincronización de inventario, vuelve a leer antes de escribir y
  solo cambia lo suyo: lo que otro dispositivo hubiera sincronizado entre medias ya no se pisa. Solo lo hace con el mismo
  número de esquema.
- Bases. Una Base en una ruta del plugin que no es reconocible como suya (editada a mano o de una versión sin publicar)
  tiene ahora un botón «Reemplazar» en ajustes, con confirmación, que nombra las Bases que va a sobrescribir y solo
  reemplaza esas. El botón está siempre disponible; si no encuentra nada lo dice, y si el listado falla lo registra y lo
  muestra.
- Cartera. La sincronización ya no reescribe las más de 100 notas de divisa cuando ningún saldo cambió: se quita
  `tc_captured_at` de las notas y la columna «Actualizado» de la Base lee la fecha de modificación del fichero. Las notas
  escritas por una versión anterior se reescriben una sola vez, sin ese campo. Una nota editada a mano sigue sin
  tocarse.
- Inventario y bazar. Si una parte del catálogo no se pudo cargar, el inventario no reescribe notas con lo que falte. Si
  una página de órdenes del bazar falla, las ya leídas quedan como cobertura parcial en vez de perderse. El historial de
  precios se lee solo para los objetos con precio y unas pocas lecturas a la vez, con un tope.
- Arranque más ligero. Al arrancar se lee solo el fichero más reciente del registro de depuración (los demás, cuando
  hacen falta); el índice de rutas de Hebra no se reescribe si no cambió; y las tablas fijas de la economía ya no se
  calculan al importar el módulo. Si el host de Hebra no llega a crearse, se cierran las conexiones del índice de rutas
  y de los ficheros locales.
- Línea de tiempos de arranque. Cada arranque escribe en el registro de depuración una sola línea (`plugin_load`,
  `boot_timings`) con las marcas de cada fase. Los valores son milisegundos acumulados desde el origen de la traza, no
  duraciones por fase, y ninguna marca mide el primer pintado visible: la última, `renderRequested`, dice que la
  inicialización terminó y que se pidió el repintado.
- README. Aviso («Disclaimer»): el proyecto es no oficial, el plugin no lee la memoria del juego pero el addon de Nexus
  sí (solo lee), y se usa sin garantía.
- Límites conocidos, en llano:
  1. Después de una sesión en formato 2 no se puede volver a la 0.6.24 ni a una anterior: esa versión deja de poder
     empezar sesiones en vivo (basta con que la última sesión sea de formato 2, aunque esté cerrada y guardada) hasta
     que se instale de nuevo una versión que entienda el formato. Es un límite aceptado, porque son versiones ya
     publicadas; el detalle está en [SPEC-live-loot](SPEC-live-loot.md) §6.0, límite 1.
  2. El tamaño del registro de depuración que se muestra en ajustes sale por debajo del real hasta la primera rotación o
     la primera exportación.
  3. Un catálogo que responde con un dato rechazado (`invalid` o `malformed`) todavía puede dejar una nota de
     inventario con el nombre de reserva.

## Release beta 0.6.24 - el plugin arranca aunque el almacenamiento del navegador no conteste, y una sesión en vivo vuelve al reabrir tras un cierre brusco sin esperar cinco minutos

[Canal 0.6.24 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.24); **instalación/runtime
pendiente**. Tag `0.6.24` sobre `91f27a2` (commit vacío de atestación). Gate local sobre el candidato `32b5a43` (árbol
`f2469083d7bb1b878fc086e4d34bd0337ee253ec`): `check` 8/8 (5882 tests, 346 ficheros), guardrails 25/25 y
`release:preflight` en verde. La CI de GitHub sobre `a734137` (run 37981097811) y sobre `32b5a43` (run 37981443983)
terminó en `success` antes de etiquetar. El workflow de release (run 37982769514) terminó en `success`, y
`release:brat-verify` contra la salida real de la release dio PASS con los ocho assets. La CI de `main` sobre `91f27a2`
(run 37982761464) terminó en `success`. Dos arreglos de robustez: mientras todo va bien no cambia nada de lo que se ve.
Cambia qué pasa cuando el almacenamiento local deja de contestar al arrancar, y qué pasa con la sesión en vivo cuando
la aplicación de notas se cierra de golpe. [ESTADO](ESTADO.md) separa lo medido de lo que nadie ha visto en un cliente
real.

- Sin verificar, y es lo primero que hay que saber: nada de la 0.6.24 se ha ejecutado en un Hebra ni en un Obsidian
  reales. Todo lo que sigue está medido en tests, con un almacenamiento y un reloj simulados. Ningún almacenamiento se
  ha quedado mudo de verdad y ninguna aplicación se ha cerrado de golpe de verdad. Tampoco se ha comprobado en ningún
  host que los candados del navegador (`navigator.locks`), en los que se apoya el segundo arreglo, existan y se suelten
  al morir el proceso. La 0.6.22 sigue sin haberse visto pintada.
- Por qué es la 0.6.24 y no la 0.6.23. La 0.6.23 se etiquetó el 9 oct 2026 y su release no llegó a publicarse: el gate
  de GitHub falló en dos tests del arranque que en local pasaban. Los tests medían con un número fijo de turnos y
  dependían de la velocidad de la máquina; `a734137` los hace esperar a que el motor simulado termine. La etiqueta
  `0.6.23` existe sin release y no se instala por ningún canal. No hay ningún cambio de producto entre la 0.6.23
  etiquetada y la 0.6.24: solo tests y metadatos.
- Arranque con el almacenamiento mudo. Si el almacenamiento local del navegador no contesta al arrancar, el plugin ya
  no se queda sin arrancar: arranca igualmente, con las sesiones en error, y se recupera solo cuando el almacenamiento
  vuelve. En los tests tarda como mucho 20 s: 10 s esperando el modo de este equipo y 10 s esperando la sesión guardada.
  Cada apertura y cada operación de los almacenes que pasan por el camino común se da por fallida a los 10 s, en vez de
  esperar para siempre.
- Límites de ese arranque. Una operación que de verdad tarde más de 10 s se da por fallida aunque la escritura termine
  después. Tras un silencio, el almacén de la sesión rechaza todo durante 2 s, también si ya ha vuelto. Los almacenes
  secundarios (catálogo, historial de precios, Halloween, cola de confirmaciones, calidad de detección, métricas,
  semillas de precio y puntero de recursos) no ponen plazo a sus operaciones una vez abiertos: si una no contesta, esa
  función queda colgada hasta reiniciar. Un equipo en modo «consulta» cuyo modo tarde más de 10 s en leerse arranca como
  «colector» hasta que la lectura contesta. El arranque de Hebra con el almacenamiento mudo no se probó.
- Cierre brusco con una sesión en vivo. Si la aplicación de notas se cierra de golpe (un cuelgue, un cierre forzado, un
  corte de luz) con una sesión en vivo abierta, al reabrirla el plugin recupera la sesión al arrancar, en vez de pasar
  hasta 5 minutos sin medir. Lo hace solo cuando puede comprobar que el plugin anterior ha muerto: su candado del
  navegador está libre y llevaba al menos 15 s sin renovar su reserva de la sesión. Medido en tests: volviendo a los
  75 s, mide desde el primer intento del addon; antes no medía hasta los 305 s. La sesión es la misma, con un hueco de
  reinicio, como tras cualquier reinicio.
- Cuándo sigue como antes. Si el host no tiene candados del navegador, si la comprobación que el plugin se hace a sí
  mismo al arrancar falla, o si el plugin que murió era de una versión anterior, se esperan los 5 minutos de siempre.
  No añade escrituras a disco: con la ventana oculta, 600 de 600 muestras guardadas y las mismas 11 escrituras de la
  reserva en diez minutos, con candados y sin ellos.
- Límites del cierre brusco. Quien reabre a menos de 15 s del cierre recibe un primer rechazo, y como el addon espera
  30 s antes de volver a pedirlo, son hasta unos 30 s sin medir, no 15. La sesión manual renueva su reserva cada 100 s,
  así que los 15 s no la protegen: para ella solo decide el candado. Un cambio de hora de 20 s hacia delante, o una
  suspensión del equipo, puede hacer pasar por callado a un plugin que acababa de renovar. Un host sin temporizadores
  cuyo candado no llega nunca deja colgada la primera reserva. Si la sesión que se encuentra ya estaba terminada, sigue
  abierta una ventana en la que una escritura tardía del plugin anterior puede quedar pisada.
- Dónde puede ser peor que antes, y hay que decirlo así. Todo descansa en que dos aplicaciones abiertas sobre los mismos
  datos se vean los candados. En Hebra sobre macOS no puede haber dos: la que arranca espera a que muera la anterior. En
  Obsidian tampoco debería, por cómo se comporta, sin haberlo comprobado. En Hebra sobre Linux sí: sin bus de sesión, o
  si una Hebra se cuelga al cerrarse, puede arrancar otra, y cada una vería libre el candado de la otra. Con las dos a
  la vista no se molestan (120 de 120 muestras en tests, igual que sin candados). Con una de ellas oculta, que renueva
  una vez por minuto, la otra le quita la sesión: 14 de 600 muestras guardadas, frente a 600 de 600 sin candados (cifras
  de la revisión independiente). En Windows no está verificado que los procesos compartan los candados. En Hebra se
  desactiva con una línea del código del plugin y vuelve el límite de 5 minutos.
- Cómo se comprobará en un cliente: matar la aplicación con una sesión en vivo, reabrirla y leer en el registro de
  diagnóstico local los eventos `life_lock_proven` (o `life_lock_unmarked`, o `life_lock_absent`) y `taken`.
- Revisión: independiente, dos pasadas por cada uno de los dos arreglos («integrar con correcciones» las cuatro veces;
  correcciones aplicadas). Las últimas correcciones de cada uno las ha leído solo el integrador.

## Release beta 0.6.22 - la Sesión a una columna en la pantalla principal de Hebra y el valor estimado en grande, con las monedas de oro, plata y cobre

[Canal 0.6.22 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.22); **instalación/runtime
pendiente**. Tag `0.6.22` sobre `67cbac6` (commit vacío de atestación). Gate local sobre el candidato `6676408`
(árbol `038ceb46a3b11b7185b78ab135cf4284348b9bc6`): `check` 8/8 (5812 tests, 344 ficheros), guardrails 25/25 y
`release:preflight` en verde. El workflow de release (run 37959786333) terminó en `success`, y `release:brat-verify`
contra la salida real de la release dio PASS con los ocho assets. La CI de `main` sobre `67cbac6` (run 37959777928)
terminó en `success`. Cambia el aspecto del panel de Sesión tras ver la 0.6.21 en el Hebra real de David.
[ESTADO](ESTADO.md) separa lo medido de lo que nadie ha visto pintado.

- Sin verificar, y es lo primero que hay que saber: nada de la 0.6.22 se ha visto pintado en ningún host. Los tests
  comprueban la estructura del DOM, el texto, el nombre accesible y el texto de las reglas de CSS; ninguno calcula un
  contenedor ni carga una imagen. Que los iconos carguen en el Hebra o el Obsidian reales, y cómo queda a 280, 593, 852
  y 1300 px, está por ver.
- En la pantalla principal de Hebra la Sesión va a una columna a cualquier ancho: el valor estimado arriba, la gráfica
  debajo a todo el ancho del contenido, y después Objetos, Monedas, Cronología y Sesiones anteriores. Deshace las dos
  columnas de la 0.6.21, que David vio en su Hebra y prefirió en una. Las cifras («Valor estimado» y «Por hora») no
  pasan de 24rem de ancho, para que la fila «Por hora» no separe etiqueta y valor a los dos extremos de la pantalla. Las
  filas de la Cronología siguen a dos columnas desde 600 px. Obsidian conserva sus dos columnas desde 600 px; Inventario
  y Venta no cambian.
- «Valor estimado» pasa a cifra destacada en todos los hosts: la etiqueta pequeña encima y el valor grande debajo, a la
  izquierda, con cifras tabulares (hasta 2rem en la pantalla principal, menos en una columna estrecha, donde las tres
  monedas pasan a otra línea antes que desbordar).
- El valor lleva los iconos oficiales de oro, plata y cobre: `0 [oro] 37 [plata] 1 [cobre]`. Salen del servicio de
  render oficial (`render.guildwars2.com`, el origen de los demás iconos) y no se empaqueta ninguna imagen. Sin red o con
  la imagen rota queda el texto de siempre, `0g 37s 1c`. Un lector de pantalla lo lee entero («0 de oro, 37 de plata, 1
  de cobre»; en inglés «0 gold, 37 silver, 1 copper») y los iconos son decorativos.
- No cambia: la etiqueta de la gráfica, la cronología, las notas Markdown, Inventario y Venta siguen con letras.

## Release beta 0.6.21 - en Hebra, Tyrian Companion pasa a la pantalla principal, con Sesión, Inventario y Venta como secciones

[Canal 0.6.21 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.21); **instalación/runtime
pendiente**. Tag `0.6.21` sobre `b92ea06` (commit vacío de atestación), árbol
`4c07ea33bc0d3a4061b962ad112bceb16d46d934`. Gate local sobre el candidato `1bedc91` (mismo árbol): `check` 8/8
(5794 tests, 342 ficheros), guardrails 25/25 y `release:preflight` en verde. El workflow de release (run
37949980129) terminó en `success`, y `release:brat-verify` contra la salida real de la release dio PASS con los ocho
assets. La CI de `main` sobre `b92ea06` (run 37949973239) terminó en `success`.
Añade en Hebra una forma nueva de ver el plugin y la opción para elegirla; en Obsidian y en un Hebra anterior no
cambia nada. [ESTADO](ESTADO.md) separa lo medido de lo que nadie ha visto en un cliente real.

- Sin verificar, y es lo primero que hay que saber: nada de la 0.6.21 se ha ejecutado en un Hebra real ni se ha visto
  en pantalla. Los tests corren contra el host falso de `hebra-plugin-api` 1.3.0 con una capa propia alrededor
  (`src/test/hebra-real-host.ts`) para lo que el host real hace y ese falso no. La sesión de Hebra declara sin probar a
  mano la vista principal, el motor WebKit y la vista de solo editor. El CSS nuevo (Sesión a dos columnas, la fila del
  botón de Ajustes) no se ha visto en ningún navegador.
- En un Hebra con la API de plugins 1.3.0 (app 0.2.0-15 o posterior, según la sesión de Hebra), el plugin se ve por
  defecto en la pantalla principal: una vista «Tyrian Companion» con «Sesión», «Inventario» y «Venta» en la lista de
  secciones de Hebra, y el contenido de la sección elegida al lado. Se llega desde el botón de Tyrian Companion de la
  barra de Hebra, cuyo menú lleva «Abrir acompañante» (entra en Sesión), y desde los comandos de paleta. Mientras esa
  vista ocupa la pantalla, Hebra muestra el botón como pulsado.
- Opción nueva en los Ajustes del plugin, «Dónde se muestra»: «Pantalla principal» o «Barra lateral». Es de cada
  dispositivo (y, en Hebra, de cada biblioteca), no se sincroniza y por defecto es la pantalla principal. Cambiarla se
  aplica en el acto, sin recargar el plugin: lo que estuviera abierto se cierra y no se abre nada. Con «Barra lateral»
  quedan las tres vistas de antes: Sesión en la columna derecha, Inventario y Venta en diálogo. Decisión del dueño del
  9 oct 2026: «quiero que en las opciones del plugin haya una opción para verlo en la sidebar o en la pantalla
  principal. por defecto se verá en la principal.»
- En un Hebra anterior y en Obsidian nada cambia y la opción no aparece. El plugin pregunta a Hebra si tiene la vista
  principal (`api.has('ui.view.main')`) y, si no la tiene, o si esa pregunta falla, se queda con sus tres vistas.
  `hebra.json` sigue pidiendo `apiVersion ^1.0.0` y no declara la función nueva.
- En la pantalla principal no salen las tres pestañas propias del plugin (las sustituye la lista de Hebra); el botón
  de Ajustes se conserva, solo, al final de su fila. El panel de Sesión pasa a dos columnas desde 560 px de columna (en
  el resto sigue siendo desde 600). Una sección que Hebra deja montada pero oculta no trabaja: Sesión para su tic de un
  segundo, Venta suelta su temporizador de caducidad e Inventario no pide repintados de progreso; lo que cambie
  mientras tanto se pinta una sola vez al volver a verla. La sesión en vivo no depende de que su sección esté abierta:
  la lleva el plugin, no la vista (leído en el código; ningún test graba una sesión con la sección oculta).
- Los comandos de paleta «Abrir acompañante», «Abrir asesor de inventario» y «Abrir venta de Halloween» abren su
  sección de la pantalla principal (o su vista propia, con «Barra lateral»). Son la vía en la vista de solo editor de
  Hebra, donde la lista de secciones no se ve.
- Dependencia de tipos: `hebra-plugin-api` pasa de 1.0.0 a 1.3.0. Al bundle de Hebra solo entran tipos (`npm packages:
  yaml` en `build:host-esm`).
- Límites: Inventario y Venta se diseñaron para un diálogo de 960 px; en la columna de Hebra (de 593 a 852 px en un
  escritorio normal, según Hebra) usan sus disposiciones para contenedor estrecho por debajo de 760 px. El contenido
  no pasa de 84rem de ancho, así que en una ventana muy ancha queda a la izquierda. Al elegir «Pantalla principal»
  desde los Ajustes de Hebra, al cerrarlos se vuelve a las notas, no al plugin (la fila dice con qué entrada del menú
  se abre). El botón de la barra de Hebra no abre la vista directamente: abre su menú. El host falso de Hebra no
  rechaza un id de vista repetido y el real sí; el plugin usa ids distintos para la vista principal y para las tres
  propias. Los comandos de paleta conservan sus nombres de antes, que no son «Sesión», «Inventario» y «Venta». El
  plugin se compila y se prueba contra los tipos de la API 1.3.0 pero sigue declarando `apiVersion ^1.0.0`: hoy no usa
  en producción ningún campo posterior a la 1.0 fuera de la guarda de la vista principal (lo comprobó el revisor
  buscando en el código), y nada lo impide mecánicamente en el futuro.

## Release beta 0.6.20 - el mapa en curso ya no se pierde al reiniciarse el host, y el resumen de sesión reparte por mapa el tiempo observado y el valor

[Canal 0.6.20 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.20); **instalación/runtime
pendiente**. Tag `0.6.20` sobre `2be1736` (commit vacío de atestación), árbol
`d63294db9d543c945bd38c9896dabdafda798f82`. Gate local sobre el candidato `2974358` (mismo árbol): `check` 8/8
(5681 tests, 339 ficheros), guardrails 25/25 y `release:preflight` en verde. El workflow de release (run
37942397254) terminó en `success`, y `release:brat-verify` contra la salida real de la release dio PASS con los ocho
assets. La CI de `main` sobre `2be1736` (run 37942387681) terminó en `success`.
Corrige un fallo del registro de mapas de la sesión en vivo y cambia la sección «Mapas» de
la nota resumen y el bloque de resumen de la nota completa. [ESTADO](ESTADO.md) separa lo medido de lo que nadie ha
visto en un cliente real.

- Fallo corregido: al reiniciarse el host (Hebra u Obsidian) a mitad de una sesión en vivo, el plugin descartaba el
  mapa en curso en vez de cerrarlo. El tiempo jugado en ese mapa antes del reinicio no quedaba en el registro de mapas
  de la sesión, y lo recogido en él quedaba sin mapa. Ahora cierra ese tramo en la última muestra recibida; el tiempo
  que el host estuvo caído no cuenta en ningún mapa. Las sesiones ya guardadas no se reparan: sus tramos no se
  guardaron y no se inventan.
- Nota resumen: la sección «Mapas» pasa de lista a tabla, con «Mapa», «Tiempo observado», «Valor neto de objetos» y
  «Por hora observada». Una fila por mapa (un mapa al que se entra dos veces es una fila), en el orden de la primera
  entrada, y una última fila «Sin mapa identificado» cuando hubo un tramo observado fuera de todo mapa. Debajo, cuando
  tiene más de un paso, el recorrido con la hora local de cada entrada, incluidas las vueltas a un mapa ya visitado. El
  tiempo por mapa es ahora tiempo OBSERVADO; antes era la longitud entera de sus intervalos, con los ratos sin observar
  que cayeran dentro. Los valores de la tabla suman el «Valor neto de objetos observados» del balance. «Por hora
  observada» de un mapa exige 15 minutos observados en ese mapa; por debajo sale «—». Con un solo mapa y nada fuera de
  él no hay tabla sino una línea, y si la nota no escribe valor neto la tabla lleva solo el mapa y el tiempo.
  Desaparecen «Tiempo con mapa identificado» y «La lista puede estar incompleta.».
- Nota completa: el bloque «Resumen» lista cada tramo en un mapa identificado con su hora de entrada y de salida, en
  UTC y con el id del mapa, como el resto de esa nota («- Mapa 1633: 2026-10-09T06:42:07.869Z →
  2026-10-09T06:54:38.837Z»).
- No cambia: las claves `tyrian_summary_*`, `tyrian_summary_version` (3), los nombres de fichero ni la forma del bloque
  de datos de la nota completa. Única excepción en los valores: un mapa cuyo nombre llega vacío se escribe «Mapa <id>»
  en vez de `""`, también en `tyrian_summary_map` y en el título. El título y `tyrian_summary_main_map` se calculan
  como antes, no desde la tabla. Una nota completa ya escrita se reescribe sin conflicto y conserva «Mis notas»; los
  resúmenes ya escritos no se reescriben. Un cambio de mapa no parte la sesión: una sesión es una nota completa y un
  resumen (decisión del dueño del 9 oct 2026).
- Límites: lo que llega durante la carga de un mapa, o lo que se abre en el mapa siguiente, cuenta en el mapa donde se
  observó. Un hueco entre mapas con menos de un segundo observado se queda en el mapa de al lado. La tabla y el
  recorrido no tienen tope de filas ni de pasos. Los tiempos de la tabla suman el tiempo observado que dejan los
  registros de la sesión (su duración menos los tramos sin observar de objetos), que es el tiempo observado de la
  cobertura salvo que la sesión haya guardado menos del que dejan sus registros. Una sesión con reinicios guarda ahora intervalos que antes se perdían, así que su mapa principal
  puede no ser el que habría salido antes. `mapCoveragePartial` sigue sin volver a `false`. El marcador de la sesión de
  API (`src/sessions/ingame-session-marker.ts`) conserva el mismo patrón de descarte al recargar; no se ha tocado.
- Comprobado con datos reales: el resumen de la sesión real del 9 oct 2026 renderizado con el código nuevo da
  Hondonadas del Manantial de Ley 24 min 55 s y 0g 47s 82c, Resplandor del Fuego 58 s y 0g 37s 40c, Litoral del
  Naufragio 12 min 52 s y 0g 0s 0c, y sin mapa identificado 42 min 27 s y 0g 6s 44c: los 81 min 12 s observados y los
  0g 91s 66c del balance. Esa sesión se grabó con el fallo del reinicio, por eso tiene tanto tiempo sin mapa.
- Sin verificar: nada de la 0.6.20 se ha visto pintado en Obsidian ni en Hebra, ni su instalación por BRAT o en Hebra.
  Ninguna sesión real se ha grabado todavía con el arreglo del reinicio.

## Release beta 0.6.19 - la nota resumen de sesión dice qué cuenta cada cifra, agrupa su cobertura y se titula con la fecha y la hora

[Canal 0.6.19 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.19); **instalación/runtime
pendiente**. Tag `0.6.19` sobre `436f2eb` (commit vacío de atestación), árbol
`363a98282fb5b80db416bdbf57380403e5717052`. Gate local sobre el candidato `616ca1c` (mismo árbol): `check` 8/8
(5651 tests, 339 ficheros), guardrails 25/25 y `release:preflight` en verde. El workflow de release (run
37931703547) terminó en `success`, y `release:brat-verify` contra la salida real de la release dio PASS con los ocho
assets. La CI de `main` sobre `436f2eb` (run 37931696575) terminó en `success`.
Cambia solo la presentación de la nota resumen de una sesión y los títulos de las dos notas:
texto y orden, ninguna cifra. [ESTADO](ESTADO.md) separa lo medido de lo que nadie ha visto en un cliente real.

- Rótulos que dicen qué cuenta cada cifra: «Veredicto» pasa a «Balance observado», «Neto estimado» a «Valor neto de
  objetos observados», «Por hora» a «Objetos por hora observada», «Oro de la cartera» y «Oro ganado» a «Cambio de oro
  observado», «Para vender ahora» a «Objetos observados de más valor» y «Otras monedas» a «Cambios de otras monedas».
  Lo que salió del inventario se cuenta en unidades y en tipos de objeto. En Mapas, «Tiempo con mapa identificado» sale
  cuando hay más de un mapa, y el aviso de lista incompleta solo cuando el registro de mapas tiene un hueco y ese
  tiempo no cubre lo observado (antes bastaba el hueco).
- Títulos con la fecha y la hora local del inicio en las dos notas: el resumen es «2026-10-09 08.42 · Resumen · Varios
  mapas · Rinopopo» y la nota completa «2026-10-09 08.42 · Sesión completa» (antes todas las completas se titulaban
  «Sesión de inventario observado»). Las notas ya escritas conservan su título: reescribir una existente no lo cambia
  ni da conflicto. El título usa la zona horaria del equipo en el momento de escribir.
- Cobertura por debajo del 90 % observado: tiempo observado y sin observar, tramos unidos (uno que afecta a objetos y
  a monedas a la vez cuenta una vez), los de 30 s o más de más largo a más corto (hasta 5) con su duración y motivo, los
  cortes más cortos sumados en una línea y cuánto del tiempo sin observar es solo de monedas.
- Ligados a cuenta: con más de 5 tipos, un recuento y los tres primeros nombres. El enlace a la nota completa lleva la
  etiqueta «Sesión completa».
- No cambia: el frontmatter `tyrian_summary_*`, ninguna cifra, el payload de la nota completa, los nombres de fichero,
  las rutas ni `tyrian_summary_version` (3). Los resúmenes ya escritos no se reescriben. Las columnas de la Base de
  resúmenes siguen llamándose «Neto» y «Por hora» y ya no coinciden con los rótulos de la nota (límite conocido).
- Sin verificar: nada de la 0.6.19 se ha visto pintado en Obsidian ni en Hebra, ni su instalación por BRAT o en Hebra.
  Sí se renderizó con el código nuevo el resumen de una sesión real del 9 oct 2026 (96 min, 84 % observado: 14 tramos
  sin observar, 3 listados y 11 cortes de menos de 30 s).

## Release beta 0.6.18 - el resumen de sesión deja de excluir los objetos con NoSell, su enlace funciona en Hebra y el almacén de la sesión en vivo ya no espera para siempre

[Canal 0.6.18 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.18); **instalación/runtime
pendiente**. Tag `0.6.18` sobre `06dd070` (commit vacío de atestación), árbol
`1fe91ad729b6e416ccc0d680ee8ab9ea50fa2801`. Gate local sobre el candidato `c0c6cfc` (mismo árbol): `check` 8/8
(5632 tests, 339 ficheros), guardrails 25/25 y `release:preflight` en verde. El workflow de release (run
37923642523) terminó en `success`, y `release:brat-verify` contra la salida real de la release dio PASS con los ocho
assets. La CI de `main` sobre `06dd070` (run 37923631982) terminó en `success`, con sus jobs `detect-native-changes`,
`check-guardrails`, `check` y `release-package` en `success`.
Cambia una cifra visible (el neto y las listas de la nota resumen de una sesión), arregla el
enlace «Nota completa» del resumen en Hebra y pone plazo a las esperas del almacén de la sesión en vivo.
[ESTADO](ESTADO.md) separa lo medido de lo que nadie ha visto en un cliente real.

- Resumen de sesión: los objetos con la marca `NoSell` de la API ya no salen del valor ni se listan como «Ligados a
  cuenta». `NoSell` solo prohíbe la venta a un comerciante; esos objetos se venden en el bazar. Ejemplo medido contra
  la API el 9 oct 2026: «Trozo de caramelo» (`36041`, marcas `NoSalvage`, `NoSell`, `BulkConsume`). Ahora entran en
  «Para vender ahora» y en el neto si tienen precio de bazar, y en «Sin precio de bazar» si no. Siguen fuera del valor
  los `AccountBound` y los `SoulbindOnAcquire`. Límites: los resúmenes ya escritos no se recalculan y conservan su
  neto a la baja; «tu media» compara con esos netos antiguos, así que una sesión nueva se compara con una media
  sesgada a la baja hasta que se renueve el historial. `tyrian_summary_version` sigue en 3.
- Hebra: el enlace «Nota completa» del resumen iba por ruta de fichero y no resolvía, porque Hebra resuelve `[[…]]`
  por título o por `id:<uuid>`. Ahora va por id (`TyrianVault.linkTarget`). En Obsidian no cambia nada, y los
  resúmenes ya escritos no se reescriben. El 9 oct 2026 se comprobó en una biblioteca real de Hebra que la forma
  `[[id:<uuid>|…]]` resuelve y crea el enlace entrante (editando a mano tres resúmenes existentes); el resumen que
  escribe la 0.6.18 con esa forma no se ha visto todavía.
- Sesión en vivo y almacén: cada llamada al almacén de la sesión en vivo, al coordinador de la reserva y al escritor
  de notas tiene un plazo de 10 s; pasado ese plazo se responde como cuando el almacén no está disponible, en vez de
  dejar bloqueada la cola con la sesión mostrada como activa. Una carga inicial que falla se reintenta con el latido y
  un `initialize()` que falla ya no tumba el plugin. Un inicio que el almacén no confirmó se vuelve a buscar en vez de
  quedar huérfano (y la presencia del juego notificada entretanto se conserva), una nota que tarda más que el plazo se espera en vez de escribirse otra vez en cada latido, y una
  reclamación de aviso contestada como rechazada se relee antes de reintentar. La reserva de la sesión en vivo sigue
  en 5 minutos. Límites conocidos, en [SPEC-live-loot](SPEC-live-loot.md): un motor de almacén que no contesta al
  arrancar sigue impidiendo arrancar el plugin; un escritor de nota que no termina nunca bloquea las notas siguientes;
  tras un cierre brusco de la app de notas pueden pasar hasta 5 minutos sin medir; una renovación de reserva que llega
  a disco después de su plazo cuesta un hueco y una época nueva.
- Sin verificar: nada de la 0.6.18 se ha visto en Obsidian ni en Hebra reales, ni la instalación de la 0.6.18 por
  BRAT o en Hebra. El almacén está medido solo con `fake-indexeddb`.

## Release beta 0.6.17 - el valor de un botín se calcula sobre el total de la venta, y las notas, los avisos y los precios fallan sin romper lo demás

[Canal 0.6.17 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.17); **instalación/runtime
pendiente**. Tag `0.6.17` sobre `3bf01ee` (commit vacío de atestación), árbol
`dc4bf8cd730919a502c9bf3fac3b2dbf5de3d587`. Gate local sobre el candidato `d48f630` (mismo árbol): `check` 8/8
(5572 tests, 339 ficheros), guardrails 25/25 y `release:preflight` en verde. El workflow de release (run
37916791102) terminó con todos los pasos en `success`, y `release:brat-verify` contra la salida real de la release
dio PASS con los ocho assets. La CI de `main` sobre `3bf01ee` (run 37916781466) terminó en `success`, con el benchmark `bench:h6-live-session` incluido.
Cambia una cifra visible (el valor de la tarjeta de botín de una sesión de cuenta) y
endurece cómo se leen las notas de sesión, cuándo sale un aviso, cómo se piden los precios y cómo se guarda y se
lista en Hebra. [ESTADO](ESTADO.md) separa lo medido de lo que nadie ha visto en un cliente real.

- Tarjeta de botín de una sesión de cuenta: cada pila se valora con la comisión del bazar aplicada al total de la
  venta, no por unidad. 250 unidades con una orden de compra de 8 c valen 1 700 c, no los 1 500 c de
  `floor(8 × 0,85) × 250`. Cambian las filas, su orden, «ganado hasta ahora» y cuándo salta el aviso de botín
  valioso, que compara esa cifra con el umbral; una venta que se come las dos comisiones mínimas vale cero. No se
  guarda nada de esa tarjeta, así que ninguna cifra almacenada cambia. Ejemplo medido en `docs/SPEC-live-loot.md` §7.
- Halloween: los avisos de evidencia y de botín llevan la orden de compra bruta por unidad y aplican la comisión
  sobre cantidad × bruto (mismo cálculo). Un aviso ya guardado con el precio neto por unidad se lee como siempre y
  no se reescribe. La base de datos de Halloween pasa a la versión 9 sin tocar almacenes, índices ni filas: un
  cliente 0.6.16 no la abre e informa de esquema futuro.
- Notas de sesión en vivo: se lee la versión 2 de la nota (diario disperso, sin entrada para una muestra que no
  cambió nada) y la base de precio bruto `instant_sell_gross`, que solo es válida en una nota v2. El escritor v2
  está implementado y APAGADO: esta versión sigue escribiendo la 1, byte a byte como la 0.6.16, y por tanto sigue
  guardando una entrada por cada muestra, también las que no cambian nada; dejar de guardarlas llega cuando se
  encienda el escritor de la versión 2. Una nota que no se puede leer (de una versión posterior o rota) se aparta por ruta, sin tocarla,
  y se nombra en los dos paneles, en vez de convertir todo el historial y la comparación en un conflicto. Dos notas
  de una misma sesión siguen siendo un conflicto. Una 0.6.16 trata una nota v2 como inválida.
- Sesiones heredadas al arrancar: del archivo de una sesión de API preservada solo se aparta `record_invalid`
  (sobre íntegro y suma correcta, pero que la validación de hoy rechaza); la fila no se toca y deja un diagnóstico
  `validation_failed` con su clave. Un sobre mal formado, una suma que no cuadra o una clave que no nombra su sesión
  siguen rechazando el listado. El listado va de la más reciente a la más antigua por `preservedAt` y calcula la
  suma de cada archivo una vez, no dos.
- Avisos: un aviso que quedó listo y cuya reserva fue rechazada se reintenta en los pases siguientes y en cada
  cambio de estado de la sesión, sin esperar a un cambio de modo; nunca suena dos veces. Las peticiones de precio de
  ese reintento van espaciadas 60 s. La identidad de un aviso pendiente incluye su sesión.
- Avisos de sonido: se cierra el `AudioContext` al liberar el anfitrión, un `resume()` que no se resolvió se
  reintenta a los 5 s y el canal figura como pendiente mientras el contexto se reanuda.
- Precios: «sin semilla» tiene dos motivos. `unreachable` (red, 408, 425, 429, 5xx): no deja marca de 24 h, guarda
  una espera de 15 min solo en memoria y una pasada se detiene tras 3 seguidos. `unavailable` (el resto de 4xx, 404
  incluido): el anfitrión contestó que no hay nada y se marca 24 h. En la captura, `http_rejected` es fatal y solo
  se reintentan los estados transitorios. Límites conocidos: un registro `unavailable` lo lee como corrupto una
  0.6.16 si se baja de versión, y un 401 o 403 de las semillas se enseña como «sin datos» durante 24 h.
- Hebra: el paquete de soporte se guarda como nota de la biblioteca (`diagnostics/Tyrian - Paquete de soporte.md`),
  que se reescribe entera en cada exportación; si se agotan las comprobaciones de revisión falla en vez de duplicar
  la nota. El almacén local lista por prefijo en vez de pedir todas las claves: con 5 000 claves ajenas, 100
  `append` + 3 `exists` + 1 `remove` pasan de 712 ms a 35 ms (fake-indexeddb). Archivar, desarchivar y mover notas
  se siguen sin reiniciar: una nota archivada sale del índice.
- Icono de Hebra nuevo (`assets/hebra-icon.png`): recorte de la acuarela original con un único borde negro.
- Documentación: guía de instalación en Windows desde cero (`docs/INSTALAR-WINDOWS.md`, para plugin 0.6.17 y addon
  0.8.4) y tres textos corregidos: el README ya no dice que cargar el plugin no toca las Bases, la especificación del
  puente ya no nombra una fila de puerto en los ajustes y el aviso «activa primero Aviso dentro del juego» manda a
  los ajustes del plugin, no a «Avanzado».
- Sin verificar: nada de la 0.6.17 se ha visto en Obsidian ni en Hebra reales, ni la instalación de la 0.6.17 por
  BRAT o en Hebra.

## Release beta 0.6.16 - las Bases se mantienen solas al cargar y el icono del objeto principal en los resúmenes

[Canal 0.6.16 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.16); **instalación/runtime
pendiente**. Tag `0.6.16` sobre `c6a10f5` (commit vacío de atestación), árbol
`226d534605f49a76e4684fc3ebc9ab2afe35004f`. Gate local sobre el candidato `25bd731` (mismo árbol): `check` 8/8
(5422 tests, 334 ficheros), guardrails 25/25 y `release:preflight` en verde. El workflow de release (run
37896818717) terminó con todos los pasos en `success`, y `release:brat-verify` contra la salida real de la release
dio PASS con los ocho assets. La CI de `main` sobre `c6a10f5` (run 37896808682) terminó en `success`, con el benchmark `bench:h6-live-session` incluido.
Trae dos cosas: el icono del objeto principal en la nota resumen de sesión y la gestión de
las Bases al cargar el plugin, y tres ajustes de rendimiento de la auditoría del 8 oct 2026. [ESTADO](ESTADO.md)
separa lo medido de lo que nadie ha visto en un cliente real.

- Icono en el resumen de sesión: la nota resumen guarda el icono del objeto principal en la clave
  `tyrian_summary_top_item_icon`, y la Base de resúmenes de sesión (`session-summaries-base`, `contentVersion` 2)
  gana una columna «Icono».
- Bases al cargar el plugin: David pidió el 9 oct 2026 «también necesito una base con las sesiones de juego» y eligió
  «Sí, que las cree solo» y «Actualizarla también»; sobre qué Bases quitar eligió «Sessions.base, Halloween.base,
  Materials.base» y sobre los ficheros ya instalados «Borrarlos si no los editaste». En conjunto, al cargar el plugin
  crea las Bases nuevas del paquete, actualiza las que el usuario no ha editado y retira `Sessions.base`,
  `Halloween.base` y `Materials.base` si no se editaron. `MANAGED_ASSETS_BUNDLE_VERSION` pasa de 7 a 8.
- Cómo se retira: las Bases retiradas se eliminan según el ajuste de archivos eliminados de la aplicación (en
  Obsidian, `FileManager.trashFile`; en Hebra, su papelera), así que no se promete que sean recuperables. Una
  retirada que el usuario editó se conserva y deja de gestionarse.
- Aviso y bloqueo (elecciones técnicas, no de David): el plugin avisa nombrando los ficheros creados, actualizados,
  eliminados y conservados. Una Base viva editada por el usuario lo bloquea todo: no se escribe nada, la sincronización
  avisa una vez por carga y la carga se queda en silencio. Si solo quedan retiradas y hay un bloqueo, no se hace nada
  ni se avisa. Solo escribe con assets aplicados antes (manifiesto `ready`); nunca instala el paquete por sí sola.
- «Quitar» solo acepta una versión publicada distinta de la registrada en instalaciones antiguas sin huella
  semántica (manifiesto de esquema 1).
- Límites conocidos, sin mitigación en el código: al arrancar, el estado local puede ir por detrás del remoto, y un
  equipo que cargue el plugin antes de recibir una edición hecha en otro puede eliminar o actualizar esa Base; dos
  equipos en modo recolector pueden crear la misma Base; en Hebra, un manifiesto importado `ready` hace que la carga
  escriba aunque ese host nunca aplicara assets. Además, con una Base viva editada o borrada las retiradas siguen en
  disco sin aviso, si un apply falla después del paso de retirada ningún aviso nombra los ficheros ya eliminados, y
  si el manifiesto se pierde las retiradas quedan huérfanas. Detalle: `docs/ARCHITECTURE.md`, «Assets gestionados H5.6».
- Rendimiento: al empezar sesión y al cambiar de modo se copian solo las entradas del diario sin liquidar (antes se
  clonaba el diario entero; el mensaje del commit mide 54 ms con 10 000 entradas). El servicio de semillas de precios
  del panel acota sus estados en memoria con un LRU de 64, sin evictar los que tienen una carga en curso. En el
  asesor de inventario, marcar un objeto como conservado construye solo esa fila; si hay reclasificación se
  reconstruyen todas.
- Tests sin cambio de producto: fijan que `updateAlert` apunta a la alerta que nombra en una entrada antigua del
  diario y que pintar una Venta lee el análisis del asesor sin copiarlo ni escribirlo.
- No entra: los iconos de objetos dentro del texto de las notas de sesión. Hebra no pinta imágenes Markdown remotas
  dentro de una nota; queda pendiente de Hebra.
- Sin verificar: nada de la 0.6.16 se ha visto en Obsidian ni en Hebra reales (la creación, actualización y retirada
  de Bases al cargar, la columna «Icono» pintada, el ajuste de archivos eliminados), ni la instalación de la 0.6.16
  por BRAT o en Hebra.

## Release beta 0.6.15 - el monstruo en color con un solo contorno como icono del plugin en Hebra

[Canal 0.6.15 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.15); **instalación/runtime
pendiente**. Tag `0.6.15` sobre `d6fbd42` (commit vacío de atestación), árbol
`38d3d73d75ac0374162cc92d7e38debd85bf3ccd`. Gate local sobre el candidato `4fdf359` (mismo árbol): `check` 8/8
(5376 tests, 334 ficheros), guardrails 25/25 y `release:preflight` en verde. El workflow de release (run
37888702711) terminó con todos los pasos en `success`, y `release:brat-verify` contra la salida real de
`gh release view` dio PASS con los ocho assets. La CI de `main` sobre `d6fbd42` (run 37888694302) terminó en `success`, con
el benchmark `bench:h6-live-session` incluido.
Trae un único cambio, en `assets/hebra-icon.png`, el icono propio del plugin en Hebra
que `scripts/release-package.mjs` embebe como `iconImage` en `hebra.json`. [ESTADO](ESTADO.md) separa lo medido de lo
que nadie ha visto en un cliente real.

- Icono en Hebra: `iconImage` pasa de la variante «B» de la 0.6.12 (borde negro y filo claro) a la variante «C1»,
  elegida por David el 9 oct 2026 de una lámina con el icono vigente y ocho variantes a tamaño real, en tema oscuro y
  claro. «C1» es el dibujo a color del monstruo con un solo contorno ciruela `#3a1430` de unos 3,5 px a 128 px, con
  el recorte más cerrado (120 de 128 px), un 45 % más de saturación y contraste sigmoidal. El PNG sigue siendo de
  128 px, cuadrado y por debajo de 32 KiB (23803 bytes).
- Motivo: la barra de pestañas de Hebra pinta el icono a unos 18 px (estimado de una captura, no medido), y a ese
  tamaño el borde negro y el filo claro de la variante «B» quedaban en unos 0,7 px y 0,4 px y no se distinguían.
  David: «creo que la versión con doble borde no funciona».
- Lo que no cambia: ningún código. El validador de `iconImage` del empaquetado y sus límites son los mismos,
  `icon: "sword"` sigue de respaldo y Obsidian sigue con la espada. No hay claves, hosts ni peticiones nuevas.
- Origen y comandos del PNG: `assets/README.md`.
- Sin verificar: el icono nuevo pintado en Hebra (los 18 px son una estimación) y la instalación de la 0.6.15 en
  Hebra y en Obsidian/BRAT.

## Release beta 0.6.14 - cinco arreglos de la nota resumen de sesión

[Canal 0.6.14 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.14); **instalación/runtime
pendiente**. Tag `0.6.14` sobre `f650663` (commit vacío de atestación), árbol
`6f21c0d8b1a3a2a39254643dfb8231b6d1648f0c`. Gate local sobre ese árbol: `check` 8/8 (5376 tests, 334 ficheros),
guardrails 25/25 y `release:preflight` en verde. El workflow de release (run 37789402116) terminó en `success`, sin
ningún paso distinto de `success`, y `release:brat-verify` contra la salida real de `gh release view` dio PASS con los
ocho assets. La 0.6.13 se vio cargar en Hebra y escribir una nota resumen real: la de una sesión
cerrada bajo la 0.6.12, escrita al cargar la 0.6.13 por primera vez, cinco horas y media después del cierre. De esa
nota salen estos cinco arreglos. [ESTADO](ESTADO.md) separa lo medido de lo que nadie ha visto en un cliente real.

- Nombres de objetos y monedas: la nota escribía el número a secas (`106732`, `2`) en la tabla, en «otras monedas» y
  en `tyrian_summary_top_item` cuando el plugin no tenía el nombre en memoria, que es lo que pasa siempre que la
  sesión se cerró antes de esta carga. Ahora el nombre que falta se busca en la caché del catálogo público, sin
  ninguna petición, ni durante la carga ni tras cerrar la sesión: la nota resumen solo pide a la red los nombres de
  mapa. Un nombre que no está en memoria ni en la caché se escribe `Objeto <id>` o `Moneda <id>` (`Item <id>`,
  `Currency <id>` en inglés), nunca el número solo. La nota completa de la sesión usa el mismo respaldo.
- «Por hora sin» el objeto dominante: cuando ese objeto vale más que el neto entero de la sesión (lo que salió del
  inventario resta), la línea enseñaba un ritmo negativo con el texto «más de la mitad del valor». Si sin ese objeto
  queda cero o menos ya no se escribe ningún «por hora»: la línea dice en cuánto queda la sesión sin él y que ese
  objeto vale más que el neto de la sesión (o que es todo el neto, si queda exactamente cero). Con resto positivo la
  línea no cambia.
- «La lista puede estar incompleta.» salía pegada a la última viñeta de «Mapas» y, en Markdown, quedaba dentro de
  ella. Ahora lleva una línea en blanco delante, igual que «… y N más.» bajo la lista de tramos sin observar, que
  tenía el mismo defecto.
- Porcentaje observado: 23 s sin observar en 115 minutos se redondeaban a «100 % observado». El porcentaje se trunca
  hacia abajo, solo es 100 con la sesión observada entera y con cualquier tramo sin observar es como mucho 99; es la
  misma cifra en la cabecera, en `tyrian_summary_observed_percent` y en la sección «Cobertura». «Sin tramos sin
  observar» solo se escribe cuando la cabecera dice 100 %; si no hay ningún tramo registrado y el tiempo observado no
  llega a la duración, la línea dice el porcentaje y que ningún tramo quedó registrado.
- Singular: con una sola unidad la línea decía «Salieron del inventario 1 objetos». Ahora dice «Salió del inventario
  1 objeto; no se distingue si se vendió, se consumió o se depositó.» («1 item left the inventory; …» en inglés);
  desde dos unidades el texto es el de antes.
- Lo que no cambia: una nota resumen ya escrita no se reescribe, así que la de la 0.6.13 se queda como está. No hay
  claves nuevas; `tyrian_summary_version` sigue en 3 y `tyrian_summary_observed_percent` conserva su nombre y su
  tipo, y la Base «Sesiones» es la misma. No se añade ningún host, ningún endpoint ni ninguna petición nueva, y la
  carga del plugin sigue sin hacer peticiones.
- Sin verificar: ninguno de los cinco arreglos se ha visto en un cliente real. Nadie ha visto todavía una nota
  resumen de una sesión cerrada ya con la 0.6.13 o posterior, ni la Base «Sesiones» pintada. Lo demás que la entrada
  de la 0.6.13 da por no visto sigue igual: la nota resumen en Obsidian, el sonido de los avisos en Hebra, un cambio
  de personaje a mitad de sesión en el juego y la instalación en Obsidian/BRAT.

## Release beta 0.6.13 - nota resumen al cerrar una sesión en vivo, Base «Sesiones» y arreglos de la auditoría

[Canal 0.6.13 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.13), tras la auditoría de
rendimiento y fallos del 8 oct 2026; **instalación/runtime pendiente**. Tag `0.6.13` sobre `e078ea5` (commit vacío de
atestación), árbol `cb830554fed990be8406effb855ec3cc38ef959f`. Gate local sobre ese árbol: `check` 8/8 (5351 tests,
333 ficheros), guardrails 25/25 y `release:preflight` en verde. El workflow de release (run 37781724040) terminó con
todos los pasos en success y `release:brat-verify` verificó los ocho assets reales. [ESTADO](ESTADO.md) separa lo
medido de lo que nadie ha visto en un cliente real.

- Nota resumen: al cerrar una sesión en vivo se escribe una nota corta en `<carpeta de salida>/summaries/`, después
  de que la nota completa tenga su recibo. Lleva el veredicto (neto, por hora, por hora sin el objeto dominante
  cuando un objeto pasa de la mitad del valor, oro de la cartera), «para vender ahora» (sin objetos ligados a la
  cuenta; los sin precio aparte y los contenedores sin abrir marcados), otras monedas, avisos, objetos que salieron,
  mapas con nombre, personajes en orden si hubo cambio (y qué deja sin medir un cambio de personaje), huecos libres
  al cerrar y una sección de cobertura que lista los tramos por debajo del 90 % observado. Es idempotente, no pisa
  una nota que el usuario haya editado y un fallo se registra sin bloquear la sesión (3 intentos como máximo, a un
  minuto). Lo que no se sabe se dice: sin precios no hay neto ni por hora (no un cero que entre en la media), y una
  sesión de venta sin objetos nuevos titula por el oro.
- Frontmatter legible, versión 3, con claves `tyrian_summary_*` tipadas (fecha, mapa, personajes, duraciones, cifras
  de oro, objeto principal, avisos, huecos libres) sacadas de las mismas cifras que el cuerpo. La nota no lleva claves
  `tc_*`, así que el historial de sesiones la ignora.
- Media propia: «tu media en sesiones parecidas» sale en el veredicto desde 3 sesiones comparables en el mismo mapa
  principal (más del 70 % del tiempo observado), leída de las claves de las notas resumen anteriores.
- Nombres de mapa: el catálogo público añade `/v2/maps` (API pública, sin clave) con la misma caché, lotes y
  limitador que objetos y monedas; la espera es acotada y, un mapa con id y sin nombre se escribe «Mapa <id>» («Map <id>» en inglés), y «Mapa desconocido» solo sale en el título cuando la sesión no tiene ningún mapa. Queda anotado en
  `docs/PLATFORM_POLICY.md`.
- Personajes: la sesión registra, por orden, cada personaje que ve y cuándo lo vio por primera vez. La lista vive
  bajo una clave propia del almacén, con la marca de «resumen ya escrito», para que la 0.6.12 (que valida el registro
  con una lista cerrada de claves) no rechace el registro si se vuelve a ella.
- Base «Sesiones»: fichero nuevo `Session summaries.base`, que filtra por la etiqueta `gw2/session-summary` y la clave
  `tyrian_summary_version`, con las vistas «Sesiones» (más reciente primero: enlace, fecha, mapa, duración, neto, por
  hora, personajes, parte observada, objeto principal y avisos) y «Por mapa» (agrupada, sin medias). El paquete de
  Bases gestionadas pasa a `bundleVersion` 7. Una instalación con el manifiesto del paquete 6 recibe la Base nueva
  como creación (Preview/Apply o Repair) y las existentes no se tocan; volver a la 0.6.12 deja los activos
  gestionados en conflicto hasta repararlos, como ocurrió con los paquetes 4 y 5.
- Panel en vivo: la línea de estado enseña el personaje actual, y conserva el último conocido durante las pantallas
  de carga o de selección de personaje.
- «Por hora» con una sola regla: solo con 15 minutos observados o más, igual en el panel del juego, la pestaña de
  sesión, la nota, la comparación y la nota resumen. Un último muestreo parcial, un hueco intermedio o el fin de la
  sesión ya no la ocultan; los recuentos y totales se siguen enviando y pintando. La nota resumen la calcula sobre el
  tiempo observado y ya no la pierde cuando la sesión terminó por una desconexión.
- Sesión en vivo, presencia y cierre: ya no se cierra sola diez minutos después de reiniciar el host cuando la
  presencia notificada durante la reclamación se descartaba; vale la última presencia cuando hay dos retenidas en
  sitios distintos; una concesión perdida dentro del mismo proceso no se trata como reinicio; el cierre ya no queda
  atascado por intervalos de mapa posteriores al fin ni por el recibo de una sesión antigua en la migración desde la
  era de la API; un archivo de recuperación caído o con evidencia archivada ya no impide arrancar ni anuncia una
  recuperación pendiente.
- Canal del addon (live1): un canal cerrado cuyo hueco no se pudo guardar libera la concesión del productor y deja
  de ocupar plaza (se conservan como mucho cuatro para escribir el hueco al apagar), así que ya no deja sin live1 a
  las conexiones siguientes; un `live_status` con `epoch: null` tras un `live_open` rechazado ya no cierra la
  conexión con `unexpected_message`; el límite de 32 caracteres del nombre de personaje se cuenta en puntos de código
  en el protocolo, el reducer y el estado del resumen (antes un nombre válido de 32 caracteres con emoji lo aceptaba
  el protocolo y lo rechazaba el guardado; ahora se acepta en los tres sitios); `farm1` ya no lleva `err observe` tras un
  cierre limpio.
- Rendimiento de sesión larga: la gráfica abarca toda la sesión con 600 puntos como máximo (muestras que observaron
  algo, cortes, el primero y el último, aclarados por zancada) y conserva la ruptura de línea de un corte fundido;
  deja de revalorar todo el journal en cada muestreo con botín; se poda el journal de IndexedDB de una sesión sellada
  cuando sale de la retención, con la cola de poda guardada entre reinicios, dos por latido, nunca durante la carga
  ni sin un registro válido ni mientras otro host tiene la sesión en vivo; una nota de más de 8 MiB se lee sin
  desbordar la pila; el historial recuerda la inspección de cada nota por `mtime`; y hay un benchmark largo
  (`bench:h6-live-session`, 90 minutos de sesión con presupuestos y un rojo deliberado) que la CI de `main` corre
  junto a los pasos H6 existentes y que no forma parte de `npm run check`.
- Venta: la pestaña abierta se repinta cuando caduca una cifra (antes seguía diciendo «reciente»); el veredicto del
  Saco se fecha por la captura de la puja y no por el refresco, de modo que una puja de cuatro horas ya no parece
  recién leída; leer el análisis del asesor no lo copia en cada pintado; y el temporizador se cancela al apagar el
  runtime.
- Avisos: el sonido ya no se pierde con el audio en pausa (un contexto suspendido se reanuda antes de juzgar si hay
  un tono sonando, el primer aviso que lo encuentra así se programa al reanudar, se descarta un tono cuya reanudación
  llega con más de 5 s de retraso y un `resume()` que lanza ya no deja la fábrica tomada para siempre); se reutiliza
  un único `AudioContext` y no se apilan tonos; cualquier 2xx del webhook cuenta como entregado (el 204 sin cuerpo de
  Discord se registraba como fallo); el umbral se guarda al salir del campo y al cerrar la pestaña, solo lee
  decimales llanos (`1,230` ya no se lee como 1,23 de oro; se rechazan `0x10`, `1e3` y signos) y acepta todo valor
  válido (`0.07` se rechazaba).
- Semillas de precio y exportación: la pasada masiva conserva los días más antiguos de una copia más larga de la
  gráfica en vez de recortarla a 400 días, sin peticiones extra; lee cada semilla una vez; el CSV escribe los
  números como números y protege con apóstrofo solo las cadenas.
- Host de Hebra: una nota que el sync edita mientras se recorre la biblioteca ya no se purga del índice por no
  aparecer en la lista (se confirma antes y se evita una segunda nota en la misma ruta); el log de diagnóstico se
  añade por trozos de 4 KiB en vez de reescribir el fichero entero (llenar 2 MiB escribía 6226 MiB en IndexedDB); el
  índice de rutas reabre su conexión y su almacenamiento ya no es fatal (se reconstruye en el siguiente arranque);
  las conexiones de IndexedDB se cierran al descargar el plugin y cuando el arranque del núcleo falla; y la minificación de
  espacios y sintaxis del bundle `hebra-main.mjs` lo bajó de 3 327 783 a 2 556 800 bytes en su commit; con lo
  añadido después, el bundle medido sobre `8001213` es de 2 620 303 bytes.
- Pasos de cierre: la cola de poda no se guarda sobre una cola guardada que este host no pudo leer; el guardado
  previo al borrado es un intento y no una garantía (si falla se avisa y se reintenta en el siguiente arranque, y el
  coste es disco conservado, nunca un journal borrado por error). Los textos de `docs/SPEC-live-loot.md` y
  `docs/THREAT-MODEL.md` siguen estos comportamientos.
- Otros: una sesión de la era de la API archivada ya no se anuncia como recuperación pendiente; el indicador de
  error se limpia al guardar el recibo de la nota; las cotizaciones retenidas obsoletas se piden de nuevo y cada
  sesión arranca sin las cotizaciones de la anterior; la plantilla de la Base «Sesiones» no repite la columna de mapa
  en la vista agrupada.
- Límites: los journals de sesiones cerradas antes de la 0.6.13 no se podan. Con dos hosts sobre el mismo almacén y
  sin sesión activa, uno puede podar journals que el otro retiene.
- Sin verificar: ninguna de estas novedades se ha visto en un cliente real (la nota resumen y la Base en Obsidian y en
  Hebra, el sonido en Hebra, un cambio de personaje a mitad de sesión en el juego) y la instalación de la 0.6.13.

## Release beta 0.6.12 - el monstruo con borde como icono del plugin en Hebra

[Canal 0.6.12 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.12);
**instalación/runtime pendiente**. Tag `0.6.12` sobre `44fe782` (atestación del candidato `e940769`), árbol
`a7218823ca381a0f0128060b4f316d1d2b27f2a6`. Gate local previo, verde a la primera: `check` 8/8 (5136 tests, 324
archivos, ninguno saltado), guardrails 25/25 y `release:preflight` en verde. El benchmark H6 y su sabotaje no se
corrieron en local; los corre la CI de `main`. El workflow de release (run 37745407456) terminó en success y
`release:brat-verify` verificó los ocho assets reales. [ESTADO](ESTADO.md) separa esa evidencia de lo pendiente.

- Icono en Hebra: `iconImage` pasa a la variante con borde del monstruo (borde negro y filo claro), elegida por
  David el 8 oct 2026 («también quiero que cambies el icono del monstruo en hebra para poner la versión con
  borde»). La línea negra del dibujo de la 0.6.11 medía alrededor de 1 px a 128 px y no se apreciaba a tamaño de
  icono; en tema oscuro además se fundía con el fondo. El PNG sigue siendo de 128 px, cuadrado y por debajo de
  32 KiB (20063 bytes); `icon: "sword"` sigue de respaldo y Obsidian no cambia.
- Origen y comando del PNG: `assets/README.md`. El validador de `iconImage` del empaquetado no cambia.
- Sin verificar: el icono nuevo pintado en Hebra y la instalación de la 0.6.12 en Hebra y en Obsidian/BRAT.

## Release beta 0.6.11 - el monstruo como icono propio del plugin en Hebra

[Canal 0.6.11 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.11);
**instalación/runtime pendiente**. Tag `0.6.11` sobre `6ce6bb3` (atestación del candidato `bba18ae`), árbol
`2199a566541f05a82d3fc88121e98a7a0c966afb`. Gate local previo: `check` 8/8 (5136 tests, 324 archivos, ninguno
saltado), guardrails 25/25, `release:preflight` en verde y `node scripts/changelog-entry.mjs 0.6.11` con exit 0;
una primera pasada dio guardrails 24/25 y se arregló en `3b6cadb`. El benchmark H6 y su sabotaje no se corrieron
en local; los corre la CI de `main`. El workflow de release (run 37738916548) terminó en success y
`release:brat-verify` verificó los ocho assets reales. [ESTADO](ESTADO.md) separa esa evidencia de lo pendiente
(instalación y ver el icono pintado).

- Icono en Hebra: `hebra.json` lleva ahora `iconImage`, el monstruo como PNG embebido (`data:image/png;base64,…`,
  128 px, cuadrado, unos 22 KB), con `icon: "sword"` como respaldo. Pedido de David el 8 oct 2026 («si se puede
  uno custom, me gustaría el monstruo»). Hebra lo pinta donde el nombre de icono pedido es igual al `icon` del
  manifiesto; una Hebra anterior ignora el campo y pinta la espada. Obsidian no cambia: sigue con la espada.
- El PNG vive en `assets/hebra-icon.png` (origen y comando en `assets/README.md`) y `hebra.json` lo embebe al
  generarse, no a mano. El manifiesto pasa de unos 1,3 KB a unos 30 KB.
- Empaquetado: `scripts/release-package.mjs` valida el PNG leyendo los bytes con los límites del contrato de Hebra
  (prefijo exacto, base64, firma, IHDR e IEND, cuadrado, lado de 32 a 128 px, 32 KiB) y falla con el límite
  incumplido. Un `iconImage` inválido haría que Hebra rechazase el manifiesto entero.
- Tests: casos negativos de cada regla (31 px, 129 px, no cuadrado, sin IEND, JPEG con prefijo PNG, base64
  corrupto, 33 KiB, prefijo erróneo, sin IHDR) y el positivo con el fichero real.
- Límites: nadie ha visto el icono pintado todavía; el Hebra instalable hoy en Fedora (rpm 0.2.0-5) ignora el campo
  y seguirá pintando la espada hasta el rpm 0.2.0-6; la web `app.hebra.pro` y TestFlight ya lo llevan; ningún
  plugin real había publicado `iconImage` antes; en tema oscuro el contorno oscuro del monstruo se funde con el
  fondo y lo que se ve es el cuerpo rosa.

## Release beta 0.6.10 - «Por hora» cuenta el oro, la gráfica va antes que los objetos y el addon recibe el precio bruto

[Canal 0.6.10 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.10);
**instalación/runtime pendiente**. Tag `0.6.10` sobre `6ab0e0b` (atestación del candidato `1566554` en `e6c2b3e`,
más la corrección del encabezado de esta entrada), árbol `8da538d3ba2a0b1a06c845b2b787887c92c99380`. Gate local
previo, sobre el árbol del tag: `check` 8/8 (5136 tests, 324 archivos, ninguno saltado), guardrails 25/25,
`release:preflight` en verde y `node scripts/changelog-entry.mjs 0.6.10` con exit 0. El benchmark H6 y su
sabotaje no se corrieron en local; los corre la CI de `main`. El workflow de release (run 37732446768) terminó
en success y `release:brat-verify` verificó los ocho assets reales. [ESTADO](ESTADO.md) separa esa evidencia de lo
pendiente (instalación en Obsidian/BRAT, la pestaña «Sesión» reordenada, el icono de espada y Windows). El bloque
de precio del panel del juego necesita el addon de Nexus 0.7.2, ya
[publicado](https://github.com/fodaveg/tyrian-companion-nexus/releases/tag/0.7.2) el 8 oct 2026. Evidencia
parcial: David vio `price2` de punta a punta en Hebra (Fedora con Proton, plugin 0.6.10 y addon 0.7.2), con las
cifras del bazar público por 250; con el plugin 0.6.9 y el addon 0.7.2 el bloque no se pintaba.

- Pestaña «Sesión»: «Por hora» pasa a ser la tasa del mismo valor que «Valor estimado», es decir, objetos más el
  oro observado cuando el oro se ha seguido (solo objetos si nunca estuvo cubierto). Antes contaba solo el valor de
  objetos. Gastar oro durante la sesión baja la tasa.
- Límite: el denominador sigue siendo el tiempo de objetos observado (`observedItemsMs`); un hueco de monedas no lo
  acorta, y el oro movido durante ese hueco no cuenta. Las condiciones para ocultar la tasa no cambian: sin tiempo
  de objetos, objetos sin precio o cobertura de bolsas incompleta.
- Puente del juego: el precio del saco que recibe el addon pasa a ser el BRUTO del bazar, el que se ve en el
  bazar (pedido de compra más alto y oferta de venta más baja, por unidad y por 250), sin descontar comisión. La
  trama cambia de `price1` a `price2`; `price1` ya no se anuncia ni se acepta. Petición de David del 8 oct 2026.
  Límite: hace falta el addon de Nexus 0.7.2; con el 0.7.1 el panel del juego deja de mostrar el bloque de
  precio hasta actualizar. La política de comisiones de Venta, el asesor y la valoración de sesión no cambia.
- Pestaña «Sesión»: la gráfica («Valor en el tiempo» y su leyenda de huecos) pasa a ir antes que los objetos.
  Orden: estado, «Valor estimado» y «Por hora», gráfica, objetos, monedas, cronología, «Sesiones anteriores».
  Pedido por David el 8 oct 2026; el orden del DOM es el visual, sin `order` en CSS.
- Icono: el icono de Tyrian pasa de la brújula (`compass`) a la espada (`sword`) en Hebra (fila del plugin en
  `hebra.json`, pestaña de la vista, ribbon y menú) y en Obsidian (icono nativo de Lucide). Decisión del 6 oct
  2026, integrada ahora desde `762f63b`, que no había llegado a `main`.
- Contrato: `docs/SPEC-live-loot.md` §7 reescrito; `docs/SPEC-puente-ingame.md` reescribe la extensión como
  `price2` con su tabla de compatibilidad y el fixture `src/alerts/__fixtures__/price2.json`.
- Contrato de «Por hora»: `docs/SPEC-live-loot.md` §7 reescrito. No cambian el historial de sesiones, los sacos
  por hora, las notas Markdown ni el comparador.
- Tests: casos nuevos en `src/ui/live-session-panel.test.ts` (oro positivo y negativo, `coinNetCopper` nulo y las
  condiciones de ocultar) y, para `price2`, cifras brutas del fixture (345, 86250, 367, 91750) y rechazo de un
  `price_sub` con `price1`.
- Sin verificar: la 0.6.10 instalada en Hebra u Obsidian y el addon 0.7.2 contra este plugin.

## Release beta 0.6.9 - las monedas observadas como teselas

[Canal 0.6.9 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.9);
**instalación/runtime pendiente**. Tag `0.6.9` sobre `de2555a` (atestación del candidato `5e121fe`), árbol
`62520ba6dfdccd7b578b8d4ef153910345110d3e`. Gate local previo, verde a la primera: `check` 8/8 (5134 tests, 324
archivos, ninguno saltado), guardrails 25/25 y `release:preflight` en verde. El benchmark H6 y su sabotaje no se
corrieron en local; los corre la CI de `main`. El workflow de release (run 37663104383) terminó en success y
`release:brat-verify` verificó los ocho assets reales. [ESTADO](ESTADO.md) separa esa evidencia de lo pendiente
(instalación en Hebra y Obsidian, y las teselas de moneda con datos reales).

- Pestaña «Sesión»: las monedas observadas se pintan como teselas con su icono, igual que los objetos, en una
  sección propia «Monedas» con su contador (número de monedas distintas), en la sesión en curso y en «Sesiones
  anteriores». Antes eran una lista de texto con un marcador «?».
- Nombre e icono: salen del catálogo público `/v2/currencies`, sin clave de API y sin datos de cuenta. Una
  petición por lectura con solo los ids de las monedas observadas y aún sin nombre, por el mismo servicio, caché
  (7 días; un 404, 1 hora) y límite de ritmo que los objetos. Un id sin resolver se vuelve a preguntar como mucho
  cada 5 minutos. Nunca se pide la cartera.
- Distintivo de la tesela: cantidad neta con signo; desde 1000, forma compacta (`+3,2k`, `+123k`). El oro
  muestra una sola unidad, la más alta distinta de cero, con un decimal truncado por debajo de 100 (`2,3g`,
  `10,5s`, `53c`), y solo las pérdidas llevan signo. La cantidad exacta va en el `title` y en el nombre
  accesible. Motivo del oro en una unidad: medido en navegador con iconos reales, dos unidades (`10s 53c`) se
  parten en dos líneas en una tesela de 40 px y tapan el icono.
- Orden: oro primero y el resto por id.
- Si el catálogo falla o no conoce un id, la tesela se pinta con el marcador de icono ausente y el nombre de
  reserva, y el fallo se reporta por la vía de fallos de sesión.
- Nota de sesión guardada: lleva el nombre resuelto de la moneda cuando ya está en memoria al guardar, en lugar
  de su número.
- Sin verificar: la 0.6.9 instalada en Hebra u Obsidian; el aspecto real de las teselas de moneda en Hebra
  (solo medido en un montaje de navegador); una respuesta real del catálogo de monedas dentro del plugin (la
  forma de la respuesta sí se comprobó a mano contra la API pública); la nota guardada con nombres de moneda.
- Tests: pruebas nuevas para el distintivo, el panel, la economía de sesión, el catálogo y la restauración tras
  reinicio.

## Release beta 0.6.8 - recuperación ante la caída del almacén local

[Canal 0.6.8 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.8);
**instalación/runtime pendiente**. Tag `0.6.8` sobre `ca90259` (atestación del candidato `543312e`), árbol
`d92bb690e4197ecde3b4ed466fcdc20b5e554e2b`. Gate local previo, verde a la primera: `check` 8/8 (5093 tests, 321
archivos, ninguno saltado), guardrails 25/25 y `release:preflight` en verde. El benchmark H6 y su sabotaje no se
corrieron en local; los corre la CI de `main`. El workflow de release (run 37656040866) terminó en success y
`release:brat-verify` verificó los ocho assets reales. [ESTADO](ESTADO.md) separa esa evidencia de lo pendiente
(instalación en Hebra y Obsidian, y las recuperaciones en el runtime real).

- Reapertura de conexiones IndexedDB muertas: los almacenes de sesión, de coordinación (lease) y de preferencias
  reabren la conexión (una reapertura por operación, sin bucle). El backend de ficheros de Hebra rechaza las
  transacciones abortadas (`onabort`) y reabre su base. Las escrituras de diagnóstico tienen un límite de 10 s.
- La sesión live sale del error cuando el almacén vuelve: deja un hueco `storage_unavailable` (o la primera causa
  que no se pudo guardar) y ningún delta lo cruza. Lo pendiente de escribir (causa del hueco, fin de época,
  desconexión, presencia) se conserva en memoria y lo escribe el primer paso que encuentre el almacén de vuelta.
  Está descrito en `docs/SPEC-live-loot.md` §4.
- Relevo de un productor que el host vio desconectarse (regla de §2 de la spec): un addon reconectado puede
  relevarlo, pero nunca releva a un productor con una conexión abierta.
- El asesor de inventario quita su bloqueo de preferencias cuando el almacén vuelve.
- Revisión independiente antes de publicar: encontró un defecto condicional (una escritura aplicada pero
  contestada como fallida dejaba el diario por delante del registro y el plugin no arrancaba la vez siguiente;
  reproducido con un test y arreglado) y tres menores (un segundo intento de recuperación se trataba como
  reinicio; la relectura la decidía el estado de la llamada y no la valla; el relevo «por lo escrito» no miraba las
  conexiones abiertas). Los cuatro están arreglados, cada uno con su test.
- Motivo: el incidente del 7 oct 2026 en Hebra (WebKitGTK 2.54.1), en el que la IndexedDB dejó de completar
  operaciones a mitad de una sesión y se perdieron unos 20 minutos.
- Sin verificar en el runtime real: nada de esto se ha probado en Hebra ni en Obsidian. No está demostrado que
  WebKitGTK acepte una conexión nueva tras ese fallo; si no la acepta, el plugin sigue en error, sin bucle.
- Límites conocidos: estos almacenes siguen sin reapertura: `pending-proposal-store`,
  `session-detection-quality-store`, `pilot-metrics-store`, `halloween-store`, `price-history-store`, los dos de
  `price-seed-cache-store`, `persistent-catalog-cache` y `managed-assets-pointer`; `path-index-kv` solo tiene
  `onabort`. Una transacción o un `open` de los almacenes de sesión que no dispara ningún evento sigue bloqueando
  la cola del ciclo de vida. `replaceLiveJournal` puede tener el mismo problema de escritura aplicada y contestada
  como fallida (no reproducido). Una reapertura que sale bien no deja registro en el almacén de coordinación ni en
  el backend de ficheros de Hebra. Una escritura de diagnóstico abandonada por timeout puede completarse tarde con
  datos viejos (solo afecta al diagnóstico). Durante la caída, `live_open` responde `source_conflict` y el addon de
  Nexus 0.7.0 deja de leer inventario hasta cambiar de contexto de juego; el reintento llega con el addon 0.7.1,
  sin publicar. (Aclaración del 7 oct 2026, posterior: el addon 0.7.1 se integró en el `main` de su repo y se
  publicó como release `0.7.1` ese mismo día, después de esta versión.)
- Tests: pruebas nuevas para la reapertura de conexiones, la caída del almacén de sesión, la escritura aplicada y
  contestada como fallida, y el relevo del productor.

## Release beta 0.6.7 - precio del saco de Halloween para el addon del juego

[Canal 0.6.7 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.7);
**instalación/runtime pendiente**. Tag `0.6.7` sobre `d82bc09` (atestación del candidato `3b72983`), árbol
`618bdbda63699bf9266967ed86cb1aa9e603fe57`. Gate local previo: `check` 8/8 (5044 tests, 319 archivos, ninguno
saltado), guardrails 25/25 y `release:preflight` en verde. Una primera corrida sobre `c32f941` salió en rojo
(7/8): el censo de observabilidad listó 12 fronteras sin revisar del commit del precio; `3b72983` las revisó
sin cambiar decisiones previas ni tocar `src/`, y el gate se repitió entero. El benchmark H6 y su sabotaje no se
corrieron en local; los corre la CI de `main`. El workflow de release (run 37654267741) terminó en success y
`release:brat-verify` verificó los ocho assets reales. [ESTADO](ESTADO.md) separa esa evidencia de lo pendiente
(instalación en Hebra y Obsidian, y el precio pintado en el juego).

- Precio del saco en el juego: el plugin sirve al addon el precio público del saco de Halloween (objeto 36038)
  por una extensión nueva del puente, `price1`: neto de comisión, por unidad y por stack de 250, en venta
  inmediata y publicando. El neto del stack lo calcula el plugin sobre el total, no multiplicando el unitario.
- Frescura: la cotización se refresca cada 120 s, que es lo que declara la API pública del bazar, solo con una
  sesión live activa y un addon suscrito; sin esas dos condiciones no hay peticiones por este motivo. A los
  600 s sin refresco viaja como caducada y sin cifras.
- Compatibilidad: el contrato está en `docs/SPEC-puente-ingame.md`. `farm1` no cambia. Lo pinta el addon de
  Nexus 0.7.0, que no está publicado en su `main` (aclaración del 7 oct 2026, posterior: el addon se integró en
  el `main` de su repo y se publicó como release `0.7.1` ese mismo día, después de esta versión); un addon
  anterior ignora el anuncio y no cambia nada.
- Sin verificar en el runtime real: el envío del precio no se ha probado en Hebra ni en Obsidian con el juego
  abierto.
- Fuera de esta versión: la recuperación ante la caída del almacén local (incidente del 7 oct 2026 en Hebra)
  sigue en revisión y sale aparte.
- Tests: pruebas nuevas para `price1` (protocolo, servidor del puente, proyección y cotización del saco).

## Release beta 0.6.6 - las sesiones anteriores muestran sus monedas y el valor incluye el oro observado

[Canal 0.6.6 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.6);
**instalación/runtime pendiente**. Tag `0.6.6` sobre `89f4532` (atestación del candidato `e02372d`), árbol
`40cca5cf2f733a5f0db25bd3b8170af3aebd9e8b`. Gate local previo: `check` 8/8 (5004 tests pasados y 1 saltado,
`src/host/hebra/bundle.test.ts`, que solo corre con el bundle de Hebra construido), guardrails 25/25 y
`release:preflight` en verde. El benchmark H6 y su sabotaje no se corrieron en local; los corre la CI de
`main`. El workflow de release (run 37643557499) terminó en success y `release:brat-verify` verificó los
ocho assets reales. [ESTADO](ESTADO.md) separa esa evidencia de lo pendiente (instalación en Hebra y
Obsidian, y las monedas con datos reales).

- Sesiones anteriores con monedas: en la pestaña Sesión, cada sesión anterior muestra también sus monedas
  observadas, debajo de las teselas de objetos, con el formato de la sesión actual (el oro como dinero, el
  resto con signo). No hay tope. Una sesión sin monedas no pinta nada.
- Valor: «Valor estimado» y la gráfica de valor incluyen el oro observado cuando la sesión ha tenido el oro
  cubierto. Las demás monedas no se convierten a cobre. «Por hora» sigue contando solo objetos. Las notas de
  sesión antiguas no cambian.
- Origen de las monedas: el addon de Nexus 0.6.0, que lee la cartera del juego. Con un addon anterior el
  plugin se comporta como hasta ahora (monedas «sin cobertura»). No hay consulta nueva a la API de cuenta.
- Límites conocidos: una moneda que la cuenta nunca ha tenido no tiene clave en el juego, así que su primera
  aparición es línea base y esa primera ganancia no se cuenta. El lector solo funciona con el binario del
  juego del perfil vigente; tras un parche de GW2 objetos y monedas quedan sin lectura hasta revalidar.
- Documentación: recibo de la validación en vivo de la ruta de cartera
  (`docs/audit/loot-wallet-probe/receipt-live-2026-10-07.json`) y `docs/SPEC-live-loot.md` actualizada.
- Tests: el fixture de wire `src/alerts/__fixtures__/live1.json` se sincroniza con el del addon y un test
  nuevo pasa esas tramas por el plugin entero.

## Release beta 0.6.5 - las sesiones anteriores muestran también sus objetos

[Canal 0.6.5 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.5);
**instalación/runtime pendiente**. Tag `0.6.5` sobre `80cac14`, árbol verificado
`e60599d46b0f1b8ad6ce8be110f4909271c645b0`: `check` 8/8 (4978 tests, 315 archivos), guardrails 25/25
(320 tests, 29 archivos), benchmark H6 con su sabotaje en rojo, `release:preflight` y
`changelog-entry.mjs 0.6.5`, todo en verde. El workflow de release (run 37604343164) terminó en success y
`release:brat-verify` verificó los ocho assets reales. [ESTADO](ESTADO.md) separa esa evidencia de lo
pendiente (instalación en Hebra y Obsidian y las teselas con iconos reales).

- Sesiones anteriores con objetos (petición de David del 7 oct 2026, tras ver el bloque en la 0.6.4: «en las
  sesiones anteriores quiero ver también los objetos»): en la pestaña Sesión, cada sesión anterior muestra
  también sus objetos, con las mismas teselas de icono y cantidad que la rejilla «Objetos» de la sesión
  actual.
- Qué se pinta: solo objetos, no monedas, con cantidad neta distinta de 0. El orden es el de la rejilla de
  arriba: por valor estimado, con los consumidos (cantidad negativa y en rojo) al final. Hay hasta 12
  teselas por sesión. Si hay más, una celda final «+N» cuenta los objetos distintos que faltan. Una sesión
  sin objetos no tiene rejilla. El texto «N objetos» de la fila se queda.
- Nombre e icono salen de la caché local del catálogo, sin peticiones de red nuevas (`getLiveSessionEntity`,
  que lee la caché una vez por objeto y en un solo lote). Un objeto que no esté en esa caché sale como
  «Objeto <id>» con «?» hasta que una sesión activa lo resuelva.
- Coste: la lista sigue leyéndose solo al abrir el bloque y al terminar o arrancar una sesión con el bloque
  abierto. Con el bloque cerrado no se pregunta por ningún objeto. Solo se resuelven los de las 10 sesiones
  de la página visible.
- Ficheros: `src/ui/live-session-panel.ts`, `src/sessions/live-session-history.ts` (la entrada del historial
  lleva la lista de objetos; `liveItemRank` pasa a compartirse entre las dos rejillas),
  `src/ui/live-session-copy.ts` y `styles.css`.

## Release beta 0.6.4 - el asesor de inventario muestra el histórico de precio de venta de cada objeto

[Canal 0.6.4 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.4);
**instalación/runtime pendiente**. Tag `0.6.4` sobre `322440a`, árbol verificado
`b8c884c6bec0f4b8f9812d319e988af9dc999b69`: `check` 8/8 (4966 tests, 314 archivos), guardrails 25/25
(320 tests, 29 archivos), benchmark H6 con su sabotaje en rojo, `release:preflight` y
`changelog-entry.mjs 0.6.4`, todo en verde. El workflow de release (run 37597747813) terminó en success y
`release:brat-verify` verificó los ocho assets reales. [ESTADO](ESTADO.md) separa esa evidencia de lo
pendiente (instalación en Hebra y Obsidian y la gráfica con datos reales de datawars2).

- Histórico de precio de venta (petición de David del 7 oct 2026: «una gráfica con el precio histórico de
  venta de los últimos meses para decidir visualmente si es buen momento»): al abrir «Detalles» de una fila
  del asesor de inventario hay un bloque «Histórico de precio de venta» con la gráfica del precio de ese
  objeto.
- Qué pinta: la oferta de venta más baja de cada día (lado `ask`), con la semilla diaria de datawars2, que
  llega hasta ayer. Hay tres ventanas: «3 meses» (marcada al abrir), «1 año» y «Todo». No hay deslizadores
  de rango. Debajo se ven el máximo, el mínimo y el último, con su fecha.
- Sigue siendo opt-in (decisión del 24 sep 2026): con el histórico de precios apagado, abrir «Detalles» no
  hace ninguna petición y el bloque ofrece «Activar histórico de precios». Con él encendido hay una petición
  por objeto abierto, por el turno único de descargas de datawars2 y su caché de 24 h
  (`ensurePriceHistorySeed` en `src/runtime/tyrian-companion-core.ts`, que no mueve la selección del panel
  de precios).
- Estados del bloque: histórico apagado, cargando, gráfica, sin datos para el objeto y fallo de descarga con
  «Reintentar». La gráfica se monta al abrir «Detalles» y se desmonta al cerrar. El repintado de la pestaña
  no la reconstruye ni repite la descarga.
- Dibujo estrecho: por debajo de 480 px de ancho del bloque (paneles estrechos, Hebra en iPhone) la gráfica
  usa un dibujo compacto cuyo ancho sigue al medido, para que las etiquetas de los ejes midan unos 11 px.
  Antes quedaban en 2,9 px a 280 px. El ancho se mide una vez, al abrir «Detalles».
- Gráfica compartida (`src/ui/price-history-chart-model.ts` y `src/ui/price-history-chart-view.ts`): el eje
  de fechas ya no repite la misma etiqueta dos veces. Cuando el mes se repetiría, pasa a día y mes. Afecta
  también al panel de precios y al bloque de nota, que por lo demás no cambian.
- Ficheros: `src/ui/inventory-advisor-price-history-block.ts` (nuevo), `src/ui/inventory-advisor-view.ts`,
  `src/ui/inventory-advisor-item-view.ts`, `styles.css` y `src/core/i18n-runtime-catalog.ts`.

## Release beta 0.6.3 - la pestaña Sesión lista las sesiones anteriores y los avisos de drop ya se deciden

[Canal 0.6.3 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.3);
**instalación/runtime pendiente**. Tag `0.6.3` sobre `fe4ee83`, árbol verificado
`8d2fea7beb0d0e6b1fb2086b73a421d9a9559c50`: `check` 8/8 (4925 tests, 312 archivos), guardrails 25/25
(320 tests, 29 archivos), benchmark H6 con su sabotaje en rojo, `release:preflight` y
`changelog-entry.mjs 0.6.3`, todo en verde. El workflow de release (run 37593735963) terminó en success y
`release:brat-verify` verificó los ocho assets reales. [ESTADO](ESTADO.md) separa esa evidencia de lo
pendiente (instalación en Hebra y Obsidian y sesión real de juego con la 0.6.3).

- Sesiones anteriores (petición de David del 7 oct 2026): al final de la pestaña Sesión, debajo de la
  cronología, hay un bloque plegado «Sesiones anteriores». Al abrirlo lista las sesiones en vivo guardadas,
  de la más reciente a la más antigua: día, hora de inicio y de fin, duración, valor estimado guardado y
  número de objetos. Es solo lectura y se muestra de 10 en 10. La sesión que ya se muestra arriba no se
  repite en la lista.
- Cuándo se lee la lista: al abrir el bloque y cuando termina o arranca una sesión con el bloque abierto,
  nunca en cada refresco, porque esa lectura recorre todas las notas de la biblioteca.
- Ajuste «Avisarme de un drop desde»: dejar el campo vacío equivale a 0 y avisa de cualquier drop con
  precio. Antes un campo vacío se rechazaba sin guardarse y el umbral seguía en el valor anterior (5 oro
  por defecto).
- Avisos de drop en la sesión en vivo: un objeto sin cotización en el bazar ya no deja sin decidir su propio
  aviso ni el de los objetos con precio que llegaron en la misma lectura.
- Causa: la API de precios responde 404 cuando ningún id del lote cotiza y 206 cuando solo cotizan algunos,
  y las dos respuestas abortaban o saltaban el lote entero. Esos avisos se quedaban en espera hasta el
  cierre de la sesión. Se midió en dos sesiones reales (3 de 10 drops y 2 de 7).
- Arreglo: el objeto sin cotización queda como «sin precio» en el momento y los demás se deciden con su
  precio.

## Release beta 0.6.2 - una sesión en vivo real ya guarda su nota y deja de bloquear al addon

[Canal 0.6.2 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.2);
**instalación/runtime pendiente**. Tag `0.6.2`, commit
`0e922079a0e73f8ce1904af7f4a9f5ad5d0cb1cd`, árbol `c3ce64fe4faa9e473c5fddc0d2ebcf1db5758888`:
`check` 8/8 (4909 tests, 311 archivos), guardrails 25/25 (319 tests, 29 archivos), benchmark H6 con su
sabotaje determinista, `release:preflight` y `changelog-entry.mjs 0.6.2`, todo con exit 0. La
[CI de main](https://github.com/fodaveg/tyrian-companion/actions/runs/37582236342) y el
[workflow de release](https://github.com/fodaveg/tyrian-companion/actions/runs/37582252535) pasaron
y `release:brat-verify` verificó los ocho assets reales. [ESTADO](ESTADO.md) separa esa evidencia de
lo pendiente (instalación en Hebra y Obsidian y sesión real con Nexus).

- Qué se veía: con el juego abierto y el addon de Nexus conectado, el botón «Iniciar sesión» de la
  pestaña Sesión seguía deshabilitado y el addon mostraba `Inventory: another source owns the session`.
- Causa: la nota de una sesión en vivo real se rechazaba siempre como evidencia inválida
  (`invalid_live_evidence`). El tiempo observado se suma en el reloj del addon, contado desde que lee su
  línea base, y el validador lo acotaba con los sellos de recepción del plugin sin tolerancia; bastaba 1 ms
  de diferencia. Sin nota no hay recibo (`summaryReceipt`), y una sesión terminada sin recibo impide iniciar
  la siguiente y hace que el plugin responda `source_conflict` al addon. Los tests estaban en verde porque
  sus fixtures sellaban la línea base tan rápido como las muestras.
- Arreglo: el tiempo observado publicado (nota y exportación) se acota a la ventana fuera de los huecos,
  y el fin publicado de la sesión es el mayor entre `endedAt` y la última observación. El registro guardado
  no se reescribe y el validador no cambia.
- Además: cada cambio de presencia del juego repinta las vistas abiertas (antes el panel parado se quedaba
  con «Abre Guild Wars 2…» tras conectar el addon); cuando la nota de una sesión en vivo no se guarda, el
  registro de diagnóstico lleva el `status` y la `reason` del escritor; y un manifiesto de assets gestionados
  ilegible se reporta por el canal de fallos del adaptador de Hebra en vez de callarse (sigue contando como
  huella).
- Efecto en una instalación atascada: al cargar la 0.6.2, la sesión terminada pendiente guarda su nota en
  la carga o en el siguiente latido y deja de bloquear; no se pierde ni se descarta ningún dato.
- Límite: «Tiempo con objetos observados» puede salir unos milisegundos por debajo de lo que contó el addon.

## Release beta 0.6.1 - los objetos de una sesión restaurada recuperan nombre e icono

[Canal 0.6.1 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.1);
**instalación/runtime pendiente**. Tag `0.6.1`, commit
`7353b6ce4a3811b36bbfce1410d607b312a31b82`, árbol `e24684ef72141cd7282afb3d8c0b2d083934562e`:
`check` 8/8 (4900 tests pasados, 1 omitido, 310 archivos), guardrails 25/25, benchmark H6 con su
sabotaje rojo, `release:preflight` y `changelog-entry.mjs 0.6.1`, todo con exit 0. La
[CI de main](https://github.com/fodaveg/tyrian-companion/actions/runs/37510020140) y el
[workflow de release](https://github.com/fodaveg/tyrian-companion/actions/runs/37510024143) pasaron
y `release:brat-verify` verificó los ocho assets reales. [ESTADO](ESTADO.md) separa esa evidencia de
lo pendiente (instalación en Hebra y Obsidian y sesión real con Nexus).

- Qué se veía: tras recargar el plugin, la rejilla «Objetos» y la cronología de una sesión restaurada
  mostraban casillas con «?» y «Objeto <id>» en lugar del icono y el nombre. Ya ocurría en 0.5.0, aunque
  allí pasaba desapercibido.
- Causa: el nombre y el icono solo vivían en memoria y los rellenaban las observaciones en vivo; tras
  recargar, nada los volvía a rellenar.
- Arreglo: al pintar, el panel lee nombre e icono de la caché local de catálogo, con cualquier
  antigüedad. No se hacen peticiones al cargar ni al pintar; la red sigue naciendo solo tras una
  observación en vivo.
- Límite: un objeto que nunca estuvo en la caché sigue como «Objeto <id>» hasta la siguiente observación.

## Release beta 0.6.0 - pestaña Sesión y ajustes simplificados

[Canal 0.6.0 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.6.0);
**instalación/runtime pendiente**. Tag `0.6.0`, commit
`bffb6fa9ecac20451d1adaa4cd3f9d0b2b847473`, árbol `bd7bc4a0b2cda6cd633ade916347c023a51e2f4c`:
`check` 8/8 (4895 tests/309 archivos) sobre ese árbol; guardrails y benchmark H6 solo sobre el
árbol anterior `7e6802e` (`02f769b`), porque entre ambos solo cambió este archivo. La
[CI de main](https://github.com/fodaveg/tyrian-companion/actions/runs/37501082514) y el
[workflow de release](https://github.com/fodaveg/tyrian-companion/actions/runs/37501092628) pasaron y
`release:brat-verify` verificó los ocho assets reales. [ESTADO](ESTADO.md) separa esa evidencia de
lo no verificado: instalación en Hebra y Obsidian, y una sesión real con el addon de Nexus.

- **Pestaña Sesión.** Cabecera de una línea con estado y un botón «Iniciar sesión» / «Terminar
  sesión». La sesión sigue abriéndose y cerrándose con la conexión al juego; el botón corta la
  sesión en curso o abre otra a mano, por las mismas acciones que ya usaba la paleta. Tras
  terminar a mano, el arranque automático no reabre otra mientras dure la misma conexión del juego.
- **Qué se ve.** «Valor estimado» y «Por hora» (solo si hay tasa elegible), rejilla de objetos con
  la cantidad neta, monedas observadas, una gráfica de valor con los huecos de lectura marcados y
  la cronología plegada (lo último arriba, de 50 en 50).
- **Qué deja de pintarse en la pestaña.** Sesión anterior de cuenta y su recuperación, selector de
  sesión guardada, pestañas Cronología/Resumen, coberturas, «Detalles», paginación, selector
  CSV/JSON con «Exportar», gráfica de cantidad y «Datos de la gráfica», huecos en lista, objetos
  valiosos, comparar tandas, preparar la próxima tanda y sesiones anteriores de cuenta. Los datos,
  las notas de sesión, los avisos y el historial durable se conservan. Dos comandos nuevos, sin
  interfaz propia, exportan «la sesión actual (CSV)» y «la sesión antigua guardada», disponibles
  solo si hay algo que exportar; el historial se exporta desde Ajustes → Mantenimiento.
- **Sesión antigua.** Si una sesión anterior de cuenta impide abrir una nueva, la pestaña lo dice
  en una línea; el descarte solo se ofrece si la acción existente está disponible.
- **Ajustes en una página.** Modo, clave de API, carpeta de salida, aviso del juego (con su token
  mientras está activo), umbral de caída, webhook y objetivos legendarios; un bloque «Mantenimiento»
  plegado con historial durable, histórico local de precios (solo el interruptor), registros de
  diagnóstico y assets gestionados. Las demás filas dejan de verse y conservan su valor guardado.
- **Hebra.** El botón principal (`mod-cta`) vuelve a salir con relleno: su regla perdía contra el
  reset de botones de la aplicación.

## Release beta 0.5.0 - sesiones de inventario observado con Nexus

[Canal 0.5.0 publicado](https://github.com/fodaveg/tyrian-companion/releases/tag/0.5.0);
**instalación/runtime pendiente**. Tag `0.5.0`, commit
`d5acce0a9d2c9d34f537b20df4380a1a2ee85b61`, árbol
`79381f36eb42e1eb644e409abe9f19765bf4952a`: check 8/8 (4863 tests/307 archivos), guardrails 25/25,
benchmark H6 y sabotaje rojo, paquete e integridad verificados. La
[CI de main](https://github.com/fodaveg/tyrian-companion/actions/runs/37447940061) y el
[workflow de release](https://github.com/fodaveg/tyrian-companion/actions/runs/37449142919) pasaron;
el contrato BRAT verificó los ocho assets reales. [ESTADO](ESTADO.md) distingue esa evidencia del
árbol documental posterior y de la QA real pendiente.

- **Sesiones sin clave API.** Nexus aporta observaciones locales; la sesión sigue la conexión al
  juego, con diez minutos de gracia cuando se pierde presencia. La API autenticada queda para
  acciones manuales de inventario/cartera y comprobación explícita de conexión. Catálogo y precios
  públicos siguen disponibles sin clave.
- **Timeline, resumen y gráfica desde el mismo ledger.** Se conservan incrementos positivos y
  cambios negativos con causa desconocida, cobertura y huecos de lectura. Baseline y rebaseline
  no cuentan como adquisiciones. Un precio ausente no convierte un objeto en valor cero ni
  invalida por sí solo una cantidad observada.
- **Plantilla de build declarada y comparación live.** La preparación permite pegar una plantilla
  GW2 y etiqueta opcional, capturadas al solicitar el inicio sin afirmar que esa configuración esté
  equipada ni incluir equipo/stats. Editarlas después no cambia la sesión; una entrada inválida se conserva y
  la nueva sesión sigue con configuración desconocida. Notas y exportación guardan la declaración.
  La comparación separa historial API, bolsas observadas/netas y tasas sobre tiempo cubierto; exige
  dos completas por grupo y deja la activa provisional. La publicación y sus checks no certifican
  instalación ni ejecución real en los clientes.
- **Guardado y exportación.** El runtime live y las notas schema 7 conservan observaciones y texto
  humano. La exportación de la sesión activa es una instantánea de lo guardado hasta ese momento;
  el historial y su exportación muestran sesiones guardadas por separado, sin truncar el ledger
  a las filas visibles de la UI.
- **Intenciones y recibos de avisos guardados.** La intención se guarda con la observación y se
  reclama antes del envío, sin inventar identidad de cuenta. Un reinicio con entrega ambigua
  conserva «no confirmada» y no vuelve a emitir automáticamente: una caída entre reclamar y enviar
  puede dejar un aviso no mostrado, sin ocultar su registro. Guardar el registro no garantiza la
  entrega externa.
- **Compatibilidad de datos anteriores.** Los registros API conservan identidad y evidencia. La
  transferencia de un runtime legacy al archivo local de solo lectura no fabrica un fin de sesión
  ni recaptura la API; el archivo sigue legible/exportable y Nexus parte de su propia baseline.
- **Reloj coherente durante la gracia.** Si se pierde la presencia agregada, duración y objetivo
  quedan provisionalmente acotados a la última presencia. Recuperarla restaura el reloj declarado;
  perder solo la fuente de objetos, con Blish todavía en gameplay, no inventa una pausa del jugador.

Nexus es el productor requerido en Fedora/GE-Proton y Windows; Blish HUD conserva panel/avisos en
Windows y requiere Nexus local. El lector pasivo está limitado al perfil/build admitido, sin operar
el juego. Su DLL requiere actualización manual; no hay autoactualización del addon. Los cambios
observados no son eventos causales ni una reconstrucción completa de todo lo obtenido entre muestras.

Límites de 0.5.0: el lector nativo no cubre cartera/monedas, MF verificado ni huecos libres; esas
señales permanecen desconocidas. La preparación MF manual declara su origen y MagicFinder/Reffect
sigue siendo una ayuda externa. Siguen pendientes carga/arranque real de Nexus, sesión completa en
Fedora y Windows, reapertura del Hebra canónico e instalación/actualización BRAT/Obsidian. Las pruebas
de código y builds no acreditan esa QA. Véanse [contrato live1](SPEC-live-loot.md) y [BETA](BETA.md).

## Release beta 0.4.0 - objetivos y comparación de tandas, con panel de farmeo en Nexus y Blish HUD

- **El espacio urgente es el de las bolsas del personaje que farmea.** Un banco vacío ya no oculta
  unas bolsas llenas, y desconocer el banco no invalida una lectura conocida del personaje. La
  identidad válida comunicada por el addon tiene prioridad; en su ausencia se indica la inferencia
  del personaje reciente. Venta cuenta los huecos que libera en esas bolsas.
- **Bolsas/h y oro/h tienen muestras independientes.** Una cotización ausente no elimina una tanda
  con bolsas y duración conocidas. Las comparaciones distinguen presencia pura o mixta en el
  laberinto, configuración de build y condiciones registradas, y muestran tamaño y dispersión de
  la muestra sin atribuir causalidad a una build.
- **Bolsas observadas y bolsas netas al cierre son métricas distintas.** Abrir o gastar bolsas no
  reemplaza el contador observado por el neto final. El total obtenido entre lecturas sigue sin
  poder reconstruirse a partir de instantáneas de cuenta.
- **Objetivos opcionales de bolsas o duración y preparación de la tanda.** El objetivo se conserva
  para esa sesión y se guarda su resultado. La estimación por bolsas necesita suficientes lecturas
  recientes; los recordatorios de comida y utilidad son manuales y el Hallazgo mágico se etiqueta
  como parcial.
- **Panel de solo lectura en Nexus y Blish HUD 0.4.0.** Muestra medición, duración, bolsas, ritmo,
  huecos, objetivo y antigüedad de cada lectura sin cambiar de aplicación. La extensión optativa
  `farm1` del protocolo v3 mantiene los avisos anteriores y separa la caducidad del transporte de la
  antigüedad de la API. Actualizar el addon es necesario para ver el panel.

Límites: la API no es un feed de botín ni una señal de AFK; los buffs temporales no se verifican.
MagicFinder/Reffect se documenta como complemento, sin integración automática ni compatibilidad real
certificada. Carga y sesión completa con Hebra/Nexus en Fedora y Blish HUD en Windows pendientes.
La publicación del canal no acredita instalación ni ejecución en BRAT/Obsidian reales.

## Release beta 0.3.4 - iniciar justo después de parar ya no falla, y «Capturar ya» responde al pulsarlo

- **Iniciar una sesión poco después de parar la anterior ya no termina en «No se pudo iniciar la
  sesión».** Al acabar una parada, la detección asistida vuelve a armarse con una lectura completa
  de la cuenta que tarda unos 30 s; un inicio pulsado en ese rato reaprovechaba esa lectura, que había
  empezado antes que él, y la sesión rechazaba una línea base anterior a su propia petición. Ahora el
  inicio espera a que esa lectura termine y hace la suya: puede tardar más, pero ya no falla (`d040fd8`).
- **Lo mismo en la parada forzada con «Capturar ya»**: la instantánea final ya no reaprovecha una
  lectura de la detección que empezó antes de pedir la parada (`1b4f50a`).
- **Un rechazo de ese tipo deja su motivo en el registro local** (`invariant_violation`, etc.) en vez
  de un `Error` sin más.
- **«Capturar ya» responde al pulsarlo**: el botón se desactiva y dice «Capturando la instantánea
  final…» mientras dura la captura, y si falla, la tarjeta lo dice («No se pudo completar la acción
  de sesión.») en vez de no mostrar nada (`1162e7a`, `371a358`).
- **El título de la vista en español es «Acompañante de Tyria»** (antes «Acompañante de Tyrian»).

Límites: no comprobado en Hebra ni en Obsidian reales antes de publicar.

## Release beta 0.3.3 - «Comprobar conexión» funciona en modo consulta y la paleta de Hebra dice por qué un comando no está disponible

- **En modo consulta, «Comprobar conexión» consulta la clave y la cuenta** (`tokeninfo` y `account`) y
  la fila de la clave en Ajustes muestra el resultado real. Antes no hacía ninguna petición, mostraba
  el aviso de consulta y la fila seguía en «Sin comprobar. No se ha realizado ninguna petición de red.».
- **Lo que una cuenta conectada pone en marcha sigue siendo del recolector**: en consulta la
  comprobación no arma la detección asistida, no revisa sus propuestas pendientes ni activa la
  observación de Halloween, y no arranca ningún sondeo ni el latido de `Collector status.md`. Al pasar
  a recolector se comprueba otra vez y todo eso arranca allí, como antes.
- La sincronización de inventario en consulta no necesita comprobar la conexión antes: su captura
  verifica la clave por su cuenta. No cambia.
- **En Hebra, un comando de la paleta que no está disponible dice por qué** («Haz una vista previa
  válida primero.», «Vincula una clave API en Ajustes.»…) en vez del genérico «no está disponible
  ahora». Obsidian no cambia: oculta esos comandos.
- **En modo consulta, la fila de la clave sin comprobar ya no afirma que no se ha hecho ninguna
  petición** (una sincronización o un «Analizar» piden `tokeninfo` por su cuenta): dice «Sin
  comprobar. Pulsa Comprobar conexión para validar la clave.». En recolector el texto no cambia.

Límites: no comprobado en Hebra ni en Obsidian reales antes de publicar.

## Release beta 0.3.2 - en Hebra, «Abrir carpeta de registros» explica por qué no está disponible

- **En Hebra, «Abrir carpeta de registros» ya no termina en «La acción de diagnóstico no se pudo
  completar».** Allí los registros viven en IndexedDB y no hay carpeta que abrir, así que el botón
  sale desactivado con su motivo: «Aquí no hay carpeta de registros. Copia un extracto o crea un
  paquete de soporte.» (`43fa066`).
- En Obsidian no cambia nada: la carpeta de registros se resuelve y el botón se comporta como antes.

Límites: no comprobado en Hebra ni en Obsidian reales antes de publicar.

## Release beta 0.3.1 - el inventario se actualiza a mano en cualquier instalación, también en modo consulta

- **En modo consulta funcionan las acciones manuales de inventario**: actualizar el asesor, previsualizar
  y aplicar la sincronización de inventario y la de cartera, desde su botón o su comando, y «Cargar
  lista» de las legendarias en Ajustes. Cada una consulta la API y escribe las notas igual que en el
  recolector, solo en esa ejecución. Antes se negaban con «modo consulta» (`908d725`, `faba5b4`).
- **Sigue siendo solo del recolector** lo automático y lo que lo sostiene: el sondeo de la API, la
  nota `Collector status.md` y su latido, el puente del juego, los avisos, las sesiones y la detección.
  La sincronización de inventario en consulta no actualiza las Bases. La descarga de la siembra de
  precios y el botón Analizar de Venta siguen cerrados en consulta. En un dispositivo en consulta,
  «Iniciar sesión» y «Activar histórico de precios» aparecen desactivados con su motivo en pantalla,
  y el Acompañante se repinta al cambiar de modo (`ff5dbd4`, `09e32c6`).
- **Un Asesor que nunca se ha analizado lo dice** y nombra los dos botones que lo analizan, en vez de
  «Preparando la revisión local del inventario…» para siempre; en consulta los botones se pueden
  pulsar aunque no haya análisis previo (`219e3a7`, `faba5b4`).
- **El historial de sesiones acepta sesiones con ganancia neta negativa.** Un gasto observado puede
  dejar la sesión en pérdida; antes eso bloqueaba la lectura y la exportación de todo el historial.
  La suma de netos con signo se comprueba contra el desbordamiento (`eafee75`, `52beed0`).
- **El inicio automático de sesión no muestra avisos mientras la clave elegida no está disponible**
  (`c8bfec2`).
- **Ajustes visuales en Hebra que también llegan a Obsidian**: la tarjeta de sesión en reposo deja un
  solo hueco entre «Iniciar sesión» y «Botín», los botones de sincronía del Asesor ocupan la fila
  entera por debajo de 480 px, y el gráfico del bloque de precio conserva todo el ancho (`a3a471b`,
  `3031695`). En Hebra, Tyrian usa el icono de brújula (`3618455`).
- Los textos de Ajustes, del aviso de consulta y de Venta dejan de decir que consulta no usa la API.

Límites: en la web de Hebra 1.0.0, sin HTTP de plugin ni llavero, las acciones de consulta siguen sin
poder llamar a la API. No comprobado en Hebra ni en Obsidian reales antes de publicar.

## Release beta 0.3.0 - Tyrian Companion se instala en Hebra como plugin externo desde esta release de GitHub

- **Tyrian Companion se instala en Hebra como plugin externo, desde esta release de GitHub.** Se
  añade desde el listado de Hebra o con la URL del repo, igual que se instala con BRAT en Obsidian. El
  adaptador de Hebra vive ahora en este repo (`src/host/hebra/`), junto a `ObsidianHost`, escrito
  contra la API pública `hebra-plugin-api` 1.0.0 y nada interno de Hebra (`6ab0c52`).
- **La release publica 8 ficheros en vez de 5.** Además de los de Obsidian, se adjuntan `hebra.json`
  (generado desde `manifest.json`, con el sha256 de los otros dos), `hebra-main.mjs` y
  `hebra-styles.css` (`eb80e75`, `f95a0fb`).
- **En Hebra conserva los ajustes, los datos locales y la clave de API del módulo compilado, sin
  copiar nada.**
- **En la web de Hebra va en modo consulta.** Hasta que Hebra tenga relé, no hace llamadas a la API
  de GW2 ni descarga historial de precios, y la clave no se guarda entre recargas, porque Hebra 1.0.0
  no ofrece HTTP de plugin ni llavero en la web; el adaptador ya se degrada sin ellos (`f9a1a82`).

Límites: en Obsidian no cambia nada. No comprobado en Hebra ni en Obsidian reales antes de publicar.

## Release beta 0.2.20 - unas monedas que ninguna meta pide ya no marcan el plan de reservas como bloqueado

- **Una moneda de saldo desconocido o limitado que ninguna meta pide ya no bloquea el plan de
  reservas entero.** Es el caso de las monedas por recoger en la entrega del bazar cuando no se lee la
  cartera. La cobertura del plan cuenta todos los objetos y solo las monedas que alguna meta pide; la
  moneda que nadie pide conserva su propia cobertura, su aviso y sus asignaciones nulas
  (`cb61de4`, `dc53e08`).
- **Efecto visible en la nota de sesión.** Con la cartera sin leer completa y monedas en la entrega
  del bazar, `tc_reservation_status` deja de decir `blocked` y empieza por `complete`; un objeto de
  saldo desconocido sigue dando `blocked` (`e0d9264`).

Límites: las recomendaciones del asesor no cambian, ya iban por objeto desde la 0.2.19. No comprobado
en Obsidian real antes de publicar.

## Release beta 0.2.19 - el asesor ya no manda todo a «revisar» cuando hay monedas por recoger en el bazar

- **Con monedas pendientes de recoger en la entrega del bazar, el asesor mandaba casi todo el
  inventario a «revisar» con motivo «precio parcial».** El asesor no pide la cartera, pero la entrega
  del bazar sí se captura; con monedas en ella aparecía una moneda de saldo desconocido, eso dejaba el
  plan de reservas entero como bloqueado, y el asesor exigía el plan entero completo para recomendar
  cualquier objeto. Ahora la evidencia de cada objeto mira la cobertura de ese objeto, no la del plan
  entero: una moneda que el asesor no reserva ya no apaga vender, listar, vender al mercader ni
  conservar. El fallo estaba desde agosto y no dependía de la versión, solo de tener ventas por
  cobrar (`d3f5773`, `76aabe8`).

Límites: un objeto cuya propia cobertura no es completa sigue saliendo como «revisar». No comprobado
en Obsidian real antes de publicar.

## Release beta 0.2.18 - las descargas de precios van de una en una en todo el plugin

- **Nunca hay dos descargas de datawars2 a la vez, en ningún sitio del plugin.** Hasta ahora eso solo
  lo cumplían las pasadas de «Sincronizar inventario» y de «Actualizar» en Venta: el panel de precios,
  los bloques `tyrian-price-history` de las notas y la semilla de la regla de venta descargaban por su
  cuenta, así que cargar el panel durante una sincronización eran dos peticiones a la vez, y una nota
  con varios bloques de objetos distintos, una por bloque. Ahora todas pasan por un mismo turno. Lo que
  estás mirando (el panel y los bloques de nota) pasa por delante de las descargas pendientes de una
  pasada y espera solo a la que está en curso. Una descarga de pasada vuelve a comprobar, cuando le
  llega el turno, que el historial sigue activado y que el dispositivo no está en modo consulta. Al
  descargar el plugin, lo que esperaba turno termina sin pedirse (de `7349212` a `02c707d`).
- **Una descarga de semilla se pide una vez y no se reintenta.** Antes se reintentaba hasta dos veces
  ante un 429 o un 5xx, esperando lo que dijera el servidor, sin tope; con un solo turno para todo,
  esa espera habría parado el panel y las pasadas. Ahora esa respuesta es «sin semilla» en esa ocasión
  y una petición dura como mucho 10 segundos (`446bc5c`, `02c707d`).
- Para que una sincronización no se quede parada detrás de cargas del panel que no dejan de llegar,
  tras cuatro cargas del panel o de bloques de nota seguidas pasa una descarga de la pasada
  (`d0722db`).
- Sin cambio visible: el bucle que crea las carpetas de las notas de sesión usa el auxiliar común de
  `src/core/vault-folders.ts` (`43f2d0e`).

Límites: una carga del panel o de un bloque de nota espera a la petición que esté en curso, así que
puede tardar un poco más que antes cuando coincide con una pasada. Mientras llegan cargas del panel o
de bloques de nota, la pasada avanza más despacio; si una sincronización está esperando las semillas
de objetos nuevos, tarda más en terminar. En una pasada, un 429 o un 5xx deja ese objeto sin reintento
durante 24 horas, también cuando antes se habría recuperado al reintentar; el panel lo vuelve a pedir
si lo abres. No comprobado en Obsidian real; los bloques de nota se probaron llamando al mismo
servicio que usan, sin pintar el bloque.

## Release beta 0.2.17 - sincronizar ya no espera a refrescar los precios que ya tenía, el asesor deja de vender por nada y el panel de precios conserva el foco

- **«Sincronizar inventario» y «Actualizar» en Venta ya no esperan a refrescar las semillas de
  precios que ya tenían.** Esperan solo a las de los objetos que no tienen ninguna, para que un objeto
  nuevo siga saliendo con veredicto; las copias con más de 24 horas se usan tal cual y se refrescan al
  terminar la acción, de una en una, dentro del mismo tope de 25 descargas por acción. Nunca hay dos
  descargas a la vez. No descarga nada con el historial de precios desactivado ni en modo consulta, y
  solo tras una de esas dos acciones. «Analizar» sigue sin descargar (de `8bf3cfe` a `300080a`).
- **El asesor ya no recomienda «vender ya» por 0 cobre cuando listar deja algo.** Con mercader 0 y una
  oferta de compra que tras la comisión deja 0, ahora lista si listando se gana algo; en el resto de
  casos la regla del 10 % no cambia (`e7f2514`, `6d81ce6`).
- **El panel de precios conserva el foco y el valor de sus selectores, y la tabla accesible abierta,
  al repintar**; y un selector recién cambiado mantiene lo elegido mientras carga (`ea5bd97`,
  `cfbfd31`).
- Limpieza sin cambio visible: se retiran nueve exports sin uso en producción, el CSS y las 14 claves
  de traducción del panel de acciones retirado, el área de rejilla y el nodo oculto que quedaban de
  él; `chunks`, la creación de carpetas y la suma comprobada pasan de copias privadas a `src/core/`
  (de `cbfb64c` a `a7835df`).

Límites: con semillas vencidas, el análisis de esa acción usa los precios del refresco anterior; los
nuevos entran en el siguiente análisis. La primera sincronización con muchos objetos nuevos tarda como
antes, porque sus semillas sí se esperan. Si una acción empieza mientras la pasada de refresco de la
anterior sigue en curso, sus descargas esperan detrás (hasta 25 peticiones) y esa acción no deja pasada
propia. En el panel de precios, si el foco está dentro de la tabla accesible, un repintado lo pierde;
se conserva que esté abierta. Nada de este lote se ha comprobado en Obsidian real; el foco se verificó
con un DOM simulado.

## Release beta 0.2.16 - las vistas dejan de reconstruirse enteras al teclear, al sincronizar y al repintar

- **El buscador del asesor de inventario ya no reconstruye la lista en cada tecla.** Calcula el
  alcance y el orden una vez por cambio de datos, de alcance o de orden; una tecla solo filtra y
  mueve los elementos de fila ya construidos, y el cuerpo de «Detalles» de una fila se monta al
  abrirla y se quita al cerrarla. Con 1.371 filas en un DOM simulado: 18.110 elementos al montar en
  lugar de 36.144, y por tecla 0 ordenaciones y 0 filas creadas en lugar de 3 ordenaciones y todas las
  filas visibles. Lo que se ve no cambia (`3505153`). Si llegan otros grupos con la misma versión de
  contenido, la siguiente tecla ya filtra los datos nuevos (`e947fb4`).
- **Los avisos de progreso de una sincronización de inventario ya no vacían y reconstruyen la pestaña
  de Venta**, y la pestaña de Inventario repinta una vez por fotograma de su propia ventana en lugar
  de una vez por nota escrita. Con 40 notas, la pestaña de Venta se reconstruía 43 veces durante la
  ejecución y 44 al terminar; ahora 0 y 1 (`6d286ac`).
- **El panel de precios construye su gráfico y su tabla diaria solo mientras está desplegado.** Con
  120 días de historial, un panel cerrado conservaba 1020 nodos tras cada repintado; ahora 0. El zoom
  del gráfico se conserva al repintar (`8173abf`).
- **La pestaña Companion mantiene montados el historial de sesiones y la lista de botín en vivo entre
  repintados.** Un repintado con el mismo historial no construye ninguno de sus nodos, y una sesión
  nueva o un objeto nuevo construyen solo sus propias filas (`3193166`, `c3c5e56`, `148c028`).

Límites: la búsqueda de página del navegador no encuentra el texto de «Detalles» de una fila cerrada
ni la abre; es una renuncia deliberada, porque mantener esos cuerpos montados conservaría la mitad de
los nodos que se quitan. Las vistas de Obsidian no tienen búsqueda de página, así que solo afecta a la
versión web de Hebra. El historial de sesiones sigue sin paginar. Los recuentos de nodos se midieron
en tests con un DOM simulado y datos sintéticos, no en Obsidian real.

## Release beta 0.2.15 - el asesor clasifica una vez por análisis y la sincronización lee menos

- **El asesor clasifica la cuenta una vez por análisis.** El flujo propio (análisis, descarte y
  presentación) volvía a clasificar y a verificar lo que él mismo acababa de calcular: tres
  clasificaciones por análisis y una más cada vez que la vista se releía con otro orden o filtro.
  Ahora clasifica una vez una copia propia y congelada de la entrada y la reconoce por identidad;
  reordenar o filtrar ya no reclasifica. Lo que llega de fuera (una copia, un clon, un resultado
  guardado) se sigue reclasificando y verificando entero, como antes (`bd386d3`, `3ccd810`).
- El contexto de un análisis ya no se puede alterar una vez creado: se entrega congelado, con su
  plan de reservas y sus listas de posiciones. Cierra un hueco de la 0.2.14 que no era alcanzable
  desde los datos de la cuenta (`1035992`).
- **La profundidad de mercado se pide de dos lotes en dos.** Los lotes de 200 objetos de
  `commerce/listings` iban de uno en uno; ahora van hasta dos a la vez. Un lote que falla solo deja
  sin profundidad sus propios objetos, y tras un 429 no se piden los lotes que aún no han empezado,
  igual que antes (`cddec7c`).
- **La vista previa de la sincronización lee las notas de ocho en ocho** y no vuelve a interpretar
  una nota cuyo texto es idéntico al de la vista previa anterior. Se siguen leyendo todas las notas
  en cada vista previa, y la escritura no cambia: relee cada nota justo antes de tocarla (`11f9ab1`).
- **El historial de sesiones deja de leer todo el vault en cada carga.** En Obsidian recuerda en
  memoria lo que leyó de cada nota y solo relee las que Obsidian le dice que han cambiado;
  «Actualizar historial» lo relee todo. La exportación y el borrado de privacidad siguen leyendo
  todas las notas siempre. Un host que no garantiza avisar de cada cambio (Hebra hoy) sigue releyendo
  todo, como antes: el puerto `TyrianVault` gana el campo opcional `reportsEveryChange` (`cfecb9b`).
- Los hashes de las Bases empaquetadas se calculan una vez por bundle en lugar de en cada inspección
  (`40dda59`).

Límites: los recuentos y tiempos de este lote se midieron en Linux con Node 22 y datos sintéticos de
1.371 objetos o notas, no en Obsidian real. Si otro programa edita una nota de sesión y Obsidian no
lo detecta, el historial muestra datos viejos hasta pulsar «Actualizar historial». La lista de
seguimiento de precios no cambia: reescribir sus 400 filas cuesta unos 16 ms.

## Release beta 0.2.14 - el asesor ya no queda en «no válido» por una pila mayor que la oferta ni por dos «Conservar», y captura cuatro inventarios a la vez

- **Una pila mayor que la oferta de compra ya no invalida el análisis.** Sin profundidad de mercado
  completa, un objeto con más unidades que la oferta de compra y hasta el doble (por ejemplo 15
  unidades con una oferta de 10) dejaba el análisis entero en «no válido»: el verificador del
  resultado repasaba «listar» antes que «vender» y exigía vender el sobrante. Pasaba también con
  varias pilas del mismo objeto y con una orden de compra activa. El clasificador no cambia; el
  verificador ahora descuenta primero lo vendido y rechaza además dos cosas que antes aceptaba:
  listar la pila entera cuando la oferta absorbe parte y vender menos de lo que la oferta absorbe
  (`7cc6266`).
- **Dos o más objetos en «Conservar» ya no dejan el asesor en fallo permanente.** Las preferencias
  guardan las excepciones ordenadas por su identificador y el clasificador las exige ordenadas por
  objeto; con dos excepciones el análisis fallaba más o menos una de cada dos veces con «La
  actualización del inventario falló de forma inesperada» (`inventory_advisor_input_invalid`) y
  seguía fallando mientras estuvieran guardadas. Ahora se ordenan al componer la entrada del
  clasificador; las preferencias ya guardadas funcionan sin migración (`9d36800`).
- **«Conservar» y el editor de preferencias dicen la verdad sobre si guardaron.** «Conservar»
  mostraba «No se pudo guardar» aunque había guardado, y el editor quedaba bloqueado tras cada
  guardado hasta volver a cargar. Ahora la sesión que escribe sigue utilizable, una escritura que
  llega con la sesión atrasada recarga y reintenta una vez, y si de verdad no se guardó el editor lo
  dice (`191ba71`). Cargar las preferencias ya no reclasifica el inventario si no cambiaron desde el
  análisis (`79328b8`).
- Borrado de notas de posición: una nota editada después de la comprobación previa se conserva en
  vez de ir a la papelera (`88c0252`). El recibo de la sincronización cuenta las notas realmente
  escritas (`8741742`). Un objeto observado en la sesión sigue en la lista de seguimiento de precios
  aunque salga de la selección derivada del capital (`83bd53f`).
- Rendimiento del asesor, sin cambio de resultado (los hashes del informe de prueba de 1.371
  objetos son idénticos): cada análisis construye el plan de reservas 3 veces en vez de 14 y recorre
  el inventario una vez por punto de entrada (`f225718`); la comprobación de ida y vuelta por JSON
  de los contratos reconoce un árbol simple en una pasada, de unos 60 ms a unos 7 ms por llamada
  sobre ese informe, medido en Linux con Node 22 (`c05d952`, `daa2956`).
- **Captura del inventario para el asesor.** Hasta ahora el asesor pedía los inventarios de
  personaje de uno en uno; ahora pide hasta cuatro a la vez, el mismo límite que ya usaba la captura
  de sesión, y sigue bajo el tope de seis peticiones simultáneas. No cambian la segunda pasada, los
  reintentos ni el tiempo de espera de 30 s por petición.
- Medido dentro de Obsidian en un Mac con la 0.2.13 y una cuenta de 10 personajes: de uno en uno la
  captura tardó 63,7 s (32,0 s y 31,6 s por pasada) y el refresco completo del asesor 84,8 s; con
  cuatro a la vez, 14,5 s y 12,8 s de captura (7,4 s + 7,0 s y 6,3 s + 6,5 s) y 29,2 s y 34,1 s de
  refresco, en dos corridas. Ningún inventario pasó de 6,2 s, las seis fuentes salieron completas en
  las dos pasadas y la calidad fue `stable` en las tres mediciones.
- El recibo local de captura contaba en cada personaje también los objetos de las peticiones que
  seguían en vuelo (inventario compartido, banco, materiales); ahora cada personaje lleva solo los
  suyos.

Límites: una corrida de uno en uno y dos de cuatro a la vez, en un solo Mac y una sola cuenta; sin
medir en Linux ni en Hebra, ni con más de 10 personajes. Los dos fallos del asesor están
reproducidos en tests, no en Obsidian real; los tiempos del asesor en milisegundos no se pudieron
comparar con la máquina libre.

## Release beta 0.2.13 - las Bases se reparan aunque el plugin recuerde otra carpeta de Bases

- **Bases de una carpeta sin manifiesto, con otra raíz recordada.** El plugin guarda en IndexedDB
  qué carpeta de Bases es la activa. Si esa referencia nombraba otra carpeta (por ejemplo una raíz
  antigua que los ajustes ya no nombran pero que sigue teniendo su manifiesto), el arreglo de la
  0.2.12 no llegaba a ejecutarse: tras cada sync de inventario la actualización fallaba con «Another
  managed-assets root is active.» y la carpeta configurada seguía sin manifiesto. Ahora la carpeta
  que nombran los ajustes pasa a ser la activa cuando no tiene manifiesto y al menos una de sus Bases
  coincide con una publicada; las Bases se adoptan como en la 0.2.12 y la carpeta antigua no se lee
  ni se toca. Si la carpeta configurada no tiene nada reconocible, sigue el conflicto de antes
  (`b735cfb`).
- Ajustes: el botón de quitar una valoración personal solo aparece en filas con valor, y los
  objetivos de 44 px se aplican solo con puntero grueso (`78c8d9c`). El título de categoría queda en
  el DOM pero oculto a la vista, porque la pestaña de arriba ya la nombra (`c852257`).
- Diagnóstico: el log local guarda cuántas notas llegó a escribir un sync de inventario o de cartera
  que falla (`b11662c`).

## Release beta 0.2.12 - las Bases vuelven a actualizarse solas y cada aviso dice si llegó al juego

- **Bases sin marcador.** Obsidian borra el comentario de la primera línea de un `.base` al guardarlo,
  y sin él ni manifiesto el plugin trataba sus propias Bases como ajenas: la vista previa de Ajustes
  bloqueaba y la auto-actualización no hacía nada. Ahora una Base sin marcador cuyo hash semántico
  coincide con una Base publicada (tabla `src/assets/published-base-hashes.ts`, generada desde los
  tags 0.1.5 a 0.2.11) se reconoce como del plugin: si es la versión actual queda igual, si es una
  anterior se actualiza. Una Base que no coincide con ninguna, por ejemplo una editada a mano, no se
  toca, se lista en Ajustes como «Tuya, no se toca» y ya no bloquea a las demás; el manifiesto la
  guarda en un campo nuevo `excluded`. Tras el siguiente sync de inventario, una carpeta sin
  manifiesto con al menos una Base reconocida se repara sola (`4a92ae8`, `d2c202d`).
- El puente pasa a protocolo v3 = v2 más un mensaje del addon, `alert_ack`, que confirma que pintó
  un aviso. El plugin acepta `hello` con `v` 2 o 3 y habla a cada conexión en su versión: una
  conexión v2 recibe exactamente los mismos bytes que antes y un `alert_ack` en v2 es
  `unexpected_message`. Un ack de un aviso que no se envió a esa conexión se ignora sin cerrar.
- Máquina de estados del paso «Recibido en el juego» (`pending`, `received`, `unconfirmed` a los
  15 s, o de inmediato si solo hay addons v2 o ninguno). Contrato en `docs/SPEC-puente-ingame.md`.
- Cada aviso del cajón Avisos muestra su recorrido (boceto H18.31, lámina 2.1): Visto · Enviado (a
  Nexus, a Blish o «sin addon conectado») · Recibido en el juego (Nexus) / Esperando al juego / Sin
  confirmar, con la causa («el addon no confirma: actualízalo», «sin respuesta en 15 s», «la aplicación
  se cerró antes»). El resultado se guarda en un almacén nuevo `alert-deliveries-v1` (IndexedDB de
  Halloween pasa a versión 8, aditiva: ningún registro existente se lee ni se reescribe) y sobrevive
  a reabrir la vista y a reiniciar Obsidian. Un aviso anterior sin datos de entrega enseña solo
  «Visto» y «sin datos de entrega». El emisor sella una hora de emisión que comparten la cola y el
  canal del juego, para que ambos deriven el mismo `alertId`.
- En pantallas estrechas el detalle de cada paso va debajo de su etiqueta, y la fila del aviso separa
  texto y hora con « · » (`76545ea`).
- **Hebra.** Un `title` igual al id de la posición en una nota de inventario (lo escribió la
  importación de Hebra) ya no cuenta como frontmatter del usuario: la nota va a la papelera cuando la
  posición desaparece y pierde ese `title` al reescribirse (`f757acd`). El host puede declarar
  `capabilities: { managedAssets: false }` para no tener assets gestionados; omitido, todo sigue
  igual (`e4a9d12`). `notify.system` puede devolver `pending` (permiso de notificaciones aún sin
  conceder) y el canal de notificación del sistema lo cuenta como entregado pendiente, no como
  fallido (`b894d80`).

Límites: el paso «en la nota» no se pinta: un aviso no se escribe en ninguna nota de sesión, no hay
dato por aviso. Los addons de Nexus y Blish siguen enviando v2 hasta que se publiquen con v3; hasta
entonces todos los avisos salen como «Sin confirmar: el addon no confirma». El addon de Blish envía
el ack al encolar la notificación, no al pintarla. Las Bases se probaron sobre una copia de la
carpeta 42.31 de David, no en su Obsidian. La instalación por BRAT queda pendiente de comprobar en
el cliente.

## Release beta 0.2.11 - el historial de sesiones vuelve a mostrarse tras sincronizar el inventario

- El historial de sesiones recorre todo el vault. Cualquier nota con un `tc_kind` distinto de sesión
  contaba como sesión corrupta. Con las notas de «Sincronizar inventario» presentes, eso eran 1354
  notas «no válidas» y el historial quedaba bloqueado en «El historial necesita revisión». Ahora las
  notas de inventario, cartera y estado del recolector, una lista cerrada de los tipos que escribe el
  plugin, se ignoran. Un `tc_kind` desconocido sigue bloqueando, porque puede ser una sesión dañada
  y saltarla la sacaría también del borrado de privacidad (`471d9f3`).

Límites: medido en el Obsidian real de David antes de publicar, instalando el `main.js` a mano: el
historial muestra sus 8 sesiones. La instalación por BRAT queda pendiente de comprobar en el
cliente.

## Release beta 0.2.10 - las vistas vuelven a abrir en Obsidian 1.14 y el análisis de inventario baja de minutos a segundos

- En Obsidian 1.14, las tres vistas (Acompañante, Asesor de inventario y Venta de Halloween)
  mostraban «Complemento no activo». El constructor de `View` de Obsidian llama a `getViewType()`
  durante `super()`, y `HostItemView` leía el tipo de un campo que todavía no existía. Ahora cada
  registro crea su clase con el tipo capturado por cierre. Además, el icono reconstruye una pestaña
  que se quedó rota en vez de reutilizarla (`1bb6503`).
- La fase de clasificación de «Sincronizar inventario» validaba otra vez el input entero, de varios
  MB, una vez por cada decisión. Con unas 1600 decisiones, bloqueaba Obsidian unos 453 s. Ahora el
  input se valida una sola vez. El orden de claves del hash canónico reutiliza un único
  `Intl.Collator` y los hashes no cambian. El análisis cede el event loop entre fases para que la
  vista se repinte. Con la cuenta real, la clasificación pasó de 453 s a 11 s en Obsidian y la
  sincronización completa de 694 s a 76 s (`dbb411c`).
- El desplegable de cada fila del inventario se llama «Detalles» y vuelve a mostrar la flecha ▸
  (`e5a8150`).

Límites: medido en el Obsidian real de David antes de publicar, instalando el `main.js` a mano. La
instalación por BRAT queda pendiente de comprobar en el cliente.

## Release beta 0.2.9 - la revisión de inventario deja de ser «no válida» en cuentas con más de 1000 posiciones

- Con más de 1000 posiciones en la cuenta, una recomendación de mercado que mezclaba posiciones por
  debajo y por encima del índice 1000 salía ordenada como número, pero se validaba como texto
  («…/969» detrás de «…/1505»). Eso invalidaba la revisión entera
  (`classifier_envelope_invalid`) y la sincronización fallaba con `report_null`. Ahora se valida por
  índice numérico. Además, una recomendación de venta ya no incluye una posición vinculada a la
  cuenta junto a otra vendible del mismo objeto: esa posición sale como revisión (`220e901`).
- Si IndexedDB falla al leer las preferencias, el asesor devuelve `preferences_unavailable` y ya no
  invalida el análisis. Si falla la precarga de precios, el fallo queda registrado y el análisis
  sigue (`e5fd62a`, `7aa1fbb`).
- Una lectura rechazada del histórico diario de precios ya no invalida el análisis (`23a0236`).
- La petición del roster de personajes (`characters?ids=all`, unos 306 KB y entre 3,5 y 4,3 s en una
  cuenta real) pasa de 10 s a 30 s de timeout, igual que los endpoints por personaje; con 10 s se
  cortaba y la captura quedaba incompleta (`606c3f7`).
- La revisión de inventario «no válida» y el error de «Sincronizar inventario» muestran un código de
  causa estable, de una lista cerrada y sin datos de la cuenta. Ese código también se guarda en el
  último resultado de la sincronización (`255a80c`).

Límites: sin QA en Obsidian real antes de publicar. La instalación y la carga por BRAT quedan
pendientes. Con la revisión ya válida, el análisis de una cuenta grande puede tardar varios
minutos. Si supera la edad máxima de la captura, la sincronización a notas se detiene con
`snapshot_stale`. Está pendiente de medir en el cliente real.

## Release beta 0.2.8 - el bloque de precios y la Venta en modo consulta llegan siempre a un estado final

- El bloque de nota `tyrian-price-history` ya no borra las clases que le pone el host a su
  contenedor (`classList.add` en vez de `className =`): con esas clases llegan las variables de
  estilo y, sin ellas, el gráfico salía sin línea.
- Sin conexión, el bloque dice «Sin conexión: datawars2 no responde en este dispositivo ahora
  mismo.» en vez de «datawars2 no tiene histórico».
- Si el bloque se pinta antes de que termine el arranque, espera una vez a que termine y se pinta;
  antes se quedaba en «Cargando…». Si el arranque falla, no reintenta en bucle.
- En modo consulta, la pestaña Venta ya no se queda en «Leyendo precios del bazar…»: si el
  dispositivo no ha capturado nada, dice «Este dispositivo está en modo consulta: la venta se
  calcula en el recolector.», sin botón de actualizar. En modo recolector no cambia nada.

Límites: gate local (`check` 8/8, 3.372 tests; `check:guardrails` 25/25) sobre `c2cf2dc`; sin QA en
Obsidian real antes de publicar. La instalación y la carga por BRAT quedan pendientes. Pendiente
aparte: el refresco masivo de semillas guarda un fallo de red como «sin semilla»
(`price-seed-bulk-refresh.ts`), con el mismo reintento espaciado que una respuesta vacía.

## Release beta 0.2.7 - el historial carga solo y se ve cuánto tarda el inventario

- El historial del Acompañante ya no se queda en «No se pudo cargar el historial» cuando la vista
  se abre antes de que termine el arranque (pestaña restaurada al abrir): se vuelve a pedir una vez
  al terminar. Si la lectura falla de verdad, no reintenta solo.
- Ajustes › Avanzado › «Duración del último análisis de inventario»: total y cada fase (captura,
  preferencias, clasificación, vista previa y escritura de notas) del último análisis, sin activar
  nada. El recibo local de captura del asesor añade la duración del roster, de cada personaje (por
  su orden, nunca por su nombre), de cada almacén, del catálogo, de los precios y de la profundidad
  de mercado. Sirve para decidir con cifras reales si merece la pena leer los personajes en
  paralelo; hoy se leen de uno en uno para no agotar el tiempo de espera del transporte HTTP.
- El aviso de diagnóstico de Ajustes deja el color de alerta en el borde y el texto en color normal:
  el contraste pasa de 1,4:1 a 15,9:1 en tema claro y 12,2:1 en oscuro.

Límites: gate local y CI verdes sobre `c870067`; sin QA en Obsidian real antes de publicar. La
instalación y la carga por BRAT quedan pendientes.

## Release beta 0.2.6 - el plugin se separa de Obsidian para poder correr también en Hebra

El comportamiento en Obsidian debería ser el mismo que en 0.2.5, salvo lo que se lista abajo. Por
dentro cambia casi todo: el núcleo sale de `main.ts` a `src/runtime/` y habla con el host por
`TyrianHost`; Obsidian es un host más (`src/host/obsidian/`). Esta beta existe para comprobar en
Obsidian real que las tres vistas, los modales y los ajustes se ven y funcionan igual.

- **Modo por dispositivo: recolector o consulta** (Ajustes). La primera vez se decide solo: con clave
  API, recolector; sin clave, consulta. Después se guarda en local y no se sincroniza. En consulta no
  hay llamadas a la API de GW2, ni escrituras de notas, Bases o exportaciones, ni puerto 47823, ni
  avisos; el historial de precios solo se lee. Pasar a consulta se rechaza con una sesión abierta.
- **Nota `Collector status.md`** en la carpeta de salida, con un latido cada 15 minutos. Si otro
  recolector tiene un latido reciente (45 minutos), sale UN aviso y se sigue recolectando. Si usas
  el plugin en dos equipos con la misma clave, los dos arrancan como recolectores: pon en consulta
  el que no deba recolectar.
- La barra de pestañas (Sesión · Inventario · Venta · Ajustes) cabe en paneles de 288 px: el botón de
  Ajustes ya no queda oculto tras el desplazamiento. En paneles de 599 px o menos el relleno baja de
  16 a 8 px.
- El panel de historial ya no falla con «No se pudo cargar el historial» si la vista se abre antes de
  que termine el arranque.
- Los textos de vistas, modales y ajustes ya no nombran Obsidian.
- Una respuesta HTTP demasiado grande se rechaza antes de decodificarla entera.
- Cambios deliberados: los eventos de carpetas ya no refrescan el backfill de Halloween, y un cuerpo
  HTTP que no sea UTF-8 se mide después de decodificarlo.

Límites: gate local y CI verdes sobre `6b7c69a`; sin QA en Obsidian real antes de publicar. La
instalación y la carga por BRAT quedan pendientes.

## Release beta 0.2.5 - coherencia de Venta e Inventario

- «Actualizar» en Venta completa el histórico de los objetos de calendario con el consentimiento
  existente; la apertura de la pestaña no siembra. Las descargas de Sincronizar y Venta se serializan.
- El calendario muestra la misma ventana que la recomendación, con un eje próximo legible y fechas
  explícitas para ventanas lejanas. Jorcamelo compara su temporada de junio, no Halloween.
- Los netos de venta requieren valoración con profundidad suficiente; la mejor puja por sí sola no
  demuestra que pueda venderse toda una pila a ese precio. Los importes compactos conservan su
  lectura accesible completa.
- Inventario incluye todas las ubicaciones disponibles y ordena por neto, también al conservar o
  depositar. Las bolsas se acotan al personaje con actividad reciente identificable, con procedencia
  visible; ante ambigüedad el espacio queda desconocido.
- Se corrigen los controles ocultos que el CSS de Obsidian hacía visibles y el resumen que llamaba
  «Vender ya» a objetos cuya recomendación temporal era esperar.
- La aceptación económica usa cinco respuestas públicas completas de datawars2 procesadas por el
  parser de producción. Se sustituyen los fixtures pendientes que usaban siempre el punto medio.

Fuentes, verificación y límites: [informe del candidato](audit/2026-09-26-venta-inventario.md).
La preparación de este candidato no acredita publicación ni instalación en Obsidian.

## Release beta 0.2.4 - la pestaña Venta enseña bien los datos reales

David reportó (26 sep, tras "Analizar sin escribir") que su cuenta real mostraba la pestaña Venta
con datos contradictorios: el saco de Halloween con «Sin cotización» + «Histórico insuficiente»
junto a una puja y un neto reales; filas con puja real cayendo en «Sin cotización»/«Sin datos»; el
saco sin decir cuántas unidades tiene; y las ventanas de venta sin marca de hoy y con barras que no
mostraban la ventana. Causa raíz única para las dos primeras: `selectDerivedWatchListItemIds`
(`economy/price-history-model.ts`) rankea el watch list SOLO por capital, así que un objeto de
temporada barato (el saco: 321 cobre de valor total) nunca entra en la lista que
`refreshPriceSeeds`/`updateDerivedWatchList` usan para pedir su histórico a datawars2 — aunque la
API lo tenga desde 2020, el plugin nunca se lo pide. Confirmado con la nota real del propio 36038
(`tc_recommendation: review`, `tc_recommendation_reason: insufficient_reference`).

- **fix(inventory)**: un objeto del calendario de temporada entra siempre al watch list de histórico
  de precios, sin importar su capital — `inventory-analysis.ts`.
- **fix(sale)**: una fila con puja calcula su neto de venta inmediata a partir del bid en cuenta
  aunque el asesor no haya calculado un `marketComparison` (la misma vía que ya usaba la tarjeta del
  saco) — `main.ts` (`saleSourceRowFromAdvisorRow`).
- **fix(sale)**: la etiqueta "Sin cotización" (no_data) solo aparece cuando NO hay puja; con puja y
  sin veredicto todavía, la fila dice "Esperar" en vez de fingir que no hay precio —
  `ui/sale-view-model.ts` (`baseDisplayAction`).
- **fix(sale)**: la tarjeta del saco dice cuántas unidades tiene, igual que cualquier otra fila —
  `ui/sale-view.ts` (`renderHeroCard`).
- **feat(sale)**: las ventanas de venta marcan "hoy" sobre un eje compartido y dicen cuánto falta o
  cuánto queda por objeto; la barra de cada ventana ahora se posiciona con `--from`/`--to` reales en
  vez de un contorno fijo del 60 % — `ui/sale-view.ts` (`renderCalendar`), `styles.css`.
- Limpieza incidental necesaria para poder verificar lo anterior con aserciones de estructura DOM: se
  quitaron varios `append()` redundantes en `sale-view.ts` que no hacían nada en un DOM real (un nodo
  ya adjunto por `createEl`/`createDiv`/`createSpan` no se duplica al reasignarlo) pero que sí
  duplicaban cada fila, la tarjeta del saco y el pie en el doble de pruebas usado por sus tests.

## Sin publicar (main, 26 sep 2026) - la pestaña Venta ya no se queda en «Leyendo precios del bazar…»

**Bug real (David, 0.2.3 vía BRAT): al abrir Venta con el asesor sin analizar en esa sesión de
Obsidian, la pestaña se quedaba indefinidamente en «Leyendo precios del bazar…», sin botón ni acción
disponible.** Confirmado en campo: pulsar «Analizar sin escribir» en Inventario rellenaba Venta.

- **Causa**: `getSaleViewModel` toma su `status` de `getInventoryAdvisorViewModel`, y sin ningún
  análisis todavía en memoria (`InventoryAdvisorPresentationController.cached === null`) ese `status`
  es `loading` hasta que algo pida un refresco explícito. `renderSaleView` pintaba el aviso de carga y
  devolvía, sin el pie con el botón «Actualizar» que las demás vistas sí ofrecen; nada en Venta
  disparaba nunca ese refresco por sí sola (`main.ts` tampoco lo hace en el arranque del plugin).
  Inventario no se quedaba a ciegas por la misma razón, sino porque su barra de sincronización se
  muestra siempre, aunque esté en `loading`.
- **Arreglo**: `SaleItemView.onOpen` (`src/ui/sale-item-view.ts`) dispara una vez el mismo
  `refreshSale` que ya usaba el botón, cuando el modelo abre en `loading` (sin duplicarlo si ya hay
  uno en marcha, vía el `refreshing` existente). Y `renderSaleView` (`src/ui/sale-view.ts`) añade el
  mismo pie con el botón «Actualizar» también al estado de carga, para que un refresco que deje el
  modelo en `loading` (arranque del plugin aún no listo) nunca sea un callejón sin salida.
- Tests: `sale-item-view.test.ts` (el refresco automático al abrir, sin duplicarlo, el botón de
  reserva cuando el refresco no cambia el estado, y el paso a bloqueado cuando el análisis no puede
  correr).

**Segunda ronda (revisión del volcado por el coordinador)**:

- **fix(sale)**: una puja leída en el mismo instante decía «hace dentro de 0 segundos» — dos bugs a
  la vez: `sale.quote.readAt` (ES) envolvía `{{ago}}` en un «hace » redundante (`relativeTimeLabel` ya
  lo incluye), y `relativeTimeLabel` (`inventory-advisor-view.ts`) usaba `numeric:'always'`, que
  nunca dice «ahora» a los 0 segundos. Arreglado solo para el caso de 0 segundos (no con
  `numeric:'auto'` a secas, que también cambia semana/mes/año en ±1 y rompía un test de Inventario ya
  existente). Además, `renderQuoteLine` usaba el reloj de pared en vez del reloj del propio modelo.
- **fix(sale)**: una fila con puja calculaba su motivo (`no_close_today`, "Sin puja registrada hoy")
  sobre un histórico insuficiente heredado de una nota anterior al arreglo — recalculado con
  `recommendPosition` real, ya no contradice la puja visible en la misma fila.
- **fix(main)**: una ventana de venta ANUAL (Jorcamelo, «1 jun – 30 jun», dato real y auditado, sin
  relación con Halloween) que ya cerró este año ahora rueda al mismo intervalo del año siguiente en
  vez de quedarse sin texto de días — `resolveSaleCalendarCandidateSpan`.
- **fix(sale)**: la tarjeta del saco nunca vuelve a decir «Sin datos»: una cifra que la vista de
  verdad no puede rellenar (la del saco no se pinta, nunca un placeholder) — `renderFigure`/
  `renderHeroCard`. Y cuando SÍ hay un dato real que antes no se usaba (el `ask` de su propia nota),
  se usa: nuevo `computeListingNetCopper`, misma vía que ya existía para la puja instantánea.
- **fix(sale)**: Trozo de caramelo tiene 3 posiciones reales (banco 720, materiales 1250, personaje
  2983 = 4953 total); el volcado solo modelaba una y mostraba un «720 · 1 hueco» imposible (una pila
  de banco no pasa de 250). Confirmado con un test sobre el pipeline REAL
  (`InventoryAnalysisService`) que ya suma las posiciones de un mismo objeto en una sola fila cuando
  comparten decisión — el hueco estaba solo en el fixture de la prueba, no en el código de producto.
- **fix(sale)**: el grupo «Esperar» podía contener filas etiquetadas «Todavía no» — título renombrado
  a «Pendiente» (categoría neutra); la palabra de cada fila no cambia.
- Confirmado, no arreglado por ser dato correcto: Colmillos de plástico (36059) no tiene entrada en el
  calendario de festival curado (auditado: sin histórico de precio medible) y por eso nunca llega a
  las filas de Venta — no es un bug de agregación.

## Sin publicar (main, 26 sep 2026) - pestaña Sesión según el boceto aprobado (H18.36)

Boceto aprobado por David el 26 sep (`docs/diseno/h18-31-interfaz/boceto.html` y `FICHA.md`): las
piezas "propuesta"/"decidido, sin implementar" de la lámina 1 (Sesión y Ajustes) y las láminas
2.1-2.5, con sus respuestas "como recomiendas".

- **Barra**: Ajustes pasa a icono (`clickable-icon`) al final de la barra, nunca una cuarta pestaña;
  nueva línea de estado bajo la barra en Sesión (`Nexus conectado`/`sin señal desde HH:MM` · `Cuenta
leída a las HH:MM` · `siguiente hacia las HH:MM`).
- **2.1 (en curso)**: la cifra principal dice «Ganado», nunca «en vivo»; nueva cifra «Lectura de la
  cuenta» (hace N min, con la hora y la siguiente); insignia «Laberinto» y sufijo «la marcó Nexus»
  (`IngameSessionMarker.linkFor`, nuevo); la línea del saco de Halloween lee el MISMO veredicto que
  la tarjeta destacada de Venta (`getSaleViewModel().hero`), nunca la señal de cuenta; nuevo cajón
  Botín (sustituye a Historial, que sale del cajón) con el orden Avisos-primero-en-el-Laberinto /
  Botín-primero-el-resto-del-año, Detalle siempre último.
- **2.2 (espera de cierre)**: el porqué de la espera pasa a la vista (ya no escondido en Detalle);
  cifra provisional «Ganado hasta ahora»; nuevo recorrido de 3 pasos (fin marcado · lectura final ·
  nota guardada).
- **2.3 (fallo al cerrar)**: la meta nombra la hora del próximo reintento automático
  (`ManualSessionStartService.getAutoRetryAt`, nuevo) en vez de «Reconciliando…»; el código de error
  ya no llega a la línea visible del callout — solo al portapapeles, tras un nuevo botón «Copiar
  detalle técnico»; recorrido del cierre con el paso fallido.
- **2.4 (sin señal)**: insignia «Sin señal» y callout con la hora en la que actuará la regla de 10
  minutos y el fin que pondrá (`getIngamePresence()`); una sesión iniciada a mano dice que sigue
  abierta, sin hora de cierre.
- **2.5 (sin sesión e historial)**: el historial sale del cajón, se mueve debajo de la tarjeta y se
  lee solo (al abrir y al terminar una sesión), sin botón «Cargar historial» («Actualizar historial»
  queda como enlace secundario); una sola tabla para las sesiones (las columnas Duración, Sacos y
  Valor listado se ocultan en estrecho con `.is-wide`, sin tarjetas duplicadas); rendimiento por
  actividad/build/calidad también en tabla, con la calidad marcada por forma; quitada la frase
  obsoleta que contradecía el subtotal parcial ya implementado.
- Nuevos módulos: `ui/receipt.ts` (recorrido de 3 pasos, reutilizable), `ui/session-status-line.ts`,
  `ui/session-sale-verdict-line.ts`.
- **Pendiente, no implementado en este lote** (reportado, no inventado): el formulario «Corregir
  hora» de la última sesión — reescribir con seguridad la nota y el histórico sin tocar el botín
  medido exige una primitiva de parcheo de nota que no llegué a completar con la verificación
  necesaria para tocar notas reales del vault; y el recorrido de 3 pasos por aviso individual (2.1)
  — el paso «enviado a Nexus» necesitaría persistir el resultado de entrega por aviso, dato que hoy
  no sobrevive más allá del propio envío.

## Sin publicar (main, 26 sep 2026) - pestaña Inventario según el boceto aprobado (H18.37)

**Rediseño de la pestaña Inventario** (`docs/diseno/h18-31-interfaz/boceto.html`, láminas 1, 3.1 y
3.2, aprobado por David el 26 sep). Sustituye la tabla y las tarjetas duplicadas por una sola lista
con `subgrid` de seis columnas (Objeto · Cantidad · Qué hacer · Neto si vendes ya · Por qué y datos ·
Conservar); «En propiedad», «Ubicación» y «Evidencia» pasan al detalle desplegable de cada fila.

- **Línea de estado**: Inventario dice «Analizado hoy a las HH:MM · Notas guardadas a las HH:MM»,
  como ya hacía Venta (`renderInventoryAdvisorView`, nueva `.tyrian-product-shell__status`).
- **Bloque de espacio** (`renderStorageSpace`, compartido con Venta): el veredicto y su marca lateral
  van delante del `meter` y de los huecos libres, como aprobó la maqueta de Venta
  (`docs/diseno/halloween-venta/maqueta.html:190-206,529-532`); antes el orden era huecos · meter ·
  veredicto y sin marca.
- **Marca de acción** (`.tyrian-action`, ya viva en Venta) sustituye el color como único indicador;
  `hold` se lee «Esperar» (antes «Conservar») y lo que no tiene puja se lee «Sin cotización» (antes
  «Revisar»), con el vocabulario de Venta (`inventory.decision.action.hold`,
  `advisor.view.action.review`).
- **«Conservar» reversible en la fila** (Conservar / Conservado, `aria-pressed`): un objeto guardado
  ya no salta a Preferencias para deshacerse; la fila lo deshace en el sitio
  (`onRemoveKeepException` cableado desde la fila).
- **Fallos y bloqueos**: los 13 textos «Código seguro: …» ya no imprimen el código como texto; un
  botón «Copiar detalle técnico» lo copia al portapapeles bajo demanda.
- **Sincronización sin pausa** (David, 24 sep 2026: «las notas se escriben solas»): el panel
  «Confirmar cambios antes de escribir» desaparece; un plan que desactiva filas se escribe
  directamente (`InventoryVaultOneClickSyncController.afterPreview`), en vez de esperar una
  confirmación manual.
- **No implementado en este lote** (reportado, no en silencio): el análisis antiguo con su fecha y su
  lista a la vista (lámina 3.2) sigue bloqueando por completo (`stale_evidence`), porque
  `reclassifyInternal` (`inventory-advisor-workflow.ts`) descarta la última captura válida antes de
  bloquear — no queda nada que enseñar sin rediseñar esa retención.
- Tests: `inventory-advisor-view.test.ts` (lista única, «Conservar» reversible, Esperar/Sin
  cotización, línea de estado, copiar detalle técnico), `sale-view.test.ts` (bloque de espacio
  reordenado en Venta), `inventory-vault-sync-run-controller.test.ts` (escritura directa sin pausa).

## Sin publicar (main, 26 sep 2026) - las reglas curadas valen hasta mayo de 2027 (H18.35)

**Opción B de David (26 sep 2026, tarea 970c2546).** La sección de abajo medía el hallazgo: con
`maxRulePackAgeMs` en 90 días, la fila del Saco (36038) caía a `coverage.rules: 'review'` /
`knowledge_stale` hacia el 12-14 nov 2026, tres meses antes de que el bundle expirara de verdad
(`VALID_UNTIL` = 1 jun 2027) y en pleno hueco entre Halloween y la ventana de venta de mayo. En vez
de programar revisiones humanas cada 90 días, David eligió ampliar el techo de la política.

- **Arreglo**: `INVENTORY_ADVISOR_BUILTIN_BUNDLE.policy.maxRulePackAgeMs`
  (`src/advisor/inventory-advisor-builtin-bundle.ts`) pasa de 7_776_000_000 ms (90 días) a
  25_920_000_000 ms (300 días). El mínimo medido para cubrir el paquete desde el instante más
  antiguo que cualquier comprobación de frescura usa (`PUBLISHED_AT`, también citado por cada
  `SOURCES[].retrievedAt` que revisa `inventory-advisor-discard.ts`) hasta `VALID_UNTIL`
  (1 jun 2027) es 290,25 días; 300 días redondea con ~10 días de margen y cabe dentro de
  `bounded(maxRulePackAgeMs, 1 día, 366 días)` (`inventory-advisor-contract.ts`).
  `exactPolicy()` (mismo fichero) y sus tests se actualizaron al nuevo literal.
- **Efecto colateral documentado, no nuevo código**: la allowlist de descarte
  (`inventory-advisor-discard.ts:220,241`, `freshEvidence`/`lineEligible`) comprueba
  `source.retrievedAt` de `rulePack.sources`/`knowledgePack.sources` contra el mismo
  `maxRulePackAgeMs`, así que su ventana de frescura se amplía igual, sin tocar su código.
- **Test de aceptación** (`inventory-advisor-builtin-bundle.test.ts`): con el clasificador y el
  workflow reales (`InventoryAdvisorWorkflow.refresh` + `createInventoryAdvisorBuiltinRulesProvider`),
  el 2027-05-15 la fila 36038 sigue con `coverage.rules: 'complete'`, sin `knowledge_stale`, con
  `row.containerEconomy` expuesto y `openVsSell` no nulo en la tarjeta de Venta; el 2027-06-02 el
  bundle está caducado (`VALID_UNTIL`, sin relación con `maxRulePackAgeMs`). Sabotaje documentado:
  volver a 7_776_000_000 hace caer la aserción de mayo con `coverage.rules` en `'limited'`.
- No se tocaron `HUMAN_REVIEWED_AT`, `PUBLISHED_AT` ni `VALID_UNTIL`; los hashes del rule pack y del
  knowledge pack no cambian porque `policy` no forma parte de su contenido con hash.

## Sin publicar (main, 26 sep 2026) - la pestaña Asesor también avisa en vivo cuando caducan sus reglas

**Cableado en vivo (H18.35).** La pestaña Venta re-comprueba la caducidad del paquete curado en cada
lectura desde H18.34 (`SaleViewModel.rulesExpiredAtMs`); la pestaña Asesor no lo hacía: mostraba lo
que la última actualización explícita hubiera guardado, así que podía seguir leyendo `ready`/
`limited` mucho después de que el paquete cruzara su propio `validUntil`, hasta la próxima vez que
alguien pulsara «Actualizar».

- **Arreglo**: `applyLiveInventoryAdvisorRulesExpiry` (nueva función pura en
  `src/ui/inventory-advisor-view-model.ts`) sustituye un modelo cacheado por el mismo bloqueo
  `status: 'blocked'`/`blockedReason: 'rules_expired'` que el workflow ya produce tras una
  actualización real posterior a `validUntil` (mismo texto i18n, sin filas obsoletas). `main.ts`'s
  `getInventoryAdvisorViewModel()` calcula la caducidad contra el reloj real en cada llamada
  (`liveRulesExpiredAtMs`, compartida con `getSaleViewModel`) y aplica el override.
- Tests: `inventory-advisor-view-model.test.ts` (la función pura, con sabotaje documentado) y
  `main-sale-hero-timing.test.ts` (el cableado real de `getInventoryAdvisorViewModel`, con el reloj
  después de `validUntil` y un resultado cacheado `ready`).
- **Medido, sin cambiar** (H18.35, tarea 970c2546): con el clasificador real, la fila del Saco
  (36038) pasa a `coverage.rules: 'limited'` y `action: 'review'` (`knowledge_stale`) hacia el
  12-14 nov 2026 — el gatillo de 90 días de `maxRulePackAgeMs`, sin tocar. Esto también apaga la
  comparación «abrir vs. vender» de la tarjeta destacada de Venta (`openVsSell`), porque el
  clasificador nunca llega a evaluar la economía del contenedor una vez la fila está en revisión; el
  veredicto de temporización (`recommendPosition`, calendario) sigue funcionando porque no depende
  de esa comprobación. Ninguna de las dos pestañas queda `blocked` a nivel de workflow antes de
  `validUntil` (1 jun 2027). Detalle y las dos opciones para decidir (mover `HUMAN_REVIEWED_AT` cada
  release, o ampliar `maxRulePackAgeMs`) quedan en el informe de la tarea, no en este changelog.

## Release beta 0.2.3 - esperar o vender funciona dentro del festival, y la Venta avisa cuando caducan sus reglas

**Corrección de la pestaña Venta (H18.33).** Hallazgo de la revisión de la 0.2.2, lote pedido por
David el 26 sep 2026: la tarjeta destacada del Saco de Halloween habría recomendado vender «en el
suelo» una vez empezado el festival: `recommendPosition` daba `sell`/
`wait_evidence_insufficient` ("0 temporadas comparables") justo cuando el mercado (datawars2,
2020-2025) muestra que esperar a mayo suele ganar tras comisiones.

- **Causa medida** (con el histórico real de datawars2, no el fixture recortado de test):
  `compareSellNowWithWaiting` (`src/economy/sell-or-wait.ts`) exigía una edición del festival
  CATALOGADA estrictamente futura (`festivals.find((f) => f.startsOnUtc > today)`,
  `HALLOWEEN_FESTIVAL_STARTS` en `src/economy/sell-timing-experiment.ts`, sin entrada 2027 —
  deliberado, un 2027 real no está anunciado). Desde el inicio del festival 2026 (13 oct) en
  adelante no existe tal edición futura, así que la función abortaba a `insufficient_data` con 0
  temporadas SIN IMPORTAR cuánto histórico real se le diera.
- **Arreglo**: `referenceFestivalFor` (nueva función en `sell-or-wait.ts`) mantiene la edición YA
  EMPEZADA como referencia cuando no hay una futura anunciada, con `decisionOffsetDays` en cero o
  negativo ("N días dentro del festival") en vez de abortar. Solo hasta que cierra también la mayo
  siguiente de esa edición (`nextMayWindowFor`); pasado eso, sigue absteniéndose exactamente igual
  que antes, sin adivinar ninguna fecha. La semántica de la regla (comparación out-of-sample,
  entrenamiento/prueba, ventaja neta tras comisiones) no cambia, solo la SELECCIÓN de a qué edición
  se ancla cada día del calendario.
- Fixture `src/economy/__fixtures__/sell-timing-history-36038.ts` ampliado con un día por edición
  (el día siguiente al inicio real de cada Halloween 2014-2025), descargado de datawars2 el 26 sep
  2026, para poder probar el arreglo con datos reales dentro del festival.
- Tests en la regla (`sell-or-wait.test.ts`) y en el cableado (`main-sale-hero-timing.test.ts`): a
  14 oct 2026 (festival empezado) con la puja al nivel del suelo, la tarjeta pasa de «Vender ahora»
  a «Todavía no» (`sell_at_season`/`wait_advantage_demonstrated`, ventana sugerida mayo 2027); antes
  del festival (26 sep) el veredicto no cambia.

**Datos curados renovados (H18.34).** David pidió renovar los datos curados con fecha de caducidad antes del 12 nov 2026, para que la
recomendación de esperar a vender el Saco en mayo de 2027 no se quede sin conocimiento vivo a mitad
de camino.

- **Inventario**: dos paquetes curados con `validUntil` gatean el asesor y la pestaña Venta —
  `src/advisor/inventory-advisor-builtin-bundle.ts` (rule pack + knowledge pack, compartían
  `VALID_UNTIL = 2026-12-01`) y el pack de economía de Halloween en
  `src/advisor/inventory-container-economy.ts` (`validUntil` propio, misma fecha). No existe una
  política escrita de renovación con plazo máximo; el precedente H13.7 es el único antecedente. El
  policy `maxRulePackAgeMs` (90 días desde `reviewedAt`, `inventory-advisor-classifier.ts`) SÍ es una
  política escrita y ya limitaba la frescura del rule/knowledge pack a ~14 nov 2026 desde antes de
  este lote, con independencia de `validUntil`.
- **Re-verificado hoy** contra la fuente real: `GET https://api.guildwars2.com/v2/items/36038?lang=en`
  sigue devolviendo `type: Container` y la flag `NoSalvage` (nada cambió); las dos fuentes wiki citadas
  pinchan un `oldid` exacto, que por construcción no cambia. `PUBLISHED_AT`/`HUMAN_REVIEWED_AT`/
  `SOURCES` se dejan intactos (re-confirmar un hecho sin cambios no es una publicación nueva, y
  moverlos habría roto los tests que fijan un `asOf` anterior a hoy, como el backtest del 2026-09-24).
- **Renovado**: `VALID_UNTIL` de ambos paquetes pasa a `2027-06-01T00:00:00.000Z` (cubre el cierre de
  la ventana de mayo 2027 con margen), con sus hashes recalculados por
  `node node_modules/jiti/lib/jiti-cli.mjs scripts/recompute-bundle-hashes.ts`. Esto extiende el límite
  DURO del bundle y mantiene viva la economía del Saco (`evaluateInventoryContainerEconomy` no
  consulta `maxRulePackAgeMs`, solo `validUntil`), pero NO evita que el rule/knowledge pack pase a
  `review`/`rule_stale` hacia el 14 nov 2026 por el límite de 90 días — una política ya existente que
  este lote respeta sin extender, tal como se pidió. Hará falta otra revisión (`reviewedAt`) antes de
  esa fecha para que la capacidad "open" del Saco (y cualquier regla que reutilice el rule pack) siga
  resolviéndose sin revisión manual.
- **Arreglado un "expira en silencio"**: `getSaleViewModel` (`src/main.ts`) comprobaba el bundle
  cacheado en `advisorModel.status`, que solo se actualiza en un refresh explícito y podía seguir
  leyendo `ready` bien pasado el `validUntil` real — la pestaña Venta caía entonces en «Sin datos»
  mudo. Ahora se comprueba el bundle EN VIVO en cada llamada y, si expiró, fuerza un estado explicado
  con la fecha exacta («Las reglas de venta caducaron el `<fecha>`: actualiza el plugin», ES/EN),
  igual que ya hacía `out_of_season` en el aviso de precio de Halloween.
- Tests: hashes/caducidad renovados verificados en `inventory-advisor-builtin-bundle.test.ts` y
  ficheros que cargan el bundle real; estado explicado cubierto en `sale-view-model.test.ts`,
  `sale-view.test.ts` (ES/EN) y `main-sale-hero-timing.test.ts` (cableado real de `getSaleViewModel` +
  DOM, con reloj posterior a `validUntil`).

## Release beta 0.2.2 - pestaña Venta de Halloween, y la comparación de botín vuelve a activarse

**Pestaña Venta (H18.33).** David aprobó el diseño el 26 sep 2026 («adelante con el diseño»).
Maqueta y ficha en `docs/diseno/halloween-venta`.

- **Pestaña Venta nueva** en la navegación del producto (Compañero / Inventario / Venta / Ajustes),
  con vista, comando de paleta (`open-sale`) y entrada de acción propios
  (`src/ui/sale-item-view.ts`, `src/ui/sale-view.ts`, `src/ui/sale-view-model.ts`,
  `src/ui/product-shell.ts`, `src/ui/product-action-controller.ts`, `src/main.ts`). Registrada en
  `viewFactories` junto a las otras dos, antes de cualquier `await` de `onload`.
- **Contenido**: línea de estado, bloque de espacio (reutilizando `renderStorageSpace`, ahora
  exportado), tarjeta destacada del Saco de Halloween (36038), calendario de ventanas por objeto
  (`inventory-advisor-builtin-bundle.ts` + `halloween-festival-anchors.ts`), y lista agrupada
  Ahora/Esperar/Sin datos con antigüedad de precio por fila, reutilizando las filas y los netos ya
  calculados por el asesor de inventario (`InventoryAdvisorViewModel`); nada de esto se recalcula
  por segunda vez.
- **Decisión de David del 24 sep, con poco espacio**: un objeto cuya recomendación es esperar pasa a
  «Vender ahora · libera N huecos»; un material que puede ir al almacén pasa a «Depositar material»
  (reutiliza la acción y el texto ya existentes). Con espacio de sobra, nada cambia. Detalle y una
  discrepancia documentada frente a la maqueta en `docs/diseno/halloween-venta/FICHA.md`.
- **Corrección de revisión, mismo día**: la tarjeta del Saco sacaba su veredicto de la señal de
  venta de cuenta, que en su propia ventana de venta solo podía dar «esperar» o nada — la tarjeta
  protagonista nunca podía decir «Vender ahora» justo cuando el encargo la pidió para eso. Corregido
  para usar `recommendPosition` con la entrada de calendario del Saco, la MISMA regla que las demás
  filas, aunque la ruta del asesor para el Saco sea `open` (`src/main.ts`); la señal de cuenta queda
  como dato secundario (umbral del año). Nueva pieza: cuando el asesor ya calculó la economía de
  abrir-vs-vender del contenedor (`evaluateInventoryContainerEconomy`), la tarjeta la enseña y, si
  abrir gana, el veredicto pasa a «Abrir» en vez de «Vender ahora». Medido con el backtest curado
  real de 7 ediciones: a 26 sep 2026 el veredicto real es «Vender ahora»; documentado en la ficha un
  hallazgo sobre el mismo backtest a 14 oct.
- **Arreglo del `meter` de espacio**: `renderStorageSpace` (`inventory-advisor-view.ts`) le faltaban
  `low`/`optimum`; sin ellos, pasar el umbral nunca se pintaba como estado de alerta.
- Vocabulario propio de la pestaña («Esperar», nunca «Mantener» ni «Conservar»), i18n ES/EN completo,
  y revisión del censo de observabilidad para los boundaries nuevos.

**Comparación de botín de Halloween (H18.32).** Tarea de la lista «21.15 Tyrian Companion» de Lumbre,
decidida por David el 26 sep 2026.
`docs/PLATFORM_POLICY.md` conserva todavía la frase anterior sobre H11.3 («revisión humana
finalizada»): ese documento está fijado por hash en el contrato de decisión de H8 y recalcular el
hash queda pendiente de autorización.

- **La comparación de botín (H11.3) dejó de estar muerta.** Desde que la revisión humana se retiró
  el 9 sep, su puerta de elegibilidad exigía `certainty: 'confirmed'` en una revisión que ya nadie
  produce con ese valor, así que ninguna sesión finalizada volvía a sellar una comparación
  (hallazgo del 24 sep, documentado en `docs/ARCHITECTURE.md`). La puerta ahora lee la clasificación
  automática de la propia sesión final (`SessionDeltaClassification`, H2.7: estado y razones, no solo
  el estado — ver corrección más abajo): es elegible con delta `comparable`, clasificación distinta
  de `contaminated`/`invalid` (abrir contenedores o consumir no degrada por debajo de `estimated`,
  regla firmada en `docs/PRODUCT.md`), sin razones que indiquen que un objeto pudo moverse por algo
  distinto de abrir, y sacos desaparecidos netos positivos. Si la clasificación no se pudo resolver
  en el punto de llamada, la comparación queda no elegible con su propio motivo
  (`classification_unavailable`), nunca tratada como limpia por defecto
  (`src/halloween/halloween-loot-comparison.ts`, `src/halloween/halloween-runtime.ts`, `src/main.ts`).
- **Corrección de revisión, mismo día:** el primer cierre solo miraba el `status` de la clasificación,
  así que una sesión `estimated` por vender una bolsa en el bazar (`tp_sell_observed` degrada, no
  contamina) seguía siendo elegible y contaba las bolsas vendidas como abiertas. Ahora también se
  excluye por razón (`tp_sell_observed`, `tp_buy_observed`, `delivery_items_changed`,
  `roster_changed`, `character_unobserved`, `delta_limited`, motivo nuevo `external_item_movement`) y
  por una pérdida de objetos que no fue enteramente entrada de farmeo
  (`item_losses_observed` sin `detail: 'exempt'`, la marca nueva que `src/account/contamination.ts`
  añade cuando TODAS las pérdidas del delta fueron farmeo). Vender en el bazar, comprar a un NPC,
  gastar una divisa no monetaria o la ventana de sincronización de la API nunca excluyen: ninguna
  puede mover un recuento de objetos.
- Los motivos de exclusión retirados (`review_not_confirmed`, `activities_not_open_only`) siguen en
  el vocabulario solo para que un record persistido antes de este lote se siga leyendo y pintando;
  un record nuevo nunca vuelve a producirlos. `bagsDisappearedNet` sigue siendo neto y los textos no
  afirman aperturas.
- **Segunda corrección de revisión, mismo día:** marcar `item_losses_observed` como exento rompía la
  recomputación byte a byte de una revisión ya guardada antes de este lote (una sesión `complete` del
  Laberinto con pérdidas de farmeo, típica). Efecto medido: `container-recommendation.ts` devolvía
  `evidence_mismatch` para esas sesiones, `session-runtime-store` las cargaba con
  `reviewVerified: false`, y un `save()` con verificación estricta rechazaba un registro `complete`
  antiguo por completo. `matchesRecomputedReview` (`src/sessions/session-contamination-review.ts`)
  ahora también acepta el valor guardado si coincide con la revisión recalculada quitando
  `detail: 'exempt'` de sus razones `item_losses_observed` — la forma que tenía antes de existir la
  marca —, combinado con el camino legacy v1 ya existente (un registro v1 tampoco la lleva nunca).

## Release beta 0.2.1 - el token del puente, a la vista

Con el puente con el juego activado no había forma fácil de encontrar dónde copiar el token que
piden los addons 0.2.0 de Nexus y Blish HUD: la fila estaba al final de la pestaña «Avanzado».

- **«Copiar token» en la primera pestaña.** Con «Aviso dentro del juego» activado, la fila «Token del
  addon» aparece en «Esenciales», la pestaña con la que se abren los ajustes; el interruptor y el
  puerto siguen en «Avanzado». Con el puente apagado la fila no se muestra, así que una instalación
  nueva sigue viendo solo las cuatro filas de siempre (`src/ui/settings-tab.ts`).
- **Comando en la paleta.** «Copiar token del puente con el juego» / «Copy in-game bridge token» hace
  lo mismo que el botón: copia el token, lo genera si no hay ninguno utilizable y lo avisa («Token
  copiado.» o «Token nuevo creado y copiado.»). Con el puente apagado solo avisa de que hay que
  activarlo primero y no genera nada (`src/main.ts`).
- **Modal de respaldo si el portapapeles falla.** Si el portapapeles rechaza la escritura, el botón
  y el comando muestran el token en un modal, en un campo de solo lectura ya seleccionado, para
  copiarlo con Ctrl+C (Cmd+C en macOS). Es el único sitio donde el token llega a la pantalla: no va
  en ningún aviso, ni en el log de diagnóstico, que solo anota la clase del error
  (`src/ui/alert-ingame-secret-modal.ts`).
- **Sin token que el puente vaya a rechazar.** Si el plugin aún no ha terminado de arrancar y no
  puede guardar qué token está seleccionado, el botón y el comando avisan de que no se pudo copiar
  en vez de dar por copiado un token que el puente no aceptaría. El token ya generado se conserva en
  el SecretStorage y el siguiente intento lo reutiliza, sin crear otro (`src/main.ts`).

## Release beta 0.2.0 - puente en el juego autenticado; los addons 0.1.x dejan de conectar

**Rotura de compatibilidad: actualiza los addons antes de abrir el juego.** El puente con el juego
pasa a un protocolo autenticado (v2, H18.23); un addon de Nexus o Blish HUD todavía en 0.1.x recibe
`version_unsupported` y no conecta. Actualiza ambos addons a 0.2.0 y, en Ajustes → «Copiar token»,
genera y pega el token en el addon antes de volver a abrir Guild Wars 2.

- **Puente en el juego autenticado (H18.22, H18.23).** Cada addon presenta un secreto compartido
  (comparación en tiempo constante, guardado en el `SecretStorage` de Obsidian; los ajustes solo
  recuerdan el nombre de la entrada) y recibe una bienvenida con un nonce por conexión y un id de
  instancia de servidor; después intercambia tramas selladas y secuenciadas de contexto, latido y
  adiós. Toda conexión sin una bienvenida válida se cierra a los 5 s (`hello_timeout`) y nunca cuenta
  como presencia conectada (`src/alerts/alert-ingame-protocol.ts`, `src/alerts/alert-ingame-server.ts`).
- **Marcado automático de sesión y atribución declarada (H18.26, H18.11).** La presencia del puente
  (una sola por máquina, aunque haya dos addons conectados a la vez) arranca y cierra la sesión de
  farmeo sin que el jugador toque nada, y este puede declarar él mismo a quién atribuir la ganancia
  observada (`src/sessions/ingame-session-marker.ts`, `src/sessions/session-attribution.ts`).
- **Huecos sin observar (H18.11).** La duración de la sesión pasa a ser el tiempo activo; el tiempo
  que nadie observó (una suspensión, Obsidian cerrado) viaja aparte en la nota
  (`tc_unobserved_ms`, esquema 5) en vez de restarse en silencio del final.
- **Sesión por vault y «Abandonar sesión» (H18.12; esquema 6).** Cada vault usa ya su propia sesión e
  IndexedDB — antes, dos vaults con el plugin abierto a la vez se disputaban la misma sesión guardada.
  El jugador puede abandonar explícitamente una sesión atascada (cambio de cuenta, delta inválido); la
  nota queda marcada como abandonada con el motivo y nunca entra en el resumen de rendimiento
  (`src/sessions/session-storage-scope.ts`, `src/sessions/session-note-model.ts`).
- **Recuperación y sesión siguiente sin limpiar (H18.4, H18.7, H18.8, H18.9).** Reintentar desde
  `error` retoma la sesión guardada bajo un nuevo fence en vez de la memoria de esta ventana; el
  arranque recupera por sí solo una sesión `active`/`stopping` colgada tras un cierre inesperado; y la
  sesión siguiente arranca sin escanear ni reescribir ninguna nota, apoyada en la prueba de que el
  resumen anterior ya llegó al vault (`src/sessions/manual-session-start-service.ts`).
- **Un resultado por objeto en el asesor, las notas y la Base (H18.14, H18.16).** El asesor y la
  recomendación que escriben las notas y la Base podían no coincidir sobre el mismo objeto; ahora el
  asesor es la fuente única y notas/Base consumen esa misma decisión, con un solo resultado por
  objeto en las tres superficies (`src/advisor/inventory-object-result.ts`,
  `src/inventory/inventory-analysis.ts`).
- **Notas estables (H18.16).** Una sincronización con los mismos datos ya no reescribe la nota entera:
  el bloque gestionado (`tc_*`, descripción) se separa byte a byte del texto propio del usuario, «sin
  cambios» compara solo los valores gestionados, y un conflicto se cuenta por nota en vez de abortar
  todo el plan.
- **Huecos libres y «al menos N» (H18.15).** El inventario muestra los huecos libres por bolsa,
  personaje y banco, y un suelo observado de material («al menos N») cuando la reserva completa no
  puede confirmarse, en vez de callar el dato o inventarlo (`src/inventory/storage-space.ts`).
- **Conservar por fila (H18.18).** Se puede reservar un objeto directamente desde su fila en el
  asesor, sin escribir su id a mano.
- **Bases actualizadas tras sincronizar (H18.18).** Tras «Sincronizar inventario», `Inventory.base` y
  `Materials.base` se actualizan solas cuando nada entra en conflicto, sin un paso manual aparte
  (`src/assets/inventory-bases.ts`).
- **Vender ahora o esperar (H18.19, H18.21).** Cada objeto por encima del umbral compara vender hoy
  con esperar a la próxima edición del festival por un criterio fuera de muestra: solo recomienda
  esperar cuando la ventaja queda demostrada sobre temporadas pasadas, nunca por una sola comparación.
  Tres relojes se mantienen aparte —el de la sesión, el del festival y el del experimento— para que
  ninguno contamine a otro (`src/economy/sell-or-wait.ts`, `src/economy/sell-timing-experiment.ts`).
- **Ventanas de festival ancladas a la fecha real (H18.20).** El calendario de festival ya no adivina
  un `MM-DD` fijo por objeto: usa una tabla curada con el día real de inicio de cada edición
  (2019-2026) y elige la ventana vigente o la próxima en abrir, sin inventar una fecha para un año sin
  cobertura (`src/economy/models/halloween-festival-anchors.ts`).
- **Caducidad del conocimiento curado, visible (H18.5).** Un paquete de reglas caducado y el aviso de
  revisión de 90 días de su propio conocimiento curado se confundían antes con «faltan reglas» o con
  un hueco de precio genérico. Ahora cada caso tiene su propio motivo traducido (`rules_expired`,
  `knowledge_stale`), y una tabla de materiales de legendarias caducada se avisa en Ajustes.
- **Arreglo del `rule_stale` del ecto (H18.13).** El asesor marcaba el inventario entero como
  `rule_stale` cuando la cotización del ecto llegaba partida en compra/venta; ahora reconoce esa
  forma de cotización y deja de degradar el resto de reglas por su culpa.
- **Aviso opt-in del histórico de precios (David, 24 sep 2026).** El histórico sigue apagado por
  defecto; el asesor ofrece activarlo con un aviso compacto y el botón «Activar histórico de
  precios», que es el consentimiento y escribe el mismo ajuste que la pestaña de Ajustes. «Ahora
  no» lo oculta hasta la siguiente versión del plugin (`priceHistoryNoticeDismissedVersion`).
  Mostrar el aviso no hace ninguna petición (`src/core/settings.ts`,
  `src/ui/inventory-advisor-view.ts`).

## Release beta 0.1.35 - Hallazgo mágico calculado desde la API

El Hallazgo mágico (Magic Find) se calcula automáticamente al capturar la línea base desde
tres fuentes de la API de Guild Wars 2: la esencia de suerte acumulada, los puntos de logro
totales y el enriquecimiento de magia del amuleto activo. El campo sigue siendo opcional: en
blanco, Tyrian Companion deriva el valor; si escribes un número, gana el tuyo. Campo nuevo
opcional (`tc_magic_find_consumables`) para sumar extra por consumibles, con 0 por defecto.

- **Cálculo automático del Hallazgo mágico (H17.1).** Tres sumandos: esencia de suerte acumulada
  (`/v2/account/luck`) convertida por la tabla acumulada de la wiki con tope en 300%; puntos de
  logro totales, sumados de los tiers completados en `/v2/account/achievements` contra el
  catálogo público más `daily_ap`; enriquecimiento de magia del amuleto de la pestaña de equipo
  activa (`characters/:id/equipmenttabs/active`, item 39333). Medido contra una cuenta real el 17
  sep 2026: 4.297.255 de esencia + 21.041 puntos + enriquecimiento = 333%, exacto con el panel
  de héroe de GW2. Si falta el permiso `progression` en la clave o la API falla, la sesión
  arranca igual y la nota queda con `source: unavailable` (`src/sessions/session-start-capture.ts`,
  `src/sessions/session-note-renderer.ts`, H17.1).
- **Lo que no entra y por qué.** Comida, utilidad, refuerzos, estandartes de gremio, Guild Item
  Research y efectos de mapa: la API de GW2 no expone efectos activos (comprobado el 18 sep 2026
  sobre 169 rutas activas). Para eso está el campo de consumibles.
- **Esquema 4: frontera compatible.** El frontmatter gana `tc_magic_find_source` y
  `tc_magic_find_consumables`. Las notas ya escritas en esquema 1, 2 y 3 se siguen leyendo igual;
  `tc_magic_find` sigue siendo el total, y el lector lo valida igual que antes.
- **Regresión corregida de paso.** El backfill de Halloween comparaba el esquema con igualdad
  literal contra el 3, así que toda nota nueva habría quedado clasificada como cobertura
  `partial` pese a llevar la misma evidencia de ganancias, degradando el resumen agregado del
  vault. Ahora reconoce esquema 3 y 4 como equivalentes para Halloween (`src/halloween/halloween-note-backfill.ts`, H17.1).

## Release beta 0.1.34 - recomendación de vender o mantener por objeto

Cada nota de inventario dice ahora qué hacer con ese objeto y por qué, con una fecha a partir de la
cual la recomendación deja de valer (`docs/SPEC-recomendacion-por-objeto.md`, M1 a M4). El plugin no
compra ni vende: la recomendación es un campo de la nota. Las notas cambian al ejecutar «Sincronizar
inventario», como siempre; una bóveda con notas de 0.1.33 sincroniza sin conflictos.

- Campo nuevo en cada nota de posición: `tc_recommendation` (`sell`, `hold`, `sell_at_season`,
  `hold_for_legendary` o `review`), `tc_recommendation_reason` (código traducido en la interfaz),
  `tc_recommendation_until` y `tc_recommendation_missing`. `review` es la salida ante datos
  insuficientes: nunca se recomienda vender por falta de datos. La Base `Inventory.base` gana las
  columnas «Recomendación» y «Motivo» y la vista «Para vender» (`src/advisor/inventory-position-recommendation.ts`,
  `src/inventory/inventory-vault-sync.ts`, `src/assets/inventory-bases.ts`, M1).
- Regla de precio: con el histórico local de precios activado, un objeto cuyo capital supera el
  umbral (ajuste nuevo, 10 oro por defecto, medido por objeto sumando todas sus notas) se recomienda
  vender si la puja de hoy está en el percentil 90 o más de su año, y mantener si no. Sin histórico
  suficiente la nota dice `review` y cuántos días hay (`tc_price_percentile`,
  `tc_price_coverage_days`) (M1, M2).
- Histórico de precios: los objetos que superan el umbral entran solos en la lista vigilada (tope 400)
  y, tras «Sincronizar inventario», el plugin descarga su serie de datawars2 de uno en uno, con caché
  de 24 h y un máximo de 25 por sincronización (`docs/PLATFORM_POLICY.md`, aprobado el 11 sep). Esa
  serie se une a las capturas propias antes de calcular el percentil (`src/economy/price-seed-bulk-refresh.ts`,
  `src/economy/price-seed-history-merge.ts`, M2).
- Objetos de festival: el saco de Halloween, el trozo y la barra de caramelo, el Jorcamelo y los
  colmillos de plástico de alta calidad llevan una ventana de venta medida sobre siete ediciones de
  Halloween (`docs/audit/2026-09-11-festivales-datawars2.md`). Dentro de la ventana la nota dice
  vender; fuera, «guardar hasta la temporada» con la fecha de apertura, salvo que el precio ya esté
  cerca del máximo del año (M3).
- Legendarias: ajuste nuevo con las legendarias que quieras fabricar (vacío por defecto; la lista se
  carga con un botón del panel). Para las que tienen tabla de materiales, la parte de la pila que
  necesitan se marca `hold_for_legendary` con cuántas faltan, y el excedente sigue las reglas de
  precio. Las ya forjadas se descuentan con `/v2/account/legendaryarmory`. Primera tabla curada:
  Klobjarne Geirr (`src/economy/legendary-materials.ts`, `src/economy/legendary-goals.ts`, M4).
- Aviso in-game: `alertIngameContent` pintaba el valor en cobre crudo (`51000 copper`); ahora
  reutiliza el formato «5g 10s 0c» de `formatLootMoney`, extraído a un formateador puro
  compartido. `alertIngameContent`/`alertIngamePayload` siguen recibiendo solo `AlertV1`
  (`src/core/copper-format.ts`, `src/alerts/alert-ingame.ts`, H16.1).
- Aviso p90 de la bolsa de Halloween: emitía `quantity: 1` y el precio de una sola bolsa sin
  importar la pila que el jugador tuviera. Ahora lleva la pila real (la misma fuente que
  `SellSignalRuntime`) y el valor neto de venderla entera a esa puja; una pila de cero no emite
  aviso (`src/runtime/assemble-halloween.ts`, `src/main.ts`, H16.2).
- Sincronización de inventario/cartera tras recargar el plugin: una clave recién cargada podía
  quedar sin leer hasta pulsar «Comprobar conexión» a mano, y el fallo se anunciaba como el
  genérico «no se pudo preparar una captura completa» en vez de señalar la clave. El arranque
  ahora comprueba la conexión por su cuenta cuando hay una clave configurada, y la sincronización
  distingue `credential_unavailable` de `capture_unavailable` (`src/main.ts`,
  `src/ui/vault-sync-controller.ts`, `src/ui/inventory-vault-sync-run-controller.ts`,
  `src/core/settings.ts`, H16.5).

## Release beta 0.1.33 - los nueve arreglos restantes del audit H15

Cierra las tareas hijas del audit del 10 sep que quedaron fuera de la 0.1.32 (H15.10, 11, 14 a 19 y 23). Cada una lleva un test que ejecuta la función y falla sin el arreglo.

- Nota de sesión: si la nota no se puede escribir (por ejemplo permiso denegado en disco), `session_finish`
  registra `failure` con `details.status` y la clase del error; antes el `catch` vacío de
  `session-note-writer.ts` la dejaba fuera del log (H15.10).
- Sync de inventario y cartera: un fallo de escritura ya no se anuncia como «conflicto con 0 conflictos»;
  el estado distingue `storage_failure` de `conflict`, guarda la causa (clase del error) y el registro
  `inventory_vault_sync` lleva cuántas notas se escribieron antes del fallo (`inventory-vault-sync.ts`,
  `wallet-vault-sync.ts`, `vault-sync-controller.ts`, `inventory-vault-sync-run-controller.ts`, H15.11).
- Propuesta de detección: revisar o aceptar con el store roto registra `detection_proposal failure` con
  causa (H15.14).
- Historial de sesiones: `SessionHistory` acepta un puerto de diagnóstico y cada lectura o escritura
  fallida del vault registra `vault_read`/`vault_write failure` en vez de devolver `unavailable` en
  silencio (H15.15).
- Alertas: cada canal (webhook, in-game, cola, notificación, sonido) devuelve su motivo de fallo y
  `notification_emit` se registra como `failure` con la lista de canales caídos; antes el informe de
  entrega salía como `success` (`alert-emitter.ts`, H15.16). Si el servidor in-game no puede abrir el
  puerto (`EADDRINUSE`), queda registrado con el código y la fila de ajustes lo muestra (H15.17).
- Precios y assets: el sell signal que fallaba dentro de la compactación registra `price_history_compact
failure` (H15.18); `previewManagedAssets` corre bajo el runner y registra su fallo (H15.19);
  `PilotMetricsRecorder` registra `storage_failure` en vez de devolver `false`, y `exportPilotMetrics`
  va bajo el runner (H15.23).

## Release beta 0.1.32 - el arranque fallido deja su causa en el log, y los tests ejecutan en vez de leer

### Sesión: la causa del fallo llega al log (H15.1, incidente del 10 sep 08:05)

- Incidente: «Iniciar sesión» mostró «no se pudo iniciar» con conexión conectada y `logs/debug.jsonl`
  recibió 0 líneas. Dos causas medidas: (1) `session-command-controller.ts` convertía cualquier
  excepción de iniciar/terminar/recuperar/descartar/limpiar en un aviso fijo y devolvía `failed` sin
  rechazar, así que el registro de diagnóstico de `main.ts` anotaba `success`; (2) `mapFailure` /
  `mapStopFailure` en `manual-session-start-service.ts` descartaban el error original (TypeError de
  red, AbortError, transición rechazada) y lo dejaban en `unexpected`.
- Ahora: los cinco comandos de sesión registran `level:error` con clase del error, `status` y `code`
  HTTP si existen (nuevo `src/core/local-debug-error-details.ts`), nunca mensajes ni stacks; `run()`
  rechaza con `SessionCommandBackendFailure` para que el registro exterior diga la verdad. Tests que
  ejecutan la función con la dependencia rota: `manual-session-start-service.test.ts`,
  `session-command-model.test.ts` (extremo a extremo con el runner y logger reales sobre un store en
  memoria), `local-debug-error-details.test.ts`.

### Audit de funcionamiento (H15.2 y H15.3), informes en `docs/audit/`

- `docs/audit/2026-09-10-H15.2-tragaderos.md`: 718 fronteras revisadas; 241 pierden la causa (43
  graves); 304 correctas. Hallazgo transversal: 8 stores llaman `attempt.failure()` sin el error y el
  log no distingue cuota llena de fallo de escritura.
- `docs/audit/2026-09-10-H15.3-sabotaje-en-vivo.md`: 31 parejas dependencia × acción sobre la bóveda
  real (API 502/429/403/timeout/red, disco denegado, reloj atrás, lease ajeno); 19 pantallas sin
  mensaje útil; 6 acciones sin ninguna línea de log. Los cinco más graves: el callout de «errores
  desde la carga» tapa el copy de fallo de sesión; una sesión muerta por `lease_lost` / `clock_anomaly`
  solo se sale recargando Obsidian; «Capturar ya» sin captura de error; el sync de inventario escribe
  85 notas y luego anuncia «conflicto» con «0 conflictos»; detección en error sin rearme.
- Todo hallazgo NO es ahora una tarea hija H15.5 a H15.26 en Lumbre, cada una con fichero, arreglo y
  el test que debe fallar sin él; doce van en esta release.
- Aviso: el sabotaje dejó 85 notas de `Inventory/Positions` actualizadas con datos reales por un apply
  parcial; la siguiente sincronización real las reconcilia.

### Doce arreglos del audit ya en esta release (H15.5 a H15.26, parcial)

- Vista: el callout «Errores desde la carga» ya no tapa el motivo del fallo de sesión, que va de titular
  (`companion-view.ts`, H15.7). Con la detección en `error` aparece «Activar de nuevo» en el Detalle, el
  palette la vuelve a ofrecer y el fallo de armado queda en el log con código (H15.12). Los `checkCallback`
  del palette usan la misma disponibilidad que los botones: descartar no aparece con la recuperación
  ocupada y arrancar con conexión `idle` comprueba la conexión (H15.25). La barra de acciones y el
  palette registran `command_execute failure` cuando una acción devuelve `failed` o lanza
  (`product-action-controller.ts`, H15.13).
- Sesión: recuperar y descartar conservan estado y código del fallo en el log (`session_recover`/`session_discard`
  con `details.code`, H15.6). Una sesión muerta por `lease_lost` o `clock_anomaly` registra
  `session_heartbeat`/`session_finish failure` con el código y ofrece reintentar desde el estado `error`
  sin recargar Obsidian; el fallo de captura de precios al parar también queda registrado (H15.8).
  «Capturar ya» muestra el mismo aviso que Terminar y `session_finish` lleva `details.cause` (H15.9).
  `mapFailure` clasifica 401/403 como `missing_capability` y timeout/red como `snapshot_failed` en vez
  de `unexpected` (H15.24, queda pendiente traducir `connection.message` en el callout). Sin lease o con
  la coordinación caída queda línea `session_start failure` con código (H15.26).
- Almacenamiento y red: los 8 stores (`session-runtime-store`, `coordination-store`,
  `pending-proposal-store`, `session-detection-quality-store`, `persistent-catalog-cache`,
  `managed-assets-pointer` y los dos de precios) pasan el error a `attempt.failure`, y el log lleva
  `errorName` y distingue cuota llena (`quota_exceeded`) de fallo de escritura (H15.20). Los errores de
  red de Electron (`net::ERR_NAME_NOT_RESOLVED`) llegan al log como `cause` no enumerable, nunca al
  mensaje del error (el guardarraíl H6.7 lo exige), y `connection_check` registra `failure` cuando la
  comprobación falla (H15.22). Un arranque roto del plugin se presenta como fallo con acceso a los
  ajustes de diagnóstico, no como «arrancando» (`notices.pluginStartFailed`, H15.21).
- Quedan para la siguiente: H15.10, H15.11, H15.14 a H15.19 y H15.23 (nota de sesión, sync de inventario,
  alertas, historial, métricas), en curso.

### Tests que ejecutan la función en vez de leer el fuente (H15.4, parcial)

- El contrato `scripts/source-text-assertion-contract.mjs` baja de 32 a 18 ficheros congelados.
  Convertidos o borrados: 4 de `src/advisor/` (lote A), 4 de `src/platform/` (2 borrados por redundantes
  con `scripts/security-scan.mjs`, que ya ejecuta esas propiedades sobre el árbol real), 11 de
  `src/advisor/` y `src/assets/` (lote D). Los 6 de `src/ui/` ya solo leían `styles.css`.
  `src/test/module-boundary.ts` gana `moduleBoundaryFacts`, `exportedDeclarationNames`,
  `classMemberNames` y `propertyCallChains` para los allowlists de imports, que son estáticos por
  diseño.
- Quedan 18 (economy, halloween, sessions, ui, security-boundary, 3 de platform): H15.4 sigue abierta.

### Documentación (H13.13)

- La narrativa H8.1 a H8.7 de Mumble Link sale de `docs/ARCHITECTURE.md` (144 → 128 kB) a
  `docs/historico/ARCHITECTURE-h8-mumble.md`; queda un párrafo vivo con lo que exige
  `h8-native-decision-contract.mjs`. Los cinco ADR siguen vigentes.

## Release beta 0.1.31 - el audit del 8 sep en lotes, y nada pide revisión ni aprobación

Probado en la bóveda real con `npm run dev:install` y `npm run smoke:live` (0 errores nuevos en el
log), con `check` 7/7 y `check:guardrails` 24/24 en verde. Tareas H14.1 a H14.24 de la lista
«21.15 Tyrian Companion» de Lumbre; audit en la nota de Obsidian «Tyrian Companion - Auditoría
2026-09-08». Hace falta volver a sincronizar el inventario: el hash de las notas cambia.

### Nada pide revisión ni aprobación (decisión de David del 9 sep, H14.24)

- Parar una sesión es guardarla: la clasificación se calcula sola con la evidencia de la API y la
  nota se escribe. Desaparecen el estado «La sesión necesita revisión», el modal de preguntas, el
  comando «Revisar sesión» y `permissions.finalize: false`; `reviewRequests` está siempre vacío.
  Causa medida: al parar, el plugin respondía «no estoy seguro» en nombre del usuario y eso dejaba
  la sesión en provisional; además el validador semántico rechazaba el registro al escribirlo
  (`validation_failed`, sesión real de las 10:22).
- Un registro que quedó en provisional se finaliza solo al arrancar y escribe su nota. Probado con el
  registro real del 9 sep (fixture `src/sessions/__fixtures__/registro-sesion-9sep.json`): la sesión
  de 07:56 a 08:12 UTC quedó guardada al recargar el plugin.
- Los validadores de forma de los registros guardados comprueban forma, no semántica: un registro de
  una versión anterior se lee, no se tira como corrupto. El recálculo estricto de la revisión solo se
  exige al guardar una sesión ya completa.
- Avisos sin «Marcar como revisada» ni leído/no leído; la cabecera del desplegable dice «N avisos» o
  «Sin avisos». Un aviso cuyo único motivo sea «primera vez visto» o «raro sin cotización» no se
  pinta ni se cuenta.
- La nota deja de listar «Actividad declarada».
- La detección asistida ya no es una opción: se arma sola en cuanto hay cuenta conectada (fuera el
  ajuste `detectionMode`, el botón «Activar detección» y la sección de Ajustes). Sus propuestas de
  inicio y parada se siguen aceptando o descartando con un clic. En el desplegable Detalle, sin
  cuenta, dice «Esperando cuenta».

### Sesión y nota

- **Abrir sacos y gastar llaves ya no degrada la sesión.** Regla firmada por David el 8 sep
  (`docs/PRODUCT.md`): gastar llaves, viales o magia, perder contenedores o consumibles (por tipo de
  catálogo o id curado), declarar que abres sacos, que suba el oro sin bazar y comprar a NPC no
  degradan; bazar, cambio de personaje y pérdidas de otros objetos degradan a `estimated`. La nota
  da la tasa por hora como banda en la cabecera de Resultados y la recomendación con su confianza;
  «Oculto por fiabilidad» desaparece. Los motivos van en una viñeta cada uno y la moneda 1 se llama
  «Oro».
- **Regresión cazada el mismo día en la bóveda real**: la primera build instalada fallaba dos veces
  al cargar con `session_recover validation_failed`, porque el campo nuevo `farmedLossItemIds` de
  la revisión persistida era obligatorio al leer. Una revisión guardada por la 0.1.30 se lee como
  lista vacía.
- Lease de sesión de 30 s a 300 s: 1.440 escrituras a IndexedDB en 4 h pasan a 144.

### Tarjeta y avisos

- **La pestaña Sesión es un solo componente** (`src/ui/session-card.ts`): cabecera con estado y un
  único botón principal, fila de cifras sin ceros (0, 1 o 3 huecos según lo medido), la línea
  permanente «Saco de Halloween: precio · Vende/Espera · motivo» (también en Inventario), y los
  desplegables Detalle · Avisos · Historial siempre en el mismo orden. Errores y conflictos en un
  `callout` nativo con botón «Resolver» y «Registros de diagnóstico».
- **Un solo aviso de drop**: por umbral de valor de Ajustes, o skin/mini no desbloqueados. «Primera
  vez» y «raro sin cotización» son información en la nota. «Halloween» solo en temporada o en el
  mapa 866; fuera, el panel se llama «Avisos», sale plegado y un aviso caduca a las 24 h o al
  empezar sesión.
- Copy: separador nombre · cantidad, rareza traducida, fechas cortas o relativas con un solo
  formateador; «cada 5» desaparece del catálogo; toda cadena de Ajustes y de la vista cabe en 90
  caracteres (guardarraíl `scripts/i18n-copy-length.mjs`); el nombre oficial «Saco de Halloween».
- Ajustes: Esenciales (clave, personaje, carpeta, umbral) y Avanzado (las 28 filas restantes).
- Contador «Errores desde la carga» y último fallo visibles en la tarjeta y en Ajustes.

### Consumo de red, bóveda y render

- Captura de la API: 14+2N peticiones pasan a 7+N cuando `last-modified` no cambia; un personaje en
  timeout se reintenta una vez y, si sigue fallando, se excluye del delta en vez de descartar la
  captura entera.
- Barrido de notas de Halloween solo bajo `sessions/`: 3.808 lecturas por disparo pasan a las notas
  de esa carpeta, con caché por ruta y mtime; «Comprobar conexión» ya no reactiva si la cuenta no
  cambió.
- Notas de inventario con hash estable: `tc_captured_at` desaparece, las inactivas se envían a la
  papelera, una sincronización sin cambios reescribe 0 notas. `contentVersion` de las Bases sube a
  5 (bug cazado por el test N a N+1 antes de publicar: sin eso toda bóveda con 0.1.30 habría salido
  en `managed_assets_conflict`).
- Caché de catálogo por lote: valorar 4.840 objetos abre 1 transacción en vez de 4.840.
- `renderViews()` coalescido en un repintado por microtask; el intervalo de 1 s se pausa con la
  ventana oculta; en la descarga se cierran las 3 cachés, el servidor TCP y el controlador.

### Log de diagnóstico

- Fallo de caché, consulta cancelada por reposo y `skip` a `debug`; 404 esperado de
  `commerce/prices` a `info`; errores globales marcados como de origen no atribuido; el conflicto de
  assets nombra su causa; el saneador conserva la ruta relativa al vault dentro del vault.

### Proceso y gate

- `npm run dev:install` (build, copia con sha256, recarga por `obsidian eval`) y `npm run smoke:live`
  (versión, `runtimeReady`, conexión, puerto, errores nuevos en el log): el bucle local que no
  existía.
- Gate partido en `check` (producto, 16 s en caliente) y `check:guardrails`; ESLint con caché; una
  sola Node 24 en CI; dos workflows por release.
- Fixtures grabados de la API pública (`src/catalog/__fixtures__/recorded/`) con tests de parser, y
  tests N a N+1 de `session_recover` y de los assets gestionados sobre lo que dejó la 0.1.30.
- Censo de observabilidad por hash AST: insertar líneas ya no lo pone en rojo; 714 fronteras pasan
  a 723 revisadas.
- Bench H6 con la rama de duración saboteada y un escenario de una sola consulta.

### Documentación y bundle

- Ningún número de versión literal en README, ESTADO ni BETA; el cuerpo de la release sale del
  CHANGELOG (`scripts/changelog-entry.mjs`); 78 claves i18n y 2 ficheros sin consumidor fuera;
  `console.*` fuera del bundle; `docs/historico/` recoge el changelog hasta la 0.1.20 y los cierres
  antiguos.

### Lo que quedó fuera, medido

- `yaml` sigue en 4 ficheros: `stringifyYaml` de Obsidian envuelve las URLs de `tc_icon` y movería
  el hash de todas las notas de inventario ya escritas.
- 32 tests siguen leyendo texto fuente: afirman ausencias estáticas; el contrato ve a través del
  helper `readModuleSource`.
- `docs/` sin histórico pesa 480 kB: `ARCHITECTURE.md` y `docs/adr/` los lee por cadenas literales
  `h8-native-decision-contract.mjs`.
- El interruptor del aviso dentro del juego se queda: inferirlo del puerto abriría un TCP local sin
  consentimiento.

## Release beta 0.1.30 - los precios llegan: ni «no quoted value» por whitelisted ni materiales «invalid»

### Aviso dentro del juego (Nexus y Blish HUD)

- **«no quoted value» en objetos que sí cotizan.** La ruta de avisos leía `whitelisted: false` de
  `/v2/commerce/prices` como «sin cotización». Ese campo solo dice si una cuenta gratuita puede
  comerciar el objeto; en una cuenta completa convertía casi todos los exóticos en avisos sin
  valor (61 de los 68 objetos comerciables sin precio medidos en una bóveda real). Ahora hay
  cotización cuando existe puja o anuncio, sin mirar `whitelisted`.

### Inventario

- **159 posiciones «invalid», casi todas materiales de crafteo.** El parser de
  `/v2/commerce/listings` exigía niveles de precio estrictamente monótonos y la API repite niveles
  con el mismo precio (323 vecinos iguales en 133 objetos, medidos el 6 sep 2026). Bastaba uno para
  invalidar el libro entero del objeto. Ahora los niveles iguales se fusionan sumando cantidades;
  un nivel que va al revés sigue invalidando el libro.
- Hace falta **volver a sincronizar el inventario** para que las notas recojan los valores.

## Release beta 0.1.29 - los paneles enseñan datos y los ajustes caben en seis pestañas

### Ajustes

- **Seis pestañas de primer nivel** (Cuenta · Sesión · Botín · Bolsa de Halloween · Avisos externos ·
  Datos y soporte) en vez de tres «esenciales» y un desplegable con veintisiete opciones dentro.
  Filas nativas de Obsidian, sin cabecera del producto ni columna lateral.
- **Las opciones dependientes solo aparecen con su interruptor activo**: intervalo de consulta,
  puerto del aviso dentro del juego, margen y enfriamiento del aviso de precio, intervalo y
  retenciones del histórico, segundos y coste del reciclaje. Ninguna se ha borrado.
- **La clave API y «Comprobar conexión» comparten fila.** Los registros de diagnóstico y las
  métricas del piloto se parten en dos filas cada uno en vez de apilar seis controles.
- **Renombres.** El umbral por unidad de Halloween pasa a «Cazar un objeto suelto caro», para que
  no se confunda con «Avisarme de un drop desde» (total del hallazgo). El margen sobre p90 se
  escribe en porcentaje, no en puntos básicos. El coste de oportunidad del reciclaje, en oro por
  hora, no en cobre.

### Panel de sesión

- **Sin cabecera del producto** (eyebrow, título y subtítulo): la pestaña de Obsidian ya lo nombra.
  Queda la tira de tres pestañas.
- **La detección es una fila**: estado y botón. Contadores, cronología de consultas y la explicación
  del saco #36038 van bajo «Detalle de la detección», plegado. Las propuestas de inicio y fin
  siguen saliendo con sus dos botones y su evidencia.
- **La calidad del resumen es un badge** junto al personaje, con la explicación en tooltip, no una
  línea propia. «Sin ganancias» va en la misma línea que el valor.
- **El historial durable queda plegado** bajo «Historial de sesiones».

### Panel de inventario

- **Empieza por la barra**: Buscar · Ordenar · Filtros · Sincronizar («hace 2 días» al lado, la hora
  exacta en tooltip) · Analizar sin escribir. La lista de objetos va justo debajo, en todos los
  estados.
- **La última sincronización es una línea al pie** («ÉXITO · Sincronización terminada: …») con el
  desglose plegado. La barra de progreso solo existe mientras corre. Se acabó el timestamp ISO y el
  mismo dato tres veces.
- **Fuera de la vista**: los tres párrafos de introducción, el aviso «abrir esta vista no lee la
  cuenta», y el histórico local de precios, que queda plegado al final. Esas garantías viven en
  `docs/PRODUCT.md`.

## Release beta 0.1.28 - la gráfica de precio se puede leer y se puede acercar

### Antes se veía una forma y no un dato

- **No había ejes.** La gráfica del histórico dibujaba una nube de puntos sin ninguna escala: se veía
  la silueta del precio y no se podía decir ni cuánto valía ni cuándo. Ahora lleva **eje de precios**
  formateado en oro, plata y cobre con el mismo formateador que usa el resto del plugin, y **eje de
  fechas** con la densidad de marcas ajustada a la ventana visible.
- **Y el número que importa está a la vista**: máximo, mínimo y valor más reciente de la ventana que
  se esté mirando, en texto, no solo en el dibujo.
- **Toda la serie salía punteada.** El punteado existe para distinguir el tramo que publica un
  tercero del que mide el propio plugin, pero en la nota de un objeto no hay medición local, así que
  se punteaba el cien por cien y el resultado se leía como ruido. Ahora, sin serie local con la que
  confundirla, la línea es continua.

### Se puede acercar

- **Cuatro ventanas**: un mes, un año, cinco años y todo. Se anclan al día más reciente de la propia
  serie, no al reloj, así que un objeto que dejó de cotizar no muestra una ventana vacía.
- **Y se puede arrastrar sobre la gráfica** para acotar un rango, con vuelta atrás. Quien no use
  ratón tiene dos deslizadores que hacen lo mismo.
- **El zoom no se guarda en ningún sitio**: ni en la nota, ni en el vault, ni en disco. Vive mientras
  la vista está abierta.

### Ya no se recorta a 400 días

- **La gráfica pedía 400 días y ahora pide la serie entera.** Para la Barra de caramelo eso son 4.564
  días diarios desde 2013 en vez de 400: se estaba enseñando el 8,8 % de lo que hay.
- **El recorte de 400 sigue en pie donde tenía sentido.** Lo usaba también la regla de venta, que
  razona sobre un año; ese consumidor no ha cambiado y su decisión es la misma. Los dos límites son
  ahora dos cosas distintas y el código lo dice.
- **Cuando hay más días que píxeles, se agrega.** Cuatro mil puntos en mil píxeles no muestran más
  información, muestran más ruido: por encima del ancho del dibujo la serie se agrupa por semana, y
  por encima de eso por mes. **La gráfica declara qué está agrupando**, para que nadie lea un punto
  mensual como si fuera un día.

### Lo que no cambia

- Sigue sin haber ninguna llamada de red al cargar el plugin. La descarga es diferida y cacheada 24
  horas, igual que en la 0.1.27.
- No se guarda ninguna serie en el vault.
- El motor de dibujo se extrajo a su propio módulo para poder compartirlo entre el panel de ajustes y
  la nota sin un import circular. Quien importaba el anterior sigue funcionando igual.

### Conocido y sin resolver

- La tabla accesible del panel ya no se recorta, así que un objeto con historial largo puede llevar
  miles de filas al DOM. Está dentro de un desplegable cerrado, pero no está virtualizada.

## Release beta 0.1.27 - el precio deja de darse por perdido, y la nota de un objeto puede enseñar su historia

### El aviso decía «sin cotización» sobre objetos que sí se venden

- **Un aviso llegó al juego diciendo que una pieza de equipo excepcional no tenía cotización.** Ese
  objeto, el `83008`, cotizaba en ese momento con puja de 1.921 y oferta de 1.980. El plugin no lo
  había consultado mal: no lo había consultado, y aun así afirmaba el resultado.
- **La causa era un dato que se tiraba por el camino.** El detector que produce esos avisos ya mira
  el precio dos veces, para decidir si un objeto es valioso y si es raro y no vendible. Pero el
  registro que le pasaba al emisor solo llevaba id, cantidad, nombre y motivos: el precio y su
  estado se perdían ahí, y el emisor los rellenaba con dos constantes escritas a mano. El comentario
  que defendía esas constantes decía que el detector nunca mira el precio, y era falso.
- **Ahora el precio viaja hasta el aviso**, y su estado se traduce con honestidad: si la consulta
  respondió y no había puja, se dice «sin cotización»; si no se pudo consultar, si la respuesta no
  era válida o si la cuota estaba agotada, se dice «no se pudo consultar». Son cosas distintas y ya
  no se cuentan igual.
- **El estado del precio es ahora un dato de tres valores** en el contrato de avisos, no un número
  que puede faltar. Ningún camino puede declarar que un objeto no cotiza sin haber preguntado.
- **Y el registro local de diagnóstico guarda qué objetos pidió** en cada fallo de red, con un tope
  de cincuenta. Antes solo decía que había fallado una consulta de precios, sin decir de qué, y eso
  hacía imposible identificar la causa desde el log.

### Avisaba de «primera vez que veo este objeto» sobre cosas que ya tenías

- **El almacén de objetos vistos solo aprendía de las ganancias observadas.** Nada lo sembraba con
  lo que el jugador ya tenía en el inventario, así que cualquier objeto poseído desde antes contaba
  como nuevo la primera vez que caía. La fase de aprendizaje previa tampoco lo tapaba: se completa
  leyendo notas ya escritas, no el inventario vivo.
- **Ahora se siembra desde el mismo snapshot de inventario que el plugin ya captura** para medir las
  sesiones por diferencia, antes de que pueda emitirse ningún aviso de primera vez. Se hace una vez
  por bóveda y cuenta, y no vuelve a repetirse.
- **Si la siembra no se puede hacer** (sin clave, sin red, sin snapshot), no se emite ningún aviso de
  primera vez. Callar es correcto; avisar en falso no.

### El histórico de precios enseñaba una línea plana y un número por nombre

- **El desplegable decía «Objeto #3526».** Ahora resuelve el nombre por el catálogo público que el
  plugin ya consulta, con su caché, y lo muestra también en el título de la gráfica. Junto al nombre
  va el icono del objeto.
- **La gráfica dibujaba solo las muestras que el propio plugin había capturado**, que eran dos días.
  Ahora puede añadir la serie diaria que datawars2 publica desde 2012, y **la procedencia se ve**:
  el tramo de terceros va en línea punteada y dibujado por debajo, para que un día medido en local
  nunca quede tapado; la tabla accesible lleva una columna de origen; y una nota dice cuántos días
  aportó la fuente externa.
- **La petición es diferida y cacheada 24 horas.** Nunca se hace al cargar el plugin.

### Piloto: la historia del precio dentro de la nota del objeto

- **Cuatro objetos llevan ahora un bloque que dibuja su histórico al abrir la nota**: Saco de
  Halloween (`36038`), Trozo de caramelo (`36041`), Barra de caramelo (`47909`) y Colmillos de
  plástico (`36059`). Las otras 1.369 notas de posición no cambian.
- **No se guarda ninguna serie en el vault.** En la nota va un bloque de tres líneas con el id, y los
  datos se piden al pintarlo y se cachean 24 horas fuera del vault. Sin el plugin activo, ese bloque
  se lee en claro y dice qué objeto es.
- Es el primer procesador de bloque de código que registra este plugin. El registro ocurre al cargar
  y no hace red; la red la hace el pintado.

### Menos bytes por la misma información

- **La consulta del histórico pasa de la ruta v1 de datawars2 a la v2 con campos declarados**: los
  mismos siete campos que el analizador ya leía, con los mismos valores, bajan de 2.196.838 bytes a
  688.848 por objeto. Afecta a los tres consumidores a la vez, porque los tres pasan por la misma
  función.

### Sobre la política de plataforma

- `docs/PLATFORM_POLICY.md` recoge las dos ampliaciones aprobadas: contactar `render.guildwars2.com`
  para los iconos y datawars2 para el histórico, en el panel y en la nota. Lo que **no** se relaja es
  la regla de que no hay ninguna llamada de red al cargar el plugin: ambas son diferidas y cacheadas.

## Release beta 0.1.26 - una sesión guardada que ya no se puede releer deja de bloquear el plugin

### El plugin se quedaba sin salida al arrancar

- **La pantalla de sesión mostraba «Error de recuperación» y desactivaba iniciar una sesión nueva.**
  Medido en la bóveda de un jugador: el log del plugin registraba en cada arranque
  `validation_failed` sobre el almacén `session_runtime`. Había una sesión de farmeo guardada en
  IndexedDB y el validador de hoy la rechazaba entera.
- **La causa no era el registro, era cómo se validaba.** `isSessionContaminationReview` no
  comprobaba la forma del análisis de contaminación guardado: lo **volvía a calcular** desde las
  evidencias y comparaba los dos con `JSON.stringify`. El clasificador cambió en la `0.1.25` (la
  declaración «he abierto contenedores» pasó de `activity_declared` con detalle `open` a
  `open_activity_declared`), así que todo análisis escrito antes dejó de coincidir. Como el análisis
  vive dentro del registro de sesión, el registro entero salía «corrupto».
- **Y las tres salidas estaban cerradas a la vez**: la vista no pintaba ningún botón en la rama de
  error, la ruta de descarte exigía un registro que la carga no había podido producir, y el borrado
  del almacén también validaba antes de borrar, así que se negaba a borrar justo lo que no se podía
  leer. Iniciar una sesión nueva estaba desactivado para no sobrescribir evidencia recuperable. El
  resultado era un plugin sin ninguna acción disponible.

### Qué cambia

- **Un análisis que ya no recalcula igual deja de invalidar el registro.** Al **leer**, el registro
  solo tiene que tener la forma correcta, y se marca si el análisis pudo re-verificarse. Al
  **escribir**, la comprobación estricta sigue igual que antes: un registro nuevo solo se guarda si
  su análisis recompone exacto. Se conserva el análisis guardado en vez de vaciarlo, porque la
  comprobación de una sesión completada compara dos campos escritos juntos en su cierre, no contra
  el clasificador de hoy.
- **El desajuste deja de ser un fallo mudo.** Se registra con código propio (`precondition_failed`)
  en vez de confundirse con un registro inválido, así que el log dice cuál de las dos cosas pasó.
- **Hay salida aunque el registro sea de verdad ilegible.** La rama de error pinta un botón para
  descartar la sesión guardada, detrás de una confirmación que dice que no se puede leer y que
  descartarla borra esos datos. Por debajo, el almacén gana un borrado forzado que no valida.
- **El mensaje dice cuál de los dos fallos es**: «la sesión guardada no se pudo leer» frente a «el
  almacén local de recuperación no está disponible». Antes los dos salían como «La operación no se
  pudo completar de forma segura», que no dice qué hacer.

### Lo que aprendimos

- **Un validador que re-deriva el dato guardado convierte cualquier cambio del algoritmo en pérdida
  de datos.** El propio fichero ya había tropezado con esto y lo evitaba para la ventana de
  liquidación de la API, con un comentario que lo explica; no lo evitaba para el clasificador. La
  regla que queda: al leer se valida la FORMA, y solo al escribir se exige que el cálculo coincida.
- El commit que lo introdujo se llamaba «que unos insumos gastados no invaliden una sesión entera»,
  y acabó invalidando la sesión entera.

## Release beta 0.1.25 - el canal del aviso dentro del juego abre el puerto al encenderlo

### El interruptor no abría nada

- **Encender el aviso dentro del juego no abría el servidor.** Medido en la máquina de un jugador
  con el juego delante: con el ajuste activado, `ss -ltn` no encontraba a nadie escuchando en el
  puerto, y el panel del addon dentro de Guild Wars 2 se quedaba en «esperando al plugin» para
  siempre. El socket solo se abría dentro de la entrega de un aviso.
- **Y el primer aviso se habría perdido.** La entrega abría el servidor en ese mismo instante y acto
  seguido comprobaba si había algún addon conectado. No lo había, porque el addon necesita unos
  milisegundos para conectarse a un puerto que acaba de aparecer, así que ese primer aviso se
  declaraba fallido y no llegaba al juego. Solo llegaba el segundo. En una sesión de farmeo, el
  primer hallazgo valioso es justamente el que importa.
- **Ahora el servidor se abre en cuanto se activa el interruptor**, y también al cargar el plugin si
  ya venía activado de una sesión anterior. Al apagarlo se cierra, y al cambiar el puerto se cierra
  el viejo y se abre el nuevo. Un fallo al abrir el puerto (ocupado, permiso) se registra y no tumba
  la carga del plugin.
- **Lo que no cambia**: si no hay ningún addon conectado cuando salta un aviso, el canal sigue
  declarándose fallido en el informe. Eso es deliberado, para que el jugador sepa que el juego no lo
  recibió.
- **El test que faltaba.** Había test de que el servidor funciona y test de que el canal está
  cableado, y ninguno de que **encender el ajuste abre el puerto**. Por eso el defecto llegó a la
  pantalla de un jugador. El test nuevo activa el ajuste sin emitir ningún aviso y comprueba con un
  socket TCP real que el puerto escucha y acepta la conexión, y que apagarlo lo cierra.
- `docs/PLATFORM_POLICY.md` precisa que «ninguna llamada de red al cargar» significa ninguna petición
  **saliente**, y que abrir un socket de escucha en `127.0.0.1` no es una excepción a esa regla.

## Release beta 0.1.24 - la comisión del bazar deja de calcularse de dos formas, y una de las dos estaba mal

### La aritmética de la comisión se unifica sobre la que usa el juego

- **El plugin calculaba la comisión del bazar de dos maneras y no daban lo mismo.** La divergencia
  llevaba fijada desde la `0.1.23` en un test que la documentaba sin resolverla: 14.927 de 15.706
  brutos muestreados diferían, con una brecha de −0,75 a +0,60 cobre. Lo que faltaba no era una
  preferencia, era una medición contra el juego.
- **Medido contra seis parejas precio→neto verificadas dentro del juego**, la ruta que usa
  `calculateTradingPostFees` acertó **6 de 6** y la que aplicaba techo en micro-cobre, **2 de 6**:

  | Bruto | Neto real | Ruta de sesión | Ruta del advisor (antes) |
  | ----- | --------- | -------------- | ------------------------ |
  | 2     | 0         | 0              | 0                        |
  | 6     | 4         | 4              | 4                        |
  | 12    | 10        | 10             | 9,8                      |
  | 18    | 15        | 15             | 15,2                     |
  | 51    | 43        | 43             | 43,35                    |
  | 68    | 58        | 58             | 57,8                     |
  | 11    | 9         | 9              | 8,9                      |

- **La fórmula real del bazar** es `max(round(precio × tasa), 1)` aplicada **por separado** a la
  comisión de publicación (5 %) y a la de transacción (10 %), cada una con **su propio suelo de un
  cobre**. El techo que aplicaba la otra ruta no es lo que hace el juego en ningún punto documentado
  ni verificado, y el suelo tampoco: `floor` falla en el caso de 18 cobre.
- **`valueExpectedInstantSellDepth` deja de calcular su propio techo.** Ahora llama a
  `calculateTradingPostFees` una vez por nivel de profundidad, sobre el precio unitario **entero** de
  ese nivel, y escala por las unidades fraccionarias con una multiplicación exacta, sin introducir un
  redondeo propio en el escalado.
- **Un bruto de un cobre dejaba un neto de −1.** Ese −1 es la pérdida de bolsillo (la comisión de
  publicación se paga por adelantado y no se devuelve), no lo que entrega la venta, que es 0. El
  campo dice neto recibido, así que queda acotado a 0. La cotización de 1 cobre pasa de `invalid` a
  un neto de 0.
- **Ninguna recomendación cambia de lado.** Sobre el order book real capturado el 1 de septiembre, el
  kernel de disposición sigue diciendo vender; solo se mueven los valores esperados, muy por debajo
  del umbral de decisión.
- El test de paridad deja de documentar la brecha y **asevera las ocho parejas verificadas en juego
  sobre las dos rutas**. Comprobado que muerde: reponiendo el techo se pone rojo citando
  `expected netMicroCopper 10000000n, received 9800000n`.

### Una sola huella canónica

- **Había dos funciones que calculaban la huella canónica de un objeto y diferían solo en cómo
  trataban una fecha**: una la convertía en `{}`, con lo que todas las fechas compartían huella, y la
  otra devolvía su ISO. Se colapsan sobre la de ISO.
- **La decisión se tomó midiendo, no razonando.** Con la función instrumentada y la suite completa
  corrida, la variante que colapsaba fechas **no recibe una sola fecha en ningún camino de
  producción**: los únicos impactos son las aserciones del propio test que documentaba la
  divergencia. Una auditoría estática lo corrobora: cero campos tipados `Date` en todo `src/`, porque
  el dominio representa el tiempo siempre como cadena ISO validada. Y las huellas que sí se
  persisten ya usaban la variante de ISO, así que **no se reescribe ningún valor en disco**.
- Se elimina `canonicalBlockFingerprint`, que no tenía ni una llamada. Y se actualiza la copia
  deliberada de la función que vive en `inventory-advisor-builtin-bundle.ts` (el censo de fronteras
  le prohíbe importarla), que replicaba el comportamiento viejo y habría quedado divergente.

### Los dos addons del aviso dentro del juego existen

- **No forman parte de esta release ni de este repositorio**, pero ya hay código: el addon de Nexus
  en Rust (`tyrian-companion-nexus`), que compila a un DLL de Windows que exporta `GetAddonDef`, y el
  módulo de Blish HUD en C# (`tyrian-companion-blish`), escrito pero sin compilar por falta de
  toolchain .NET. Ninguno de los dos manda nada al plugin salvo su línea de presentación, ni lee
  Mumble Link, ni llama a la API del juego, ni automatiza ninguna acción.

## Release beta 0.1.23 - el webhook deja de contar lo que no le toca, y el aviso puede salir dentro del juego

### Arreglo de privacidad en un canal ya publicado

- **El webhook de la `0.1.22` mandaba a un destino de terceros si el jugador tenía desbloqueada o no
  una skin o una mini.** El fichero prometía en su propio comentario de cabecera que no salían «los
  códigos de motivo que describen la colección de desbloqueos», y hacía lo contrario: la función que
  construía el cuerpo aceptaba una cadena ya compuesta, y quien la llamaba le pasaba la copia del
  toast, que para un aviso `always_alert` termina en el motivo traducido. El campo estructurado
  estaba acotado a tres claves y un test lo vigilaba, pero la fuga viajaba por el parámetro de texto
  libre, que ningún test de forma cubría.
- **El arreglo es estructural, no de contenido.** `alertWebhookPayload` ya no tiene parámetro de
  prosa: compone el texto a partir de los mismos campos declarados, así que quien la llama no tiene
  dónde meter una frase. Verificado ejecutando el camino real, no leyendo la firma: el cuerpo sale
  `{"content":"<nombre> ×<n> · no quoted value","version":1,"name":…,"quantity":…,"totalCopper":…}`
  y el motivo no aparece en ninguna de las cuatro clases de aviso por los siete motivos.

### Sexto canal: el aviso dentro del juego (Nexus y Blish HUD)

- **Un servidor TCP en `127.0.0.1` al que se conecta un addon del juego, apagado de serie.** El
  plugin escucha en el puerto de ajustes (47823 por defecto), los addons conectan y cada aviso cruza
  como una línea JSON de 512 bytes como máximo. Con dos anfitriones instalados el plugin manda a los
  dos. Sin cliente conectado el canal se declara `failed` en el informe del emisor: no encola ni
  reenvía, porque la cola durable ya guarda el histórico.
- **El canal es de una sola dirección a propósito.** Del cliente se lee exactamente una línea de
  presentación y después se deja de leer; cualquier byte posterior cierra la conexión. Eso es lo que
  mantiene el addon dentro de la clasificación de «utility que ayuda al jugador sin afectar a otros»
  de la política de terceros de ArenaNet: el addon solo dibuja, nunca puede desencadenar una acción.
- **Lo que cruza son siete campos y ni uno más**: `v`, `seq`, `kind`, `name`, `quantity`,
  `totalCopper` y la línea ya compuesta. No cruzan la clave de API, el account ID, el identificador
  de aviso, el motivo, el ID de objeto, ningún snapshot, el identificador de bóveda, el idioma ni el
  texto del toast. Igual que en el webhook, la función que construye el cuerpo recibe solo el aviso y
  no acepta cadenas de fuera.
- **El censo de frontera tenía un agujero y ahora no lo tiene.** `src/security-boundary.test.ts`
  vigilaba `requestUrl`, `fetch`, `WebSocket` y los imports HTTP, pero `node:net` no lo casaba ningún
  patrón: el canal nuevo podía haber entrado sin que el guardarraíl lo viera, en verde. Ahora hay un
  patrón propio y una lista revisada de un solo fichero, comprobada rompiéndola a propósito.
- Los dos addons viven en repositorios aparte y **no forman parte de esta release**. El
  contrato de cable, el reparto y los riesgos medidos están en `docs/SPEC-puente-ingame.md`.

### Robustez y deuda

- **El cuerpo que devuelve datawars2 se acota antes de que nada lo parsee**, en vez de después.
- **`main.ts` baja de 3.811 a 3.563 líneas**: Halloween, el histórico de precios, el advisor de
  inventario y los servicios de sesión se ensamblan en cuatro funciones propias fuera de
  `initializeRuntime`, con tests de cableado en lugar de suites que aseveraban texto fuente.
- **Los diez almacenes de IndexedDB abren por un único handshake compartido.** Dos de ellos
  (`session-runtime-store` y `session-detection-quality-store`) se colgaban para siempre si la
  apertura no resolvía.
- **Las copias de los ayudantes de JSON canónico se comparten** en lugar de duplicarse, y la
  divergencia que queda entre las dos que tratan un `Date` distinto está fijada en un test que la
  documenta sin arreglarla.
- **`obsidian` queda fijado a la versión instalada** (`1.13.1`) en lugar de `latest`, que hacía que
  dos instalaciones del mismo commit pudieran compilar contra API distinta.
- **La divergencia entre las dos aritméticas de comisión del bazar queda medida y congelada** en un
  test: 14.927 de 15.706 brutos muestreados difieren, con una brecha de −0,75 a +0,60 cobre.
  Coinciden solo cuando el bruto es múltiplo de 20. El test no unifica nada: unificar mueve cifras
  ya escritas en notas de sesión y es una decisión del dueño del repositorio.

### Documentación

- **El histórico se separa de lo vigente.** `docs/CHANGELOG.md` baja de 125.961 a 31.302 bytes y
  `docs/ESTADO.md` de 80.788 a 46.476, con lo movido íntegro en
  `docs/historico/CHANGELOG-hasta-0.1.17.md` (renombrado el 2026-09-09 a
  `docs/historico/CHANGELOG-hasta-0.1.20.md` al extenderlo con tres releases más) y
  `docs/historico/ESTADO-lotes-cerrados.md`.
  Comprobado línea a línea que no se perdió contenido: del changelog viejo, cero líneas no aparecen
  ni en el vivo ni en el histórico.

## Release beta 0.1.22 - aviso de drop valioso y señal de venta del saco

### Aviso de drop valioso sin interruptores

- **Punto de salida único, `emitAlert`, que reparte a cinco canales a la vez.** El aviso vigila en
  toda sesión activa (manual o asistida) con poll de 5 minutos. Dos criterios en OR disparan el
  evento: valor total ≥ 50.000 cobre (5 oros, editable) o la política de «siempre avisa». Halloween
  pasa a activarse solo por calendario (ventana del pack, 1 octubre a 15 noviembre UTC), nunca por
  interruptor. La interfaz declara que el aviso llega entre 5 y 20 minutos después del drop, por la
  caché de 5 a 10 minutos de la API de cuenta.
- **Canales de salida.** Obsidian toast, notificación del sistema con urgencia `critical` en Linux,
  sonido sintetizado con WebAudio (896 bytes en el bundle, frente a los 43.692 de un WAV base64),
  webhook opcional solo HTTPS que manda nombre, cantidad y valor sin clave ni account ID, y una cola
  durable que abre IndexedDB en el primer aviso y nunca al cargar.

### Señal de venta del saco 36038

- **Semilla de serie diaria desde datawars2.** Una descarga sin clave al primer arranque con sesión,
  y luego la captura propia del plugin extiende la serie. Si datawars2 falla se declara «sin semilla»
  y se usa lo capturado; nunca se inventa un día. La regla usa 365 días muestreados (no consecutivos),
  con el porcentaje como dato del pack (`sellSignal`, 9.000 puntos básicos) y no como constante.
- **Tercera salida en el kernel de 36038.** Recomendación `hold` dentro de la ventana de temporada
  (puja ≤ mínimo de los 365 días) y `sell_signal` fuera (puja ≥ 90 % del máximo). Enfriamiento de
  24 horas entre avisos del mismo tipo. `validUntil` del pack y del bundle movido a 2026-12-01,
  después del cierre de la ventana.

### Sesiones de farmeo no invalidadas por lo que se gasta

- **Antes, cualquier divisa del monedero a la baja marcaba `contaminated` y suprimía el veredicto
  económico entero.** Ahora solo contaminan el oro y las gemas; gastar llaves o consumibles,
  declarar actividad `open` y perder objetos netos producen una sesión `estimated` con banda de
  atribución, con sus causas nombradas. Medido sobre una sesión real: antes daba cero cifras, ahora
  da 47.851 cobre con banda de 47.851 a 49.176.

### El detector exige la bolsa, y el ritmo se publica como banda

- **`halloween.labyrinth-drops` sube a v3 y nombra `36038` como ancla.** Antes los cinco drops del
  Laberinto eran intercambiables, así que unos colmillos bastaban para proponer inicio de sesión.
  Ahora la subida de la bolsa es necesaria, los otros cuatro siguen contando como ganancia pero no la
  sustituyen, y una bajada de la bolsa dentro del mismo delta invalida la muestra con razón
  `anchor_decreased`: una bolsa que baja se está abriendo, no farmeando.
- **Sacos por hora, valor inmediato y valor de listado se publican como banda**, no como número
  exacto. El margen no es una constante nueva, es `API_SETTLEMENT_WINDOW_MS`, y la banda lleva
  `windowMs`, `marginMs` y los dos extremos de ventana para que se puedan recomputar en vez de
  creérselos. La nota dice de dónde sale la banda («ventana de 60 min ± 10 min de caché de la API»)
  y la tarjeta de sesión mantiene un contador de sacos en vivo sobre el tick de un segundo que ya
  movía el reloj.

### Política y producto reescritos

- H13.8 y H13.1 integran datawars2, el webhook y el addon de Nexus en la política de producto. Primera
  ejecución humana en 21 releases, con su resultado documentado.

## Release beta 0.1.21 - la sesión por fin da un número

### La Bolsa de truco o trato deja de estar muda

- **El objeto insignia del plugin llevaba todo el año en «revisión».** La Bolsa de truco o trato
  (`36038`) tiene ocho resultados líquidos y, medido el 2026-09-01 contra `/v2/commerce/listings`,
  **seis de ellos no tienen ni una sola orden de compra**: cuarenta millones de unidades a 30 cobre
  y demanda cero, que es su estado normal, no una anomalía. El kernel leía esa ausencia como
  evidencia que faltaba y se callaba. Ahora un resultado cuya cotización llega SIN puja y cuyo libro
  de órdenes confirma que no hay compradores vale **cero declarado**, con su lista de ids a la
  vista; solo se sigue considerando desconocido cuando las dos lecturas se contradicen.
- **Segunda base de venta: el anuncio.** El kernel compara ahora la venta inmediata (consumiendo
  pujas reales) y la publicación al mejor ask, cada una con su umbral y su veredicto, y la vista
  muestra las dos filas. La ruta de anuncio **nunca** encabeza la recomendación mientras exista una
  ruta ejecutable, y la interfaz dice en cada fila qué garantiza: el mejor ask sigue siendo solo
  referencia estimada de publicación, ni demanda ni ejecución. Con los precios del 2026-09-01 ambas
  rutas coinciden en vender (207,37 c de EV frente a 334,40 c de umbral por puja; 308,40 c frente a
  374,00 c por anuncio).
- **La cola excluida deja de ser un cero invisible.** El modelo conservador sigue excluyendo los
  jackpots (esa decisión de producto no cambia), pero ahora los nombra: cinco infusiones, 13 de las
  50 unidades de muestra del cubo super-raro. Valen **78,57 c por saco a puja**, entre un tercio y
  un 38 % de lo que rinde abrir, y se muestran en un disclosure aparte con su desviación típica, que
  es de unas **113 monedas de plata por saco**: dos órdenes de magnitud por encima de su propia
  media, o sea que la cola es retorno esperado real y aun así no es un plan para cien sacos. La
  recomendación principal sigue siendo la conservadora.
- **Halloween pasa a tener calendario.** No había ninguno: un grep de `october|season|festival` en
  `src/` no daba una sola coincidencia en producción, así que en marzo el saco seguía consultándose
  y la alerta de precio seguía armada, porque el saco cotiza todo el año y ningún precio dice nunca
  que la fiesta terminó. La ventana se declara como dato dentro del pack curado
  (`1 de octubre - 15 de noviembre`, UTC, ambos extremos incluidos) y viaja hasheada con él. Fuera
  de ventana el asesor responde `out_of_season`, la vista dice «Halloween vuelve en octubre» y la
  alerta de precio ni siquiera abre el histórico. Un `29-02` como extremo se rechaza al validar.
- Reindexados los localizadores de `scripts/action-observability-baseline.json` con LCS contra el
  padre: solo se transfirió lo que sobrevivió byte a byte, 0 decisiones descartadas, 0 huérfanas y
  0 fronteras sin revisar. Nunca se usó `--write-baseline`.

### La nota de sesión nunca había dado un número económico (`8ef1ca7`)

- `calculateSessionValuation` (`src/economy/session-valuation.ts:89`) tenía una sola aparición en
  producción: su propia definición. `src/main.ts`, en `sessionNoteInput`, pasaba `valuation: null`
  escrito a mano. Todo el motor económico (el modelo de 106.264 sacos, precios y tasas) estaba
  desconectado del único sitio donde el usuario lo vería. Consecuencia: la nota decía «No evaluado»
  en oro, oro/hora, sacos y sacos/hora en todas las sesiones desde siempre, y por eso ninguna
  entraba nunca en el panel de rendimiento.
- Fichero nuevo `src/sessions/session-economy-evidence.ts` (puro):
  `buildSessionEconomyEvidence(runtime, catalogItems, goals)` construye valoración, reserva y hold
  desde el runtime de la sesión.
- `src/catalog/public-catalog-service.ts` gana `resolveItems(ids, locale)`, porque `resolve()` solo
  aceptaba un snapshot entero de la cuenta y una sesión necesita el puñado de ids ganados.
- La vinculación (bound/unbound) sale del snapshot de cierre y no del delta: `compareComposition`
  (`src/account/storage-delta.ts:361`, dentro de la función que arranca en la línea 354) hace
  `continue` sobre todo id cuya cantidad haya cambiado, así que un objeto ganado nunca aparece en
  los cambios de composición.
- Dos junturas había que cablear a la vez o no funcionaba nada. Primera: `reservation` no era
  opcional, porque `src/sessions/session-note-model.ts:221` revalida con `sackItemIds` vacío si la
  reserva no es válida, y entonces la valoración que cuenta sacos se rechaza como `invalid`.
  Segunda: con `hold: null` la nota seguía diciendo «evidencia económica no válida», porque
  `src/sessions/loot-presentation.ts:162` corta con `if (note.hold.status !== 'valid')` y eso
  invalida el bloque de economía entero. El hold va con lista de intents vacía, que es lo cierto:
  nada en el árbol produce un `HoldIntentV1`.
- Siguen en `null` a propósito `recommendation` y `envelope`: `recommendContainerDisposition` exige
  un `ContainerModelReview` y no hay ningún productor de ese tipo en el árbol.
- Prueba negativa: devolver `valuation: null` pone 4 de 5 casos en rojo, con
  `expected 'not_evaluated' to be 'complete'`.
- La nota que ahora se escribe lleva `tc_valuation_coverage: complete`, `tc_sacks: 240`,
  `tc_sacks_per_hour_milli: 240000`, `tc_observed_immediate_copper: 32640` y un bloque de economía
  con «Liquidación neta: 3g 26s 40c».

### El detector asistido no proponía nunca (`3d8c62b`, `43cd2a7`, `71a206a`, `9b21d52`)

- `src/sessions/relevant-item-start-detector.ts` exigía dos consultas consecutivas con ganancia, y
  cualquier consulta sin ganancia borraba la evidencia acumulada. Con la caché de la API de cuenta
  de 5 a 10 minutos y la cadencia de 2 minutos que era el valor por defecto, nunca hay dos seguidas:
  el detector no proponía nunca. Ahora usa una ventana deslizante de `max(3 muestras, 30 min)`,
  alcanzable a cualquier cadencia; una muestra `limited` dentro del tramo degrada la propuesta a
  `evidenceQuality: 'limited'`.
- `src/sessions/assisted-detection-service.ts` vigilaba un solo objeto, el saco `36038`. Ahora
  vigila los cinco drops del Laberinto, verificados contra `/v2/items` en vivo: `36038`
  Trick-or-Treat Bag, `36041` Piece of Candy Corn, `36059` Plastic Fangs, `36060` Chattering Skull,
  `36061` Nougat Center. La regla pasa de `halloween.trick-or-treat-bag` v1 a
  `halloween.labyrinth-drops` v2.
- `DEFAULT_INACTIVITY_THRESHOLD_MS` baja de 30 a 15 minutos, que sigue por encima del techo
  documentado de la caché.
- La tarjeta del Companion (`src/ui/companion-view.ts`) declara cuánto retraso lleva la propuesta de
  parada, porque detener en ese momento graba ese margen como tiempo jugado.
- `POLLING_INTERVAL_OPTIONS` (`src/core/settings.ts`) retira la cadencia de 2 minutos: está por
  debajo del suelo de la caché de la API, así que solo gastaba cuota releyendo bytes idénticos. La
  migración no sube `SETTINGS_SCHEMA_VERSION` a propósito, para no tirar también las elecciones
  deliberadas de 30, 60 o 240 minutos.

### Lo que la 0.1.21 no arregla, y tiene que quedar dicho

- El panel de rendimiento sigue dejando fuera las sesiones iniciadas a mano: `buildPerformance`
  (`src/sessions/session-history-summary.ts`) agrupa por `tc_event`, y su único productor en
  runtime (`sessionNoteEventDeclarationFromDetectionSummary`, `src/sessions/session-note-model.ts`)
  solo devuelve `source: 'assisted'` o `null`. El tipo `manual_explicit` existe en el modelo pero no
  tiene productor.
- `humanBoundaryAt` no mueve la frontera real de la sesión: solo alimenta las métricas del piloto
  (`src/sessions/pilot-metrics-recorder.ts`, `src/sessions/pilot-metrics-model.ts`). «Detener
  sesión» sigue cerrando en el instante del clic.
- El bundle curado del saco caduca en silencio el 2026-11-12
  (`VALID_UNTIL`, `src/advisor/inventory-advisor-builtin-bundle.ts:42`): pasada esa fecha `load()`
  devuelve `{ status: 'unavailable', reason: 'expired' }` sin ninguna notificación al usuario.
- El rendimiento sigue sin agrupar por Magic Find, aunque `tc_magic_find` sí se persiste
  (`src/sessions/session-note-renderer.ts:208`).

El detalle de `0.1.20` y anteriores, hasta `[0.1.0] - Unreleased`, vive en
[`docs/historico/CHANGELOG-hasta-0.1.20.md`](historico/CHANGELOG-hasta-0.1.20.md). Incluye la
introducción de H8.5, el helper Mumble en Rust cuyo artefacto de CI conserva solo el marker
`UNSIGNED-NOT-FOR-RELEASE`, y para el que firma y QA real siguen pendientes.
