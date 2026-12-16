/* Διαγώνισμα — Κεφάλαιο 2: §3–§4 Ορμή και κρούσεις · με ανάπτυξη στο χαρτί · κομπιουτεράκι, g = 9,81 m/s² */
(function () {
  const R = String.raw;
  const TOP = {
    p: { fr: "Quantité de mouvement", el: "Ορμή" },
    imp: { fr: "Impulsion et force moyenne", el: "Ώθηση και μέση δύναμη" },
    coll: { fr: "Collisions", el: "Κρούσεις" },
    prob: { fr: "Problème complet", el: "Σύνθετο πρόβλημα" }
  };
  const NOTE = { fr: "<i>Rédige la solution complète sur papier (schéma, équations, calculs) et envoie-la en PDF ; saisis ici seulement les valeurs finales (calculatrice autorisée, valeurs non arrondies dans les calculs).</i>",
                 el: "<i>Γράψε την πλήρη λύση σε χαρτί (σχήμα, εξισώσεις, υπολογισμοί) και στείλ’ την σε PDF· εδώ γράφεις μόνο τις τελικές τιμές (επιτρέπεται κομπιουτεράκι, μην στρογγυλοποιείς τα ενδιάμεσα).</i>" };
  const FIG1 = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 250\" width=\"440\" height=\"250\"><text x=\"8\" y=\"40\" text-anchor=\"start\" style=\"font-family:DejaVu Serif, Liberation Serif, serif;font-size:15px;font-style:normal;font-weight:700\" fill=\"#000\">avant \u00b7 \u03c0\u03c1\u03b9\u03bd</text><text x=\"8\" y=\"150\" text-anchor=\"start\" style=\"font-family:DejaVu Serif, Liberation Serif, serif;font-size:15px;font-style:normal;font-weight:700\" fill=\"#000\">apr\u00e8s \u00b7 \u03bc\u03b5\u03c4\u03ac</text><line x1=\"10\" y1=\"120\" x2=\"430\" y2=\"120\" stroke=\"#000\" stroke-width=\"2.4\"/><line x1=\"10\" y1=\"232\" x2=\"430\" y2=\"232\" stroke=\"#000\" stroke-width=\"2.4\"/><rect x=\"50\" y=\"80\" width=\"100\" height=\"32\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"2\"/><circle cx=\"64\" cy=\"112\" r=\"7\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"2\"/><circle cx=\"136\" cy=\"112\" r=\"7\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"2\"/><text x=\"100.0\" y=\"103\" text-anchor=\"middle\" style=\"font-family:DejaVu Serif, Liberation Serif, serif;font-size:15px;font-style:italic;font-weight:400\" fill=\"#000\">A</text><rect x=\"290\" y=\"80\" width=\"90\" height=\"32\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"2\"/><circle cx=\"304\" cy=\"112\" r=\"7\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"2\"/><circle cx=\"366\" cy=\"112\" r=\"7\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"2\"/><text x=\"335.0\" y=\"103\" text-anchor=\"middle\" style=\"font-family:DejaVu Serif, Liberation Serif, serif;font-size:15px;font-style:italic;font-weight:400\" fill=\"#000\">B</text><line x1=\"70\" y1=\"72\" x2=\"132.0\" y2=\"72.0\" stroke=\"#000\" stroke-width=\"2.2\"/><polygon points=\"140.0,72.0 129.6,75.6 129.6,68.4\" fill=\"#000\"/><text x=\"105\" y=\"62\" text-anchor=\"middle\" style=\"font-family:DejaVu Serif, Liberation Serif, serif;font-size:15px;font-style:italic;font-weight:400\" fill=\"#000\">v<tspan style=\"baseline-shift:sub;font-size:10.5px;font-style:normal\">A</tspan></text><text x=\"335\" y=\"62\" text-anchor=\"middle\" style=\"font-family:DejaVu Serif, Liberation Serif, serif;font-size:13px;font-style:normal;font-weight:400\" fill=\"#000\">repos \u00b7 \u03b7\u03c1\u03b5\u03bc\u03af\u03b1</text><rect x=\"170\" y=\"192\" width=\"100\" height=\"32\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"2\"/><circle cx=\"184\" cy=\"224\" r=\"7\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"2\"/><circle cx=\"256\" cy=\"224\" r=\"7\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"2\"/><text x=\"220.0\" y=\"215\" text-anchor=\"middle\" style=\"font-family:DejaVu Serif, Liberation Serif, serif;font-size:15px;font-style:italic;font-weight:400\" fill=\"#000\">A</text><rect x=\"270\" y=\"192\" width=\"90\" height=\"32\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"2\"/><circle cx=\"284\" cy=\"224\" r=\"7\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"2\"/><circle cx=\"346\" cy=\"224\" r=\"7\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"2\"/><text x=\"315.0\" y=\"215\" text-anchor=\"middle\" style=\"font-family:DejaVu Serif, Liberation Serif, serif;font-size:15px;font-style:italic;font-weight:400\" fill=\"#000\">B</text><line x1=\"190\" y1=\"183\" x2=\"252.0\" y2=\"183.0\" stroke=\"#000\" stroke-width=\"2.2\"/><polygon points=\"260.0,183.0 249.6,186.6 249.6,179.4\" fill=\"#000\"/><text x=\"225\" y=\"172\" text-anchor=\"middle\" style=\"font-family:DejaVu Serif, Liberation Serif, serif;font-size:15px;font-style:italic;font-weight:400\" fill=\"#000\">v\u2032 = ?</text></svg>";
  const FIG2 = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 470 372\" width=\"470\" height=\"372\"><g transform=\"translate(0,36)\"><path d=\"M 40 30 Q 44 148 140 150\" fill=\"none\" stroke=\"#000\" stroke-width=\"3\"/><g transform=\"translate(46,22) rotate(-8)\"><rect x=\"-4\" y=\"-34\" width=\"38\" height=\"30\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"2\"/></g><text x=\"60\" y=\"4\" text-anchor=\"middle\" style=\"font-family:DejaVu Serif, Liberation Serif, serif;font-size:15px;font-style:italic;font-weight:400\" fill=\"#000\">A</text><line x1=\"10\" y1=\"30\" x2=\"38\" y2=\"30\" stroke=\"#000\" stroke-width=\"1.2\" stroke-dasharray=\"3 4\"/><line x1=\"140\" y1=\"150\" x2=\"330\" y2=\"150\" stroke=\"#000\" stroke-width=\"3\"/><rect x=\"330\" y=\"150\" width=\"0\" height=\"0\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"2\"/><rect x=\"150\" y=\"150\" width=\"180\" height=\"0\" fill=\"none\"/><line x1=\"330\" y1=\"150\" x2=\"330\" y2=\"280\" stroke=\"#000\" stroke-width=\"2.4\"/><rect x=\"170\" y=\"120\" width=\"40\" height=\"30\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"2\"/><text x=\"190\" y=\"141\" text-anchor=\"middle\" style=\"font-family:DejaVu Serif, Liberation Serif, serif;font-size:15px;font-style:italic;font-weight:400\" fill=\"#000\">B</text><line x1=\"40\" y1=\"280\" x2=\"460\" y2=\"280\" stroke=\"#000\" stroke-width=\"2.4\"/><line x1=\"46\" y1=\"280\" x2=\"38\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"57\" y1=\"280\" x2=\"49\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"68\" y1=\"280\" x2=\"60\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"79\" y1=\"280\" x2=\"71\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"90\" y1=\"280\" x2=\"82\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"101\" y1=\"280\" x2=\"93\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"112\" y1=\"280\" x2=\"104\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"123\" y1=\"280\" x2=\"115\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"134\" y1=\"280\" x2=\"126\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"145\" y1=\"280\" x2=\"137\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"280\" x2=\"148\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"167\" y1=\"280\" x2=\"159\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"178\" y1=\"280\" x2=\"170\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"189\" y1=\"280\" x2=\"181\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"200\" y1=\"280\" x2=\"192\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"211\" y1=\"280\" x2=\"203\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"222\" y1=\"280\" x2=\"214\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"233\" y1=\"280\" x2=\"225\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"244\" y1=\"280\" x2=\"236\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"255\" y1=\"280\" x2=\"247\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"266\" y1=\"280\" x2=\"258\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"277\" y1=\"280\" x2=\"269\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"288\" y1=\"280\" x2=\"280\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"299\" y1=\"280\" x2=\"291\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"310\" y1=\"280\" x2=\"302\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"321\" y1=\"280\" x2=\"313\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"332\" y1=\"280\" x2=\"324\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"343\" y1=\"280\" x2=\"335\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"354\" y1=\"280\" x2=\"346\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"365\" y1=\"280\" x2=\"357\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"376\" y1=\"280\" x2=\"368\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"387\" y1=\"280\" x2=\"379\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"398\" y1=\"280\" x2=\"390\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"409\" y1=\"280\" x2=\"401\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"420\" y1=\"280\" x2=\"412\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"431\" y1=\"280\" x2=\"423\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"442\" y1=\"280\" x2=\"434\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"453\" y1=\"280\" x2=\"445\" y2=\"289\" stroke=\"#000\" stroke-width=\"1.2\"/><line x1=\"348\" y1=\"150\" x2=\"348\" y2=\"280\" stroke=\"#000\" stroke-width=\"1.4\"/><line x1=\"342\" y1=\"150\" x2=\"354\" y2=\"150\" stroke=\"#000\" stroke-width=\"1.4\"/><line x1=\"342\" y1=\"280\" x2=\"354\" y2=\"280\" stroke=\"#000\" stroke-width=\"1.4\"/><text x=\"356\" y=\"218\" text-anchor=\"start\" style=\"font-family:DejaVu Serif, Liberation Serif, serif;font-size:15px;font-style:italic;font-weight:400\" fill=\"#000\">H</text><path d=\"M 330 150 Q 395 150 438 280\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.6\" stroke-dasharray=\"5 4\"/><line x1=\"330\" y1=\"298\" x2=\"438\" y2=\"298\" stroke=\"#000\" stroke-width=\"1.4\"/><line x1=\"330\" y1=\"292\" x2=\"330\" y2=\"304\" stroke=\"#000\" stroke-width=\"1.4\"/><line x1=\"438\" y1=\"292\" x2=\"438\" y2=\"304\" stroke=\"#000\" stroke-width=\"1.4\"/><text x=\"384\" y=\"275\" text-anchor=\"middle\" style=\"font-family:DejaVu Serif, Liberation Serif, serif;font-size:1px;font-style:italic;font-weight:400\" fill=\"#000\"></text><line x1=\"14\" y1=\"30\" x2=\"14\" y2=\"150\" stroke=\"#000\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"30\" x2=\"20\" y2=\"30\" stroke=\"#000\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"150\" x2=\"20\" y2=\"150\" stroke=\"#000\" stroke-width=\"1.4\"/><text x=\"26\" y=\"96\" text-anchor=\"start\" style=\"font-family:DejaVu Serif, Liberation Serif, serif;font-size:15px;font-style:italic;font-weight:400\" fill=\"#000\">h</text><text x=\"384\" y=\"320\" text-anchor=\"middle\" style=\"font-family:DejaVu Serif, Liberation Serif, serif;font-size:14px;font-style:italic;font-weight:400\" fill=\"#000\">x = ?</text></g></svg>";
  window.EXAMS = window.EXAMS || [];
  window.EXAMS.push({
    id: "ex-kef2-kroyseis", chapter: 2, group: "Διαγωνίσματα — Luxembourg", gravity: 9.81, calc: true,
    title: { fr: "Examen — Quantité de mouvement et collisions", el: "Διαγώνισμα — Ορμή και κρούσεις" },
    subtitle: { fr: "Physique 2CB/2CC — Chapitre 2, §3–§4 · calculatrice autorisée · g = 9,81 m/s²", el: "Κεφάλαιο 2, §3–§4 · επιτρέπεται κομπιουτεράκι · g = 9,81 m/s²" },
    sections: [
      {
        name: { fr: "Section 1 — Questions de compréhension", el: "Ενότητα 1 — Ερωτήσεις κατανόησης" },
        minutes: 15,
        questions: [
          {
            id: "a1", type: "single", topic: TOP.coll, diff: 1,
            stem: {
              fr: R`Un chariot A de masse \(m\) roule à la vitesse \(v\) vers un chariot B identique, au repos. Après le choc, les deux chariots restent accrochés. Leur vitesse commune est :`,
              el: R`Ένα αμαξίδιο Α μάζας \(m\) κινείται με ταχύτητα \(v\) προς ένα όμοιο αμαξίδιο Β που ηρεμεί. Μετά την κρούση τα δύο αμαξίδια μένουν συνδεδεμένα. Η κοινή τους ταχύτητα είναι:`
            },
            options: [ { fr: R`\(v\)`, el: R`\(v\)` }, { fr: R`\(v/2\)`, el: R`\(v/2\)` }, { fr: R`\(v/3\)`, el: R`\(v/3\)` }, { fr: R`\(2v\)`, el: R`\(2v\)` } ],
            answer: 1,
            explain: { fr: R`\(mv=(m+m)v'\Rightarrow v'=v/2\).`, el: R`\(mv=(m+m)v'\Rightarrow v'=v/2\).` }
          },
          {
            id: "a2", type: "multi", topic: TOP.coll, diff: 2,
            stem: {
              fr: R`Lors d’une collision totalement inélastique entre deux corps qui forment un système isolé, quelles grandeurs sont conservées ? (plusieurs réponses)`,
              el: R`Σε μια πλαστική κρούση δύο σωμάτων που αποτελούν απομονωμένο σύστημα, ποια μεγέθη διατηρούνται; (περισσότερες απαντήσεις)`
            },
            options: [
              { fr: "la quantité de mouvement totale du système", el: "η ολική ορμή του συστήματος" },
              { fr: "l’énergie cinétique totale du système", el: "η ολική κινητική ενέργεια του συστήματος" },
              { fr: "la quantité de mouvement de chaque corps pris séparément", el: "η ορμή κάθε σώματος χωριστά" },
              { fr: "la masse totale du système", el: "η ολική μάζα του συστήματος" }
            ],
            answer: [0, 3],
            explain: { fr: R`Seule la quantité de mouvement <b>totale</b> est conservée (et la masse). Une partie de l’énergie cinétique est dissipée.`, el: R`Διατηρείται μόνο η <b>ολική</b> ορμή (και η μάζα). Ένα μέρος της κινητικής ενέργειας χάνεται.` }
          },
          {
            id: "a3", type: "compare", topic: TOP.imp, diff: 2,
            stem: {
              fr: R`Un camion et une voiture sont freinés par la même force résultante constante pendant la même durée.<br><b>Quantité A :</b> la norme de la variation de quantité de mouvement du camion.<br><b>Quantité B :</b> la norme de la variation de quantité de mouvement de la voiture.`,
              el: R`Ένα φορτηγό και ένα αυτοκίνητο φρενάρουν με την ίδια σταθερή συνισταμένη δύναμη για την ίδια χρονική διάρκεια.<br><b>Ποσότητα Α:</b> το μέτρο της μεταβολής της ορμής του φορτηγού.<br><b>Ποσότητα Β:</b> το μέτρο της μεταβολής της ορμής του αυτοκινήτου.`
            },
            answer: 2,
            explain: { fr: R`\(\|\Delta\vec p\|=F\,\Delta t\) : même \(F\) et même \(\Delta t\), donc les deux variations sont égales.`, el: R`\(\|\Delta\vec p\|=F\,\Delta t\): ίδια \(F\) και ίδιο \(\Delta t\), άρα οι δύο μεταβολές είναι ίσες.` }
          },
          {
            id: "a4", type: "numeric", topic: TOP.imp, diff: 2, unit: "N",
            stem: {
              fr: R`Un club de golf frappe une balle de masse \(46\ \text{g}\), initialement au repos. La balle quitte le club à \(62\ \text{m/s}\) ; le contact dure \(0{,}50\ \text{ms}\). Calculer la force moyenne exercée sur la balle.`,
              el: R`Ένα μπαστούνι του γκολφ χτυπά μια μπάλα μάζας \(46\ \text{g}\) που αρχικά ηρεμεί. Η μπάλα φεύγει με \(62\ \text{m/s}\)· η επαφή διαρκεί \(0{,}50\ \text{ms}\). Να υπολογίσεις τη μέση δύναμη στην μπάλα.`
            },
            answer: 5704.0, tol: 0.02,
            explain: { fr: R`\(F=\dfrac{\Delta p}{\Delta t}=\dfrac{0{,}046\cdot62}{0{,}50\cdot10^{-3}}\approx5{,}7\cdot10^{3}\ \text{N}\).`, el: R`\(F=\dfrac{\Delta p}{\Delta t}=\dfrac{0{,}046\cdot62}{0{,}50\cdot10^{-3}}\approx5{,}7\cdot10^{3}\ \text{N}\).` }
          },
          {
            id: "a5", type: "single", topic: TOP.coll, diff: 3,
            stem: {
              fr: R`Une balle s’incruste dans un bloc de bois suspendu (pendule balistique). Pourquoi ne peut-on pas écrire la conservation de l’énergie mécanique entre juste avant et juste après l’impact ?`,
              el: R`Μια σφαίρα σφηνώνεται σε ξύλινο κύβο που κρέμεται (βαλλιστικό εκκρεμές). Γιατί δεν μπορούμε να γράψουμε διατήρηση της μηχανικής ενέργειας ακριβώς πριν και ακριβώς μετά την κρούση;`
            },
            options: [
              { fr: "Parce que le choc est inélastique : une partie de l’énergie cinétique est dissipée (chaleur, déformation).", el: "Επειδή η κρούση είναι ανελαστική: μέρος της κινητικής ενέργειας χάνεται (θερμότητα, παραμόρφωση)." },
              { fr: "Parce que la quantité de mouvement n’est pas conservée pendant le choc.", el: "Επειδή η ορμή δεν διατηρείται κατά την κρούση." },
              { fr: "Parce que le poids de la balle est négligeable.", el: "Επειδή το βάρος της σφαίρας είναι αμελητέο." },
              { fr: "Parce que le bloc est au repos avant le choc.", el: "Επειδή ο κύβος ηρεμεί πριν την κρούση." }
            ],
            answer: 0,
            explain: { fr: R`On utilise la conservation de la quantité de mouvement <b>pendant</b> le choc, et la conservation de l’énergie mécanique <b>après</b> (pendant la montée).`, el: R`Χρησιμοποιούμε διατήρηση της ορμής <b>κατά</b> την κρούση και διατήρηση της μηχανικής ενέργειας <b>μετά</b> (κατά την άνοδο).` }
          }
        ]
      },
      {
        name: { fr: "Section 2 — Exercice 1 (choc et frottement)", el: "Ενότητα 2 — Άσκηση 1 (κρούση και τριβή)" },
        minutes: 20,
        questions: [
          {
            id: "b1", type: "numeric", topic: TOP.coll, diff: 2, unit: "m/s", figure: () => FIG1,
            stem: {
              fr: R`<b>Exercice 1.</b> Un chariot A de masse \(m_A=0{,}80\ \text{kg}\) roule à \(v_A=6{,}0\ \text{m/s}\) sur un banc horizontal lisse et heurte un chariot B de masse \(m_B=1{,}20\ \text{kg}\), initialement au repos. Les deux chariots restent accrochés (le choc dure \(\Delta t=15\ \text{ms}\)), puis glissent sur un sol rugueux de coefficient de frottement cinétique \(\mu=0{,}30\) jusqu’à l’arrêt. On donne \(g=9{,}81\ \text{m/s}^2\).<br>` + NOTE.fr + R`<br><b>1.1</b> Calculer la vitesse \(v'\) des chariots juste après le choc.`,
              el: R`<b>Άσκηση 1.</b> Ένα αμαξίδιο Α μάζας \(m_A=0{,}80\ \text{kg}\) κινείται με \(v_A=6{,}0\ \text{m/s}\) σε οριζόντιο λείο πάγκο και χτυπά ένα αμαξίδιο Β μάζας \(m_B=1{,}20\ \text{kg}\) που αρχικά ηρεμεί. Τα δύο αμαξίδια μένουν συνδεδεμένα (η κρούση διαρκεί \(\Delta t=15\ \text{ms}\)) και ολισθαίνουν σε τραχύ δάπεδο με συντελεστή τριβής ολίσθησης \(\mu=0{,}30\) μέχρι να σταματήσουν. Δίνεται \(g=9{,}81\ \text{m/s}^2\).<br>` + NOTE.el + R`<br><b>1.1</b> Να υπολογίσεις την ταχύτητα \(v'\) των αμαξιδίων αμέσως μετά την κρούση.`
            },
            answer: 2.4, tol: 0.02,
            explain: { fr: R`\(m_Av_A=(m_A+m_B)v'\Rightarrow v'=\dfrac{0{,}80\cdot6{,}0}{2{,}00}=2{,}4\ \text{m/s}\).`, el: R`\(m_Av_A=(m_A+m_B)v'\Rightarrow v'=\dfrac{0{,}80\cdot6{,}0}{2{,}00}=2{,}4\ \text{m/s}\).` }
          },
          {
            id: "b2", type: "numeric", topic: TOP.coll, diff: 2, unit: "%",
            stem: { fr: R`<b>1.2</b> Quel pourcentage de l’énergie cinétique initiale a été dissipé lors du choc ?`, el: R`<b>1.2</b> Ποιο ποσοστό της αρχικής κινητικής ενέργειας χάθηκε στην κρούση;` },
            answer: 60.0, tol: 0.02,
            explain: { fr: R`\(E_c=14{,}4\ \text{J}\) avant, \(E_c'=5{,}76\ \text{J}\) après : \(8{,}64/14{,}4=60\ \%\) (aussi \(m_B/(m_A+m_B)\)).`, el: R`\(E_κ=14{,}4\ \text{J}\) πριν, \(E_κ'=5{,}76\ \text{J}\) μετά: \(8{,}64/14{,}4=60\ \%\) (ή \(m_B/(m_A+m_B)\)).` }
          },
          {
            id: "b3", type: "numeric", topic: TOP.imp, diff: 2, unit: "N",
            stem: { fr: R`<b>1.3</b> Calculer la force moyenne exercée sur B pendant le choc (\(\Delta t=15\ \text{ms}\)).`, el: R`<b>1.3</b> Να υπολογίσεις τη μέση δύναμη στο Β κατά την κρούση (\(\Delta t=15\ \text{ms}\)).` },
            answer: 192.0, tol: 0.02,
            explain: { fr: R`\(\Delta p_B=m_Bv'=1{,}20\cdot2{,}4=2{,}88\ \text{kg·m/s}\Rightarrow F=\dfrac{2{,}88}{0{,}015}=192\ \text{N}\).`, el: R`\(\Delta p_B=m_Bv'=1{,}20\cdot2{,}4=2{,}88\ \text{kg·m/s}\Rightarrow F=\dfrac{2{,}88}{0{,}015}=192\ \text{N}\).` }
          },
          {
            id: "b4", type: "numeric", topic: TOP.coll, diff: 3, unit: "m",
            stem: { fr: R`<b>1.4</b> Quelle distance les chariots parcourent-ils sur le sol rugueux avant de s’arrêter ? (TEC)`, el: R`<b>1.4</b> Ποια απόσταση διανύουν τα αμαξίδια στο τραχύ δάπεδο μέχρι να σταματήσουν; (ΘΜΚΕ)` },
            answer: 0.9786, tol: 0.02,
            explain: { fr: R`TEC : \(0-\tfrac12(m_A+m_B)v'^2=-\mu(m_A+m_B)g\,d\Rightarrow d=\dfrac{v'^2}{2\mu g}=\dfrac{2{,}4^2}{2\cdot0{,}30\cdot9{,}81}\approx0{,}979\ \text{m}\).`, el: R`ΘΜΚΕ: \(0-\tfrac12(m_A+m_B)v'^2=-\mu(m_A+m_B)g\,d\Rightarrow d=\dfrac{v'^2}{2\mu g}=\dfrac{2{,}4^2}{2\cdot0{,}30\cdot9{,}81}\approx0{,}979\ \text{m}\).` }
          },
          {
            id: "b5", type: "numeric", topic: TOP.coll, diff: 3, unit: "s",
            stem: { fr: R`<b>1.5</b> (Cinématique) Calculer la durée du glissement jusqu’à l’arrêt.`, el: R`<b>1.5</b> (Κινηματική) Να υπολογίσεις τη διάρκεια της ολίσθησης μέχρι να σταματήσουν.` },
            answer: 0.8155, tol: 0.02,
            explain: { fr: R`\(a=-\mu g\), donc \(t=\dfrac{v'}{\mu g}=\dfrac{2{,}4}{0{,}30\cdot9{,}81}\approx0{,}816\ \text{s}\).`, el: R`\(a=-\mu g\), άρα \(t=\dfrac{v'}{\mu g}=\dfrac{2{,}4}{0{,}30\cdot9{,}81}\approx0{,}816\ \text{s}\).` }
          }
        ]
      },
      {
        name: { fr: "Section 3 — Exercice 2 (problème complet)", el: "Ενότητα 3 — Άσκηση 2 (σύνθετο πρόβλημα)" },
        minutes: 30,
        questions: [
          {
            id: "c1", type: "numeric", topic: TOP.prob, diff: 2, unit: "m/s", figure: () => FIG2,
            stem: {
              fr: R`<b>Exercice 2.</b> Un bloc A de masse \(m_A=2{,}0\ \text{kg}\) est lâché sans vitesse initiale du haut d’un rail lisse, à la hauteur \(h=1{,}5\ \text{m}\) au-dessus d’une table horizontale lisse. En bas, il heurte de plein fouet un bloc B de masse \(m_B=4{,}0\ \text{kg}\), au repos ; le choc est parfaitement élastique. Le bloc B quitte ensuite le bord de la table, situé à \(H=1{,}00\ \text{m}\) au-dessus du sol. On donne \(g=9{,}81\ \text{m/s}^2\).<br>` + NOTE.fr + R`<br><b>2.1</b> (TEC) Calculer la vitesse \(v_A\) de A juste avant le choc.`,
              el: R`<b>Άσκηση 2.</b> Ένα σώμα Α μάζας \(m_A=2{,}0\ \text{kg}\) αφήνεται χωρίς αρχική ταχύτητα από την κορυφή λείας ράγας, σε ύψος \(h=1{,}5\ \text{m}\) πάνω από οριζόντιο λείο τραπέζι. Κάτω χτυπά μετωπικά ένα σώμα Β μάζας \(m_B=4{,}0\ \text{kg}\) που ηρεμεί· η κρούση είναι τέλεια ελαστική. Το Β φεύγει στη συνέχεια από το άκρο του τραπεζιού, που βρίσκεται σε ύψος \(H=1{,}00\ \text{m}\) πάνω από το έδαφος. Δίνεται \(g=9{,}81\ \text{m/s}^2\).<br>` + NOTE.el + R`<br><b>2.1</b> (ΘΜΚΕ) Να υπολογίσεις την ταχύτητα \(v_A\) του Α αμέσως πριν την κρούση.`
            },
            answer: 5.4249, tol: 0.02,
            explain: { fr: R`\(\tfrac12m_Av_A^2=m_Agh\Rightarrow v_A=\sqrt{2gh}=\sqrt{2\cdot9{,}81\cdot1{,}5}\approx5{,}42\ \text{m/s}\).`, el: R`\(\tfrac12m_Av_A^2=m_Agh\Rightarrow v_A=\sqrt{2gh}=\sqrt{2\cdot9{,}81\cdot1{,}5}\approx5{,}42\ \text{m/s}\).` }
          },
          {
            id: "c2", type: "numeric", topic: TOP.prob, diff: 3, unit: "m/s",
            stem: { fr: R`<b>2.2</b> Calculer la vitesse \(v'_A\) de A juste après le choc (avec son signe : \(+\) vers la droite).`, el: R`<b>2.2</b> Να υπολογίσεις την ταχύτητα \(v'_A\) του Α αμέσως μετά την κρούση (με πρόσημο: \(+\) προς τα δεξιά).` },
            answer: -1.8083, tol: 0.02,
            explain: { fr: R`Choc élastique : \(v'_A=\dfrac{m_A-m_B}{m_A+m_B}v_A=-\dfrac{v_A}{3}\approx-1{,}81\ \text{m/s}\) : A rebondit.`, el: R`Ελαστική κρούση: \(v'_A=\dfrac{m_A-m_B}{m_A+m_B}v_A=-\dfrac{v_A}{3}\approx-1{,}81\ \text{m/s}\): το Α γυρίζει πίσω.` }
          },
          {
            id: "c3", type: "numeric", topic: TOP.prob, diff: 3, unit: "m/s",
            stem: { fr: R`<b>2.3</b> Calculer la vitesse \(v'_B\) de B juste après le choc.`, el: R`<b>2.3</b> Να υπολογίσεις την ταχύτητα \(v'_B\) του Β αμέσως μετά την κρούση.` },
            answer: 3.6166, tol: 0.02,
            explain: { fr: R`\(v'_B=\dfrac{2m_A}{m_A+m_B}v_A=\dfrac23v_A\approx3{,}62\ \text{m/s}\).`, el: R`\(v'_B=\dfrac{2m_A}{m_A+m_B}v_A=\dfrac23v_A\approx3{,}62\ \text{m/s}\).` }
          },
          {
            id: "c4", type: "numeric", topic: TOP.prob, diff: 3, unit: "m",
            stem: { fr: R`<b>2.4</b> (TEC) À quelle hauteur maximale \(h'\) (au-dessus de la table) A remonte-t-il sur le rail lisse après le choc ?`, el: R`<b>2.4</b> (ΘΜΚΕ) Σε ποιο μέγιστο ύψος \(h'\) (πάνω από το τραπέζι) ανεβαίνει το Α στη λεία ράγα μετά την κρούση;` },
            answer: 0.1667, tol: 0.02,
            explain: { fr: R`\(h'=\dfrac{v_A'^2}{2g}=\dfrac{h}{9}\approx0{,}167\ \text{m}\).`, el: R`\(h'=\dfrac{v_A'^2}{2g}=\dfrac{h}{9}\approx0{,}167\ \text{m}\).` }
          },
          {
            id: "c5", type: "numeric", topic: TOP.prob, diff: 3, unit: "m",
            stem: { fr: R`<b>2.5</b> (Cinématique) Calculer la distance horizontale \(x\) entre le bord de la table et le point d’impact de B au sol.`, el: R`<b>2.5</b> (Κινηματική) Να υπολογίσεις την οριζόντια απόσταση \(x\) από το άκρο του τραπεζιού μέχρι το σημείο πρόσκρουσης του Β στο έδαφος.` },
            answer: 1.633, tol: 0.02,
            explain: { fr: R`Tir horizontal : \(t=\sqrt{2H/g}\approx0{,}452\ \text{s}\), \(x=v'_Bt\approx3{,}62\cdot0{,}452\approx1{,}63\ \text{m}\).`, el: R`Οριζόντια βολή: \(t=\sqrt{2H/g}\approx0{,}452\ \text{s}\), \(x=v'_Bt\approx3{,}62\cdot0{,}452\approx1{,}63\ \text{m}\).` }
          },
          {
            id: "c6", type: "numeric", topic: TOP.prob, diff: 4, unit: "m/s",
            stem: { fr: R`<b>2.6</b> Calculer la norme de la vitesse de B à l’impact au sol.`, el: R`<b>2.6</b> Να υπολογίσεις το μέτρο της ταχύτητας του Β κατά την πρόσκρουση στο έδαφος.` },
            answer: 5.7184, tol: 0.02,
            explain: { fr: R`\(v_y=gt\approx4{,}43\ \text{m/s}\), \(v=\sqrt{v_x^2+v_y^2}=\sqrt{3{,}62^2+4{,}43^2}\approx5{,}72\ \text{m/s}\).`, el: R`\(v_y=gt\approx4{,}43\ \text{m/s}\), \(v=\sqrt{v_x^2+v_y^2}=\sqrt{3{,}62^2+4{,}43^2}\approx5{,}72\ \text{m/s}\).` }
          },
          {
            id: "c7", type: "numeric", topic: TOP.prob, diff: 4, unit: "°",
            stem: { fr: R`<b>2.7</b> Calculer l’angle que fait cette vitesse avec l’horizontale (en degrés).`, el: R`<b>2.7</b> Να υπολογίσεις τη γωνία που σχηματίζει αυτή η ταχύτητα με την οριζόντια (σε μοίρες).` },
            answer: 50.77, tol: 0.02,
            explain: { fr: R`\(\tan\varphi=\dfrac{v_y}{v_x}=\dfrac{4{,}43}{3{,}62}\Rightarrow\varphi\approx50{,}8^\circ\) sous l’horizontale.`, el: R`\(\tan\varphi=\dfrac{v_y}{v_x}=\dfrac{4{,}43}{3{,}62}\Rightarrow\varphi\approx50{,}8^\circ\) κάτω από την οριζόντια.` }
          }
        ]
      }
    ]
  });
})();
