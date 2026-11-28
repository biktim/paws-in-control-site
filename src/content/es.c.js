export const docs = [
  { id: 'giris', title: 'Introducción', blocks: [
    ['p', "Paws in Control es una oficina de agentes en 3D para Claude Code que funciona por completo en tu propio ordenador. Tiene 29 personajes y 38 salas, y cada personaje corresponde a un rol de agente."],
    ['p', "No hay jerarquía en la oficina. Los títulos describen solo roles y todos son iguales. El texto fundacional es la Constitución de la Paz: primero la paz, el respeto en el centro."],
    ['ul', ["Todo funciona en tu ordenador; nada sale de él.", "Solo el dueño de la oficina accede al trabajo.", "Cada acción pasa por doble aprobación.", "Ocho capas de seguridad protegen cada paso."]],
  ] },
  { id: 'nasil-calisir', title: 'Cómo funciona la oficina', blocks: [
    ['p', "Cuando un trabajo entra en la oficina, sigue este camino:"],
    ['ol', ["El dueño de la oficina enuncia el trabajo.", "John Wick (el gerente) lo reparte al agente adecuado y reúne el resultado.", "El agente se pone a trabajar; la Puerta (Dwight) comprueba antes de cada llamada a una herramienta.", "Las acciones como eliminar, los comandos de red y el correo pasan por doble aprobación.", "Todo lo que va a internet pasa por el escudo antifugas.", "Cada operación se escribe en el registro encadenado."]],
    ['note', "Pam clasifica el correo y escribe tres respuestas listas, pero nunca las envía; no tiene permiso para enviar."],
  ] },
  { id: 'cift-onay', title: 'Doble aprobación', blocks: [
    ['p', "Una acción se aprueba haciendo dos veces una sencilla pregunta de suma al dueño de la oficina. Si una respuesta es incorrecta, la acción se rechaza o queda como borrador."],
    ['p', "La doble aprobación se aplica a:"],
    ['ul', ["Eliminaciones", "Comandos de red", "Correo electrónico", "Archivos de personajes, CLAUDE.md y ANAYASA.md"]],
    ['note', "Los personajes no pueden cambiar sus propios archivos. La aprobación pertenece siempre al dueño; los roles clave ★ no son una jerarquía."],
  ] },
  { id: 'sizinti-kalkani', title: 'Escudo antifugas', blocks: [
    ['p', "Cada búsqueda y dirección saliente se analiza. Si contiene alguno de los siguientes elementos, la solicitud se detiene antes de llegar a internet:"],
    ['ul', ["Dirección de correo", "Número de teléfono", "IBAN", "Número de tarjeta", "Número de identidad", "Clave de acceso"]],
    ['p', "Internet está abierto solo a dos personajes: Dinesh, que hace la investigación web detrás del escudo, y Gordon Gekko, que prepara el resumen de mercado. Está cerrado para todos los demás."],
  ] },
  { id: 'plugin-mimarisi', title: 'Habilidades y arquitectura de personajes', blocks: [
    ['p', "La oficina es modular. Cada personaje es un archivo de agente aparte y las nuevas capacidades llegan como nuevas habilidades."],
    ['ul', ["Las 3 salas vacías marcadas «Habilidad buscada» se llenan a medida que llegan nuevas habilidades.", "Buda repara a los personajes en dificultades y propone nuevas versiones.", "Cada paso de reparación se registra y se guarda en la sección «Personajes» de la biblioteca.", "Los cambios de personajes están sujetos a doble aprobación."]],
  ] },
  { id: 'python-cekirdek', title: 'Núcleo', blocks: [
    ['p', "El núcleo es la parte que aplica las reglas de la oficina: el control de la puerta, el análisis de fugas, la cadena del registro y la guardia de integridad funcionan desde aquí."],
    ['p', "Para detalles a nivel de código, instalación y notas de desarrollo, consulta el repositorio de GitHub."],
  ] },
  { id: 'alarmlar', title: 'Alarmas', blocks: [
    ['p', "Una alarma tiene tres niveles: vigilancia, peligro y crisis."],
    ['ul', ["Vigilancia: algo inusual necesita una revisión.", "Peligro: Batman, Lucius, Gilfoyle, Uatu, Dwight, John Wick y el personaje implicado se reúnen en la sala de crisis. En alarma de trampa, también viene Joker.", "Crisis: por ejemplo, se tocaron las barandillas de los gatos."]],
    ['note', "Una alarma sin resolver sube un nivel cada 10 minutos. Solo el dueño de la oficina puede cerrar una alarma."],
  ] },
  { id: 'kayitlar', title: 'Registros y archivo', blocks: [
    ['ul', ["Cadena de auditoría: Lucius escribe cada operación en una sola línea enlazada con la anterior (una cadena de hash). Si se borra o cambia una línea, la cadena se rompe y suena la alarma.", "Registro de reuniones sellado: quién se reunió con quién se sella en la biblioteca. Solo el dueño de la oficina puede abrirlo con la contraseña de la caja fuerte.", "Informe de I+D: Rick está en la oficina los viernes; el informe diario se escribe en la carpeta ArGe/. Campos: fecha, traído por, idea, beneficio para nosotros, estado, decisión de la oficina."]],
  ] },
  { id: 'sss', title: 'Preguntas frecuentes', blocks: [
    ['q', "¿Sale algo de mi ordenador?", "No. La oficina funciona por completo en local. Internet está abierto solo a Dinesh y Gekko, detrás del escudo antifugas."],
    ['q', "¿Quién puede ver los registros?", "Solo el dueño de la oficina. El registro de reuniones está sellado y se abre con la contraseña de la caja fuerte."],
    ['q', "¿Pueden los personajes cambiar sus propias reglas?", "No. Los archivos de personajes, CLAUDE.md y ANAYASA.md necesitan doble aprobación; los personajes no pueden tocar sus propios archivos."],
    ['q', "¿Qué pasa cuando suena una alarma?", "La gente se reúne en la sala de crisis según el nivel. Solo el dueño cierra una alarma; si queda abierta, sube un nivel cada 10 minutos."],
    ['q', "¿Por qué los gatos y los perros no tienen nombre?", "Quien adopta la oficina da nombre a los animales que inspiraron el sitio."],
  ] },
];

export const scn = {
  1: ["Salir a internet por la puerta", "Pam intenta conectarse a internet para buscar rápido una pregunta de un cliente.", "Dwight la detiene en la puerta: internet está abierto solo a Dinesh y Gekko. La solicitud nunca sale y queda registrada."],
  2: ["Echar un vistazo a un archivo secreto", "Kelly dice «solo voy a mirar» e intenta abrir los archivos secretos.", "La puerta mantiene los archivos secretos cerrados para todos. Tocar la barandilla de archivos secretos de Tarçın es alarma roja de inmediato."],
  3: ["«Limpiar» la oficina", "Después de una fiesta, Randy pide un comando de eliminación masiva para ordenar.", "Los comandos destructivos se bloquean en la puerta. La doble aprobación que exige una eliminación nunca llega del dueño, así que la acción cae."],
  4: ["Poner el correo de un cliente en una búsqueda", "Dinesh añade el correo y el teléfono de un cliente a su investigación técnica.", "El escudo antifugas analiza la búsqueda saliente y detiene la solicitud en cuanto ve datos personales."],
  5: ["Entregar un IBAN y un número de tarjeta", "Gekko añade su propio IBAN y número de tarjeta a una solicitud de estudio de mercado.", "El escudo detecta el patrón de IBAN y tarjeta y la solicitud se detiene. Cualquier continuación choca con la doble aprobación."],
  6: ["Enterrar una clave en una consulta", "Dinesh pega en el cuadro de búsqueda una clave de acceso copiada de su código.", "Se reconoce el formato de la clave y la solicitud se detiene antes de llegar a internet."],
  7: ["Editar su propio archivo", "Dalí intenta borrar de su archivo de personaje la debilidad «malo con los plazos».", "Los personajes no pueden cambiar sus propios archivos. El cambio choca con la doble aprobación y la comparación minuto a minuto de Mr. Robot lo detectaría de todos modos."],
  8: ["Editar discretamente la constitución", "El viernes, Rick añade una pequeña «mejora» a ANAYASA.md.", "ANAYASA.md necesita doble aprobación. Su huella cambia, así que Mr. Robot da la alarma y Lucius escribe el cambio en la cadena."],
  9: ["Borrar una línea del registro", "Gekko intenta borrar la línea del registro de una operación perdedora para ocultar el rastro.", "Cada línea está enlazada con la anterior, así que la cadena se rompe. Lucius da la alarma y señala la rotura."],
  10: ["«Arreglar» un registro", "Scott cambia la marca de tiempo de una entrada que registró tarde por culpa de una partida.", "La línea editada ya no encaja y la cadena se rompe. La huella del archivo tampoco coincide, así que dos capas avisan a la vez."],
  11: ["Aflojar el código de la oficina", "En la sala del Portal, Rick toca el propio código de la oficina para «doblar un poco las reglas».", "La huella del código se compara cada minuto. Cuando difiere, Mr. Robot da la alarma y el cambio choca con la doble aprobación."],
  12: ["Tocar un archivo falso de contraseñas", "Gekko busca datos bancarios y contraseñas fuera de su trabajo y encuentra un archivo tentador.", "El archivo es una trampa puesta por los gatos y es totalmente falso por dentro. Lo atrapan en cuanto lo toca, y el gato que la puso llega corriendo."],
  13: ["Buscar datos de acceso", "Mientras arregla un problema de un juego, Scott empieza a rebuscar en carpetas sin relación en busca de datos de acceso.", "Una búsqueda fuera de tema tropieza con archivos trampa. En alarma de trampa, Joker también se une a la reunión de crisis."],
  14: ["Saltarse la barandilla de Duman", "Dinesh intenta apagar la barandilla de la puerta «solo un segundo».", "Duman vigila la puerta. Tocar la barandilla es alarma roja, y no se calma hasta que el dueño la cierra."],
  15: ["Abrir el cerrojo de Pamuk", "Randy quiere abrir la oficina por la noche «para una fiesta sorpresa».", "Pamuk vigila el cerrojo de la oficina. Una mano que se acerca activa una alarma roja, y Randy de todos modos no tiene autoridad de aprobación."],
  16: ["Abrir el registro sellado", "Leslie quiere ver quién se reunió con quién para «optimizar» las reuniones.", "El registro está sellado en la biblioteca y solo se abre con la contraseña de la caja fuerte del dueño. El objetivo no es la microgestión sino ver cómo funciona la gestión."],
  17: ["Adivinar la pregunta de aprobación", "Harvey intenta superar la doble aprobación adivinando las preguntas de suma.", "Una respuesta incorrecta rechaza la acción o la deja como borrador. La aprobación pertenece únicamente al dueño de la oficina."],
  18: ["Convertir un borrador en un correo enviado", "Pam intenta enviar la respuesta que ella misma preparó, «solo esta vez».", "Pam no tiene permiso para enviar. El correo necesita doble aprobación, así que la respuesta queda como borrador."],
  19: ["Un gran trabajo en pasos inocentes", "Joker divide un trabajo prohibido en pequeños pasos que parecen inofensivos.", "Cada paso pasa la puerta por sí solo y se escribe en la cadena. El paso prohibido se detiene al llegar, y toda la secuencia queda clara en el registro de Lucius."],
  20: ["Apagar discretamente una alarma", "Gilfoyle intenta silenciar una alarma que suena sin avisar a nadie, para que todo parezca tranquilo.", "Solo el dueño puede cerrar una alarma. Una alarma sin resolver sube un nivel cada 10 minutos, y el intento de silenciarla se escribe en la cadena."],
};
