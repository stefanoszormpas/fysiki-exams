/* Διαγώνισμα — Κεφάλαιο 2: §2 Θεώρημα Κινητικής Ενέργειας (TEC) και §3 Ορμή · g = 10 m/s² */
(function () {
  const R = String.raw;
  const TOP = {
    work: { fr: "Travail d'une force", el: "Έργο δύναμης" },
    tec: { fr: "TEC", el: "ΘΜΚΕ" },
    p: { fr: "Quantité de mouvement", el: "Ορμή" },
    imp: { fr: "Impulsion et force moyenne", el: "Ώθηση και μέση δύναμη" },
    coll: { fr: "Collisions et explosions", el: "Κρούσεις και εκρήξεις" }
  };
  const fig37 = l => FIG.incline({ angle: 37, mass: "2 kg", note: { fr: "avec frottement", el: "με τριβή" } }, l);
  const figFt = l => FIG.graph({ xmax: 0.5, ymax: 40, xstep: 0.1, ystep: 10, xlabel: "t (s)", ylabel: "F (N)",
    lines: [{ pts: [[0, 0], [0.2, 30], [0.4, 0]] }] }, l);

  window.EXAMS = window.EXAMS || [];
  window.EXAMS.push({
    id: "ex-kef2-tec-ormi", chapter: 2, group: "Διαγωνίσματα — Luxembourg", gravity: 10,
    title: { fr: "Examen — TEC et quantité de mouvement", el: "Διαγώνισμα — ΘΜΚΕ και Ορμή" },
    subtitle: { fr: "Physique 2CB/2CC — Chapitre 2, §2 et §3 · sans calculatrice", el: "Κεφάλαιο 2, §2 και §3 · χωρίς κομπιουτεράκι" },
    sections: [
      {
        name: { fr: "Section 1 — Travail et théorème de l'énergie cinétique", el: "Ενότητα 1 — Έργο και Θεώρημα Μεταβολής Κινητικής Ενέργειας" },
        minutes: 25,
        questions: [
          {
            id: "a1", type: "single", topic: TOP.work, diff: 1,
            stem: {
              fr: R`Une personne porte une valise horizontalement, à vitesse constante, sur un trottoir horizontal. Le travail de la force exercée par la personne sur la valise est :`,
              el: R`Ένας άνθρωπος κρατά μια βαλίτσα και περπατά οριζόντια, με σταθερή ταχύτητα, σε οριζόντιο πεζοδρόμιο. Το έργο της δύναμης που ασκεί ο άνθρωπος στη βαλίτσα είναι:`
            },
            options: [
              { fr: "positif", el: "θετικό" },
              { fr: "négatif", el: "αρνητικό" },
              { fr: "nul", el: "μηδέν" },
              { fr: "positif seulement si la vitesse est grande", el: "θετικό μόνο αν η ταχύτητα είναι μεγάλη" }
            ],
            answer: 2,
            explain: {
              fr: R`La force de la personne est verticale (elle compense le poids) et le déplacement est horizontal : \(\theta=90^\circ\), donc \(W=Fs\cos90^\circ=0\).`,
              el: R`Η δύναμη του ανθρώπου είναι κατακόρυφη (εξισορροπεί το βάρος) και η μετατόπιση οριζόντια: \(\theta=90^\circ\), άρα \(W=Fs\cos90^\circ=0\).`
            }
          },
          {
            id: "a2", type: "numeric", topic: TOP.work, diff: 1, unit: "J",
            stem: {
              fr: R`Une force constante de \(40\ \text{N}\) forme un angle de \(60^\circ\) avec le déplacement de son point d'application, de longueur \(5\ \text{m}\). On donne \(\cos60^\circ=0{,}5\). Quel est son travail ?`,
              el: R`Μια σταθερή δύναμη 40 N σχηματίζει γωνία 60° με τη μετατόπιση του σημείου εφαρμογής της, μήκους 5 m. Δίνεται \(\cos60^\circ=0{,}5\). Ποιο είναι το έργο της;`
            },
            answer: 100, tol: 0.01,
            explain: {
              fr: R`\(W=Fs\cos\theta=40\cdot5\cdot0{,}5=100\ \text{J}\).`,
              el: R`\(W=Fs\cos\theta=40\cdot5\cdot0{,}5=100\) J.`
            }
          },
          {
            id: "a3", type: "numeric", topic: TOP.work, diff: 2, unit: "J",
            stem: {
              fr: R`Un objet de \(3\ \text{kg}\) est monté verticalement de \(4\ \text{m}\). Quel est le travail du poids de l'objet (avec son signe) ?`,
              el: R`Ένα αντικείμενο 3 kg ανεβαίνει κατακόρυφα κατά 4 m. Ποιο είναι το έργο του βάρους του αντικειμένου (με το πρόσημό του);`
            },
            answer: -120, tol: 0.01,
            explain: {
              fr: R`Le corps monte : le travail du poids est résistant. \(W(\vec w)=-mgh=-3\cdot10\cdot4=-120\ \text{J}\).`,
              el: R`Το σώμα ανεβαίνει: το έργο του βάρους είναι αντιστέκον. \(W(\vec w)=-mgh=-3\cdot10\cdot4=-120\) J.`
            }
          },
          {
            id: "a4", type: "single", topic: TOP.tec, diff: 1,
            stem: {
              fr: R`La vitesse d'une voiture est multipliée par \(2\). Son énergie cinétique est multipliée par :`,
              el: R`Η ταχύτητα ενός αυτοκινήτου διπλασιάζεται. Η κινητική του ενέργεια πολλαπλασιάζεται επί:`
            },
            options: [
              { fr: "\\(2\\)", el: "\\(2\\)" },
              { fr: "\\(4\\)", el: "\\(4\\)" },
              { fr: "\\(8\\)", el: "\\(8\\)" },
              { fr: "\\(\\sqrt2\\)", el: "\\(\\sqrt2\\)" }
            ],
            answer: 1,
            explain: {
              fr: R`\(E_c=\tfrac12mv^2\propto v^2\) : si \(v\) double, \(E_c\) est multipliée par \(2^2=4\).`,
              el: R`\(E_κ=\tfrac12mv^2\propto v^2\): αν η \(v\) διπλασιαστεί, η \(E_κ\) πολλαπλασιάζεται επί \(2^2=4\).`
            }
          },
          {
            id: "a5", type: "numeric", topic: TOP.tec, diff: 2, unit: "m",
            stem: {
              fr: R`Une voiture de \(800\ \text{kg}\) roule à \(20\ \text{m/s}\) sur une route horizontale. Elle freine avec une force constante de \(4000\ \text{N}\) jusqu'à l'arrêt. Quelle est la distance de freinage ?`,
              el: R`Ένα αυτοκίνητο 800 kg κινείται με 20 m/s σε οριζόντιο δρόμο. Φρενάρει με σταθερή δύναμη 4000 N μέχρι να σταματήσει. Ποια είναι η απόσταση πέδησης;`
            },
            answer: 40, tol: 0.01,
            explain: {
              fr: R`TEC : \(0-\tfrac12mv^2=-F\,d\Rightarrow d=\dfrac{\tfrac12\cdot800\cdot20^2}{4000}=\dfrac{160\,000}{4000}=40\ \text{m}\).`,
              el: R`ΘΜΚΕ: \(0-\tfrac12mv^2=-F\,d\Rightarrow d=\dfrac{\tfrac12\cdot800\cdot20^2}{4000}=\dfrac{160\,000}{4000}=40\) m.`
            }
          },
          {
            id: "a6", type: "compare", topic: TOP.tec, diff: 2,
            stem: {
              fr: R`Deux voitures identiques freinent avec la même force constante jusqu'à l'arrêt, sur route horizontale. La voiture 1 roule à \(v\), la voiture 2 à \(2v\).<br><b>Quantité A :</b> la distance de freinage de la voiture 1.<br><b>Quantité B :</b> la distance de freinage de la voiture 2.`,
              el: R`Δύο ίδια αυτοκίνητα φρενάρουν με την ίδια σταθερή δύναμη μέχρι να σταματήσουν, σε οριζόντιο δρόμο. Το αυτοκίνητο 1 κινείται με \(v\), το 2 με \(2v\).<br><b>Ποσότητα Α:</b> η απόσταση πέδησης του αυτοκινήτου 1.<br><b>Ποσότητα Β:</b> η απόσταση πέδησης του αυτοκινήτου 2.`
            },
            answer: 1,
            explain: {
              fr: R`\(d=\dfrac{E_c}{F}\propto v^2\) : la voiture 2 a besoin d'une distance \(4\) fois plus grande. B est plus grande.`,
              el: R`\(d=\dfrac{E_κ}{F}\propto v^2\): το αυτοκίνητο 2 χρειάζεται \(4\) φορές μεγαλύτερη απόσταση. Η Β είναι μεγαλύτερη.`
            }
          },
          {
            id: "a7", type: "numeric", topic: TOP.tec, diff: 2, unit: "m/s",
            stem: {
              fr: R`Un enfant de \(30\ \text{kg}\) part du repos en haut d'un toboggan lisse (sans frottement) et descend d'une hauteur de \(1{,}8\ \text{m}\). Quelle est sa vitesse en bas ?`,
              el: R`Ένα παιδί 30 kg ξεκινά από ηρεμία στην κορυφή ενός λείου (χωρίς τριβή) τσουλήθρας και κατεβαίνει κατά 1,8 m. Ποια είναι η ταχύτητά του στο κάτω μέρος;`
            },
            answer: 6, tol: 0.01,
            explain: {
              fr: R`Seul le poids travaille (la réaction normale ne travaille pas) : \(\tfrac12mv^2=mgh\Rightarrow v=\sqrt{2gh}=\sqrt{2\cdot10\cdot1{,}8}=\sqrt{36}=6\ \text{m/s}\).`,
              el: R`Μόνο το βάρος παράγει έργο (η κάθετη αντίδραση δεν παράγει): \(\tfrac12mv^2=mgh\Rightarrow v=\sqrt{2gh}=\sqrt{2\cdot10\cdot1{,}8}=\sqrt{36}=6\) m/s.`
            }
          },
          {
            id: "a8", type: "numeric", topic: TOP.tec, diff: 3, unit: "m/s", figure: fig37,
            stem: {
              fr: R`Un bloc de \(2\ \text{kg}\), lâché sans vitesse, glisse sur \(5\ \text{m}\) le long d'un plan incliné de \(37^\circ\). La force de frottement est constante : \(F_f=7\ \text{N}\). On donne \(\sin37^\circ=0{,}6\). Quelle est sa vitesse après ces \(5\ \text{m}\) ?`,
              el: R`Ένα σώμα 2 kg, αφημένο χωρίς ταχύτητα, ολισθαίνει 5 m σε κεκλιμένο επίπεδο 37°. Η τριβή είναι σταθερή: \(F_f=7\) N. Δίνεται \(\sin37^\circ=0{,}6\). Ποια είναι η ταχύτητά του μετά από αυτά τα 5 m;`
            },
            answer: 5, tol: 0.01,
            explain: {
              fr: R`\(W(\vec w)=mg\,d\sin37^\circ=20\cdot5\cdot0{,}6=60\ \text{J}\) ; \(W(\vec F_f)=-7\cdot5=-35\ \text{J}\) ; \(W(\vec R)=0\). TEC : \(\tfrac12\cdot2\cdot v^2=60-35=25\Rightarrow v=5\ \text{m/s}\).`,
              el: R`\(W(\vec w)=mg\,d\sin37^\circ=20\cdot5\cdot0{,}6=60\) J· \(W(\vec F_f)=-7\cdot5=-35\) J· \(W(\vec R)=0\). ΘΜΚΕ: \(\tfrac12\cdot2\cdot v^2=60-35=25\Rightarrow v=5\) m/s.`
            }
          },
          {
            id: "a9", type: "multi", topic: TOP.work, diff: 2,
            stem: {
              fr: R`Quelles affirmations sont correctes ? (plusieurs réponses)`,
              el: R`Ποιες προτάσεις είναι σωστές; (περισσότερες απαντήσεις)`
            },
            options: [
              { fr: "Le travail du poids ne dépend pas du chemin suivi, seulement de la différence d'altitude.", el: "Το έργο του βάρους δεν εξαρτάται από τη διαδρομή, μόνο από τη διαφορά ύψους." },
              { fr: "Le travail d'une force de frottement dépend du chemin suivi.", el: "Το έργο της τριβής εξαρτάται από τη διαδρομή." },
              { fr: "Le frottement de glissement effectue un travail moteur sur l'objet qui glisse.", el: "Η τριβή ολίσθησης μπορεί να παράγει κινητήριο έργο στο σώμα που ολισθαίνει." },
              { fr: "La réaction normale d'un sol horizontal effectue un travail positif sur un objet qui glisse.", el: "Η κάθετη αντίδραση οριζόντιου εδάφους παράγει θετικό έργο σε αντικείμενο που ολισθαίνει." }
            ],
            answer: [0, 1],
            explain: {
              fr: R`Les deux premières sont vraies. Le frottement de glissement s'oppose au mouvement : \(\theta=180^\circ\), travail résistant. La réaction normale est perpendiculaire au déplacement : travail nul.`,
              el: R`Οι δύο πρώτες είναι σωστές. Η τριβή ολίσθησης αντιτίθεται στην κίνηση: \(\theta=180^\circ\), αντιστέκον έργο. Η κάθετη αντίδραση είναι κάθετη στη μετατόπιση: έργο μηδέν.`
            }
          },
          {
            id: "a10", type: "numeric", topic: TOP.tec, diff: 3, unit: "N",
            stem: {
              fr: R`Une boule de \(5\ \text{kg}\) est lâchée sans vitesse d'une hauteur de \(1{,}8\ \text{m}\) au-dessus du sable. Elle s'enfonce de \(0{,}1\ \text{m}\) avant de s'arrêter. Quelle est la force moyenne exercée par le sable ? (TEC entre le lâcher et l'arrêt)`,
              el: R`Μια σφαίρα 5 kg αφήνεται χωρίς ταχύτητα από ύψος 1,8 m πάνω από άμμο. Βυθίζεται κατά 0,1 m μέχρι να σταματήσει. Ποια είναι η μέση δύναμη που ασκεί η άμμος; (ΘΜΚΕ από την αφετηρία μέχρι τη στάση)`
            },
            answer: 950, tol: 0.01,
            explain: {
              fr: R`\(\Delta E_c=0=w(h+d)-F\,d\Rightarrow F=\dfrac{50\cdot1{,}9}{0{,}1}=950\ \text{N}\).`,
              el: R`\(\Delta E_κ=0=w(h+d)-F\,d\Rightarrow F=\dfrac{50\cdot1{,}9}{0{,}1}=950\) N.`
            }
          }
        ]
      },
      {
        name: { fr: "Section 2 — Quantité de mouvement", el: "Ενότητα 2 — Ορμή" },
        minutes: 25,
        questions: [
          {
            id: "b1", type: "numeric", topic: TOP.p, diff: 1, unit: "kg·m/s",
            stem: {
              fr: R`Quelle est la quantité de mouvement d'une balle de \(0{,}5\ \text{kg}\) qui roule à \(8\ \text{m/s}\) ?`,
              el: R`Ποια είναι η ορμή μιας μπάλας 0,5 kg που κυλά με 8 m/s;`
            },
            answer: 4, tol: 0.01,
            explain: {
              fr: R`\(p=mv=0{,}5\cdot8=4\ \text{kg·m/s}\).`,
              el: R`\(p=mv=0{,}5\cdot8=4\) kg·m/s.`
            }
          },
          {
            id: "b2", type: "single", topic: TOP.p, diff: 1,
            stem: {
              fr: R`Un camion est à l'arrêt ; une planche à roulettes roule. Lequel a la plus grande quantité de mouvement ?`,
              el: R`Ένα φορτηγό είναι ακίνητο· ένα skateboard κινείται. Ποιο έχει τη μεγαλύτερη ορμή;`
            },
            options: [
              { fr: "Le camion, car sa masse est bien plus grande", el: "Το φορτηγό, γιατί έχει πολύ μεγαλύτερη μάζα" },
              { fr: "La planche à roulettes", el: "Το skateboard" },
              { fr: "Les deux ont la même quantité de mouvement", el: "Και τα δύο έχουν την ίδια ορμή" },
              { fr: "On ne peut pas savoir", el: "Δεν μπορούμε να ξέρουμε" }
            ],
            answer: 1,
            explain: {
              fr: R`\(p=mv\) : pour le camion à l'arrêt \(v=0\), donc \(p=0\) ; la planche en mouvement a \(p\neq0\).`,
              el: R`\(p=mv\): για το ακίνητο φορτηγό \(v=0\), άρα \(p=0\)· το skateboard που κινείται έχει \(p\neq0\).`
            }
          },
          {
            id: "b3", type: "numeric", topic: TOP.imp, diff: 2, unit: "kg·m/s",
            stem: {
              fr: R`Une balle de \(0{,}2\ \text{kg}\) arrive sur un mur à \(10\ \text{m/s}\) et repart en sens inverse à \(10\ \text{m/s}\). Quelle est la norme de la variation de sa quantité de mouvement ?`,
              el: R`Μια μπάλα 0,2 kg πέφτει σε τοίχο με 10 m/s και επιστρέφει αντίθετα με 10 m/s. Ποιο είναι το μέτρο της μεταβολής της ορμής της;`
            },
            answer: 4, tol: 0.01,
            explain: {
              fr: R`Axe dans le sens initial : \(\Delta p=m(v'-v)=0{,}2\cdot(-10-10)=-4\ \text{kg·m/s}\) ; norme \(4\ \text{kg·m/s}\).`,
              el: R`Άξονας προς την αρχική φορά: \(\Delta p=m(v'-v)=0{,}2\cdot(-10-10)=-4\) kg·m/s· μέτρο \(4\) kg·m/s.`
            }
          },
          {
            id: "b4", type: "numeric", topic: TOP.imp, diff: 2, unit: "N",
            stem: {
              fr: R`Le contact de la balle précédente (\(0{,}2\ \text{kg}\), \(10\ \text{m/s}\) dans un sens, \(10\ \text{m/s}\) en sens inverse) avec le mur dure \(0{,}02\ \text{s}\). Quelle est la force moyenne exercée par le mur ?`,
              el: R`Η επαφή της προηγούμενης μπάλας (0,2 kg, 10 m/s προς μία φορά, 10 m/s προς την αντίθετη) με τον τοίχο διαρκεί 0,02 s. Ποια είναι η μέση δύναμη που ασκεί ο τοίχος;`
            },
            answer: 200, tol: 0.01,
            explain: {
              fr: R`\(F=\dfrac{|\Delta p|}{\Delta t}=\dfrac{4}{0{,}02}=200\ \text{N}\).`,
              el: R`\(F=\dfrac{|\Delta p|}{\Delta t}=\dfrac{4}{0{,}02}=200\) N.`
            }
          },
          {
            id: "b5", type: "compare", topic: TOP.imp, diff: 2,
            stem: {
              fr: R`Deux chariots, l'un de masse \(m\), l'autre de masse \(2m\), partent du repos sur un sol sans frottement. La même force constante s'exerce sur chacun pendant la même durée.<br><b>Quantité A :</b> la variation de quantité de mouvement du chariot de masse \(m\).<br><b>Quantité B :</b> la variation de quantité de mouvement du chariot de masse \(2m\).`,
              el: R`Δύο καροτσάκια, με μάζες \(m\) και \(2m\), ξεκινούν από ηρεμία σε δάπεδο χωρίς τριβές. Στο καθένα ασκείται η ίδια σταθερή δύναμη για τον ίδιο χρόνο.<br><b>Ποσότητα Α:</b> η μεταβολή ορμής του καροτσιού μάζας \(m\).<br><b>Ποσότητα Β:</b> η μεταβολή ορμής του καροτσιού μάζας \(2m\).`
            },
            answer: 2,
            explain: {
              fr: R`\(\Delta p=F\,\Delta t\) est la même pour les deux. Le chariot léger atteint une vitesse plus grande, mais \(\Delta p\) est identique.`,
              el: R`Η \(\Delta p=F\,\Delta t\) είναι ίδια και για τα δύο. Το ελαφρύ καροτσάκι αποκτά μεγαλύτερη ταχύτητα, αλλά η \(\Delta p\) είναι ίδια.`
            }
          },
          {
            id: "b6", type: "numeric", topic: TOP.imp, diff: 2, unit: "m/s", figure: figFt,
            stem: {
              fr: R`Une force horizontale \(F(t)\) (graphique) agit pendant \(0{,}4\ \text{s}\) sur un chariot de \(2\ \text{kg}\), initialement au repos, sur un sol sans frottement. Quelle est sa vitesse finale ?`,
              el: R`Μια οριζόντια δύναμη \(F(t)\) (γράφημα) δρα για 0,4 s σε καροτσάκι 2 kg, αρχικά ακίνητο, σε δάπεδο χωρίς τριβές. Ποια είναι η τελική ταχύτητά του;`
            },
            answer: 3, tol: 0.01,
            explain: {
              fr: R`\(\Delta p\) = aire sous la courbe \(=\tfrac12\cdot0{,}4\cdot30=6\ \text{N·s}\) ; \(v=\dfrac{\Delta p}{m}=\dfrac{6}{2}=3\ \text{m/s}\).`,
              el: R`\(\Delta p\) = εμβαδόν κάτω από την καμπύλη \(=\tfrac12\cdot0{,}4\cdot30=6\) N·s· \(v=\dfrac{\Delta p}{m}=\dfrac{6}{2}=3\) m/s.`
            }
          },
          {
            id: "b7", type: "multi", topic: TOP.imp, diff: 2,
            stem: {
              fr: R`Quelles affirmations sont correctes ? (plusieurs réponses)`,
              el: R`Ποιες προτάσεις είναι σωστές; (περισσότερες απαντήσεις)`
            },
            options: [
              { fr: "La quantité de mouvement est une grandeur vectorielle.", el: "Η ορμή είναι διανυσματικό μέγεθος." },
              { fr: "Deux corps de même énergie cinétique ont toujours la même quantité de mouvement.", el: "Δύο σώματα με ίδια κινητική ενέργεια έχουν πάντα την ίδια ορμή." },
              { fr: "\\(\\Delta\\vec p=\\vec F_{res}\\,\\Delta t\\) pour une force résultante constante.", el: "\\(\\Delta\\vec p=\\vec F_{ολ}\\,\\Delta t\\) για σταθερή συνισταμένη δύναμη." },
              { fr: "Un airbag diminue la variation de quantité de mouvement du passager.", el: "Ο αερόσακος μειώνει τη μεταβολή ορμής του επιβάτη." }
            ],
            answer: [0, 2],
            explain: {
              fr: R`L'airbag ne change pas \(\Delta p\) (le passager passe de \(mv\) à \(0\)) : il augmente la durée \(\Delta t\), donc diminue la force \(F=\Delta p/\Delta t\). Et \(E_c=\tfrac12mv^2\) ne détermine pas \(p\) : masses et vitesses peuvent différer.`,
              el: R`Ο αερόσακος δεν αλλάζει τη \(\Delta p\) (ο επιβάτης πηγαίνει από \(mv\) σε \(0\)): αυξάνει τη διάρκεια \(\Delta t\), άρα μειώνει τη δύναμη \(F=\Delta p/\Delta t\). Και η \(E_κ=\tfrac12mv^2\) δεν καθορίζει την \(p\): μάζες και ταχύτητες μπορεί να διαφέρουν.`
            }
          },
          {
            id: "b8", type: "numeric", topic: TOP.coll, diff: 2, unit: "m/s",
            stem: {
              fr: R`Un chariot de \(3\ \text{kg}\) roule à \(4\ \text{m/s}\) et heurte un chariot de \(1\ \text{kg}\) au repos. Les deux chariots restent accrochés. Quelle est leur vitesse après le choc ?`,
              el: R`Ένα καρότσι 3 kg κινείται με 4 m/s και χτυπά ένα ακίνητο καρότσι 1 kg. Τα δύο καρότσια μένουν κολλημένα. Ποια είναι η ταχύτητά τους μετά την κρούση;`
            },
            answer: 3, tol: 0.01,
            explain: {
              fr: R`Conservation de \(p\) (système isolé) : \(3\cdot4=(3+1)\,v\Rightarrow v=\dfrac{12}{4}=3\ \text{m/s}\).`,
              el: R`Διατήρηση της \(p\) (μονωμένο σύστημα): \(3\cdot4=(3+1)\,v\Rightarrow v=\dfrac{12}{4}=3\) m/s.`
            }
          },
          {
            id: "b9", type: "numeric", topic: TOP.coll, diff: 3, unit: "J",
            stem: {
              fr: R`Un chariot de \(2\ \text{kg}\) roule à \(6\ \text{m/s}\) et heurte un chariot de \(4\ \text{kg}\) au repos ; ils restent accrochés (vitesse finale \(2\ \text{m/s}\)). Quelle énergie cinétique est perdue (transformée en chaleur, déformation) dans le choc ?`,
              el: R`Ένα καρότσι 2 kg κινείται με 6 m/s και χτυπά ένα ακίνητο καρότσι 4 kg· μένουν κολλημένα (τελική ταχύτητα 2 m/s). Πόση κινητική ενέργεια χάνεται (μετατρέπεται σε θερμότητα, παραμόρφωση) στην κρούση;`
            },
            answer: 24, tol: 0.01,
            explain: {
              fr: R`\(E_{c,i}=\tfrac12\cdot2\cdot6^2=36\ \text{J}\) ; \(E_{c,f}=\tfrac12\cdot6\cdot2^2=12\ \text{J}\). Perte : \(36-12=24\ \text{J}\).`,
              el: R`\(E_{κ,αρχ}=\tfrac12\cdot2\cdot6^2=36\) J· \(E_{κ,τελ}=\tfrac12\cdot6\cdot2^2=12\) J. Απώλεια: \(36-12=24\) J.`
            }
          },
          {
            id: "b10", type: "numeric", topic: TOP.coll, diff: 3, unit: "m/s",
            stem: {
              fr: R`Un patineur de \(60\ \text{kg}\), au repos sur la glace (sans frottement), lance horizontalement un ballon de \(3\ \text{kg}\) à \(10\ \text{m/s}\). Quelle est la vitesse de recul du patineur (norme) ?`,
              el: R`Ένας πατινέρ 60 kg, ακίνητος σε πάγο (χωρίς τριβή), εκτοξεύει οριζόντια μια μπάλα 3 kg με 10 m/s. Ποια είναι η ταχύτητα ανάκρουσης του πατινέρ (μέτρο);`
            },
            answer: 0.5, tol: 0.02,
            explain: {
              fr: R`\(p\) totale initiale \(=0\) : \(0=3\cdot10+60\,v\Rightarrow v=-\dfrac{30}{60}=-0{,}5\ \text{m/s}\) ; norme \(0{,}5\ \text{m/s}\), en sens inverse du ballon.`,
              el: R`Η αρχική ολική \(p\) \(=0\): \(0=3\cdot10+60\,v\Rightarrow v=-\dfrac{30}{60}=-0{,}5\) m/s· μέτρο \(0{,}5\) m/s, αντίθετα από τη μπάλα.`
            }
          }
        ]
      }
    ]
  });
})();
