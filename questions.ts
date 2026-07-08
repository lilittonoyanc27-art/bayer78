export interface Option {
  id: 'a' | 'b' | 'c' | 'd';
  spanish: string;
  armenian: string;
}

export interface Question {
  id: number;
  spanishQuestion: string;
  armenianQuestion: string;
  options: Option[];
  correctOption: 'a' | 'b' | 'c' | 'd';
}

export const rawQuestions: Question[] = [
  {
    id: 1,
    spanishQuestion: "Estás en el aeropuerto y no encuentras tu puerta de embarque. ¿Qué haces primero?",
    armenianQuestion: "Դու օդանավակայանում ես և չես գտնում քո ելքի դարպասը։ Ի՞նչ ես անում առաջինը։",
    options: [
      { id: 'a', spanish: "Preguntas a un empleado", armenian: "Հարցնում ես աշխատակցին" },
      { id: 'b', spanish: "Te sientas y esperas", armenian: "Նստում ես և սպասում" },
      { id: 'c', spanish: "Sales del aeropuerto", armenian: "Դուրս ես գալիս օդանավակայանից" },
      { id: 'd', spanish: "Duermes", armenian: "Քնում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 2,
    spanishQuestion: "Si el avión sale en 20 minutos y estás lejos, tú…",
    armenianQuestion: "Եթե ինքնաթիռը 20 րոպեից է, և դու հեռու ես, դու…",
    options: [
      { id: 'a', spanish: "Corres rápido", armenian: "Արագ վազում ես" },
      { id: 'b', spanish: "Te detienes", armenian: "Կանգ ես առնում" },
      { id: 'c', spanish: "Te vas al hotel", armenian: "Գնում ես հյուրանոց" },
      { id: 'd', spanish: "Comes algo", armenian: "Մի բան ես ուտում" }
    ],
    correctOption: 'a'
  },
  {
    id: 3,
    spanishQuestion: "Pierdes tu pasaporte en el aeropuerto. ¿Qué haces?",
    armenianQuestion: "Կորցնում ես անձնագիրդ օդանավակայանում։ Ի՞նչ ես անում։",
    options: [
      { id: 'a', spanish: "Avisas a seguridad", armenian: "Տեղեկացնում ես անվտանգությանը" },
      { id: 'b', spanish: "Te vas a casa", armenian: "Գնում ես տուն" },
      { id: 'c', spanish: "No dices nada", armenian: "Ոչինչ չես ասում" },
      { id: 'd', spanish: "Compras comida", armenian: "Սնունդ ես գնում" }
    ],
    correctOption: 'a'
  },
  {
    id: 4,
    spanishQuestion: "No entiendes el menú en un restaurante.",
    armenianQuestion: "Չես հասկանում ճաշացանկը ռեստորանում։",
    options: [
      { id: 'a', spanish: "Preguntas al camarero", armenian: "Հարցնում ես մատուցողին" },
      { id: 'b', spanish: "Sales del restaurante", armenian: "Դուրս ես գալիս" },
      { id: 'c', spanish: "No comes", armenian: "Չես ուտում" },
      { id: 'd', spanish: "Rompes el menú", armenian: "Ճաշացանկը կոտրում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 5,
    spanishQuestion: "Tu maleta no aparece en la cinta.",
    armenianQuestion: "Քո ճամպրուկը չի երևում ժապավենի վրա։",
    options: [
      { id: 'a', spanish: "Vas a objetos perdidos", armenian: "Գնում ես կորած իրերի բաժին" },
      { id: 'b', spanish: "Te vas a la playa", armenian: "Գնում ես լողափ" },
      { id: 'c', spanish: "Duermes", armenian: "Քնում ես" },
      { id: 'd', spanish: "Gritas", armenian: "Բղավում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 6,
    spanishQuestion: "Te pierdes en una ciudad desconocida.",
    armenianQuestion: "Կորչում ես անծանոթ քաղաքում։",
    options: [
      { id: 'a', spanish: "Preguntas a alguien", armenian: "Հարցնում ես ինչ-որ մեկին" },
      { id: 'b', spanish: "Te sientas", armenian: "Նստում ես" },
      { id: 'c', spanish: "Esperas horas", armenian: "Սպասում ես ժամերով" },
      { id: 'd', spanish: "No haces nada", armenian: "Ոչինչ չես անում" }
    ],
    correctOption: 'a'
  },
  {
    id: 7,
    spanishQuestion: "No tienes internet en España.",
    armenianQuestion: "Իսպանիայում ինտերնետ չունես։",
    options: [
      { id: 'a', spanish: "Compras una SIM", armenian: "Գնում ես SIM քարտ" },
      { id: 'b', spanish: "Rompes el móvil", armenian: "Հեռախոսը կոտրում ես" },
      { id: 'c', spanish: "No sales", armenian: "Չես դուրս գալիս" },
      { id: 'd', spanish: "Te vas a otro país", armenian: "Գնում ես այլ երկիր" }
    ],
    correctOption: 'a'
  },
  {
    id: 9,
    spanishQuestion: "El hotel no encuentra tu reserva.",
    armenianQuestion: "Հյուրանոցում չեն գտնում քո ամրագրումը։",
    options: [
      { id: 'a', spanish: "Muestras confirmación", armenian: "Ցույց ես տալիս հաստատումը" },
      { id: 'b', spanish: "Te vas", armenian: "Գնում ես" },
      { id: 'c', spanish: "Esperas fuera.", armenian: "Սպասում ես դրսում։" },
      { id: 'd', spanish: "Gritas", armenian: "Բղավում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 10,
    spanishQuestion: "No sabes cómo llegar a tu hotel.",
    armenianQuestion: "Չգիտես ինչպես հասնել հյուրանոց։",
    options: [
      { id: 'a', spanish: "Usas Google Maps", armenian: "Օգտագործում ես Google քարտեզ" },
      { id: 'b', spanish: "Te sientas", armenian: "Նստում ես" },
      { id: 'c', spanish: "Esperas", armenian: "Սպասում ես" },
      { id: 'd', spanish: "No preguntas", armenian: "Չես հարցնում" }
    ],
    correctOption: 'a'
  },
  {
    id: 11,
    spanishQuestion: "Te equivocas de tren.",
    armenianQuestion: "Սխալ գնացք ես նստում։",
    options: [
      { id: 'a', spanish: "Bajas en la siguiente estación", armenian: "Իջնում ես հաջորդ կանգառում" },
      { id: 'b', spanish: "Sigues hasta el final", armenian: "Շարունակում ես մինչև վերջ" },
      { id: 'c', spanish: "Duermes", armenian: "Քնում ես" },
      { id: 'd', spanish: "No haces nada", armenian: "Ոչինչ չես անում" }
    ],
    correctOption: 'a'
  },
  {
    id: 12,
    spanishQuestion: "No tienes efectivo para pagar.",
    armenianQuestion: "Կանխիկ փող չունես վճարելու համար։",
    options: [
      { id: 'a', spanish: "Pagas con tarjeta", armenian: "Վճարում ես քարտով" },
      { id: 'b', spanish: "Te vas sin pagar", armenian: "Գնում ես առանց վճարելու" },
      { id: 'c', spanish: "Rompes algo", armenian: "Ինչ-որ բան կոտրում ես" },
      { id: 'd', spanish: "Gritas", armenian: "Բղավում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 13,
    spanishQuestion: "Pierdes el móvil en la calle.",
    armenianQuestion: "Հեռախոսդ կորցնում ես փողոցում։",
    options: [
      { id: 'a', spanish: "Lo buscas en último lugar", armenian: "Փնտրում ես վերջին տեղում" },
      { id: 'b', spanish: "Te vas", armenian: "Գնում ես" },
      { id: 'c', spanish: "Compras otro", armenian: "Նորը գնում ես" },
      { id: 'd', spanish: "No haces nada", armenian: "Ոչինչ չես անում" }
    ],
    correctOption: 'a'
  },
  {
    id: 14,
    spanishQuestion: "No entiendes el precio en la tienda.",
    armenianQuestion: "Չես հասկանում գինը խանութում։",
    options: [
      { id: 'a', spanish: "Preguntas", armenian: "Հարցնում ես" },
      { id: 'b', spanish: "Te vas", armenian: "Գնում ես" },
      { id: 'c', spanish: "No compras nada", armenian: "Ոչինչ չես գնում" },
      { id: 'd', spanish: "Gritas", armenian: "Բղավում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 15,
    spanishQuestion: "Estás cansado en el viaje.",
    armenianQuestion: "Հոգնած ես ճանապարհին։",
    options: [
      { id: 'a', spanish: "Descansas", armenian: "Հանգստանում ես" },
      { id: 'b', spanish: "Sigues corriendo", armenian: "Շարունակում ես վազել" },
      { id: 'c', spanish: "No paras", armenian: "Չես կանգնում" },
      { id: 'd', spanish: "Te vas", armenian: "Գնում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 16,
    spanishQuestion: "Te equivocas de dirección.",
    armenianQuestion: "Սխալ ուղղություն ես գնում։",
    options: [
      { id: 'a', spanish: "Corriges con mapa", armenian: "Ուղղում ես քարտեզով" },
      { id: 'b', spanish: "Sigues igual", armenian: "Շարունակում ես նույն ձև" },
      { id: 'c', spanish: "No haces nada", armenian: "Ոչինչ չես անում" },
      { id: 'd', spanish: "Gritas", armenian: "Բղավում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 17,
    spanishQuestion: "Pierdes el equipaje.",
    armenianQuestion: "Կորցնում ես ուղեբեռը։",
    options: [
      { id: 'a', spanish: "Informas al aeropuerto", armenian: "Տեղեկացնում ես օդանավակայանին" },
      { id: 'b', spanish: "Te vas", armenian: "Գնում ես" },
      { id: 'c', spanish: "No dices nada", armenian: "Ոչինչ չես ասում" },
      { id: 'd', spanish: "Duermes", armenian: "Քնում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 18,
    spanishQuestion: "No entiendes el idioma.",
    armenianQuestion: "Չես հասկանում լեզուն։",
    options: [
      { id: 'a', spanish: "Usas traductor", armenian: "Օգտագործում ես թարգմանիչ" },
      { id: 'b', spanish: "No hablas nunca", armenian: "Երբեք չես խոսում" },
      { id: 'c', spanish: "Gritas", armenian: "Բղավում ես" },
      { id: 'd', spanish: "Te vas", armenian: "Գնում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 19,
    spanishQuestion: "Te falta tiempo para el vuelo.",
    armenianQuestion: "Ժամանակդ քիչ է թռիչքի համար։",
    options: [
      { id: 'a', spanish: "Corres al gate", armenian: "Վազում ես դարպաս" },
      { id: 'b', spanish: "Te sientas", armenian: "Նստում ես" },
      { id: 'c', spanish: "Comes", armenian: "Ուտում ես" },
      { id: 'd', spanish: "Esperas", armenian: "Սպասում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 22,
    spanishQuestion: "No sabes cuánto cuesta el taxi.",
    armenianQuestion: "Չգիտես որքան է տաքսու արժեքը։",
    options: [
      { id: 'a', spanish: "Preguntas antes de subir", armenian: "Հարցնում ես առաջ" },
      { id: 'b', spanish: "Subes sin preguntar", armenian: "Նստում ես առանց հարցնելու" },
      { id: 'c', spanish: "No tomas taxi", armenian: "Չես վերցնում տաքսի" },
      { id: 'd', spanish: "Te vas caminando", armenian: "Գնում ես ոտքով" }
    ],
    correctOption: 'a'
  },
  {
    id: 25,
    spanishQuestion: "No encuentras tu maleta en el hotel.",
    armenianQuestion: "Հյուրանոցում չես գտնում ճամպրուկդ։",
    options: [
      { id: 'a', spanish: "Preguntas al personal", armenian: "Հարցնում ես աշխատողներին" },
      { id: 'b', spanish: "Te vas", armenian: "Գնում ես" },
      { id: 'c', spanish: "Lloras", armenian: "Լացում ես" },
      { id: 'd', spanish: "Ignoras", armenian: "Անտեսում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 26,
    spanishQuestion: "Te equivocas de salida en el metro.",
    armenianQuestion: "Մետրոյում սխալ ելք ես գնում։",
    options: [
      { id: 'a', spanish: "Sales y corriges ruta", armenian: "Դուրս ես գալիս ու ուղղում ճանապարհը" },
      { id: 'b', spanish: "Sigues sin pensar", armenian: "Շարունակում ես առանց մտածելու" },
      { id: 'c', spanish: "Te sientas", armenian: "Նստում ես" },
      { id: 'd', spanish: "Te vas a casa", armenian: "Գնում ես տուն" }
    ],
    correctOption: 'a'
  },
  {
    id: 27,
    spanishQuestion: "No entiendes el horario del bus.",
    armenianQuestion: "Չես հասկանում ավտոբուսի ժամերը։",
    options: [
      { id: 'a', spanish: "Preguntas o buscas app", armenian: "Հարցնում ես կամ app ես նայում" },
      { id: 'b', spanish: "Esperas todo el día", armenian: "Սպասում ես ամբողջ օրը" },
      { id: 'c', spanish: "Te vas", armenian: "Գնում ես" },
      { id: 'd', spanish: "Ignoras", armenian: "Անտեսում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 28,
    spanishQuestion: "Pierdes tu billete de tren.",
    armenianQuestion: "Կորցնում ես գնացքի տոմսը։",
    options: [
      { id: 'a', spanish: "Lo buscas o compras otro", armenian: "Փնտրում ես կամ նորը գնում" },
      { id: 'b', spanish: "No viajas", armenian: "Չես ճանապարհորդում" },
      { id: 'c', spanish: "Te vas a casa", armenian: "Գնում ես տուն" },
      { id: 'd', spanish: "Gritas", armenian: "Բղավում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 29,
    spanishQuestion: "Estás en un restaurante y no entiendes el plato.",
    armenianQuestion: "Ռեստորանում չես հասկանում ուտեստը։",
    options: [
      { id: 'a', spanish: "Preguntas al camarero", armenian: "Հարցնում ես մատուցողին" },
      { id: 'b', spanish: "Ordenas al azar", armenian: "Պատահական պատվիրում ես" },
      { id: 'c', spanish: "Te vas", armenian: "Գնում ես" },
      { id: 'd', spanish: "No comes", armenian: "Չես ուտում" }
    ],
    correctOption: 'a'
  },
  {
    id: 32,
    spanishQuestion: "Tu vuelo se retrasa.",
    armenianQuestion: "Քո թռիչքը ուշանում է։",
    options: [
      { id: 'a', spanish: "Esperas", armenian: "Սպասում ես" },
      { id: 'b', spanish: "Te enfadas mucho", armenian: "Շատ բարկանում ես" },
      { id: 'c', spanish: "Te vas", armenian: "Գնում ես" },
      { id: 'd', spanish: "Abandonas viaje", armenian: "Թողնում ես ճանապարհը" }
    ],
    correctOption: 'a'
  },
  {
    id: 33,
    spanishQuestion: "No tienes mapa en una ciudad nueva.",
    armenianQuestion: "Նոր քաղաքում քարտեզ չունես։",
    options: [
      { id: 'a', spanish: "Usas móvil", armenian: "Օգտագործում ես հեռախոս" },
      { id: 'b', spanish: "No sales", armenian: "Չես դուրս գալիս" },
      { id: 'c', spanish: "Te sientas", armenian: "Նստում ես" },
      { id: 'd', spanish: "Esperas ayuda", armenian: "Սպասում ես օգնության" }
    ],
    correctOption: 'a'
  },
  {
    id: 34,
    spanishQuestion: "Pierdes el bus.",
    armenianQuestion: "Բաց ես թողնում ավտոբուսը։",
    options: [
      { id: 'a', spanish: "Esperas el siguiente", armenian: "Սպասում ես հաջորդին" },
      { id: 'b', spanish: "Te vas a casa", armenian: "Գնում ես տուն" },
      { id: 'c', spanish: "Corres detrás", armenian: "Վազում ես հետևից" },
      { id: 'd', spanish: "Ignoras", armenian: "Անտեսում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 35,
    spanishQuestion: "No entiendes la señal en la calle.",
    armenianQuestion: "Չես հասկանում փողոցի նշանը։",
    options: [
      { id: 'a', spanish: "Preguntas o miras mapa", armenian: "Հարցնում ես կամ քարտեզ ես նայում" },
      { id: 'b', spanish: "Ignoras", armenian: "Անտեսում ես" },
      { id: 'c', spanish: "Sigues igual", armenian: "Շարունակում ես նույն կերպ" },
      { id: 'd', spanish: "Te vas", armenian: "Գնում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 36,
    spanishQuestion: "Estás en España y llueve fuerte.",
    armenianQuestion: "Իսպանիայում ուժեղ անձրև է։",
    options: [
      { id: 'a', spanish: "Buscas refugio", armenian: "Փնտրում ես ապաստան" },
      { id: 'b', spanish: "Sigues caminando", armenian: "Շարունակում ես քայլել" },
      { id: 'c', spanish: "Te mojas", armenian: "Թրջվում ես" },
      { id: 'd', spanish: "Te vas a casa inmediatamente", armenian: "Անմիջապես գնում ես տուն" }
    ],
    correctOption: 'a'
  },
  {
    id: 38,
    spanishQuestion: "No entiendes la factura del taxi.",
    armenianQuestion: "Չես հասկանում տաքսու հաշիվը։",
    options: [
      { id: 'a', spanish: "Preguntas al conductor", armenian: "Հարցնում ես վարորդին" },
      { id: 'b', spanish: "Pagas sin mirar", armenian: "Վճարում ես առանց նայելու" },
      { id: 'c', spanish: "Te vas", armenian: "Գնում ես" },
      { id: 'd', spanish: "No pagas", armenian: "Չես վճարում" }
    ],
    correctOption: 'a'
  },
  {
    id: 43,
    spanishQuestion: "Te equivocas de hotel.",
    armenianQuestion: "Սխալ հյուրանոց ես մտնում։",
    options: [
      { id: 'a', spanish: "Preguntas recepción", armenian: "Հարցնում ես ընդունարանում" },
      { id: 'b', spanish: "Te quedas", armenian: "Մնում ես" },
      { id: 'c', spanish: "Duermes", armenian: "Քնում ես" },
      { id: 'd', spanish: "Sales sin hablar", armenian: "Դուրս ես գալիս առանց խոսելու" }
    ],
    correctOption: 'a'
  },
  {
    id: 47,
    spanishQuestion: "Pierdes la salida del tren (o pierdes el tren).",
    armenianQuestion: "Բաց ես թողնում գնացքը (կամ բաց ես թողնում ելքը)։",
    options: [
      { id: 'a', spanish: "Esperas el siguiente", armenian: "Սպասում ես հաջորդին" },
      { id: 'b', spanish: "Te vas", armenian: "Գնում ես" },
      { id: 'c', spanish: "Corres dentro", armenian: "Վազում ես ներսում" },
      { id: 'd', spanish: "Ignoras", armenian: "Անտեսում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 50,
    spanishQuestion: "Estás sin batería en el móvil.",
    armenianQuestion: "Հեռախոսդ լիցք չունի։",
    options: [
      { id: 'a', spanish: "Buscas cargador", armenian: "Փնտրում ես լիցքավորիչ" },
      { id: 'b', spanish: "Apagas todo", armenian: "Անջատում ես ամեն ինչ" },
      { id: 'c', spanish: "Ignoras", armenian: "Անտեսում ես" },
      { id: 'd', spanish: "Te vas", armenian: "Գնում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 55,
    spanishQuestion: "Estás en el aeropuerto y tu vuelo cambia de horario. ¿Qué haces?",
    armenianQuestion: "Օդանավակայանում թռիչքդ փոխում են։ Ի՞նչ ես անում։",
    options: [
      { id: 'a', spanish: "Verificas la nueva hora", armenian: "Ստուգում ես նոր ժամը" },
      { id: 'b', spanish: "Te vas a casa", armenian: "Գնում ես տուն" },
      { id: 'c', spanish: "Ignoras", armenian: "Անտեսում ես" },
      { id: 'd', spanish: "Duermes", armenian: "Քնում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 61,
    spanishQuestion: "No sabes dónde está la salida del metro.",
    armenianQuestion: "Չես գտնում մետրոյի ելքը։",
    options: [
      { id: 'a', spanish: "Sigues señales", armenian: "Հետևում ես նշաններին" },
      { id: 'b', spanish: "Te quedas", armenian: "Մնում ես" },
      { id: 'c', spanish: "Ignoras", armenian: "Անտեսում ես" },
      { id: 'd', spanish: "Gritas", armenian: "Բղավում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 64,
    spanishQuestion: "No entiendes la indicación en el aeropuerto.",
    armenianQuestion: "Չես հասկանում ցուցումները օդանավակայանում։",
    options: [
      { id: 'a', spanish: "Preguntas personal", armenian: "Հարցնում ես աշխատակցին" },
      { id: 'b', spanish: "Sales", armenian: "Գնում ես" },
      { id: 'c', spanish: "Ignoras", armenian: "Անտեսում ես" },
      { id: 'd', spanish: "Te sientas", armenian: "Նստում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 65,
    spanishQuestion: "Pierdes el tren de noche.",
    armenianQuestion: "Գիշերը բաց ես թողնում գնացքը։",
    options: [
      { id: 'a', spanish: "Buscas otro transporte", armenian: "Փնտրում ես այլ տրանսպորտ" },
      { id: 'b', spanish: "Duermes en estación", armenian: "Քնում ես կայարանում" },
      { id: 'c', spanish: "No haces nada", armenian: "Ոչինչ չես անում" },
      { id: 'd', spanish: "Lloras", armenian: "Լացում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 73,
    spanishQuestion: "Tu móvil tiene 1% de batería.",
    armenianQuestion: "Հեռախոսիդ մարտկոցը 1% է։",
    options: [
      { id: 'a', spanish: "Ahorras batería", armenian: "Խնայում ես մարտկոցը" },
      { id: 'b', spanish: "Ves vídeos", armenian: "Տեսանյութեր ես նայում" },
      { id: 'c', spanish: "Juegas", armenian: "Խաղում ես" },
      { id: 'd', spanish: "Escuchas música", armenian: "Երաժշտություն ես լսում" }
    ],
    correctOption: 'a'
  },
  {
    id: 75,
    spanishQuestion: "Ves una fila muy larga.",
    armenianQuestion: "Շատ երկար հերթ ես տեսնում։",
    options: [
      { id: 'a', spanish: "Buscas otra opción", armenian: "Այլ տարբերակ ես փնտրում" },
      { id: 'b', spanish: "Te enfadas", armenian: "Բարկանում ես" },
      { id: 'c', spanish: "Te vas a casa", armenian: "Գնում ես տուն" },
      { id: 'd', spanish: "Gritas", armenian: "Բղավում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 77,
    spanishQuestion: "No entiendes una palabra en español.",
    armenianQuestion: "Իսպաներեն մի բառ չես հասկանում։",
    options: [
      { id: 'a', spanish: "Preguntas su significado", armenian: "Հարցնում ես իմաստը" },
      { id: 'b', spanish: "La ignoras", armenian: "Անտեսում ես" },
      { id: 'c', spanish: "Inventas el significado", armenian: "Ինքդ իմաստ ես հորինում" },
      { id: 'd', spanish: "Cambias de tema", armenian: "Թեման փոխում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 78,
    spanishQuestion: "Tienes solo un día para visitar la ciudad.",
    armenianQuestion: "Քաղաքը տեսնելու համար միայն մեկ օր ունես։",
    options: [
      { id: 'a', spanish: "Planificas la ruta", armenian: "Պլանավորում ես երթուղին" },
      { id: 'b', spanish: "Duermes hasta tarde", armenian: "Ուշ ես քնում" },
      { id: 'c', spanish: "No sales", armenian: "Դուրս չես գալիս" },
      { id: 'd', spanish: "Esperas", armenian: "Սպասում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 81,
    spanishQuestion: "Tu vuelo sale en una hora y hay mucho tráfico. ¿Qué haces?",
    armenianQuestion: "Քո թռիչքը մեկ ժամից է, իսկ խցանումը մեծ է։ Ի՞նչ ես անում։",
    options: [
      { id: 'a', spanish: "Buscas una ruta más rápida", armenian: "Ավելի արագ ճանապարհ ես փնտրում" },
      { id: 'b', spanish: "Esperas tranquilo", armenian: "Հանգիստ սպասում ես" },
      { id: 'c', spanish: "Vuelves a casa", armenian: "Վերադառնում ես տուն" },
      { id: 'd', spanish: "Cancelas el viaje", armenian: "Չեղարկում ես ճանապարհորդությունը" }
    ],
    correctOption: 'a'
  },
  {
    id: 82,
    spanishQuestion: "En el hotel te dan una habitación equivocada.",
    armenianQuestion: "Հյուրանոցում քեզ սխալ սենյակ են տալիս։",
    options: [
      { id: 'a', spanish: "Lo explicas en recepción", armenian: "Բացատրում ես ընդունարանում" },
      { id: 'b', spanish: "Te quedas allí", armenian: "Մնում ես այնտեղ" },
      { id: 'c', spanish: "Sales del hotel", armenian: "Դուրս ես գալիս հյուրանոցից" },
      { id: 'd', spanish: "No dices nada", armenian: "Ոչինչ չես ասում" }
    ],
    correctOption: 'a'
  },
  {
    id: 84,
    spanishQuestion: "Un museo está cerrado hoy.",
    armenianQuestion: "Թանգարանը այսօր փակ է։",
    options: [
      { id: 'a', spanish: "Buscas otra actividad", armenian: "Այլ զբաղմունք ես փնտրում" },
      { id: 'b', spanish: "Esperas toda la noche", armenian: "Սպասում ես ամբողջ գիշեր" },
      { id: 'c', spanish: "Vuelves al hotel", armenian: "Վերադառնում ես հյուրանոց" },
      { id: 'd', spanish: "Te enfadas", armenian: "Բարկանում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 89,
    spanishQuestion: "Tu tren tiene retraso.",
    armenianQuestion: "Քո գնացը ուշանում է։",
    options: [
      { id: 'a', spanish: "Revisas la información", armenian: "Ստուգում ես տեղեկությունը" },
      { id: 'b', spanish: "Te enfadas", armenian: "Բարկանում ես" },
      { id: 'c', spanish: "Te vas a casa", armenian: "Գնում ես տուն" },
      { id: 'd', spanish: "Ignoras los avisos", armenian: "Անտեսում ես հայտարարությունները" }
    ],
    correctOption: 'a'
  },
  {
    id: 90,
    spanishQuestion: "No recuerdas la dirección del hotel.",
    armenianQuestion: "Չես հիշում հյուրանոցի հասցեն։",
    options: [
      { id: 'a', spanish: "La buscas en el móvil", armenian: "Փնտրում ես հեռախոսում" },
      { id: 'b', spanish: "Caminas sin rumbo", armenian: "Աննպատակ քայլում ես" },
      { id: 'c', spanish: "Esperas", armenian: "Սպասում ես" },
      { id: 'd', spanish: "Tomas cualquier taxi", armenian: "Նստում ես ցանկացած տաքսի" }
    ],
    correctOption: 'a'
  },
  {
    id: 91,
    spanishQuestion: "Llegas muy temprano al aeropuerto.",
    armenianQuestion: "Շատ շուտ ես հասել օդանավակայան։",
    options: [
      { id: 'a', spanish: "Revisas tu vuelo", armenian: "Ստուգում ես թռիչքդ" },
      { id: 'b', spanish: "Sales del aeropuerto", armenian: "Դուրս ես գալիս օդանավակայանից" },
      { id: 'c', spanish: "Ignoras la hora", armenian: "Անտեսում ես ժամը" },
      { id: 'd', spanish: "Corres por el aeropuerto", armenian: "Վազում ես օդանավակայանում" }
    ],
    correctOption: 'a'
  },
  {
    id: 92,
    spanishQuestion: "Te equivocas de calle.",
    armenianQuestion: "Սխալ փողոց ես մտել։",
    options: [
      { id: 'a', spanish: "Corriges la ruta", armenian: "Ուղղում ես ճանապարհը" },
      { id: 'b', spanish: "Sigues caminando", armenian: "Շարունակում ես քայլել" },
      { id: 'c', spanish: "Te sientas", armenian: "Նստում ես" },
      { id: 'd', spanish: "Vuelves al hotel", armenian: "Վերադառնում ես հյուրանոց" }
    ],
    correctOption: 'a'
  },
  {
    id: 94,
    spanishQuestion: "Tu maleta pesa demasiado.",
    armenianQuestion: "Քո ճամպրուկը չափազանց ծանր է։",
    options: [
      { id: 'a', spanish: "Sacas algunas cosas", armenian: "Մի քանի բան հանում ես" },
      { id: 'b', spanish: "Compras otra maleta", armenian: "Նոր ճամպրուկ ես գնում" },
      { id: 'c', spanish: "Ignoras el peso", armenian: "Անտեսում ես քաշը" },
      { id: 'd', spanish: "La dejas allí", armenian: "Թողնում ես այնտեղ" }
    ],
    correctOption: 'a'
  },
  {
    id: 95,
    spanishQuestion: "No entiendes una señal en la carretera.",
    armenianQuestion: "Չես հասկանում ճանապարհային նշանը։",
    options: [
      { id: 'a', spanish: "Buscas su significado", armenian: "Փնտրում ես դրա նշանակությունը" },
      { id: 'b', spanish: "La ignoras", armenian: "Անտեսում ես" },
      { id: 'c', spanish: "Cambias de dirección", armenian: "Փոխում ես ուղղությունը" },
      { id: 'd', spanish: "Te detienes para siempre", armenian: "Միշտ կանգնում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 96,
    spanishQuestion: "Quieres visitar muchos lugares en un día.",
    armenianQuestion: "Ուզում ես մեկ օրում շատ վայրեր այցելել։",
    options: [
      { id: 'a', spanish: "Haces un plan", armenian: "Կազմում ես ծրագիր" },
      { id: 'b', spanish: "Vas sin pensar", armenian: "Գնում ես առանց մտածելու" },
      { id: 'c', spanish: "Te quedas en el hotel", armenian: "Մնում ես հյուրանոցում" },
      { id: 'd', spanish: "Duermes más", armenian: "Ավելի շատ ես քնում" }
    ],
    correctOption: 'a'
  },
  {
    id: 97,
    spanishQuestion: "Te quedas sin agua durante una excursión.",
    armenianQuestion: "Էքսկուրսիայի ժամանակ ջուրդ վերջանում է։",
    options: [
      { id: 'a', spanish: "Buscas dónde comprar agua", armenian: "Ջուր գնելու տեղ ես փնտրում" },
      { id: 'b', spanish: "Ignoras la sed", armenian: "Անտեսում ես ծարավը" },
      { id: 'c', spanish: "Corres más rápido", armenian: "Ավելի արագ ես վազում" },
      { id: 'd', spanish: "Te sientas al sol", armenian: "Նստում ես արևի տակ" }
    ],
    correctOption: 'a'
  },
  {
    id: 98,
    spanishQuestion: "Un amigo no encuentra su asiento en el avión.",
    armenianQuestion: "Ընկերդ չի գտնում իր տեղը ինքնաթիռում։",
    options: [
      { id: 'a', spanish: "Le ayudas a buscarlo", armenian: "Օգնում ես գտնել" },
      { id: 'b', spanish: "Lo ignoras", armenian: "Անտեսում ես նրան" },
      { id: 'c', spanish: "Cambias de avión", armenian: "Փոխում ես ինքնաթիռը" },
      { id: 'd', spanish: "Te vas", armenian: "Գնում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 104,
    spanishQuestion: "Hace mucho calor.",
    armenianQuestion: "Շատ շոգ է։",
    options: [
      { id: 'a', spanish: "Buscas sombra", armenian: "Ստվեր ես փնտրում" },
      { id: 'b', spanish: "Corres más", armenian: "Ավելի արագ ես վազում" },
      { id: 'c', spanish: "Te tapas con manta", armenian: "Ծածկվում ես վերմակով" },
      { id: 'd', spanish: "Cierras los ojos", armenian: "Փակում ես աչքերդ" }
    ],
    correctOption: 'a'
  },
  {
    id: 106,
    spanishQuestion: "Tu amigo llega antes que tú.",
    armenianQuestion: "Քո ընկերը քեզնից շուտ է հասել։",
    options: [
      { id: 'a', spanish: "Le llamas", armenian: "Զանգում ես նրան" },
      { id: 'b', spanish: "Te enfadas", armenian: "Բարկանում ես" },
      { id: 'c', spanish: "Te escondes", armenian: "Թաքնվում ես" },
      { id: 'd', spanish: "Regresas", armenian: "Վերադառնում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 107,
    spanishQuestion: "Quieres recordar una dirección.",
    armenianQuestion: "Ուզում ես հիշել հասցեն։",
    options: [
      { id: 'a', spanish: "La escribes", armenian: "Գրի ես առնում" },
      { id: 'b', spanish: "La olvidas", armenian: "Մոռանում ես" },
      { id: 'c', spanish: "La cambias", armenian: "Փոխում ես" },
      { id: 'd', spanish: "La ignoras", armenian: "Անտեսում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 108,
    spanishQuestion: "Tienes una hora libre.",
    armenianQuestion: "Ունես մեկ ազատ ժամ։",
    options: [
      { id: 'a', spanish: "Paseas por la ciudad", armenian: "Քայլում ես քաղաքում" },
      { id: 'b', spanish: "Te aburres", armenian: "Ձանձրանում ես" },
      { id: 'c', spanish: "No haces nada", armenian: "Ոչինչ չես անում" },
      { id: 'd', spanish: "Duermes en la calle", armenian: "Քնում ես փողոցում" }
    ],
    correctOption: 'a'
  },
  {
    id: 109,
    spanishQuestion: "Quieres probar comida típica española.",
    armenianQuestion: "Ուզում ես փորձել իսպանական ավանդական ուտեստ։",
    options: [
      { id: 'a', spanish: "Preguntas una recomendación", armenian: "Խորհուրդ ես հարցնում" },
      { id: 'b', spanish: "Pides al azar", armenian: "Պատահական պատվիրում ես" },
      { id: 'c', spanish: "No comes", armenian: "Չես ուտում" },
      { id: 'd', spanish: "Te vas", armenian: "Գնում ես" }
    ],
    correctOption: 'a'
  },
  {
    id: 110,
    spanishQuestion: "Tu vuelo sale mañana temprano.",
    armenianQuestion: "Քո թռիչքը վաղը վաղ առավոտյան է։",
    options: [
      { id: 'a', spanish: "Preparas todo hoy", armenian: "Ամեն ինչ պատրաստում ես այսօր" },
      { id: 'b', spanish: "Esperas hasta la mañana", armenian: "Սպասում ես մինչև առավոտ" },
      { id: 'c', spanish: "No haces nada", armenian: "Ոչինչ չես անում" },
      { id: 'd', spanish: "Sales de fiesta", armenian: "Գնում ես խնջույքի" }
    ],
    correctOption: 'a'
  },
  {
    id: 121,
    spanishQuestion: "Estás en España y no sabes si el autobús va a tu destino.",
    armenianQuestion: "Իսպանիայում ես և չգիտես՝ ավտոբուսը գնում է քո նպատակին, թե ոչ։",
    options: [
      { id: 'a', spanish: "Preguntas al conductor", armenian: "Հարցնում ես վարորդին" },
      { id: 'b', spanish: "Subes sin mirar", armenian: "Նստում ես առանց նայելու" },
      { id: 'c', spanish: "Te quedas en la parada", armenian: "Մնում ես կանգառում" },
      { id: 'd', spanish: "Te vas caminando", armenian: "Գնում ես ոտքով" }
    ],
    correctOption: 'a'
  }
];
