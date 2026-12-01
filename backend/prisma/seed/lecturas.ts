import type { ComprehensionLevel, ProgressionLevel } from '../../src/generated/prisma';

/**
 * Contenido editorial inicial. Todos los textos son originales (no copiados de
 * ninguna fuente) y los datos que citan son verificables. Cada lectura tiene
 * 6 preguntas de su propio nivel de comprensión y supera el mínimo de 5
 * preguntas aprobadas que exige la publicación.
 *
 * Reglas de redacción de las preguntas:
 * - Verdadero/falso: afirmaciones, nunca preguntas con «?».
 * - Opción múltiple: 4 opciones; una sola es defendible con el texto.
 * - La respuesta correcta se reparte entre a-d para que no haya patrón.
 */

type OptionId = 'a' | 'b' | 'c' | 'd';

export interface SeedQuestion {
  statement: string;
  type: 'MULTIPLE_CHOICE' | 'TRUE_FALSE';
  options: { id: string; text: string }[];
  correctAnswer: string;
  explanation: string;
}

export interface SeedReading {
  id: string;
  title: string;
  content: string;
  comprehensionLevel: ComprehensionLevel;
  progressionLevel: ProgressionLevel;
  estimatedTimeMin: number;
  order: number;
  questions: SeedQuestion[];
}

function mc(
  statement: string,
  options: [string, string, string, string],
  correct: OptionId,
  explanation: string,
): SeedQuestion {
  const ids: OptionId[] = ['a', 'b', 'c', 'd'];
  return {
    statement,
    type: 'MULTIPLE_CHOICE',
    options: options.map((text, i) => ({ id: ids[i] as OptionId, text })),
    correctAnswer: correct,
    explanation,
  };
}

function tf(statement: string, isTrue: boolean, explanation: string): SeedQuestion {
  return {
    statement,
    type: 'TRUE_FALSE',
    options: [
      { id: 'true', text: 'Verdadero' },
      { id: 'false', text: 'Falso' },
    ],
    correctAnswer: isTrue ? 'true' : 'false',
    explanation,
  };
}

const paragraphs = (...parts: string[]): string => parts.join('\n\n');

export const READINGS: SeedReading[] = [
  // ──────────────────────────── PRINCIPIANTE ────────────────────────────
  {
    id: 'seed-quetzal',
    title: 'El quetzal, el ave de Guatemala',
    comprehensionLevel: 'LITERAL',
    progressionLevel: 'BEGINNER',
    estimatedTimeMin: 3,
    order: 1,
    content: paragraphs(
      'El quetzal es el ave nacional de Guatemala. Vive en los bosques húmedos y frescos de las montañas, donde casi siempre hay neblina. Por eso a esos bosques se les llama bosques nublados.',
      'El macho es el más llamativo. Tiene el pecho rojo, el lomo verde brillante y unas plumas larguísimas en la cola, que se mueven como cintas cuando vuela. La hembra tiene colores más suaves.',
      'El quetzal se alimenta de frutos. Uno de sus favoritos es el aguacatillo, un fruto silvestre parecido a un aguacate pequeño. Para criar a sus polluelos, hace su nido en el hueco de un árbol viejo.',
      'El quetzal aparece en el escudo de Guatemala, que va en el centro de la bandera. También le dio su nombre a la moneda del país. Para proteger a esta ave se creó el Biotopo del Quetzal, en Baja Verapaz, donde las personas pueden visitar el bosque y aprender a cuidarlo.',
    ),
    questions: [
      mc(
        '¿Dónde vive el quetzal?',
        ['En el desierto', 'En las playas del Pacífico', 'En las ciudades grandes', 'En los bosques nublados de las montañas'],
        'd',
        'El texto dice que vive en los bosques húmedos y frescos de las montañas, llamados bosques nublados.',
      ),
      mc(
        '¿De qué se alimenta el quetzal?',
        ['De peces del lago', 'De semillas de maíz', 'De frutos, como el aguacatillo', 'De hojas secas'],
        'c',
        'El texto afirma que se alimenta de frutos y menciona el aguacatillo como uno de sus favoritos.',
      ),
      tf(
        'El quetzal hace su nido en el suelo, entre las piedras.',
        false,
        'Hace su nido en el hueco de un árbol viejo, no en el suelo.',
      ),
      mc(
        '¿Qué diferencia hay entre el macho y la hembra?',
        [
          'La hembra tiene el pecho rojo y brillante',
          'El macho no tiene plumas',
          'La hembra tiene la cola más larga',
          'El macho es más llamativo y tiene plumas largas en la cola; la hembra tiene colores más suaves',
        ],
        'd',
        'El texto describe al macho con pecho rojo, lomo verde y cola larguísima, y dice que la hembra tiene colores más suaves.',
      ),
      tf(
        'El quetzal le dio su nombre a la moneda de Guatemala.',
        true,
        'El texto dice que el quetzal también le dio su nombre a la moneda del país.',
      ),
      mc(
        '¿En qué departamento está el Biotopo del Quetzal?',
        ['Baja Verapaz', 'Petén', 'Izabal', 'Escuintla'],
        'a',
        'El texto ubica el Biotopo del Quetzal en Baja Verapaz.',
      ),
    ],
  },
  {
    id: 'seed-mercado',
    title: 'Día de mercado',
    comprehensionLevel: 'INFERENTIAL',
    progressionLevel: 'BEGINNER',
    estimatedTimeMin: 4,
    order: 2,
    content: paragraphs(
      'Mateo se despertó antes de que cantara el gallo. Afuera todavía estaba oscuro y, cuando abrió la puerta, vio salir un hilo de vapor de su propia boca. Se puso el suéter grueso y se frotó las manos.',
      'En la cocina, su abuela ya tenía el comal caliente. Las tortillas olían a maíz recién cocido. —Come rápido —le dijo—, que el camión no espera.',
      'Mateo se echó a la espalda el canasto con lechugas y rábanos. Su abuela llevaba otro, más pesado, con cebollas y un manojo de cilantro atado con hilo. Caminaron hasta la esquina, donde ya había vecinos con canastos y costales.',
      'Cuando llegaron a la plaza, casi todos los toldos de colores estaban armados. Mateo extendió un nylon en el suelo y acomodó con cuidado cada lechuga, de la más grande a la más pequeña. Su abuela contó unas monedas y las guardó en una bolsita. —Hoy sí va a ser buen día —dijo, mirando el cielo que se aclaraba.',
    ),
    questions: [
      mc(
        '¿Por qué Mateo se puso el suéter grueso?',
        ['Porque iba a una fiesta', 'Porque estaba enfermo', 'Porque hacía frío en la madrugada', 'Porque le gustaba ese color'],
        'c',
        'Estaba oscuro y su aliento salía como vapor: son pistas de que hacía frío.',
      ),
      mc(
        '¿A dónde van Mateo y su abuela?',
        ['A la escuela', 'A una iglesia', 'A un río, a lavar ropa', 'Al mercado de la plaza, a vender'],
        'd',
        'Llevan canastos con verduras y llegan a una plaza con toldos: van a vender al mercado.',
      ),
      mc(
        '¿Por qué la abuela dice «el camión no espera»?',
        [
          'Porque el camión estaba descompuesto',
          'Porque no querían ir en camión',
          'Porque Mateo había perdido el canasto',
          'Porque el camión sale a su hora y podrían perderlo',
        ],
        'd',
        'La frase significa que hay un horario y que, si se tardan, se quedan sin transporte.',
      ),
      tf(
        'Mateo y su abuela son las únicas personas que salieron temprano con canastos.',
        false,
        'En la esquina ya había vecinos con canastos y costales; muchos más iban al mismo lugar.',
      ),
      mc(
        '¿Qué quiere decir la abuela con «Hoy sí va a ser buen día»?',
        [
          'Que hoy es el cumpleaños de Mateo',
          'Que ya terminaron de vender',
          'Que espera que esta vez les vaya bien con la venta',
          'Que está enojada con el clima',
        ],
        'c',
        'El «sí» sugiere que otros días no les fue tan bien; ahora tiene esperanza de vender bien.',
      ),
      tf(
        'Se puede deducir que el mercado empieza muy temprano en la mañana.',
        true,
        'Salieron antes del amanecer y, al llegar, casi todos los toldos ya estaban armados.',
      ),
    ],
  },
  {
    id: 'seed-leer-diario',
    title: '¿Vale la pena leer quince minutos al día?',
    comprehensionLevel: 'CRITICAL',
    progressionLevel: 'BEGINNER',
    estimatedTimeMin: 4,
    order: 3,
    content: paragraphs(
      'Leer quince minutos al día es la mejor tarea que existe. Lo digo porque yo lo hago desde hace un año y ahora entiendo mejor lo que leo. Además, todos los niños que leen mucho sacan buenas notas. Y como leer es gratis, no hay ninguna razón para no hacerlo.',
      'Algunos compañeros dicen que quince minutos es muy poco para notar un cambio. Pero un año tiene 365 días, así que quince minutos diarios suman 5 475 minutos de lectura. Con ese tiempo se puede leer una buena cantidad de libros. Otros dicen que en su casa no tienen libros. Eso no es excusa: se pueden pedir prestados en la biblioteca de la escuela o leer los textos que dejan en clase.',
      'Por todo esto, creo que la escuela debería dar diez minutos de lectura cada día antes de empezar las clases.',
    ),
    questions: [
      mc(
        '¿Cuál es la postura del autor?',
        [
          'Que leer es aburrido, pero necesario',
          'Que los libros deberían ser más baratos',
          'Que solo los niños con buenas notas deben leer',
          'Que leer quince minutos al día es muy bueno y la escuela debería dar tiempo para hacerlo',
        ],
        'd',
        'El autor defiende la lectura diaria y termina proponiendo que la escuela dedique diez minutos al día.',
      ),
      mc(
        '¿Cuál de estas afirmaciones se puede comprobar con un cálculo?',
        [
          'Quince minutos diarios durante un año suman 5 475 minutos',
          'Leer es la mejor tarea que existe',
          'Que no tengan libros en casa no es excusa',
          'La escuela debería dar diez minutos de lectura',
        ],
        'a',
        'Las demás frases son opiniones o propuestas. Solo la suma de minutos se puede verificar: 15 × 365 = 5 475.',
      ),
      mc(
        'El autor dice «todos los niños que leen mucho sacan buenas notas». ¿Qué le falta a esa frase para ser convincente?',
        [
          'Más adjetivos',
          'Datos o ejemplos que demuestren que es cierta',
          'Ser más corta',
          'Una imagen que la acompañe',
        ],
        'b',
        'Afirmar algo sobre «todos» sin dar pruebas es un argumento débil: no sabemos si realmente es así.',
      ),
      tf(
        'El autor sostiene su opinión solo con su experiencia personal.',
        false,
        'Además de su experiencia, usa un cálculo (5 475 minutos) y responde a las objeciones de sus compañeros.',
      ),
      mc(
        'Para decidir si la propuesta de la escuela es buena, ¿qué información ayudaría más?',
        [
          'El color de las paredes de la biblioteca',
          'La edad del autor',
          'Cuántos libros hay en la biblioteca y cuántos niños no tienen libros en casa',
          'El precio de un lápiz',
        ],
        'c',
        'Esa información dice si la solución que propone el autor (pedir libros prestados) realmente alcanza para todos.',
      ),
      tf(
        'El texto mezcla opiniones del autor con un dato numérico.',
        true,
        'Hay opiniones («la mejor tarea que existe») y un cálculo comprobable (5 475 minutos).',
      ),
    ],
  },

  // ──────────────────────────── INTERMEDIO ────────────────────────────
  {
    id: 'seed-atitlan',
    title: 'El lago de Atitlán',
    comprehensionLevel: 'LITERAL',
    progressionLevel: 'INTERMEDIATE',
    estimatedTimeMin: 5,
    order: 1,
    content: paragraphs(
      'El lago de Atitlán está en el departamento de Sololá, en el occidente de Guatemala. Se formó hace miles de años dentro de un enorme cráter volcánico. Por eso está rodeado de montañas y de tres volcanes: Atitlán, Tolimán y San Pedro.',
      'Es un lago muy profundo: en algunas partes tiene más de 300 metros. A lo largo de su orilla hay pueblos con costumbres y lenguas distintas. En Panajachel, por ejemplo, se habla kaqchikel; en Santiago Atitlán y en San Juan La Laguna se habla tz\'utujil.',
      'Muchas familias de la región viven de la pesca, la agricultura y la venta de artesanías. Los huipiles, los tejidos y las pinturas que se elaboran allí atraen a visitantes de distintos lugares.',
      'Por las tardes suele soplar el xocomil, un viento fuerte que levanta olas en el lago. Quienes navegan por Atitlán saben que conviene salir temprano, antes de que empiece a soplar.',
    ),
    questions: [
      mc(
        '¿En qué departamento está el lago de Atitlán?',
        ['Petén', 'Quetzaltenango', 'Sololá', 'Izabal'],
        'c',
        'El primer párrafo lo ubica en el departamento de Sololá.',
      ),
      mc(
        '¿Qué volcanes rodean el lago?',
        [
          'Fuego, Agua y Acatenango',
          'Atitlán, Tolimán y San Pedro',
          'Pacaya, Santa María y Tajumulco',
          'Santiaguito, Ipala y Moyuta',
        ],
        'b',
        'El texto nombra tres volcanes: Atitlán, Tolimán y San Pedro.',
      ),
      mc(
        '¿Qué lengua se habla en Panajachel, según el texto?',
        ['Tz\'utujil', 'K\'iche\'', 'Mam', 'Kaqchikel'],
        'd',
        'El texto dice que en Panajachel se habla kaqchikel.',
      ),
      tf(
        'En algunas partes, el lago tiene más de 300 metros de profundidad.',
        true,
        'El texto afirma que es muy profundo y que en algunas partes supera los 300 metros.',
      ),
      tf(
        'El xocomil es un volcán cercano al lago.',
        false,
        'El xocomil es un viento fuerte que suele soplar por las tardes.',
      ),
      mc(
        '¿Cuál de estas actividades NO se menciona como medio de vida de las familias?',
        ['La pesca', 'La agricultura', 'La venta de artesanías', 'La minería'],
        'd',
        'El texto menciona pesca, agricultura y artesanías. La minería no aparece.',
      ),
    ],
  },
  {
    id: 'seed-huipil',
    title: 'El huipil de la abuela',
    comprehensionLevel: 'INFERENTIAL',
    progressionLevel: 'INTERMEDIATE',
    estimatedTimeMin: 5,
    order: 2,
    content: paragraphs(
      'Ixchel pasaba las tardes sentada junto a su abuela, mirando cómo los dedos de ella movían el telar de cintura. Cada hilo parecía saber por dónde pasar.',
      '—¿Por qué siempre haces estos rombos? —preguntó un día Ixchel.',
      '—Porque así los hacía mi mamá, y antes que ella, su mamá —respondió la abuela sin dejar de tejer—. Cuando alguien ve este diseño en el mercado, sabe de qué pueblo venimos.',
      'Un sábado fueron juntas a la ciudad. En la parada del bus, una señora desconocida miró el huipil de la abuela y sonrió. —Usted es de mi tierra —dijo—. Mi abuela tenía uno igual. Hacía años que no veía ese diseño.',
      'La abuela se rió y las dos empezaron a conversar como viejas amigas, aunque se acababan de conocer. Ixchel las escuchaba en silencio.',
      'Esa noche, cuando su abuela volvió a sentarse frente al telar, Ixchel le pidió: —Abuela, enséñame a hacer el primer rombo.',
      'La abuela dejó el telar un momento y le sonrió. —Siéntate aquí. Los hilos ya te están esperando.',
    ),
    questions: [
      mc(
        '¿Cómo supo la señora desconocida que la abuela era de su tierra?',
        [
          'Porque la abuela se lo dijo',
          'Por el color del bus',
          'Por el diseño del huipil',
          'Porque la había visto antes en el mercado',
        ],
        'c',
        'La señora reconoció el diseño del huipil, igual al que tenía su abuela.',
      ),
      mc(
        '¿Qué significa para la abuela el diseño que teje?',
        [
          'Un adorno sin importancia',
          'Un trabajo que hace solo para vender',
          'Un juego para entretener a Ixchel',
          'Una forma de conservar la memoria de su familia y de su pueblo',
        ],
        'd',
        'Dice que lo hace así porque lo hacían su mamá y su abuela, y que el diseño muestra de qué pueblo vienen.',
      ),
      mc(
        '¿Por qué crees que Ixchel pidió aprender a hacer el primer rombo?',
        [
          'Porque estaba aburrida',
          'Porque comprendió que tejer guarda la historia de su familia y quiso continuarla',
          'Porque su abuela se lo ordenó',
          'Porque quería vender huipiles en la ciudad',
        ],
        'b',
        'Ixchel vio cómo el diseño unió a dos desconocidas; eso le dio sentido a lo que hacía su abuela.',
      ),
      tf(
        'La abuela y la señora se sintieron cercanas aunque no se conocían.',
        true,
        'Conversaron «como viejas amigas, aunque se acababan de conocer».',
      ),
      mc(
        '¿Qué quiere decir la abuela con «Los hilos ya te están esperando»?',
        [
          'Que los hilos están enredados',
          'Que Ixchel llegó tarde',
          'Que el telar está roto',
          'Que Ixchel ya está lista para aprender a tejer',
        ],
        'd',
        'Es una forma figurada de decir que ya es el momento de que Ixchel empiece a tejer.',
      ),
      tf(
        'Ixchel ya sabía tejer rombos antes de ese sábado.',
        false,
        'Ese día le pide a su abuela que le enseñe a hacer «el primer rombo»: todavía no sabía.',
      ),
    ],
  },
  {
    id: 'seed-cuota-agua',
    title: 'Una cuota para el tanque de agua',
    comprehensionLevel: 'CRITICAL',
    progressionLevel: 'INTERMEDIATE',
    estimatedTimeMin: 6,
    order: 3,
    content: paragraphs(
      'En la aldea Los Cipreses, el tanque que reparte agua a las casas tiene una fuga. Por las mañanas, el agua ya no llega a las casas más altas. El comité del agua propuso una cuota de Q10 al mes por familia para repararlo y darle mantenimiento.',
      'Don Aníbal, presidente del comité, explica: «Somos 120 familias. Con la cuota juntaríamos Q1 200 al mes, suficiente para pagar al fontanero y comprar los materiales. Si no hacemos nada, la fuga empeorará y todos tendremos menos agua».',
      'Doña Lidia, vecina, responde: «Hay familias que apenas ganan para comer. Diez quetzales parecen poco, pero a algunas les pesan. Además, el año pasado se cobró una cuota para otra obra y nadie supo en qué se gastó».',
      'Don Aníbal contesta que esta vez habrá una libreta donde se anotará cada pago, y que cualquier vecino podrá revisarla en las reuniones.',
      'La asamblea votará el domingo.',
    ),
    questions: [
      mc(
        '¿Cuál de estas afirmaciones se puede comprobar con los datos del texto?',
        [
          'La fuga va a empeorar',
          'Con 120 familias que paguen Q10 se juntan Q1 200 al mes',
          'Diez quetzales son poco dinero',
          'Nadie supo en qué se gastó la cuota anterior',
        ],
        'b',
        'Es un cálculo: 120 × Q10 = Q1 200. Las otras son predicciones, opiniones o afirmaciones que el texto no demuestra.',
      ),
      mc(
        '¿Cuál de las preocupaciones de doña Lidia es una duda de confianza y no de dinero?',
        [
          'Que el año pasado no se supo en qué se gastó la cuota',
          'Que algunas familias ganan muy poco',
          'Que el tanque es muy viejo',
          'Que el agua no llega a las casas altas',
        ],
        'a',
        'Su duda sobre la cuota anterior es sobre transparencia: si el dinero se usó bien.',
      ),
      mc(
        '¿Qué tan bien responde la libreta a lo que plantea doña Lidia?',
        [
          'Totalmente, porque también resuelve que algunas familias ganan poco',
          'No responde nada',
          'Parcialmente: da transparencia, pero no resuelve que algunas familias no puedan pagar',
          'Responde porque baja la cuota a Q5',
        ],
        'c',
        'La libreta atiende la duda sobre en qué se gasta el dinero, pero no la dificultad de pagar de algunas familias.',
      ),
      mc(
        '¿Qué información ayudaría más a la asamblea a decidir?',
        [
          'Cuánto cuesta realmente la reparación y cuántas familias no podrían pagar Q10',
          'El color del tanque',
          'La edad de don Aníbal',
          'Cuántas fotos se tomaron en la reunión',
        ],
        'a',
        'Solo se dice que Q1 200 es «suficiente»; falta el costo real, y saber cuántas familias no pueden pagar.',
      ),
      tf(
        'Ni don Aníbal ni doña Lidia dicen cuánto cuesta realmente la reparación.',
        true,
        'Don Aníbal solo dice que lo recaudado sería «suficiente», sin dar el costo.',
      ),
      mc(
        '¿Cuál de estas propuestas atiende a las dos posturas?',
        [
          'Cobrar Q10 a todas las familias, sin excepción',
          'No hacer nada',
          'Que cada familia repare su propia tubería',
          'Cobrar la cuota con libreta pública y buscar apoyo o una cuota reducida para quienes no puedan pagar',
        ],
        'd',
        'Combina la reparación y la transparencia que pide don Aníbal con la preocupación de doña Lidia por las familias con menos ingresos.',
      ),
    ],
  },
];
