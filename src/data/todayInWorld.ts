import type { Localized } from './challenges';
import { pickFactByDate, type AutoFacts } from './factOfDay';
import OGGI from './oggi.json';
import { getFacts } from '../services/factsData';

export type WorldFact = { year: number; md?: string; title: Localized; text: Localized };

/** "Oggi nel mondo": un fatto al giorno dal mondo dei libri, scelto in base al giorno dell'anno (vedi pickFactOfTheDay). */
export const WORLD_FACTS: WorldFact[] = [
  {
    year: 1321, md: '09-14',
    title: { it: 'Muore Dante Alighieri', en: 'Dante Alighieri dies', es: 'Muere Dante Alighieri', fr: 'Mort de Dante Alighieri', de: 'Dante Alighieri stirbt' },
    text: {
      it: 'Nel settembre 1321 Dante Alighieri muore a Ravenna, poco dopo aver terminato la Divina Commedia, il poema che lo rende il padre della letteratura italiana.',
      en: 'In September 1321 Dante Alighieri dies in Ravenna, shortly after finishing the Divine Comedy, the poem that makes him the father of Italian literature.',
      es: 'En septiembre de 1321 muere en Rávena Dante Alighieri, poco después de terminar la Divina Comedia, el poema que lo convierte en el padre de la literatura italiana.',
      fr: 'En septembre 1321, Dante Alighieri meurt à Ravenne, peu après avoir terminé la Divine Comédie, le poème qui fait de lui le père de la littérature italienne.',
      de: 'Im September 1321 stirbt Dante Alighieri in Ravenna, kurz nach der Vollendung der Göttlichen Komödie, des Gedichts, das ihn zum Vater der italienischen Literatur macht.',
    },
  },
  {
    year: 1455,
    title: { it: 'La Bibbia di Gutenberg', en: 'The Gutenberg Bible', es: 'La Biblia de Gutenberg', fr: 'La Bible de Gutenberg', de: 'Die Gutenberg-Bibel' },
    text: {
      it: 'Intorno al 1455 Johannes Gutenberg stampa a Magonza la Bibbia con i caratteri mobili: è uno dei primi grandi libri stampati in Europa.',
      en: 'Around 1455 Johannes Gutenberg prints the Bible with movable type in Mainz: it is one of the first great printed books in Europe.',
      es: 'Hacia 1455 Johannes Gutenberg imprime en Maguncia la Biblia con tipos móviles: es uno de los primeros grandes libros impresos en Europa.',
      fr: 'Vers 1455, Johannes Gutenberg imprime la Bible en caractères mobiles à Mayence : c’est l’un des premiers grands livres imprimés d’Europe.',
      de: 'Um 1455 druckt Johannes Gutenberg in Mainz die Bibel mit beweglichen Lettern: Sie ist eines der ersten großen gedruckten Bücher Europas.',
    },
  },
  {
    year: 1605,
    title: { it: 'Esce il Don Chisciotte', en: 'Don Quixote is published', es: 'Sale el Quijote', fr: 'Parution de Don Quichotte', de: 'Don Quijote erscheint' },
    text: {
      it: 'Nel 1605 esce a Madrid la prima parte del Don Chisciotte della Mancia di Miguel de Cervantes, considerato il primo grande romanzo moderno.',
      en: 'In 1605 the first part of Don Quixote by Miguel de Cervantes is published in Madrid, often called the first great modern novel.',
      es: 'En 1605 se publica en Madrid la primera parte del Quijote de Miguel de Cervantes, considerada la primera gran novela moderna.',
      fr: 'En 1605 paraît à Madrid la première partie de Don Quichotte de Miguel de Cervantes, considéré comme le premier grand roman moderne.',
      de: '1605 erscheint in Madrid der erste Teil des Don Quijote von Miguel de Cervantes, oft als erster großer moderner Roman bezeichnet.',
    },
  },
  {
    year: 1623, md: '11-08',
    title: { it: 'Il First Folio di Shakespeare', en: 'Shakespeare’s First Folio', es: 'El First Folio de Shakespeare', fr: 'Le First Folio de Shakespeare', de: 'Shakespeares First Folio' },
    text: {
      it: 'Nel 1623, sette anni dopo la morte di Shakespeare, due suoi colleghi attori pubblicano il First Folio, la prima raccolta delle sue opere teatrali: senza di essa metà dei suoi drammi sarebbe andata perduta.',
      en: 'In 1623, seven years after Shakespeare’s death, two of his fellow actors publish the First Folio, the first collection of his plays: without it, half of his plays might have been lost.',
      es: 'En 1623, siete años después de la muerte de Shakespeare, dos compañeros actores publican el First Folio, la primera recopilación de sus obras de teatro: sin ella, la mitad de sus dramas se habría perdido.',
      fr: 'En 1623, sept ans après la mort de Shakespeare, deux de ses camarades acteurs publient le First Folio, le premier recueil de ses pièces : sans lui, la moitié de ses drames aurait été perdue.',
      de: '1623, sieben Jahre nach Shakespeares Tod, veröffentlichen zwei seiner Schauspielkollegen das First Folio, die erste Sammlung seiner Theaterstücke: Ohne sie wäre die Hälfte seiner Dramen verloren gegangen.',
    },
  },
  {
    year: 1818, md: '01-01',
    title: { it: 'Esce Frankenstein', en: 'Frankenstein is published', es: 'Se publica Frankenstein', fr: 'Parution de Frankenstein', de: 'Frankenstein erscheint' },
    text: {
      it: 'Il 1° gennaio 1818 esce a Londra, senza il nome dell’autrice, Frankenstein di Mary Shelley, iniziato quando aveva appena diciotto anni.',
      en: 'On 1 January 1818 Frankenstein by Mary Shelley is published in London without the author’s name; she began writing it at the age of eighteen.',
      es: 'El 1 de enero de 1818 se publica en Londres, sin el nombre de la autora, Frankenstein de Mary Shelley, que empezó a escribir con apenas dieciocho años.',
      fr: 'Le 1er janvier 1818 paraît à Londres, sans le nom de l’autrice, Frankenstein de Mary Shelley, qu’elle avait commencé à écrire à dix-huit ans.',
      de: 'Am 1. Januar 1818 erscheint in London ohne Nennung der Autorin Frankenstein von Mary Shelley, das sie mit achtzehn Jahren zu schreiben begann.',
    },
  },
  {
    year: 1827,
    title: { it: 'I promessi sposi', en: 'The Betrothed', es: 'Los novios', fr: 'Les Fiancés', de: 'Die Verlobten' },
    text: {
      it: 'Nel 1827 Alessandro Manzoni pubblica la prima edizione dei Promessi sposi, romanzo che poi riscrive nella lingua fiorentina per l’edizione definitiva.',
      en: 'In 1827 Alessandro Manzoni publishes the first edition of The Betrothed, a novel he later rewrites in Florentine Italian for the definitive edition.',
      es: 'En 1827 Alessandro Manzoni publica la primera edición de Los novios, novela que luego reescribe en lengua florentina para la edición definitiva.',
      fr: 'En 1827, Alessandro Manzoni publie la première édition des Fiancés, roman qu’il réécrit ensuite en langue florentine pour l’édition définitive.',
      de: '1827 veröffentlicht Alessandro Manzoni die erste Ausgabe von Die Verlobten, einen Roman, den er für die endgültige Fassung in florentinischem Italienisch neu schreibt.',
    },
  },
  {
    year: 1843, md: '12-19',
    title: { it: 'Canto di Natale', en: 'A Christmas Carol', es: 'Cuento de Navidad', fr: 'Un chant de Noël', de: 'Eine Weihnachtsgeschichte' },
    text: {
      it: 'Il 19 dicembre 1843 Charles Dickens pubblica Canto di Natale: la storia dell’avaro Scrooge e dei tre spiriti diventa un classico delle feste.',
      en: 'On 19 December 1843 Charles Dickens publishes A Christmas Carol: the story of the miser Scrooge and the three spirits becomes a holiday classic.',
      es: 'El 19 de diciembre de 1843 Charles Dickens publica Cuento de Navidad: la historia del avaro Scrooge y los tres espíritus se convierte en un clásico de las fiestas.',
      fr: 'Le 19 décembre 1843, Charles Dickens publie Un chant de Noël : l’histoire de l’avare Scrooge et des trois esprits devient un classique des fêtes.',
      de: 'Am 19. Dezember 1843 veröffentlicht Charles Dickens Eine Weihnachtsgeschichte: Die Geschichte des Geizhalses Scrooge und der drei Geister wird zu einem Klassiker der Festtage.',
    },
  },
  {
    year: 1865,
    title: { it: 'Alice nel Paese delle Meraviglie', en: 'Alice’s Adventures in Wonderland', es: 'Alicia en el país de las maravillas', fr: 'Alice au pays des merveilles', de: 'Alice im Wunderland' },
    text: {
      it: 'Nel 1865 Lewis Carroll pubblica Alice nel Paese delle Meraviglie, nato da una storia inventata per una bambina durante una gita in barca sul Tamigi.',
      en: 'In 1865 Lewis Carroll publishes Alice’s Adventures in Wonderland, born from a story he invented for a little girl during a boat trip on the Thames.',
      es: 'En 1865 Lewis Carroll publica Alicia en el país de las maravillas, nacido de una historia inventada para una niña durante un paseo en barca por el Támesis.',
      fr: 'En 1865, Lewis Carroll publie Alice au pays des merveilles, né d’une histoire inventée pour une petite fille lors d’une promenade en barque sur la Tamise.',
      de: '1865 veröffentlicht Lewis Carroll Alice im Wunderland, entstanden aus einer Geschichte, die er bei einer Bootsfahrt auf der Themse für ein kleines Mädchen erfand.',
    },
  },
  {
    year: 1881, md: '07-07',
    title: { it: 'Nasce Pinocchio', en: 'Pinocchio is born', es: 'Nace Pinocho', fr: 'Naissance de Pinocchio', de: 'Pinocchio wird geboren' },
    text: {
      it: 'Il 7 luglio 1881 il Giornale per i bambini pubblica la prima puntata della storia di Pinocchio, scritta da Carlo Collodi.',
      en: 'On 7 July 1881 the Giornale per i bambini publishes the first instalment of the story of Pinocchio, written by Carlo Collodi.',
      es: 'El 7 de julio de 1881 el Giornale per i bambini publica el primer capítulo de la historia de Pinocho, escrita por Carlo Collodi.',
      fr: 'Le 7 juillet 1881, le Giornale per i bambini publie le premier épisode de l’histoire de Pinocchio, écrite par Carlo Collodi.',
      de: 'Am 7. Juli 1881 veröffentlicht das Giornale per i bambini die erste Folge der Geschichte von Pinocchio, geschrieben von Carlo Collodi.',
    },
  },
  {
    year: 1883, md: '11-14',
    title: { it: 'L’isola del tesoro', en: 'Treasure Island', es: 'La isla del tesoro', fr: 'L’Île au trésor', de: 'Die Schatzinsel' },
    text: {
      it: 'Il 14 novembre 1883 esce in volume L’isola del tesoro di Robert Louis Stevenson, il romanzo che ha fissato l’immagine dei pirati con mappe e bauli del tesoro.',
      en: 'On 14 November 1883 Treasure Island by Robert Louis Stevenson is published as a book, the novel that shaped our picture of pirates, treasure maps and chests.',
      es: 'El 14 de noviembre de 1883 sale en volumen La isla del tesoro de Robert Louis Stevenson, la novela que fijó la imagen de los piratas con mapas y cofres del tesoro.',
      fr: 'Le 14 novembre 1883 paraît en volume L’Île au trésor de Robert Louis Stevenson, le roman qui a fixé l’image des pirates, des cartes et des coffres au trésor.',
      de: 'Am 14. November 1883 erscheint als Buch Die Schatzinsel von Robert Louis Stevenson, der Roman, der unser Bild von Piraten, Schatzkarten und Schatztruhen geprägt hat.',
    },
  },
  {
    year: 1887,
    title: { it: 'Primo caso di Sherlock Holmes', en: 'Sherlock Holmes’s first case', es: 'Primer caso de Sherlock Holmes', fr: 'Première enquête de Sherlock Holmes', de: 'Sherlock Holmes’ erster Fall' },
    text: {
      it: 'Nel 1887 Sherlock Holmes compare per la prima volta nel romanzo Uno studio in rosso di Arthur Conan Doyle, insieme al dottor Watson.',
      en: 'In 1887 Sherlock Holmes appears for the first time in the novel A Study in Scarlet by Arthur Conan Doyle, together with Dr Watson.',
      es: 'En 1887 Sherlock Holmes aparece por primera vez en la novela Estudio en escarlata de Arthur Conan Doyle, junto al doctor Watson.',
      fr: 'En 1887, Sherlock Holmes apparaît pour la première fois dans le roman Une étude en rouge d’Arthur Conan Doyle, avec le docteur Watson.',
      de: '1887 tritt Sherlock Holmes zum ersten Mal im Roman Eine Studie in Scharlachrot von Arthur Conan Doyle auf, zusammen mit Dr. Watson.',
    },
  },
  {
    year: 1897, md: '05-26',
    title: { it: 'Esce Dracula', en: 'Dracula is published', es: 'Se publica Drácula', fr: 'Parution de Dracula', de: 'Dracula erscheint' },
    text: {
      it: 'Il 26 maggio 1897 Bram Stoker pubblica Dracula, il romanzo che dà al vampiro del conte transilvano la forma che conosciamo ancora oggi.',
      en: 'On 26 May 1897 Bram Stoker publishes Dracula, the novel that gives the Transylvanian count the vampire shape we still know today.',
      es: 'El 26 de mayo de 1897 Bram Stoker publica Drácula, la novela que da al conde transilvano la forma de vampiro que aún conocemos.',
      fr: 'Le 26 mai 1897, Bram Stoker publie Dracula, le roman qui donne au comte transylvanien la forme de vampire que nous connaissons encore.',
      de: 'Am 26. Mai 1897 veröffentlicht Bram Stoker Dracula, den Roman, der dem transsilvanischen Grafen die Vampirgestalt gibt, die wir noch heute kennen.',
    },
  },
  {
    year: 1901,
    title: { it: 'Il primo Nobel per la letteratura', en: 'The first Nobel Prize in Literature', es: 'El primer Nobel de Literatura', fr: 'Le premier prix Nobel de littérature', de: 'Der erste Literaturnobelpreis' },
    text: {
      it: 'Nel 1901 il primo premio Nobel per la letteratura va al poeta francese Sully Prudhomme.',
      en: 'In 1901 the first Nobel Prize in Literature goes to the French poet Sully Prudhomme.',
      es: 'En 1901 el primer premio Nobel de Literatura es para el poeta francés Sully Prudhomme.',
      fr: 'En 1901, le premier prix Nobel de littérature est décerné au poète français Sully Prudhomme.',
      de: '1901 geht der erste Nobelpreis für Literatur an den französischen Dichter Sully Prudhomme.',
    },
  },
  {
    year: 1913, md: '11-14',
    title: { it: 'Proust inizia la Recherche', en: 'Proust begins the Search', es: 'Proust inicia En busca del tiempo perdido', fr: 'Proust lance la Recherche', de: 'Proust beginnt die Recherche' },
    text: {
      it: 'Il 14 novembre 1913 esce Dalla parte di Swann, primo volume di Alla ricerca del tempo perduto di Marcel Proust, uno dei romanzi più lunghi mai scritti.',
      en: 'On 14 November 1913 Swann’s Way is published, the first volume of In Search of Lost Time by Marcel Proust, one of the longest novels ever written.',
      es: 'El 14 de noviembre de 1913 sale Por el camino de Swann, primer volumen de En busca del tiempo perdido de Marcel Proust, una de las novelas más largas jamás escritas.',
      fr: 'Le 14 novembre 1913 paraît Du côté de chez Swann, premier volume d’À la recherche du temps perdu de Marcel Proust, l’un des plus longs romans jamais écrits.',
      de: 'Am 14. November 1913 erscheint Auf der Suche nach der verlorenen Zeit mit dem ersten Band, Unterwegs zu Swann, von Marcel Proust, einem der längsten Romane, die je geschrieben wurden.',
    },
  },
  {
    year: 1922, md: '02-02',
    title: { it: 'Esce l’Ulisse', en: 'Ulysses is published', es: 'Se publica el Ulises', fr: 'Parution d’Ulysse', de: 'Ulysses erscheint' },
    text: {
      it: 'Il 2 febbraio 1922, giorno del quarantesimo compleanno dell’autore, esce a Parigi l’Ulisse di James Joyce, stampato dalla libreria Shakespeare and Company.',
      en: 'On 2 February 1922, the author’s fortieth birthday, Ulysses by James Joyce is published in Paris by the bookshop Shakespeare and Company.',
      es: 'El 2 de febrero de 1922, día del cuarenta cumpleaños del autor, sale en París el Ulises de James Joyce, publicado por la librería Shakespeare and Company.',
      fr: 'Le 2 février 1922, jour des quarante ans de l’auteur, paraît à Paris Ulysse de James Joyce, publié par la librairie Shakespeare and Company.',
      de: 'Am 2. Februar 1922, dem vierzigsten Geburtstag des Autors, erscheint in Paris der Ulysses von James Joyce, herausgegeben von der Buchhandlung Shakespeare and Company.',
    },
  },
  {
    year: 1925, md: '04-10',
    title: { it: 'Esce Il grande Gatsby', en: 'The Great Gatsby is published', es: 'Se publica El gran Gatsby', fr: 'Parution de Gatsby le Magnifique', de: 'Der große Gatsby erscheint' },
    text: {
      it: 'Il 10 aprile 1925 F. Scott Fitzgerald pubblica Il grande Gatsby, il racconto dell’America degli anni Venti tra feste, ricchezza e illusioni.',
      en: 'On 10 April 1925 F. Scott Fitzgerald publishes The Great Gatsby, a portrait of 1920s America made of parties, wealth and illusions.',
      es: 'El 10 de abril de 1925 F. Scott Fitzgerald publica El gran Gatsby, el retrato de la América de los años veinte entre fiestas, riqueza e ilusiones.',
      fr: 'Le 10 avril 1925, F. Scott Fitzgerald publie Gatsby le Magnifique, portrait de l’Amérique des années vingt faite de fêtes, de richesse et d’illusions.',
      de: 'Am 10. April 1925 veröffentlicht F. Scott Fitzgerald Der große Gatsby, ein Porträt Amerikas der Zwanzigerjahre mit Partys, Reichtum und Illusionen.',
    },
  },
  {
    year: 1937, md: '09-21',
    title: { it: 'Esce Lo Hobbit', en: 'The Hobbit is published', es: 'Se publica El hobbit', fr: 'Parution du Hobbit', de: 'Der Hobbit erscheint' },
    text: {
      it: 'Il 21 settembre 1937 J. R. R. Tolkien pubblica Lo Hobbit: nasce così il viaggio di Bilbo Baggins, che apre la strada al Signore degli Anelli.',
      en: 'On 21 September 1937 J. R. R. Tolkien publishes The Hobbit: Bilbo Baggins’s journey is born and paves the way for The Lord of the Rings.',
      es: 'El 21 de septiembre de 1937 J. R. R. Tolkien publica El hobbit: nace así el viaje de Bilbo Bolsón, que abre el camino a El Señor de los Anillos.',
      fr: 'Le 21 septembre 1937, J. R. R. Tolkien publie Le Hobbit : le voyage de Bilbon Sacquet ouvre la voie au Seigneur des anneaux.',
      de: 'Am 21. September 1937 veröffentlicht J. R. R. Tolkien Der Hobbit: Bilbo Beutlins Reise ebnet den Weg für Der Herr der Ringe.',
    },
  },
  {
    year: 1943, md: '04-06',
    title: { it: 'Il Piccolo Principe', en: 'The Little Prince', es: 'El principito', fr: 'Le Petit Prince', de: 'Der kleine Prinz' },
    text: {
      it: 'Il 6 aprile 1943 esce a New York Il Piccolo Principe di Antoine de Saint-Exupéry, uno dei libri più tradotti al mondo.',
      en: 'On 6 April 1943 The Little Prince by Antoine de Saint-Exupéry is published in New York, one of the most translated books in the world.',
      es: 'El 6 de abril de 1943 sale en Nueva York El principito de Antoine de Saint-Exupéry, uno de los libros más traducidos del mundo.',
      fr: 'Le 6 avril 1943 paraît à New York Le Petit Prince d’Antoine de Saint-Exupéry, l’un des livres les plus traduits au monde.',
      de: 'Am 6. April 1943 erscheint in New York Der kleine Prinz von Antoine de Saint-Exupéry, eines der am häufigsten übersetzten Bücher der Welt.',
    },
  },
  {
    year: 1949, md: '06-08',
    title: { it: 'Esce 1984', en: 'Nineteen Eighty-Four is published', es: 'Se publica 1984', fr: 'Parution de 1984', de: '1984 erscheint' },
    text: {
      it: 'L’8 giugno 1949 George Orwell pubblica 1984, il romanzo sul Grande Fratello che ha dato al linguaggio parole come “neolingua” e “bispensiero”.',
      en: 'On 8 June 1949 George Orwell publishes Nineteen Eighty-Four, the novel about Big Brother that gave language words such as “Newspeak” and “doublethink”.',
      es: 'El 8 de junio de 1949 George Orwell publica 1984, la novela sobre el Gran Hermano que dio al idioma palabras como «neolengua» y «doblepensar».',
      fr: 'Le 8 juin 1949, George Orwell publie 1984, le roman sur Big Brother qui a donné à la langue des mots comme « novlangue » et « double pensée ».',
      de: 'Am 8. Juni 1949 veröffentlicht George Orwell 1984, den Roman über den Großen Bruder, der der Sprache Wörter wie „Neusprech“ und „Doppeldenk“ schenkte.',
    },
  },
  {
    year: 1954, md: '07-29',
    title: { it: 'Esce La Compagnia dell’Anello', en: 'The Fellowship of the Ring is published', es: 'Se publica La Comunidad del Anillo', fr: 'Parution de La Communauté de l’Anneau', de: 'Die Gefährten erscheint' },
    text: {
      it: 'Il 29 luglio 1954 esce La Compagnia dell’Anello, il primo volume del Signore degli Anelli di J. R. R. Tolkien.',
      en: 'On 29 July 1954 The Fellowship of the Ring is published, the first volume of The Lord of the Rings by J. R. R. Tolkien.',
      es: 'El 29 de julio de 1954 sale La Comunidad del Anillo, primer volumen de El Señor de los Anillos de J. R. R. Tolkien.',
      fr: 'Le 29 juillet 1954 paraît La Communauté de l’Anneau, premier tome du Seigneur des anneaux de J. R. R. Tolkien.',
      de: 'Am 29. Juli 1954 erscheint Die Gefährten, der erste Band von Der Herr der Ringe von J. R. R. Tolkien.',
    },
  },
  {
    year: 1967,
    title: { it: 'Cent’anni di solitudine', en: 'One Hundred Years of Solitude', es: 'Cien años de soledad', fr: 'Cent ans de solitude', de: 'Hundert Jahre Einsamkeit' },
    text: {
      it: 'Nel 1967 Gabriel García Márquez pubblica a Buenos Aires Cent’anni di solitudine, la saga della famiglia Buendía nel villaggio immaginario di Macondo.',
      en: 'In 1967 Gabriel García Márquez publishes One Hundred Years of Solitude in Buenos Aires, the saga of the Buendía family in the imaginary village of Macondo.',
      es: 'En 1967 Gabriel García Márquez publica en Buenos Aires Cien años de soledad, la saga de la familia Buendía en el pueblo imaginario de Macondo.',
      fr: 'En 1967, Gabriel García Márquez publie à Buenos Aires Cent ans de solitude, la saga de la famille Buendía dans le village imaginaire de Macondo.',
      de: '1967 veröffentlicht Gabriel García Márquez in Buenos Aires Hundert Jahre Einsamkeit, die Saga der Familie Buendía im erfundenen Dorf Macondo.',
    },
  },
  {
    year: 1995, md: '04-23',
    title: { it: 'Giornata mondiale del libro', en: 'World Book Day', es: 'Día Mundial del Libro', fr: 'Journée mondiale du livre', de: 'Welttag des Buches' },
    text: {
      it: 'Nel 1995 l’UNESCO sceglie il 23 aprile come Giornata mondiale del libro e del diritto d’autore, oggi celebrata in moltissimi paesi.',
      en: 'In 1995 UNESCO chooses 23 April as World Book and Copyright Day, now celebrated in many countries.',
      es: 'En 1995 la UNESCO elige el 23 de abril como Día Mundial del Libro y del Derecho de Autor, hoy celebrado en muchísimos países.',
      fr: 'En 1995, l’UNESCO choisit le 23 avril comme Journée mondiale du livre et du droit d’auteur, aujourd’hui célébrée dans de très nombreux pays.',
      de: '1995 wählt die UNESCO den 23. April zum Welttag des Buches und des Urheberrechts, der heute in sehr vielen Ländern gefeiert wird.',
    },
  },
  {
    year: 1997, md: '06-26',
    title: { it: 'Esce Harry Potter', en: 'Harry Potter is published', es: 'Se publica Harry Potter', fr: 'Parution de Harry Potter', de: 'Harry Potter erscheint' },
    text: {
      it: 'Il 26 giugno 1997 esce nel Regno Unito Harry Potter e la pietra filosofale di J. K. Rowling: la tiratura iniziale è di poche centinaia di copie.',
      en: 'On 26 June 1997 Harry Potter and the Philosopher’s Stone by J. K. Rowling is published in the United Kingdom, with a first print run of only a few hundred copies.',
      es: 'El 26 de junio de 1997 sale en el Reino Unido Harry Potter y la piedra filosofal de J. K. Rowling, con una primera tirada de pocos cientos de ejemplares.',
      fr: 'Le 26 juin 1997 paraît au Royaume-Uni Harry Potter à l’école des sorciers de J. K. Rowling, avec un premier tirage de quelques centaines d’exemplaires seulement.',
      de: 'Am 26. Juni 1997 erscheint im Vereinigten Königreich Harry Potter und der Stein der Weisen von J. K. Rowling, mit einer ersten Auflage von nur wenigen hundert Exemplaren.',
    },
  },
  {
    year: 1719, md: '04-25',
    title: { it: 'Esce Robinson Crusoe', en: 'Robinson Crusoe is published', es: 'Se publica Robinson Crusoe', fr: 'Parution de Robinson Crusoé', de: 'Robinson Crusoe erscheint' },
    text: {
      it: 'Il 25 aprile 1719 esce a Londra Robinson Crusoe di Daniel Defoe, spesso considerato il primo romanzo in lingua inglese.',
      en: 'On 25 April 1719 Daniel Defoe’s Robinson Crusoe is published in London, often called the first novel in English.',
      es: 'El 25 de abril de 1719 se publica en Londres Robinson Crusoe de Daniel Defoe, considerada a menudo la primera novela en lengua inglesa.',
      fr: 'Le 25 avril 1719 paraît à Londres Robinson Crusoé de Daniel Defoe, souvent considéré comme le premier roman de langue anglaise.',
      de: 'Am 25. April 1719 erscheint in London Daniel Defoes Robinson Crusoe, oft als erster englischsprachiger Roman bezeichnet.',
    },
  },
  {
    year: 1726, md: '10-28',
    title: { it: 'Esce I viaggi di Gulliver', en: 'Gulliver’s Travels is published', es: 'Se publican los viajes de Gulliver', fr: 'Parution des Voyages de Gulliver', de: 'Gullivers Reisen erscheint' },
    text: {
      it: 'Il 28 ottobre 1726 esce a Londra, senza il nome dell’autore, I viaggi di Gulliver di Jonathan Swift: una satira in forma di racconto di viaggio.',
      en: 'On 28 October 1726 Jonathan Swift’s Gulliver’s Travels is published in London without the author’s name: a satire disguised as a travel story.',
      es: 'El 28 de octubre de 1726 se publica en Londres, sin el nombre del autor, Los viajes de Gulliver de Jonathan Swift: una sátira disfrazada de relato de viajes.',
      fr: 'Le 28 octobre 1726 paraissent à Londres, sans nom d’auteur, Les Voyages de Gulliver de Jonathan Swift : une satire déguisée en récit de voyage.',
      de: 'Am 28. Oktober 1726 erscheint in London ohne Nennung des Autors Jonathan Swifts Gullivers Reisen: eine Satire in Form eines Reiseberichts.',
    },
  },
  {
    year: 1812, md: '02-07',
    title: { it: 'Nasce Charles Dickens', en: 'Charles Dickens is born', es: 'Nace Charles Dickens', fr: 'Naissance de Charles Dickens', de: 'Charles Dickens wird geboren' },
    text: {
      it: 'Il 7 febbraio 1812 nasce a Portsmouth Charles Dickens, autore di Oliver Twist, Canto di Natale e Grandi speranze.',
      en: 'On 7 February 1812 Charles Dickens, author of Oliver Twist, A Christmas Carol and Great Expectations, is born in Portsmouth.',
      es: 'El 7 de febrero de 1812 nace en Portsmouth Charles Dickens, autor de Oliver Twist, Cuento de Navidad y Grandes esperanzas.',
      fr: 'Le 7 février 1812 naît à Portsmouth Charles Dickens, auteur d’Oliver Twist, d’Un chant de Noël et des Grandes Espérances.',
      de: 'Am 7. Februar 1812 wird in Portsmouth Charles Dickens geboren, Autor von Oliver Twist, Eine Weihnachtsgeschichte und Große Erwartungen.',
    },
  },
  {
    year: 1821, md: '11-11',
    title: { it: 'Nasce Dostoevskij', en: 'Dostoevsky is born', es: 'Nace Dostoievski', fr: 'Naissance de Dostoïevski', de: 'Dostojewski wird geboren' },
    text: {
      it: 'L’11 novembre 1821 nasce a Mosca Fëdor Dostoevskij, l’autore di Delitto e castigo e dei Fratelli Karamazov.',
      en: 'On 11 November 1821 Fyodor Dostoevsky, author of Crime and Punishment and The Brothers Karamazov, is born in Moscow.',
      es: 'El 11 de noviembre de 1821 nace en Moscú Fiódor Dostoievski, autor de Crimen y castigo y de Los hermanos Karamázov.',
      fr: 'Le 11 novembre 1821 naît à Moscou Fiodor Dostoïevski, auteur de Crime et Châtiment et des Frères Karamazov.',
      de: 'Am 11. November 1821 wird in Moskau Fjodor Dostojewski geboren, der Autor von Schuld und Sühne und Die Brüder Karamasow.',
    },
  },
  {
    year: 1835, md: '11-30',
    title: { it: 'Nasce Mark Twain', en: 'Mark Twain is born', es: 'Nace Mark Twain', fr: 'Naissance de Mark Twain', de: 'Mark Twain wird geboren' },
    text: {
      it: 'Il 30 novembre 1835 nasce in Missouri Samuel Clemens, che il mondo conoscerà come Mark Twain, autore di Tom Sawyer e Huckleberry Finn.',
      en: 'On 30 November 1835 Samuel Clemens, whom the world will know as Mark Twain, author of Tom Sawyer and Huckleberry Finn, is born in Missouri.',
      es: 'El 30 de noviembre de 1835 nace en Misuri Samuel Clemens, al que el mundo conocerá como Mark Twain, autor de Tom Sawyer y Huckleberry Finn.',
      fr: 'Le 30 novembre 1835 naît dans le Missouri Samuel Clemens, que le monde connaîtra sous le nom de Mark Twain, auteur de Tom Sawyer et de Huckleberry Finn.',
      de: 'Am 30. November 1835 wird in Missouri Samuel Clemens geboren, den die Welt als Mark Twain kennen wird, Autor von Tom Sawyer und Huckleberry Finn.',
    },
  },
  {
    year: 1847, md: '10-16',
    title: { it: 'Esce Jane Eyre', en: 'Jane Eyre is published', es: 'Se publica Jane Eyre', fr: 'Parution de Jane Eyre', de: 'Jane Eyre erscheint' },
    text: {
      it: 'Il 16 ottobre 1847 esce Jane Eyre, firmato con lo pseudonimo maschile Currer Bell: dietro c’è Charlotte Brontë.',
      en: 'On 16 October 1847 Jane Eyre is published under the male pseudonym Currer Bell: behind it is Charlotte Brontë.',
      es: 'El 16 de octubre de 1847 se publica Jane Eyre, firmada con el seudónimo masculino Currer Bell: detrás está Charlotte Brontë.',
      fr: 'Le 16 octobre 1847 paraît Jane Eyre, signé du pseudonyme masculin Currer Bell : derrière se cache Charlotte Brontë.',
      de: 'Am 16. Oktober 1847 erscheint Jane Eyre unter dem männlichen Pseudonym Currer Bell: Dahinter steckt Charlotte Brontë.',
    },
  },
  {
    year: 1882, md: '01-25',
    title: { it: 'Nasce Virginia Woolf', en: 'Virginia Woolf is born', es: 'Nace Virginia Woolf', fr: 'Naissance de Virginia Woolf', de: 'Virginia Woolf wird geboren' },
    text: {
      it: 'Il 25 gennaio 1882 nasce a Londra Virginia Woolf, tra le voci più importanti del romanzo del Novecento, autrice di La signora Dalloway.',
      en: 'On 25 January 1882 Virginia Woolf, one of the great voices of the twentieth-century novel and author of Mrs Dalloway, is born in London.',
      es: 'El 25 de enero de 1882 nace en Londres Virginia Woolf, una de las grandes voces de la novela del siglo XX y autora de La señora Dalloway.',
      fr: 'Le 25 janvier 1882 naît à Londres Virginia Woolf, l’une des grandes voix du roman du XXe siècle, autrice de Mrs Dalloway.',
      de: 'Am 25. Januar 1882 wird in London Virginia Woolf geboren, eine der großen Stimmen des Romans im 20. Jahrhundert und Autorin von Mrs Dalloway.',
    },
  },
  {
    year: 1883, md: '07-03',
    title: { it: 'Nasce Franz Kafka', en: 'Franz Kafka is born', es: 'Nace Franz Kafka', fr: 'Naissance de Franz Kafka', de: 'Franz Kafka wird geboren' },
    text: {
      it: 'Il 3 luglio 1883 nasce a Praga Franz Kafka, l’autore di La metamorfosi e Il processo. Quasi tutte le sue opere escono dopo la morte.',
      en: 'On 3 July 1883 Franz Kafka, author of The Metamorphosis and The Trial, is born in Prague. Nearly all his work is published after his death.',
      es: 'El 3 de julio de 1883 nace en Praga Franz Kafka, autor de La metamorfosis y El proceso. Casi toda su obra se publica tras su muerte.',
      fr: 'Le 3 juillet 1883 naît à Prague Franz Kafka, auteur de La Métamorphose et du Procès. Presque toute son œuvre paraît après sa mort.',
      de: 'Am 3. Juli 1883 wird in Prag Franz Kafka geboren, der Autor von Die Verwandlung und Der Prozess. Fast sein ganzes Werk erscheint erst nach seinem Tod.',
    },
  },
  {
    year: 1884, md: '12-10',
    title: { it: 'Esce Huckleberry Finn', en: 'Huckleberry Finn is published', es: 'Se publica Huckleberry Finn', fr: 'Parution de Huckleberry Finn', de: 'Huckleberry Finn erscheint' },
    text: {
      it: 'Il 10 dicembre 1884 esce nel Regno Unito Le avventure di Huckleberry Finn di Mark Twain, che negli Stati Uniti arriverà a febbraio.',
      en: 'On 10 December 1884 Mark Twain’s Adventures of Huckleberry Finn is published in the United Kingdom, with the US edition following in February.',
      es: 'El 10 de diciembre de 1884 se publica en el Reino Unido Las aventuras de Huckleberry Finn de Mark Twain; en Estados Unidos llegará en febrero.',
      fr: 'Le 10 décembre 1884 paraît au Royaume-Uni Les Aventures de Huckleberry Finn de Mark Twain ; l’édition américaine suivra en février.',
      de: 'Am 10. Dezember 1884 erscheint im Vereinigten Königreich Mark Twains Die Abenteuer des Huckleberry Finn; die US-Ausgabe folgt im Februar.',
    },
  },
  {
    year: 1899, md: '07-21',
    title: { it: 'Nasce Ernest Hemingway', en: 'Ernest Hemingway is born', es: 'Nace Ernest Hemingway', fr: 'Naissance d’Ernest Hemingway', de: 'Ernest Hemingway wird geboren' },
    text: {
      it: 'Il 21 luglio 1899 nasce a Oak Park, in Illinois, Ernest Hemingway, autore di Il vecchio e il mare e Premio Nobel per la letteratura nel 1954.',
      en: 'On 21 July 1899 Ernest Hemingway, author of The Old Man and the Sea and winner of the 1954 Nobel Prize in Literature, is born in Oak Park, Illinois.',
      es: 'El 21 de julio de 1899 nace en Oak Park, Illinois, Ernest Hemingway, autor de El viejo y el mar y Premio Nobel de Literatura en 1954.',
      fr: 'Le 21 juillet 1899 naît à Oak Park, dans l’Illinois, Ernest Hemingway, auteur du Vieil Homme et la Mer et prix Nobel de littérature en 1954.',
      de: 'Am 21. Juli 1899 wird in Oak Park, Illinois, Ernest Hemingway geboren, Autor von Der alte Mann und das Meer und Literaturnobelpreisträger von 1954.',
    },
  },
  {
    year: 1903, md: '06-25',
    title: { it: 'Nasce George Orwell', en: 'George Orwell is born', es: 'Nace George Orwell', fr: 'Naissance de George Orwell', de: 'George Orwell wird geboren' },
    text: {
      it: 'Il 25 giugno 1903 nasce in India Eric Blair, che firmerà i suoi libri con il nome George Orwell: La fattoria degli animali e 1984.',
      en: 'On 25 June 1903 Eric Blair is born in India; he will sign his books George Orwell: Animal Farm and Nineteen Eighty-Four.',
      es: 'El 25 de junio de 1903 nace en la India Eric Blair, que firmará sus libros como George Orwell: Rebelión en la granja y 1984.',
      fr: 'Le 25 juin 1903 naît en Inde Eric Blair, qui signera ses livres George Orwell : La Ferme des animaux et 1984.',
      de: 'Am 25. Juni 1903 wird in Indien Eric Blair geboren, der seine Bücher als George Orwell veröffentlichen wird: Farm der Tiere und 1984.',
    },
  },
  {
    year: 1910, md: '11-20',
    title: { it: 'Muore Lev Tolstoj', en: 'Leo Tolstoy dies', es: 'Muere Lev Tolstói', fr: 'Mort de Léon Tolstoï', de: 'Leo Tolstoi stirbt' },
    text: {
      it: 'Il 20 novembre 1910 muore nella stazione di Astapovo Lev Tolstoj, l’autore di Guerra e pace e Anna Karenina, dopo aver lasciato la sua casa pochi giorni prima.',
      en: 'On 20 November 1910 Leo Tolstoy, author of War and Peace and Anna Karenina, dies at the Astapovo railway station, days after leaving his home.',
      es: 'El 20 de noviembre de 1910 muere en la estación de Astápovo Lev Tolstói, autor de Guerra y paz y Ana Karénina, pocos días después de abandonar su casa.',
      fr: 'Le 20 novembre 1910 meurt dans la gare d’Astapovo Léon Tolstoï, auteur de Guerre et Paix et d’Anna Karénine, quelques jours après avoir quitté sa maison.',
      de: 'Am 20. November 1910 stirbt Leo Tolstoi, Autor von Krieg und Frieden und Anna Karenina, im Bahnhof von Astapowo, wenige Tage nachdem er sein Haus verlassen hatte.',
    },
  },
  {
    year: 1924, md: '06-03',
    title: { it: 'Muore Franz Kafka', en: 'Franz Kafka dies', es: 'Muere Franz Kafka', fr: 'Mort de Franz Kafka', de: 'Franz Kafka stirbt' },
    text: {
      it: 'Il 3 giugno 1924 muore vicino a Vienna Franz Kafka, a 40 anni. Aveva chiesto all’amico Max Brod di bruciare i suoi manoscritti, ma Brod non lo fece.',
      en: 'On 3 June 1924 Franz Kafka dies near Vienna at the age of 40. He had asked his friend Max Brod to burn his manuscripts, but Brod did not.',
      es: 'El 3 de junio de 1924 muere cerca de Viena Franz Kafka, a los 40 años. Había pedido a su amigo Max Brod que quemara sus manuscritos, pero Brod no lo hizo.',
      fr: 'Le 3 juin 1924 meurt près de Vienne Franz Kafka, à 40 ans. Il avait demandé à son ami Max Brod de brûler ses manuscrits, mais Brod ne l’a pas fait.',
      de: 'Am 3. Juni 1924 stirbt Franz Kafka im Alter von 40 Jahren bei Wien. Er hatte seinen Freund Max Brod gebeten, seine Manuskripte zu verbrennen, doch Brod tat es nicht.',
    },
  },
  {
    year: 1941, md: '03-28',
    title: { it: 'Muore Virginia Woolf', en: 'Virginia Woolf dies', es: 'Muere Virginia Woolf', fr: 'Mort de Virginia Woolf', de: 'Virginia Woolf stirbt' },
    text: {
      it: 'Il 28 marzo 1941 muore Virginia Woolf. Lascia una scrittura che ha cambiato il modo di raccontare i pensieri dei personaggi.',
      en: 'On 28 March 1941 Virginia Woolf dies. She leaves a body of writing that changed how novels show their characters’ thoughts.',
      es: 'El 28 de marzo de 1941 muere Virginia Woolf. Deja una escritura que cambió la forma de contar los pensamientos de los personajes.',
      fr: 'Le 28 mars 1941 meurt Virginia Woolf. Elle laisse une écriture qui a changé la façon de raconter les pensées des personnages.',
      de: 'Am 28. März 1941 stirbt Virginia Woolf. Sie hinterlässt ein Werk, das die Art veränderte, die Gedanken der Figuren zu erzählen.',
    },
  },
  {
    year: 1953, md: '10-19',
    title: { it: 'Esce Fahrenheit 451', en: 'Fahrenheit 451 is published', es: 'Se publica Fahrenheit 451', fr: 'Parution de Fahrenheit 451', de: 'Fahrenheit 451 erscheint' },
    text: {
      it: 'Il 19 ottobre 1953 esce Fahrenheit 451 di Ray Bradbury: il titolo indica la temperatura a cui, secondo l’autore, la carta prende fuoco.',
      en: 'On 19 October 1953 Ray Bradbury’s Fahrenheit 451 is published: the title is the temperature at which, according to the author, paper catches fire.',
      es: 'El 19 de octubre de 1953 se publica Fahrenheit 451 de Ray Bradbury: el título indica la temperatura a la que, según el autor, el papel se prende fuego.',
      fr: 'Le 19 octobre 1953 paraît Fahrenheit 451 de Ray Bradbury : le titre est la température à laquelle, selon l’auteur, le papier s’enflamme.',
      de: 'Am 19. Oktober 1953 erscheint Ray Bradburys Fahrenheit 451: Der Titel nennt die Temperatur, bei der Papier laut Autor Feuer fängt.',
    },
  },
];

export function pickFactOfTheDay(now: Date = new Date()): WorldFact {
  const f = getFacts();   // fatti scaricati, se ci sono
  return pickFactByDate((f?.hand as WorldFact[] | undefined) ?? WORLD_FACTS, f?.auto ?? (OGGI as unknown as AutoFacts), now) as WorldFact;
}
