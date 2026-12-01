// Podaci o arheološkim nalazištima na području općine Vitez.
// yearFrom / yearTo: raspon datiranja (negativno = prije nove ere).
// models: 3D modeli iz /public/models (prikazuju se samo ako postoje).
// gallery: dodatne fotografije. pdfUrl / audioUrl: dodajte kad fajlovi postoje.

export const SITES = [
    {
        id: 1,
        name: 'Crkvina',
        location: 'Vitez, BiH',
        description: 'Rimski pojedinačni nalaz. Olovna pločica sa reljefnom predstavom mitserija, slučajno otkrivena 1900. godine. „Od gosp. Jakova Pagjena kupio je zemaljski muzej 19. novembra 1901. olovnu pločicu, o kojoj je rečeni gospodin umio kazati samo to, da ju je mjeseca juna ili jula 1900., kada je bio u lovu iza kiše našao na zemlji na „Crkvini“ s lijeve strane glavne ceste iz Han-Kumpanije u Vitez“ C.Patch 1902., 14-16',
        era: 'Rimsko doba',
        yearFrom: 100,
        yearTo: 400,
        type: 'Pločica',
        coords: [44.149615, 17.810281],
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/crkvinapin.png',
        gallery: [
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/crkvina.png'
        ],
        discovered: 1900,
        models: [
            { path: '/models/crkvinamodel.glb', label: 'Olovna pločica (mitraizam)' },
        ],
    },
    {
        id: 2,
        name: 'Crkvine (Gradac, Kalvarija)',
        location: 'Mali Mošunj Vitez, BiH',
        description: 'Prahistorijska gradina, kasnoantička bazilika i grobnice i srednjovjekovna nekropola. \n' +
            'Na zaravnjenom platou istaknutog brijega sačuvano je mnoštvo fragmenata prethistorijske keramike; bronzano ili željezno doba. \n' +
            'I.Kujundžić 1913. Otkrio je dijelove ranokršćanske crkve (baptisterij s baptismalnom pisicinom i dio prezbiterija s oltarskom pregradom i stupićima od oltarske menze). U crkvi i pored nje otkrivene su 4 grobne kamere na svod. Po brijegu rasuti brojni fragmenti rimske keramike. Kasnoantilko doba, 4-6. v. \n' +
            'Srednjovjekovna nekropola sa stećcima koji su razeseni i uništeni. Bila je smještena uz katoličko groblje. Sačuvana samo ploča s natpisom sa grobnice. Kasni srednji vijek, 15. v.\n',
        era: 'Prehistorija / Kasna antika / Srednji vijek',
        yearFrom: -3000,
        yearTo: 1200,
        type: 'Arheološki kompleks',
        coords: [44.177059, 17.748914],
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/Crkvinegradackalvarija_pin.png',
        gallery: [
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/crkvinegradac.png',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/crkvinegradac1.png',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/crkvine.png',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/crkvine1.png',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/crkvine2.png',
        ],
        models: [
            { path: '/models/crkvine.glb', label: 'Odlomak nadgrobnih spomenika - Prvi dio' },
            { path: '/models/crkvine1.glb', label: 'Odlomak nadgrobnih spomenika - Drugi dio' },
            { path: '/models/crkvine2.glb', label: 'Odlomak nadgrobnih spomenika - Treći dio' },
        ],
    },
    {
        id: 3,
        name: 'Glavica',
        location: 'Mali Mošunj Vitez, BiH',
        description: 'Praistorijska gradina, rimski i srednjovjekovni pojedinačni nalazi. U otplavljenom sloju, debljine do 1 m, nađeni fragmenti keramike, Bronzano ili željezno doba, rimsko doba i srednji vijek. "Zapadno od Kalvarije. Ako se ne isključi da je ovo sedlo umjetno iskopano zbog lakše erozije Kalvarije, inače se čini vjerojatnijim da je prirodno. Po svemu sudeći, na brdu se nalazilo pretpovijesno gradište. Nema nasipa. Padine su vrlo strme. Mnogo je izohipsa. Na sjeveru doline nalazi se humus ispran s vrha glavice, koji je dio naselja iz 1. stoljeća prije Krista, uz rimske i srednjovjekovne ostatke." - J. Korošec 1950, 257.  - "Na sedlu iza Kalvarije, koje odvaja Kalvariju od Glavice, pronađen je raniji keltski grob.“ „Glavica zapadno od Kalvarije - Neposredno uz Kalvariju, malo zapadnije od nje, a također i malo niže, nalazi se manja glavica, odvojena od Kalvarije sedlom širokim samo nekoliko metara." - J. Korošec 1950.',
        era: 'Prahistorija / Antika / Srednji vijek',
        yearFrom: -2400,
        yearTo: 1300,
        type: 'Prahistorijska gradina',
        coords: [44.172977, 17.748395],
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/glavica.png',
    },
    {
        id: 4,
        name: 'Golubovci',
        location: 'Rijeka Vitez, BiH',
        description: 'Ostaci rimskog naselja. Gromile kamenja od ruševina rimskih zgrada i komadi troske nalaze se na prostranim njivama uz Kruščićki potok\n' +
            '„U selu Rika uz Krušički potok, desnu pritoku Lašve, u blizini Viteza, nalazi se prapovijesno ili rimsko naselje. Međutim, vjerojatno je da je ondje postojala gradina.“ J. Korošec 1950, 259.\n',
        era: 'Rimsko doba',
        yearFrom: 100,
        yearTo: 100,
        type: 'Rimsko naselje',
        coords: [44.141338, 17.802854],
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/golubovci.png',
        gallery: [
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/golubovci.png',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/golubovci.jpg',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/golubovci1.jpg',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/golubovci2.jpg',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/golubovci3.jpg',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/golubovci4.jpg',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/golubovci5.jpg',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/golubovci6.jpg',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/golubovci7.jpg',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/golubovci8.jpg',
        ],
    },
    {
        id: 5,
        name: 'Grbavica brdo',
        location: 'Grbavica - Vitez, BiH',
        description: 'Praistorijska gradina i rimski novac. Smještena je na jugozapadnom obronku jednog brda čije se strane strmo ruše prema dolini Bile, blizu utoka u Lašvu.\n' +
            'S pristupačne, sjeveroistočne strane, plato gradine branjen je limitnim tumulom. Vjerovatno željezno\n' +
            'doba. G. 1893 slučajno nađen rimski republikanski srebrni novac porodice Servilia. Mlađe željezno doba, 3—2. v.\n',
        era: 'Mlađe željezno doba / Rimska republika',
        yearFrom: -450,
        yearTo: -100,
        type: 'Prahistorijska gradina',
        coords: [44.178497, 17.763903],
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/grbavicagradina.png',
    },
    {
        id: 6,
        name: 'Bogaz',
        location: 'Počulica - Vitez, BiH',
        description: 'Srednjovjekovno groblje. Sačuvano 7 stećaka u obliku sanduka, sarkofaga i stele, orijentiranih  Z-I i S-J. Kasni srednji vijek\n' +
            '\n' +
            '„Selo koje je od Viteza udaljeno oko 5 km zračne linije na sjeveroistočnu stranu.\n' +
            'Na lokalitetu Bogaz, iznad sela, blizu osamljene kuće Ilije Tomića, u šumici, nalazi se nekropola sa 7 stećaka (5 sanduka, 1 sljemenjak i 1 amforan stub). Materijal stećka je slabog kvaliteta, obrada dobra, danasnje stanje slabo.\n' +
            'Orijentacija je po pravcu Z-I, osim 2 primjerka, koji su postavljeni po pravcu S-J. Nema ukrasa.“ Š. Bešlagić 1971,155.\n - Literatura Š. Bešlagić',
        era: 'Srednji vijek',
        yearFrom: 1000,
        yearTo: 1300,
        type: 'Stećak',
        coords: [44.172416, 17.833428],
        image: '',
    },
    {
        id: 7,
        name: 'Desove',
        location: 'Vitez, BiH',
        description: 'Srednjovjekovno groblje. Sačuvana 3 stećka u obliku sanduka, orijentirana Z-I, ostali uništeni. Kasni srednji vijek. "Varošica u kojoj je sjedište opštine. Na zemljištu državnog poljoprvrenog imana, blizu auto-ceste i kuće Joze Franjića, nalazi se nekropolica sa 3 stećka u obliku sanduka. Lokalitet se zove Desove. Obrada i očuvanost osrednje,. Orijentacija Z-I. Nema ukrasa." - Literatura Š. Bešlagić',
        era: 'Srednji vijek',
        yearFrom: 1000,
        yearTo: 1300,
        type: 'Stećak',
        coords: [44.155796, 17.789697],
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/desovipin.png',
    },

    {
        id: 9,
        name: 'Gradac',
        location: 'Mali Mošunj Vitez, BiH',
        description: 'Praistorijska gradina. Slojevi naselja nisu sačuvani; nalazi: fragmenti keramike. Bronzano ili željezno doba. "Istočno, a samo nekoliko stotina metara dalje od Kalvarije, od koje je odvojena dolinom posutom rimskim starinama, uzdiže se malo stožasto brdo s vrlo strmim padinama. To je ogranak cijelog lanca koji se proteže od Han Divjaka do brda zvanog "Gradina". Narod ga zove "Gradac", a u prapovijesno doba ovdje se nalazilo gradište. S istočne strane, s ostatkom lanca povezano je dubokim sedlom. Nema više sačuvanih humaka. Vjerojatno nisu bili ni visoki ni osobito jaki, jer je pristup bio prirodno otežan. Površina gradine nije mogla biti osobito velika. Rijetko se ovdje može pronaći ulomak prapovijesne keramike, jer je cijeli kulturni sloj ispran mnogo više ih se nalazi na samim obroncima, odnosno podnožju Gradca, gdje su danas pomiješani s rimskim ostacima." - J. Korošec, 258.',
        era: 'Bronzano ili željezno doba',
        yearFrom: -2300,
        yearTo: -800,
        type: 'Naselje',
        coords: [44.164478, 17.750900],
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/gradac.png',
    },
    {
        id: 10,
        name: 'Gradina',
        location: 'Preočica - Vitez, BiH',
        description: 'Praistorijska gradina. Utvrđeno naselje iz bronzanog ili željeznog doba. "Nekoliko kilometara udaljena od rijeke Lašve na njenog lijevoj obali , leži u brdima iznad sela Preočice, nasuprot Viteza praistorijska gradina" - J. Korošec 1950,261.',
        era: 'Bronzano ili željezno doba',
        yearFrom: -2300,
        yearTo: -800,
        type: 'Prahistorijska gradina',
        coords: [44.191500, 17.817749],
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/gradinapreocica.png',
    },
    {
        id: 11,
        name: 'Gradina',
        location: 'Veliki Mošunj - Vitez, BiH',
        description: 'Praistorijska gradina. Utvrđeno naselje čiji slojevi nisu očuvani. Bronzano ili željezno doba. "Zapadno od Velikog i južno od Malog Mošunja uzdiže se veće piramidalno brdo zvano Tradina. Idući od Malog Mošunja, prije najvišeg vrha, nalazi se brdo s ostacima prapovijesnog gradišta. Zapravo, to je uski greben, već dobro utvrđen prirodom sa strmim stepenicama. To brdo se zove -Gradina . Nasip više nije sačuvan. Vjerojatno je bilo poplavljeno samo sa sjeveroistočne strane. Gradište je obraslo grmljem i danas tamo gotovo da nema prapovijesne keramike." - J. Korošec 1950, 258.',
        era: 'Bronzano ili željezno doba',
        yearFrom: -2300,
        yearTo: -800,
        type: 'Prahistorijska gradina',
        coords: [44.163226, 17.719407],
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/gradina.png',
    },
    {
        id: 12,
        name: 'Gradina',
        location: 'Zabilje - Vitez, BiH',
        description: 'Praistorijska gradina. Utvrđeno naselje iz bronzanog ili željeznog doba. "God. 1916. konstatovao je O. Iv. Ev. Kujundzić D. I. neolitsko naselie\n' +
            'kod sela Zabilja i to s desne strane rječice Bile), Istraživanje su nastavili\n' +
            'Dr. J. Petrović i pisac ovih redaka, pa su utvrdili, da je ovo dosida naistarije naselje u okolici Travnika. Ono leži na južnom pristranku »Gradine«, na njivi Nezira Karahodže.\n" - M.Mandić 1926, 36.',
        era: 'Bronzano ili željezno doba',
        yearFrom: -2300,
        yearTo: -800,
        type: 'Prahistorijska gradina',
        coords: [44.198104, 17.761052],
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/gradinazabilje.png',
    },
    {
        id: 13,
        name: 'Grbavica',
        location: 'Grbavica - Vitez, BiH',
        description: 'Vjerovatno praistorijski ravni grob. Predmete je našao S. Sielski\n' +
            'razbacane na njivi, ispod gradine na Grbavica brdu,\n' +
            'a blizu ušća Bile u Lašvu. Nalaz sadrži: bronzani torkves, fibulu s nogom u obliku beotskog štita, dugu spiralnu narukvicu, 2 sljepoočna kolutića od\n' +
            'tanje žice, spiralni prsten i liveni bronzani kolut.\n' +
            'Starije željeno doba 7.v.\n - S. Sielski 1931, 9.',
        era: 'Starije željezno doba',
        yearFrom: -700,
        yearTo: -601,
        type: 'Prahistorijski grob',
        coords: [44.183838, 17.766662],
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/grbavica.png',
    },
    {
        id: 14,
        name: 'Guber',
        location: 'Kratine - Vitez, BiH',
        description: 'Srednjovjekovna nekropola. Sačuvano 15 stećaka u obliku sanduka, orijentiranih Z-I. Kasni srednji vijek. "Selo koje je od Viteza udaljen oko 7 km zračne linije na jugoistočnu stranu. Na lokalitetu Guber, na brdu Gola kosa iznad sela, pokraj puta, nalazi se nekropola sa 15 stećaka u obliku sanduka. Spomenici su osrednje obrađeni, danas su znatno utonuli. Orijentacija je po poravcu Z-I. Nema ukrasa." - Š Bešlagić 1971, 155.',
        era: 'Srednji vijek',
        yearFrom: 900,
        yearTo: 1300,
        type: 'Srednjovjekovna nekropola',
        coords: [44.160594, 17.865738],
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/guberkratine.png',
    },
    {
        id: 15,
        name: 'Jama',
        location: 'Krčevine - Vitez, BiH',
        description: 'Srednjovjekovno groblje. Uništeni svi stećci, vidljiva su samo ležišta. Kasni srednji vijek. "Druga nekropola bila je na mjestu zvanom Jama, u blizini prve. Ovdje danas nije očuvan ni jedan spomenik. Po pripovijedanju posljednjih godina razbijeni su i posljednji spomenici. Nekropola je imati više spomenika što se jos zapaža po pličim udubljenjima." - P . Korošec- Vrčko 1952, 386.',
        era: 'Srednji vijek',
        yearFrom: 900,
        yearTo: 1300,
        type: 'Srednjovjekovno groblje',
        coords: [44.166348, 17.797448],
        image: '',
    },
    {
        id: 16,
        name: 'Jardol',
        location: 'Jardol - Vitez, BiH',
        description: 'Rimski spomenik i urna. Nadgrobna ploča s prikazom konjanika izgubljena. Ispod Jardola 1892. Otkrivena urna s ostacima kostiju. Rimsko doba. \n' +
            '\n' +
            '„Selo ovo leži na lijevoj strani donje Bile, četvrt sata od ceste. Samostan Guča Gora ima ondje kuću i vinograd, a prije je tu bila kapela, t. j. župni stan sadašnje viteške župe. Hoernes veli, da je samostanskoj kući nadgrobna ploča, dosta oštećena, no ipak se vidi još osedlan konj i rimski vojnik; on daje i sliku tog kamena. Taj je kamen opisao i Asboth’). Pored svekolikog raspitavanja ne mogoh doznati, gdje\n' +
            'je sada ona ploča, ili što se s njom zbilo. Gradeći ispod Jardola na potoku god. 1892. željeznicu, nagli su\n' +
            'lonac s kostima, no i opet su sve to zatrpali u nasip, te se ne može\n' +
            'mati, je li to upravo bila rimska žara. „ P. A. Hoffer 1895, 53-54.\n' +
            '\n' +
            '\n',
        era: 'Rimsko doba',
        yearFrom: -200,
        yearTo: 400,
        type: 'Rimski spomenik i urna',
        coords: [44.176561, 17.779837],
        image: '',
    },
    {
        id: 17,
        name: 'Jasike',
        location: 'Veliki Mošunj - Vitez, BiH',
        description: 'Prahistorijska gradina. Naselje smješteno na glavici na obronku gradine. Bronzano ili željezno doba.\n' +
            '\n' +
            '„Sjeverozapadno od Velikog Mošunja, a jugoistočno od Gradine, u stvari na njenom prvom obronku nalazi se manja kupasta glavica slična velikom tumulu, zvana Jasike. Padine su vrlo strme. Na padinama u pravcu Gradine nalaze se fragmenti pretpovijesne keramike. Nasipa nema nigdje očuvanih. Naselje, odnosno gradina se mogla nalaziti na samoj glavici ili pak iza nje. Pitanje će riješiti detaljno ispitivanje.“ J. Korošec 1950, 258.\n',
        era: 'Bronzano ili željezno doba',
        yearFrom: -2300,
        yearTo: -800,
        type: 'Prahistorijska gradina',
        coords: [44.163107, 17.730428],
        image: '',
    },
    {
        id: 18,
        name: 'Kruščica',
        location: 'Kruščica - Vitez, BiH',
        description: 'Srednjovjekovno groblje. Uništena nekropola stećaka. Kasni srednji vijek.\n' +
            '\n' +
            '„Znatnije naselje bilo je u srednjem vijeku i današnje selo Kruščica (oko5km južno od Viteza), koje pod istim imenom dolazi u Kuripešićevu putopisu\n' +
            'god. 1530. Ali tome starom naselju nema danas ni traga. Staro groblje sa stećcima je uništeno, tako da se samo iz pripovijedanja starijih muslimana može razabrati, da je bilo iza današnje kantine. - M.Mandić 1926, 41.“\n',
        era: 'Srednji vijek',
        yearFrom: 900,
        yearTo: 1300,
        type: 'Srednjovjekovno groblje',
        coords: [44.122767, 17.784711],
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/kruscica.png',
    },
    {
        id: 19,
        name: 'Na stinama',
        location: 'Krčevine - Vitez, BiH',
        description: 'Prahistorijska gradina. Utvrđeno naselje smjesteno na zaravanku veličine 95*18-67 m; nasip sačuvan u dužini od 67 m. Bronzano ili željezno doba.\n' +
            '\n' +
            '„Na lijevoj obali Lašve, prilično daleko od nje, istočno od Krčevine iznad same željezničke pruge na 15. km. željezničke pruge Lašva-Travnik kod 31. brzog stupa iz Viteza, strmo se uzdiže malo brdo. Na njemu se nekada nalazilo gradina. Mjesto se jednostavno zove "Stine" ili "Kamen", a gornja visoravan na kojoj se nalazila gradina zove se "na Stinama". Sve padine su prilično strme osim na sjevernoj strani. Tu je i sačuvana nasin stišna u duljini od oko 67 m. Duljina gradine bila je oko 95, a širina od 18 do 67 m. Cijela površina gradine i danas je u velikoj mjeri prekrivena humusom i  ulomcima keramike.“\n' +
            ' J. Korošec 1950, 259.\n',
        era: 'Bronzano ili željezno doba',
        yearFrom: -2300,
        yearTo: -800,
        type: 'Prahistorijska gradina',
        coords: [44.158664, 17.798133],
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/nastinamakrcevine.png',
        gallery: [
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/nastinamakrcevine.png',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/krcevinestina.jpg',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/krcevinestina1.jpg',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/krcevinestina2.jpg',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/krcevinestina3.jpg',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/krcevinestina4.jpg',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/krcevinestina5.jpg',
        ],
    },
    {
        id: 20,
        name: 'Oblak',
        location: 'Mali Mošunj Vitez, BiH',
        description: 'Prahistorijska gradina i rimski epigrafski spomenik. Tragovi utvrđenog naselja iz bronzanog ili željeznog doba. Rimski spomenik u vidu pločice s natpisom otkriven na jugoistočnoj padini 1940.\n' +
            '\n' +
            '„Istočno, stotinjak metara od Gradca, u nastavku planinskog lanca, danas se nalazi gaj zvan "Oblak". Tu su zidovi, koji imaju pravokutniji oblik. Već su ranije bili ispitani i objavljeni i kasnijeg su datuma. Spominje se i potok koji se strmo spušta s jedne strane u smjeru Lašve, prelazi greben i zatim se ponovno spušta u dolinu. Cijela mu je duljina veća od 100 m. Dakle, humka presijeca cijelu padinu. Danas je nemoguće utvrditi datiranje humka bez daljnjih istraživanja. Možda je bio povezan i s gradinom koja se ovdje nalazila. Međutim, činjenicu da je postojala gradina, odnosno pretpovijesno naselje, dokazuju ulomci pretpovijesne keramike, čiji su humci pronađeni na poljima zvanim Divjaci pod Oblakom, kao i na strmoj sjevernoj padini u smjeru Lašve“ \n' +
            'J. Korošec 1950, 258. „Ploča od lapora, odlomljena s lijeve strane. Gornja površina i otraga izrađeni su. Duž donjeg ruba prosti profil. Od natpisa su dva reda, sačuvana je samo desna strana. Kamen je nađen oko 1940. Godine sa jugo-istočnom obronku uzvišenja Oblak kod Divljaka, a na zemljištu Stipe Petrovića. Prema pričanju vlasnika, kao da je na tom mjestu bio zidan grob. Ostalo kamenje je bilo upotrebljivano kao građevinski materijal. 1942. Godine posjetio sam mjesto nalaza, gdje sam vidio još jedan amorfni kamen, a nikakvih tragova grobnice. Sada se čuva u lapidariju travničke gimnazije, inv. Broj 146. Visina: 0.43, širina još 0.60, debljina 0.16, visina slova 0.055 do 0.052“ D. Sergejevski 1951 a, 309.\n',
        era: 'Bronzano ili željezno doba',
        yearFrom: -2300,
        yearTo: -800,
        type: 'Prahistorijska gradina',
        coords: [44.168056, 17.756853],
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/oblakmalomosunj.png',
    },
    {
        id: 21,
        name: 'Orlac',
        location: 'Preočica - Vitez, BiH',
        description: 'Prahistorijska gradina. Utvrđeno naselje sa djelimično sačuvanim bedemima. Bronzano ili željezno doba. - B. Marijanović',
        era: 'Bronzano ili željezno doba',
        yearFrom: -2300,
        yearTo: -800,
        type: 'Prahistorijska gradina',
        coords: [44.191724, 17.813158],
        image: '',
    },
    {
        id: 22,
        name: 'Preočica',
        location: 'Preočica - Vitez, BiH',
        description: 'Pojedinačni rimski nalaz. Slučajni nalaz brončane fibule tipa sidrastih fibula. Rimsko doba, 2 – 3. st\n' +
            '\n' +
            '\n - I. Marijanović',
        era: 'Rimsko doba',
        yearFrom: 100,
        yearTo: 300,
        type: 'Fibula',
        coords: [44.192900, 17.817736],
        image: '',
    },
    {
        id: 23,
        name: 'Podcrkavlje',
        location: 'Mali Mošunj Vitez, BiH',
        description: 'Rimsko naselje. U blizini ušća Bile, u ravnici blizu vrela\n' +
            'Falje, nalaze se ostaci zidova i rimske cigle. Ostaci ruševina čine 3 grupe. Prvi su ostaci na desnoj obali Lašve, drugi iznad ušća Bile kod vrela Falje, a treći\n' +
            'u vidu 3 gomile. Tu je otkrivena kuća skromne izvedbe sa hipokaustom, nalazima fresaka i carskih\n' +
            'novaca: Julia Memaea (235. g.), Gallienus (283—263), Claudius II (Goticus) (268—270), ‘Diocletianus (284-805), Galerius (293-811), Licinius (308—324), Delmatius (337), Julianus (361-363) i Valens (364-378)\n',
        era: 'Rimsko doba',
        yearFrom: -200,
        yearTo: 400,
        type: 'Rimsko naselje',
        coords: [44.170286, 17.754589],
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/Podcrkavljemalomosunj.png',
        gallery: [
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/Podcrkavljemalomosunj.png',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/Podcrkavlje.png',
        ],
        models: [
            { path: '/models/Podcrkavlje3dmodel.glb', label: 'Podcrkavlje' },
        ],
    },
    {
        id: 24,
        name: 'Stara Bila 1',
        location: 'Stara Bila Vitez, BiH',
        description: 'Pojedinačni prahistorijski nalazi. Fragmenti bronzanog srpa i ukrasno dugme; pripadaju kasnom bronzanom dobu (fragment srpa), odnosno početku željeznog doba (dugme) - V. Nikolić 1962, 72, 75.',
        era: 'Bronzano doba',
        yearFrom: -2000,
        yearTo: -750,
        type: 'Fragmenti',
        coords: [44.183246, 17.754680],
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/starabila2.png',
    },
    {
        id: 25,
        name: 'Stara Bila 2',
        location: 'Stara Bila Vitez, BiH',
        description: 'Rimski pojedinačni nalazi. Slučajno otkriveni: Zemljani antefiks, dvije lampe, fibule, spona, kocka za igru, dio katanca, koji bez sumnje, upučuje na ostatke rimskog naselja. Rimsko doba, 1 – 4. St.\n' +
            '\n' +
            '„Iz ovog sela travničkog kotara, čije je rimske naseobine P. A. Hoffer s poznatom pomnjom istraživao, potječe fibula životinjskog oblika, prikazana u slici 23., koju je g. Simo Jeremić, porezni oficijal u Žepču u našemu muzeju darovao. Luk fibule izrađenje u obliku konja; kako se i danas još raspoznaje po nekim tragovima, bio je konjski\n' +
            'lik izrađen naravnije nego se to vidi iz slike. Prednje noge prelaze u kuku za iglu; stražnje noge nijesu izvedene, već truplo u gužvu s baglamom. Fibula je\n' +
            '0.044 m dugačka i 0.07 m visoka. Slični eksemplar, u kojeg je konj zauzdan, nagjen\n' +
            'je na lidžama kod Sarajeva.“ C. Patsch 1902, 14.\n',
        era: 'Rimsko doba',
        yearFrom: 1,
        yearTo: 400,
        type: 'Fragmenti',
        coords: [44.183724, 17.751544],
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/starabila1.png',
        gallery: [
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/Stara%20Bila%202.png',
        ],
        models: [
            { path: '/models/starabila2.glb', label: 'Nalaz iz Stare Bile' },
        ],
    },
    {
        id: 26,
        name: 'Škav (Bosnić)',
        location: 'Gornja Večeriska Vitez, BiH',
        description: 'Srednjovjekovni grad. Ruševine omanjeg utvrđenja sa ostacima zida, vještačkim terasama i tragovima\n' +
            'Rudarske djelatnosti nalaze se na omanjoj glavici nad dolinom Prale. U pisanim izvorima se ne spominje.\n' +
            '\n' +
            '„ Između Zaselja i Gornje Večeriske bio je u srednijem vijeku grad Škaf ili Bosnić, sakriven medu okolišnim brdima na jednoj glavici. Ime mu\n' +
            'tumači Kujundzić (u Glasniku zem. muzeja 1916., str. 496.) od romanske rijeti\n' +
            '»scava« =duplje, prokop i prirodna pećina, jer se pod ovom gradinom nalaze\n' +
            'tri pećine, od kojih je najzanimivija jedna s otvorom na dvije strane. Stoga svijet pripovijeda o toj pećini kojekakve bajke, koje mogu zanimati samo dječiju maštu. Zbog velike promahe pristup je u pećinu moguć samo s dobrom karbidnom lampom.\n' +
            'Od ovoga se grada sačuvao komadić zida s malterom i 5—6 malih stepenica od kamena za nogostup; još se nade i po koji komadić glinenog posuda. S ove se gradine dobiva prijegled na čitavu usku, lijepu dolinu potoka Prale do Viteza, a dobro se vidi i sam Vitez.“  M. Mandić 1926, 39—40.\n',
        era: 'Srednji vijek',
        yearFrom: 900,
        yearTo: 1300,
        type: 'Srednjovjekovni grad',
        coords: [44.142517, 17.726009],
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/skadbosnic.png',
    },
    {
        id: 27,
        name: 'Veliki Mošunj',
        location: 'Veliki Mošunj - Vitez, BiH',
        description: 'Praistorijska, ostava, Ostava bronzanih predmeta sastoji se od: kratkog mača sa koricama, bronzanog\n' +
            'štita, 4 masivne grivne, 2 spiralne bronzane narukvice i drugog sitnijeg nakita. To je jedna od najznačajnijih ostava u unutrašnjosti  zapadnog Balkana, kako u hronološkom pogledu, tako i po važnijim objektima kojj su produkti lokalnih radionica i predstavnici zapadnobalkanskog geometrijskog stila. Ka-\n' +
            'sno bronzano doba (a B, vjerovatno oko 900, godine st. e.). - Ć. Truhelka 1913, 325-335. \n',
        era: 'Kasno bronzano doba',
        yearFrom: -950,
        yearTo: -850,
        type: 'Prahistorijska ostava',
        coords: [44.161653, 17.735112],
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/velikimounjlokalitet.png',
        gallery: [
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/velikimosunj.png',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/velikimosunj1.png',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/velikimosunj2.png',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/velikimosunj3.png',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/velikimosunj4.png',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/velikimosunj5.png',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/velikimosunj6.png',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/velikimosunj7.png',
        ],
        models: [
            { path: '/models/velikimosunj.glb', label: 'Ostava' },
            { path: '/models/veliki_mosunj1.glb', label: 'Dio oklopa - Dio 1' },
            { path: '/models/veliki_mosunj2.glb', label: 'Poklopac' },
            { path: '/models/veliki_mosunj3.glb', label: 'Dio oklopa - Dio 2' },
            { path: '/models/veliki_mosunj4.glb', label: 'Mač sa koricama' },
            { path: '/models/veliki_mosunj5.glb', label: 'Mač' },
            { path: '/models/veliki_mosunj6.glb', label: 'Bronzane spiralne narukvnice' },
            { path: '/models/veliki_mosunj7.glb', label: 'Dio oklopa - Dio 3' },
        ],
    },
    {
        id: 28,
        name: 'Vitez',
        location: 'Vitez, BiH',
        description: 'Ostaci rimskog naselja i nekropole. Uz ostatke zgrada. koje pripadaju rimskom naselju, sačuvano je i nekoliko fragmentiranih nadgrobnih spomenika od kojih su 3 sa natpisima zagubljeni (CTL III 8380, 8381, 8382), a najznačajniji je reljef sa prikazom konjanika. Rimsko doba. "Natpisa priopćenih pod C. I. L. IIL, 8380., 8381. i 8382. nijesimo mogli naći; oni su se, kako mi gosp. prof. o. A. Hoffer u Travniku izgubili"). U Vitezu ima za sada samo jedna starina, a to je dosta lijepo izrađeni reljef nekakva jahača, za cijelo vrijedan, da se uvrsti u arheolog. Zbirku našega muzeja. Ne spremi li se do skora, moglo bi ga nevrijeme ljuto oštetiti, jer leži na muhamedovskom groblju.“ Ć. Truhela—C, Patsch 1893, 700',
        era: 'Rimsko doba',
        yearFrom: -200,
        yearTo: 400,
        type: 'Rimsko naselje',
        coords: [44.153957, 17.795868],
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/vitez.png',
        gallery: [
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/vitez.png',
        ],
        models: [
            { path: '/models/vitez.glb', label: 'Ostava' },
        ],
    },
    {
        id: 29,
        name: 'Vučkamen',
        location: 'Rijeka-Vrainska Vitez, BiH',
        description: 'Rimsko naselje, Na velikoj povešini uz rijeku Kruščicu\n' +
            'nalaze se ruševine rimskog naselja i na površini mnogo ostataka rimske cigle i keramike. Dosta očuvane ruševine su na brdašcu Crveno Brdo. - I. Čremošnik \n',
        era: 'Rimsko doba',
        yearFrom: -200,
        yearTo: 400,
        type: 'Rimsko naselje',
        coords: [44.141977, 17.803262],
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/vuckamen.png',
        gallery: [
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/vuckamen3.png',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/vuckamen1.jpeg',
            'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/vuckamen2.jpeg',
        ],
    },
    {
        id: 30,
        name: 'Grčko greblje (Glavica)',
        location: 'Gačice Vitez, BiH',
        description: 'Srednjovjekovna nekropola. Sačuvan 1 stečak u obliku sanduka, ostali uništeni, sem dva spomenika u obliku stele, ukrapena plastičnom trakom. Kasni srednji vijek.\n' +
            '\n' +
            '„Selo kod Viteza udaljeno 2 km na jugozapadanu stranu.\n' +
            'U podnožju brda, danas u krugu vojne tvornice, nalazi se osamljen stećak u obliku sljemenjaka sa postoljem. Spomenik je vrlo dobro obrađen, ali je danas veoma izbušen i izglodan, Orijentacija Z-I. Nema ukrasa. Ovaj spoemnik je poznat pod imenom Starac kamen. Neki okolni stanovnici vjeruju da je njegov prah ljekovit.“  Š. Bešlagić 1971, 155.\n Literatura: M.Mandić 1926, 41; P korošec- Vrčko 1952, 386; Đ. Mazletić 1957, 100-102; Š. Bešlagić 1971, 155.',
        era: 'Srednji vijek',
        yearFrom: -3000,
        yearTo: 1200,
        type: 'Srednjovjekovna nekropola',
        coords: [44.148304, 17.770486],
        image: 'https://loojmdgwtbcuphthylls.supabase.co/storage/v1/object/public/arheoportal/grckogrobljegacice.png',

    },
];

//Periodi za filtere i boje markera na mapi
export const PERIODS = [
    { key: 'prahistorija', label: 'Prahistorija', color: '#7c5cbf', range: 'do ~50. pr. n. e.' },
    { key: 'antika', label: 'Antika', color: '#c2410c', range: '~50. pr. n. e. – 500.' },
    { key: 'srednji-vijek', label: 'Srednji vijek', color: '#0f766e', range: '500. – 1500.' },
    { key: 'visesloj', label: 'Višeslojno', color: '#b8860b', range: 'više perioda' },
];

export const getPeriod = (site) => {
    const { yearFrom: a, yearTo: b } = site;
    if (a < -300 && b > 300) return 'visesloj';
    if (b <= -50) return 'prahistorija';
    if (a >= 500) return 'srednji-vijek';
    if (a >= -300 && b <= 600) return 'antika';
    return 'visesloj';
};

export const periodOf = (site) => PERIODS.find((p) => p.key === getPeriod(site));

export const formatYear = (y) => (y < 0 ? `${Math.abs(y)}. pr. n. e.` : `${y}.`);

export const formatRange = (site) =>
    site.yearFrom === site.yearTo
        ? formatYear(site.yearFrom)
        : `${formatYear(site.yearFrom)} – ${formatYear(site.yearTo)}`;

export const coverOf = (site) => site.image || site.gallery?.[0];

export const galleryOf = (site) => {
    const all = [site.image, ...(site.gallery || [])].filter(Boolean);
    return [...new Set(all)];
};
