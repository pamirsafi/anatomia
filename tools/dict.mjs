// Anatomia – kuratiertes Wörterbuch: englischer FMA-Name | Deutsch | Latein (TA) | Kurzbeschreibung (eigene Texte, CC BY-SA 4.0)
// Ein "!" am Zeilenende schließt die Struktur vom Quiz aus.
const RAW = `
# ---------- Skelett ----------
femur | Oberschenkelknochen | Femur | Längster und kräftigster Knochen des Körpers. Sein Kopf bildet mit der Hüftpfanne das Hüftgelenk, unten ist er am Kniegelenk beteiligt.
tibia | Schienbein | Tibia | Der kräftigere der beiden Unterschenkelknochen. Er trägt fast das gesamte Körpergewicht und ist an der Vorderkante direkt unter der Haut tastbar.
fibula | Wadenbein | Fibula | Schlanker äußerer Unterschenkelknochen. Er trägt kaum Gewicht, bildet aber den Außenknöchel und stabilisiert das obere Sprunggelenk.
patella | Kniescheibe | Patella | Größtes Sesambein des Körpers, eingebettet in die Sehne des Quadrizeps. Sie verbessert die Hebelwirkung beim Strecken des Knies.
humerus | Oberarmknochen | Humerus | Langer Röhrenknochen des Oberarms. Oben bildet sein Kopf das Schultergelenk, unten das Ellenbogengelenk.
radius | Speiche | Radius | Daumenseitiger Unterarmknochen. Er dreht sich bei Unterarmdrehungen um die Elle und bildet den Hauptteil des Handgelenks.
ulna | Elle | Ulna | Kleinfingerseitiger Unterarmknochen. Ihr oberes Ende, der Ellenbogenhöcker (Olecranon), ist als „Musikantenknochen“-Region tastbar.
scapula | Schulterblatt | Scapula | Flacher, dreieckiger Knochen auf der Rückseite des Brustkorbs. Er trägt die Gelenkpfanne der Schulter und ist Ansatz vieler Muskeln.
clavicle | Schlüsselbein | Clavicula | S-förmiger Knochen zwischen Brustbein und Schulterblatt. Er ist die einzige knöcherne Verbindung des Arms zum Rumpf und bricht häufig bei Stürzen.
manubrium | Handgriff des Brustbeins | Manubrium sterni | Oberer, breitester Teil des Brustbeins. Hier setzen Schlüsselbeine und die ersten Rippen an.
body of sternum | Brustbeinkörper | Corpus sterni | Mittlerer, längster Teil des Brustbeins, an dem die 2. bis 7. Rippe über ihre Knorpel ansetzen.
xiphoid process | Schwertfortsatz | Processus xiphoideus | Kleiner, unterer Fortsatz des Brustbeins, lange knorpelig. Ansatzpunkt für Zwerchfell und Bauchmuskeln.
sacrum | Kreuzbein | Os sacrum | Aus fünf verschmolzenen Wirbeln gebildeter Knochen. Er verbindet die Wirbelsäule über die Iliosakralgelenke mit dem Becken.
hip bone | Hüftbein | Os coxae | Aus Darmbein, Sitzbein und Schambein verschmolzener Beckenknochen. Er trägt die Hüftpfanne und überträgt das Gewicht des Rumpfes auf die Beine.
atlas | Atlas (1. Halswirbel) | Atlas | Erster Halswirbel ohne Wirbelkörper. Er trägt den Schädel und ermöglicht das Nicken des Kopfes.
axis | Axis (2. Halswirbel) | Axis | Zweiter Halswirbel mit dem Dens, um den sich der Atlas dreht – Grundlage für das Kopfschütteln.
mandible | Unterkiefer | Mandibula | Einziger beweglicher Schädelknochen. Er trägt die unteren Zähne und bildet mit dem Schläfenbein das Kiefergelenk.
maxilla | Oberkiefer | Maxilla | Paariger Knochen des Mittelgesichts. Er trägt die oberen Zähne, bildet einen Teil von Gaumen, Augenhöhle und Nasenhöhle und enthält die Kieferhöhle.
frontal bone | Stirnbein | Os frontale | Bildet Stirn und Dach der Augenhöhlen. Es enthält die Stirnhöhle.
parietal bone | Scheitelbein | Os parietale | Paariger, flacher Knochen, der Dach und Seiten des Schädels bildet.
occipital bone | Hinterhauptbein | Os occipitale | Bildet den hinteren Schädel und die Schädelbasis. Durch das große Hinterhauptsloch tritt das Rückenmark.
temporal bone | Schläfenbein | Os temporale | Seitlicher Schädelknochen, der das Gehör- und Gleichgewichtsorgan beherbergt und das Kiefergelenk bildet.
sphenoid bone | Keilbein | Os sphenoidale | Zentral in der Schädelbasis gelegener, schmetterlingsförmiger Knochen. In seinem Türkensattel liegt die Hirnanhangsdrüse.
ethmoid | Siebbein | Os ethmoidale | Zarter Knochen zwischen den Augenhöhlen. Seine Siebplatte lässt die Riechfasern zur Nasenhöhle durch.
zygomatic bone | Jochbein | Os zygomaticum | Wangenknochen. Er formt die Wangenkontur und den seitlichen Rand der Augenhöhle.
nasal bone | Nasenbein | Os nasale | Kleiner, paariger Knochen, der den knöchernen Nasenrücken bildet.
lacrimal bone | Tränenbein | Os lacrimale | Kleinster Gesichtsknochen in der inneren Augenhöhlenwand; hier liegt der Tränensack.
palatine bone | Gaumenbein | Os palatinum | Bildet den hinteren Teil des harten Gaumens und Teile von Nasenhöhle und Augenhöhle.
vomer | Pflugscharbein | Vomer | Dünner Knochen, der den hinteren unteren Teil der Nasenscheidewand bildet.
inferior nasal concha | Untere Nasenmuschel | Concha nasalis inferior | Eigenständiger, eingerollter Knochen an der seitlichen Nasenwand. Er vergrößert die Schleimhautfläche zum Anwärmen der Atemluft.
hyoid bone | Zungenbein | Os hyoideum | U-förmiger Knochen am Hals ohne direkte Gelenkverbindung zu anderen Knochen. Er hält Zunge und Kehlkopf.
calcaneus | Fersenbein | Calcaneus | Größter Fußwurzelknochen. Er bildet die Ferse und ist Ansatz der Achillessehne.
talus | Sprungbein | Talus | Fußwurzelknochen, der das Körpergewicht vom Unterschenkel auf den Fuß überträgt. Er bildet das obere Sprunggelenk.
navicular bone of foot | Kahnbein des Fußes | Os naviculare | Kahnförmiger Fußwurzelknochen auf der Innenseite des Fußes, Schlüsselstein des Längsgewölbes.
cuboid bone | Würfelbein | Os cuboideum | Würfelförmiger Fußwurzelknochen am äußeren Fußrand.
medial cuneiform bone | Inneres Keilbein | Os cuneiforme mediale | Größtes der drei Keilbeine der Fußwurzel; trägt den ersten Mittelfußknochen.
intermediate cuneiform bone | Mittleres Keilbein | Os cuneiforme intermedium | Kleinstes Keilbein der Fußwurzel; trägt den zweiten Mittelfußknochen.
lateral cuneiform bone | Äußeres Keilbein | Os cuneiforme laterale | Keilbein der Fußwurzel, das den dritten Mittelfußknochen trägt.
scaphoid | Kahnbein | Os scaphoideum | Handwurzelknochen auf der Daumenseite – der am häufigsten gebrochene Handwurzelknochen.
lunate | Mondbein | Os lunatum | Halbmondförmiger Handwurzelknochen in der Mitte der proximalen Reihe.
triquetral | Dreiecksbein | Os triquetrum | Pyramidenförmiger Handwurzelknochen auf der Kleinfingerseite.
pisiform | Erbsenbein | Os pisiforme | Erbsengroßes Sesambein der Handwurzel in der Sehne des ulnaren Handbeugers.
trapezium | Großes Vieleckbein | Os trapezium | Handwurzelknochen, der mit dem Daumen das bewegliche Daumensattelgelenk bildet.
trapezoid | Kleines Vieleckbein | Os trapezoideum | Kleiner keilförmiger Handwurzelknochen neben dem großen Vieleckbein.
capitate | Kopfbein | Os capitatum | Größter Handwurzelknochen im Zentrum der Handwurzel.
hamate | Hakenbein | Os hamatum | Handwurzelknochen mit einem tastbaren Haken auf der Handflächenseite.
sesamoid bone of foot | Sesambein des Fußes | Os sesamoideum pedis | Kleines Knöchelchen in einer Sehne am Großzehengrundgelenk, das die Sehne schützt. !

# ---------- Knorpel, Bänder, Sehnen ----------
thyroid cartilage | Schildknorpel | Cartilago thyroidea | Größter Kehlkopfknorpel. Sein vorderer Vorsprung ist beim Mann als „Adamsapfel“ sichtbar.
cricoid cartilage | Ringknorpel | Cartilago cricoidea | Siegelringförmiger Knorpel, Fundament des Kehlkopfs und Übergang zur Luftröhre.
arytenoid cartilage | Stellknorpel | Cartilago arytenoidea | Paariger Kehlkopfknorpel, an dem die Stimmbänder befestigt sind. Seine Bewegung öffnet und schließt die Stimmritze.
corniculate cartilage | Spitzenknorpel | Cartilago corniculata | Winziger Knorpel auf der Spitze des Stellknorpels. !
cuneiform cartilage | Keilknorpel | Cartilago cuneiformis | Kleiner, elastischer Knorpel in der Schleimhautfalte des Kehlkopfeingangs. !
major alar cartilage | Großer Flügelknorpel | Cartilago alaris major | Formt die Nasenspitze und die Nasenflügel.
lateral nasal cartilage | Seitlicher Nasenknorpel | Cartilago nasi lateralis | Knorpelplatte im mittleren Nasenrücken unterhalb des Nasenbeins.
septal nasal cartilage | Nasenscheidewandknorpel | Cartilago septi nasi | Vorderer, knorpeliger Teil der Nasenscheidewand.
vocal ligament | Stimmband | Ligamentum vocale | Elastisches Band im Stimmlippenrand. Seine Schwingungen erzeugen die Stimme.
conus elasticus | Conus elasticus | Conus elasticus | Elastische Membran unterhalb der Stimmlippen, deren oberer Rand das Stimmband bildet. !
cricothyroid ligament | Ligamentum cricothyroideum | Ligamentum cricothyroideum medianum | Band zwischen Ring- und Schildknorpel – Zugangsort für einen Notfall-Luftröhrenschnitt (Koniotomie). !
thyrohyoid membrane | Membrana thyrohyoidea | Membrana thyrohyoidea | Bindegewebsplatte zwischen Zungenbein und Schildknorpel. !
median thyrohyoid ligament | Mittleres Schildknorpel-Zungenbein-Band | Ligamentum thyrohyoideum medianum | Verstärkter Mittelteil der Membrana thyrohyoidea. !
lateral thyrohyoid ligament | Seitliches Schildknorpel-Zungenbein-Band | Ligamentum thyrohyoideum laterale | Verstärkter Hinterrand der Membrana thyrohyoidea. !
thyro-epiglottic ligament | Ligamentum thyroepiglotticum | Ligamentum thyroepiglotticum | Befestigt den Kehldeckelstiel am Schildknorpel. !
extrinsic ligament of larynx | Äußeres Kehlkopfband | Ligamentum laryngis extrinsecum | Band, das den Kehlkopf mit benachbarten Strukturen verbindet. !
stylohyoid ligament | Ligamentum stylohyoideum | Ligamentum stylohyoideum | Band vom Griffelfortsatz des Schläfenbeins zum Zungenbein. !
calcaneal tendon | Achillessehne | Tendo calcaneus | Stärkste Sehne des Körpers. Sie verbindet die Wadenmuskulatur mit dem Fersenbein und ermöglicht Zehenstand und Abstoßen beim Gehen.
iliotibial tract | Tractus iliotibialis | Tractus iliotibialis | Kräftiger Sehnenstreifen an der Außenseite des Oberschenkels vom Becken bis zum Schienbein. Er stabilisiert Hüfte und Knie beim Stehen.
flexor retinaculum of wrist | Beugehaltband der Hand | Retinaculum musculorum flexorum | Querband über der Handwurzel, das den Karpaltunnel überdacht. Seine Verengung führt zum Karpaltunnelsyndrom.
interosseous membrane of forearm | Zwischenknochenmembran des Unterarms | Membrana interossea antebrachii | Straffe Bindegewebsplatte zwischen Elle und Speiche; Ursprungsfläche für Unterarmmuskeln.
interosseous membrane of leg | Zwischenknochenmembran des Unterschenkels | Membrana interossea cruris | Bindegewebsplatte zwischen Schien- und Wadenbein.
long plantar ligament | Langes Fußsohlenband | Ligamentum plantare longum | Kräftiges Band an der Fußsohle, das das Längsgewölbe des Fußes verspannt.
tarsal plate of upper eyelid | Lidplatte des Oberlids | Tarsus superior | Feste Bindegewebsplatte, die dem Oberlid Form und Stabilität gibt. !
tarsal plate of lower eyelid | Lidplatte des Unterlids | Tarsus inferior | Feste Bindegewebsplatte im Unterlid. !
common tendinous ring | Gemeinsamer Sehnenring | Anulus tendineus communis | Sehnenring an der Spitze der Augenhöhle, Ursprung der geraden Augenmuskeln. !
trochlea of superior oblique | Trochlea des oberen schrägen Augenmuskels | Trochlea musculi obliqui superioris | Knorpelige Rolle, um die die Sehne des oberen schrägen Augenmuskels umgelenkt wird. !
check ligament of lateral rectus | Haltband des äußeren geraden Augenmuskels | Lacertus musculi recti lateralis | Begrenzt die Bewegung des äußeren Augenmuskels. !
check ligament of medial rectus | Haltband des inneren geraden Augenmuskels | Lacertus musculi recti medialis | Begrenzt die Bewegung des inneren Augenmuskels. !
tendon of levator palpebrae superioris | Sehne des Lidhebers | Tendo musculi levatoris palpebrae superioris | Breite Sehne, mit der der Lidhebermuskel am Oberlid ansetzt. !
intermediate tendon | Zwischensehne | Tendo intermedius | Sehne zwischen zwei Muskelbäuchen, etwa beim zweibäuchigen Kiefermuskel. !
pharyngeal raphe | Rachennaht | Raphe pharyngis | Sehnige Mittellinie an der Rachenhinterwand, an der die Schlundschnürer ansetzen. !
pterygomandibular raphe | Raphe pterygomandibularis | Raphe pterygomandibularis | Sehnenstreifen zwischen Wangenmuskel und oberem Schlundschnürer. !
tendinous arch of levator ani | Sehnenbogen des Levator ani | Arcus tendineus musculi levatoris ani | Verdickte Faszie an der Beckenwand, von der der Beckenbodenmuskel entspringt. !
taenia libera | Freie Tänie | Taenia libera | Einer von drei Längsmuskelstreifen des Dickdarms, gut sichtbar an der Vorderseite. !
taenia mesocolica | Taenia mesocolica | Taenia mesocolica | Längsmuskelstreifen des Dickdarms am Ansatz des Mesokolons. !
taenia omentalis | Taenia omentalis | Taenia omentalis | Längsmuskelstreifen des Dickdarms am Ansatz des großen Netzes. !
transverse mesocolon | Mesocolon transversum | Mesocolon transversum | Bauchfellduplikatur, die den Querdickdarm an der hinteren Bauchwand aufhängt und Gefäße führt. !
mesentery of small intestine | Dünndarmgekröse | Mesenterium | Fächerförmige Bauchfellfalte, die den Dünndarm aufhängt und Gefäße, Nerven und Lymphbahnen führt. !
mesoappendix | Mesoappendix | Mesoappendix | Kleines Gekröse des Wurmfortsatzes mit der Appendixarterie. !

# ---------- Muskeln ----------
diaphragm | Zwerchfell | Diaphragma | Kuppelförmiger Hauptatemmuskel zwischen Brust- und Bauchraum. Beim Einatmen flacht er sich ab und vergrößert so den Brustraum.
deltoid | Deltamuskel | Musculus deltoideus | Dreieckiger Schultermuskel, der den Arm seitlich anhebt. Er formt die runde Kontur der Schulter.
clavicular part of deltoid | Deltamuskel, Schlüsselbeinteil | Pars clavicularis musculi deltoidei | Vorderer Anteil des Deltamuskels: hebt den Arm nach vorne und dreht ihn nach innen.
acromial part of deltoid | Deltamuskel, Schulterhöhenteil | Pars acromialis musculi deltoidei | Mittlerer Anteil des Deltamuskels: Hauptmuskel für das seitliche Anheben des Arms.
spinal part of deltoid | Deltamuskel, Schulterblattgräteteil | Pars spinalis musculi deltoidei | Hinterer Anteil des Deltamuskels: führt den Arm nach hinten.
abdominal part of pectoralis major | Großer Brustmuskel, Bauchteil | Pars abdominalis musculi pectoralis majoris | Unterer Anteil des großen Brustmuskels, der von der Rektusscheide entspringt.
sternocostal part of pectoralis major | Großer Brustmuskel, Brustbein-Rippen-Teil | Pars sternocostalis musculi pectoralis majoris | Größter Anteil des großen Brustmuskels: zieht den Arm zum Körper und nach innen.
clavicular part of pectoralis major | Großer Brustmuskel, Schlüsselbeinteil | Pars clavicularis musculi pectoralis majoris | Oberer Anteil des großen Brustmuskels: hebt den Arm nach vorne.
pectoralis minor | Kleiner Brustmuskel | Musculus pectoralis minor | Liegt unter dem großen Brustmuskel und zieht das Schulterblatt nach vorne unten; Atemhilfsmuskel.
serratus anterior | Vorderer Sägezahnmuskel | Musculus serratus anterior | Entspringt mit Zacken an den Rippen und hält das Schulterblatt am Brustkorb. Ermöglicht das Heben des Arms über die Horizontale.
subclavius | Unterschlüsselbeinmuskel | Musculus subclavius | Kleiner Muskel unter dem Schlüsselbein, der das Schlüsselbein im Brustbeingelenk sichert.
transversus thoracis | Querer Brustkorbmuskel | Musculus transversus thoracis | Dünner Muskel an der Innenseite der vorderen Brustwand, der die Rippen senkt (Ausatmung).
external oblique | Äußerer schräger Bauchmuskel | Musculus obliquus externus abdominis | Oberflächlichster seitlicher Bauchmuskel. Er dreht und beugt den Rumpf und erhöht den Bauchdruck.
psoas major | Großer Lendenmuskel | Musculus psoas major | Langer Muskel von der Lendenwirbelsäule zum Oberschenkel – der stärkste Hüftbeuger.
iliacus | Darmbeinmuskel | Musculus iliacus | Füllt die Darmbeingrube aus und beugt mit dem großen Lendenmuskel die Hüfte.
piriformis | Birnenförmiger Muskel | Musculus piriformis | Tiefer Hüftmuskel vom Kreuzbein zum großen Rollhügel; dreht den Oberschenkel nach außen. Der Ischiasnerv verläuft direkt darunter.
obturator internus | Innerer Hüftlochmuskel | Musculus obturatorius internus | Entspringt innen am Becken und dreht den Oberschenkel nach außen.
obturator externus | Äußerer Hüftlochmuskel | Musculus obturatorius externus | Tiefer Hüftmuskel außen am Hüftloch; Außenrotator des Oberschenkels.
gemellus superior | Oberer Zwillingsmuskel | Musculus gemellus superior | Kleiner Außenrotator der Hüfte oberhalb der Sehne des inneren Hüftlochmuskels.
gemellus inferior | Unterer Zwillingsmuskel | Musculus gemellus inferior | Kleiner Außenrotator der Hüfte unterhalb der Sehne des inneren Hüftlochmuskels.
quadratus femoris | Quadratischer Schenkelmuskel | Musculus quadratus femoris | Flacher, viereckiger Außenrotator zwischen Sitzbein und Oberschenkel.
gluteus maximus | Großer Gesäßmuskel | Musculus gluteus maximus | Größter Muskel des Körpers. Er streckt die Hüfte – wichtig beim Treppensteigen, Aufstehen und Laufen.
gluteus medius | Mittlerer Gesäßmuskel | Musculus gluteus medius | Spreizt das Bein ab und hält beim Gehen das Becken waagerecht.
gluteus minimus | Kleiner Gesäßmuskel | Musculus gluteus minimus | Tiefster Gesäßmuskel; unterstützt den mittleren Gesäßmuskel beim Abspreizen.
tensor fasciae latae | Schenkelbindenspanner | Musculus tensor fasciae latae | Spannt den Tractus iliotibialis und beugt und spreizt die Hüfte.
sartorius | Schneidermuskel | Musculus sartorius | Längster Muskel des Körpers. Er zieht schräg über den Oberschenkel und ermöglicht den „Schneidersitz“.
rectus femoris | Gerader Schenkelmuskel | Musculus rectus femoris | Teil des Quadrizeps, der über zwei Gelenke zieht: beugt die Hüfte und streckt das Knie.
vastus lateralis | Äußerer Schenkelmuskel | Musculus vastus lateralis | Größter Teil des Quadrizeps an der Außenseite des Oberschenkels; streckt das Knie.
vastus medialis | Innerer Schenkelmuskel | Musculus vastus medialis | Tropfenförmiger Quadrizeps-Anteil oberhalb des inneren Knies; stabilisiert die Kniescheibe.
vastus intermedius | Mittlerer Schenkelmuskel | Musculus vastus intermedius | Tief gelegener Quadrizeps-Anteil direkt auf dem Oberschenkelknochen.
gracilis | Schlanker Muskel | Musculus gracilis | Oberflächlichster Adduktor an der Innenseite des Oberschenkels; zieht das Bein heran und beugt das Knie.
pectineus | Kammmuskel | Musculus pectineus | Flacher Muskel in der Leiste; zieht das Bein heran und beugt die Hüfte.
adductor longus | Langer Schenkelanzieher | Musculus adductor longus | Zieht den Oberschenkel zur Körpermitte. Häufig bei Leistenzerrungen betroffen.
adductor brevis | Kurzer Schenkelanzieher | Musculus adductor brevis | Liegt unter dem langen Adduktor und zieht den Oberschenkel heran.
adductor magnus | Großer Schenkelanzieher | Musculus adductor magnus | Kräftigster Adduktor; zieht das Bein heran und unterstützt die Hüftstreckung.
adductor minimus | Kleinster Schenkelanzieher | Musculus adductor minimus | Oberster Anteil des großen Adduktors.
semitendinosus | Halbsehnenmuskel | Musculus semitendinosus | Ischiocruraler Muskel („Hamstring“) an der Rückseite des Oberschenkels: beugt das Knie und streckt die Hüfte.
semimembranosus | Plattsehnenmuskel | Musculus semimembranosus | Innerer Hamstring-Muskel mit breiter Ursprungssehne; beugt das Knie und streckt die Hüfte.
long head of biceps femoris | Zweiköpfiger Schenkelmuskel, langer Kopf | Caput longum musculi bicipitis femoris | Äußerer Hamstring-Muskel: beugt das Knie und streckt die Hüfte.
short head of biceps femoris | Zweiköpfiger Schenkelmuskel, kurzer Kopf | Caput breve musculi bicipitis femoris | Kurzer Kopf des Bizeps femoris; beugt nur das Knie.
lateral head of gastrocnemius | Zwillingswadenmuskel, äußerer Kopf | Caput laterale musculi gastrocnemii | Äußerer Kopf des oberflächlichen Wadenmuskels; hebt die Ferse.
medial head of gastrocnemius | Zwillingswadenmuskel, innerer Kopf | Caput mediale musculi gastrocnemii | Innerer Kopf des oberflächlichen Wadenmuskels, formt die Wadenkontur.
soleus | Schollenmuskel | Musculus soleus | Flacher, kräftiger Wadenmuskel unter dem Gastrocnemius. Wichtig für Stehen und als „Muskelpumpe“ für den venösen Rückstrom.
plantaris | Fußsohlenspanner | Musculus plantaris | Kleiner Wadenmuskel mit sehr langer, dünner Sehne. !
popliteus | Kniekehlenmuskel | Musculus popliteus | Kleiner Muskel in der Kniekehle, der das gestreckte Knie „entriegelt“.
tibialis anterior | Vorderer Schienbeinmuskel | Musculus tibialis anterior | Hebt den Fuß an (Dorsalextension). Bei Lähmung entsteht der „Steppergang“.
tibialis posterior | Hinterer Schienbeinmuskel | Musculus tibialis posterior | Tiefer Wadenmuskel, der das Fußgewölbe stützt und den Fuß nach innen dreht.
extensor digitorum longus | Langer Zehenstrecker | Musculus extensor digitorum longus | Streckt die 2.–5. Zehe und hebt den Fuß.
extensor hallucis longus | Langer Großzehenstrecker | Musculus extensor hallucis longus | Streckt die Großzehe; seine Sehne ist auf dem Fußrücken sichtbar.
extensor hallucis brevis | Kurzer Großzehenstrecker | Musculus extensor hallucis brevis | Kleiner Muskel auf dem Fußrücken zur Streckung der Großzehe.
fibularis longus | Langer Wadenbeinmuskel | Musculus fibularis longus | Senkt den äußeren Fußrand und stützt das Quergewölbe; seine Sehne zieht unter der Fußsohle hindurch.
fibularis brevis | Kurzer Wadenbeinmuskel | Musculus fibularis brevis | Hebt den äußeren Fußrand (Pronation) und schützt vor dem Umknicken.
fibularis tertius | Dritter Wadenbeinmuskel | Musculus fibularis tertius | Kleiner Muskel, der den Fuß hebt und den äußeren Rand anhebt. !
flexor digitorum longus | Langer Zehenbeuger | Musculus flexor digitorum longus | Beugt die 2.–5. Zehe und hilft beim Abrollen des Fußes.
flexor hallucis longus | Langer Großzehenbeuger | Musculus flexor hallucis longus | Beugt die Großzehe – wichtig für den Abstoß beim Gehen.
flexor digitorum brevis | Kurzer Zehenbeuger | Musculus flexor digitorum brevis | Muskel der Fußsohle, der die Zehen beugt und das Längsgewölbe spannt.
flexor accessorius | Quadratischer Sohlenmuskel | Musculus quadratus plantae | Fußsohlenmuskel, der den Zug des langen Zehenbeugers ausrichtet.
abductor hallucis | Großzehenabspreizer | Musculus abductor hallucis | Muskel am inneren Fußrand; spreizt die Großzehe ab und stützt das Gewölbe.
abductor digiti minimi of foot | Kleinzehenabspreizer | Musculus abductor digiti minimi pedis | Muskel am äußeren Fußrand, der die kleine Zehe abspreizt.
flexor digiti minimi brevis of foot | Kurzer Kleinzehenbeuger | Musculus flexor digiti minimi brevis pedis | Beugt das Grundgelenk der kleinen Zehe. !
opponens digiti minimi of foot | Kleinzehengegensteller | Musculus opponens digiti minimi pedis | Kleiner Muskel am fünften Mittelfußknochen. !
oblique head of adductor hallucis | Großzehenanzieher, schräger Kopf | Caput obliquum musculi adductoris hallucis | Zieht die Großzehe zur zweiten Zehe heran. !
transverse head of adductor hallucis | Großzehenanzieher, querer Kopf | Caput transversum musculi adductoris hallucis | Querer Kopf, der das vordere Quergewölbe verspannt. !
lateral head of flexor hallucis brevis | Kurzer Großzehenbeuger, äußerer Kopf | Caput laterale musculi flexoris hallucis brevis | Beugt das Großzehengrundgelenk. !
medial head of flexor hallucis brevis | Kurzer Großzehenbeuger, innerer Kopf | Caput mediale musculi flexoris hallucis brevis | Beugt das Großzehengrundgelenk. !
first lumbrical of foot | 1. Spulmuskel des Fußes | Musculus lumbricalis I pedis | Kleiner Fußsohlenmuskel an der Sehne des langen Zehenbeugers. !
second lumbrical of foot | 2. Spulmuskel des Fußes | Musculus lumbricalis II pedis | Kleiner Fußsohlenmuskel an der Sehne des langen Zehenbeugers. !
third lumbrical of foot | 3. Spulmuskel des Fußes | Musculus lumbricalis III pedis | Kleiner Fußsohlenmuskel an der Sehne des langen Zehenbeugers. !
fourth lumbrical of foot | 4. Spulmuskel des Fußes | Musculus lumbricalis IV pedis | Kleiner Fußsohlenmuskel an der Sehne des langen Zehenbeugers. !
first plantar interosseous of foot | 1. Fußsohlen-Zwischenknochenmuskel | Musculus interosseus plantaris I | Zieht die Zehe zur zweiten Zehe heran. !
second plantar interosseous of foot | 2. Fußsohlen-Zwischenknochenmuskel | Musculus interosseus plantaris II | Zieht die Zehe zur zweiten Zehe heran. !
third plantar interosseous of foot | 3. Fußsohlen-Zwischenknochenmuskel | Musculus interosseus plantaris III | Zieht die Zehe zur zweiten Zehe heran. !
long head of biceps brachii | Bizeps, langer Kopf | Caput longum musculi bicipitis brachii | Äußerer Kopf des Bizeps; seine Sehne zieht durch das Schultergelenk. Beugt den Ellenbogen und dreht den Unterarm nach außen.
short head of biceps brachii | Bizeps, kurzer Kopf | Caput breve musculi bicipitis brachii | Innerer Bizepskopf vom Rabenschnabelfortsatz; beugt den Ellenbogen.
long head of triceps brachii | Trizeps, langer Kopf | Caput longum musculi tricipitis brachii | Einziger zweigelenkiger Trizepskopf: streckt den Ellenbogen und zieht den Arm nach hinten.
lateral head of triceps brachii | Trizeps, seitlicher Kopf | Caput laterale musculi tricipitis brachii | Äußerer Trizepskopf; streckt den Ellenbogen.
medial head of triceps brachii | Trizeps, innerer Kopf | Caput mediale musculi tricipitis brachii | Tief liegender Trizepskopf; ist bei jeder Ellenbogenstreckung aktiv.
brachialis | Armbeuger | Musculus brachialis | Liegt unter dem Bizeps und ist der stärkste reine Ellenbogenbeuger.
coracobrachialis | Rabenschnabel-Oberarm-Muskel | Musculus coracobrachialis | Kleiner Muskel an der Innenseite des Oberarms; hebt den Arm nach vorne.
brachioradialis | Oberarm-Speichen-Muskel | Musculus brachioradialis | Kräftiger Unterarmmuskel, der den Ellenbogen in Mittelstellung („Bierkrug-Haltung“) beugt.
anconeus | Knorrenmuskel | Musculus anconeus | Kleiner Muskel am Ellenbogen, der den Trizeps bei der Streckung unterstützt.
supinator | Auswärtsdreher | Musculus supinator | Dreht den Unterarm nach außen, sodass die Handfläche nach oben zeigt.
humeral head of pronator teres | Runder Einwärtsdreher, Oberarmkopf | Caput humerale musculi pronatoris teretis | Dreht den Unterarm nach innen (Handfläche nach unten).
ulnar head of pronator teres | Runder Einwärtsdreher, Ellenkopf | Caput ulnare musculi pronatoris teretis | Kleiner Kopf des runden Einwärtsdrehers. !
pronator quadratus | Viereckiger Einwärtsdreher | Musculus pronator quadratus | Flacher Muskel über dem Handgelenk; Hauptmuskel für das Einwärtsdrehen.
flexor carpi radialis | Speichenseitiger Handbeuger | Musculus flexor carpi radialis | Beugt das Handgelenk und kippt die Hand zur Daumenseite.
humeral head of flexor carpi ulnaris | Ellenseitiger Handbeuger, Oberarmkopf | Caput humerale musculi flexoris carpi ulnaris | Beugt das Handgelenk und kippt die Hand zur Kleinfingerseite.
ulnar head of flexor carpi ulnaris | Ellenseitiger Handbeuger, Ellenkopf | Caput ulnare musculi flexoris carpi ulnaris | Zweiter Kopf des ellenseitigen Handbeugers. !
palmaris longus | Langer Hohlhandmuskel | Musculus palmaris longus | Spannt die Palmaraponeurose. Fehlt bei etwa jedem siebten Menschen.
flexor digitorum superficialis | Oberflächlicher Fingerbeuger | Musculus flexor digitorum superficialis | Beugt die Mittelgelenke der Finger 2–5.
flexor digitorum profundus | Tiefer Fingerbeuger | Musculus flexor digitorum profundus | Beugt als einziger Muskel die Fingerendgelenke.
flexor pollicis longus | Langer Daumenbeuger | Musculus flexor pollicis longus | Beugt das Daumenendglied.
extensor carpi radialis longus | Langer speichenseitiger Handstrecker | Musculus extensor carpi radialis longus | Streckt das Handgelenk und kippt die Hand zur Daumenseite.
extensor carpi radialis brevis | Kurzer speichenseitiger Handstrecker | Musculus extensor carpi radialis brevis | Streckt das Handgelenk; sein Ursprung ist beim „Tennisarm“ gereizt.
extensor carpi ulnaris | Ellenseitiger Handstrecker | Musculus extensor carpi ulnaris | Streckt das Handgelenk und kippt die Hand zur Kleinfingerseite.
extensor digitorum | Fingerstrecker | Musculus extensor digitorum | Streckt die Finger 2–5 in allen Gelenken.
extensor digiti minimi | Kleinfingerstrecker | Musculus extensor digiti minimi | Streckt den kleinen Finger.
extensor indicis | Zeigefingerstrecker | Musculus extensor indicis | Ermöglicht das isolierte Strecken des Zeigefingers („Zeigen“).
extensor pollicis longus | Langer Daumenstrecker | Musculus extensor pollicis longus | Streckt das Daumenendglied; begrenzt die „Tabatière“.
extensor pollicis brevis | Kurzer Daumenstrecker | Musculus extensor pollicis brevis | Streckt das Daumengrundgelenk.
abductor pollicis longus | Langer Daumenabspreizer | Musculus abductor pollicis longus | Spreizt den Daumen ab.
abductor pollicis brevis | Kurzer Daumenabspreizer | Musculus abductor pollicis brevis | Muskel des Daumenballens, der den Daumen von der Handfläche wegführt.
flexor pollicis brevis | Kurzer Daumenbeuger | Musculus flexor pollicis brevis | Daumenballenmuskel, der das Daumengrundgelenk beugt.
superficial head of flexor pollicis brevis | Kurzer Daumenbeuger, oberflächlicher Kopf | Caput superficiale musculi flexoris pollicis brevis | Oberflächlicher Kopf des kurzen Daumenbeugers. !
opponens pollicis | Daumengegensteller | Musculus opponens pollicis | Stellt den Daumen den Fingern gegenüber – Grundlage des Greifens.
oblique head of adductor pollicis | Daumenanzieher, schräger Kopf | Caput obliquum musculi adductoris pollicis | Zieht den Daumen an die Hand heran (Schlüsselgriff). !
transverse head of adductor pollicis | Daumenanzieher, querer Kopf | Caput transversum musculi adductoris pollicis | Querer Kopf des Daumenanziehers. !
abductor digiti minimi of hand | Kleinfingerabspreizer | Musculus abductor digiti minimi manus | Muskel des Kleinfingerballens, der den kleinen Finger abspreizt.
flexor digiti minimi brevis of hand | Kurzer Kleinfingerbeuger | Musculus flexor digiti minimi brevis manus | Beugt das Grundgelenk des kleinen Fingers. !
opponens digiti minimi of hand | Kleinfingergegensteller | Musculus opponens digiti minimi manus | Führt den kleinen Finger dem Daumen entgegen. !
set of lumbricals of hand | Spulmuskeln der Hand | Musculi lumbricales manus | Vier kleine Muskeln, die die Fingergrundgelenke beugen und die Mittel- und Endgelenke strecken.
set of dorsal interossei of hand | Dorsale Zwischenknochenmuskeln der Hand | Musculi interossei dorsales manus | Spreizen die Finger auseinander.
set of palmar interossei of hand | Palmare Zwischenknochenmuskeln der Hand | Musculi interossei palmares | Ziehen die gespreizten Finger wieder zusammen.
supraspinatus | Obergrätenmuskel | Musculus supraspinatus | Muskel der Rotatorenmanschette, der das Abspreizen des Arms einleitet. Seine Sehne ist häufig verletzt.
infraspinatus muscle | Untergrätenmuskel | Musculus infraspinatus | Muskel der Rotatorenmanschette; dreht den Arm nach außen.
teres minor | Kleiner Rundmuskel | Musculus teres minor | Muskel der Rotatorenmanschette; Außenrotator der Schulter.
teres major | Großer Rundmuskel | Musculus teres major | Zieht den Arm nach hinten und innen – „kleiner Helfer“ des breiten Rückenmuskels.
subscapularis | Unterschulterblattmuskel | Musculus subscapularis | Kräftigster Muskel der Rotatorenmanschette auf der Vorderseite des Schulterblatts; Innenrotator.
levator scapulae | Schulterblattheber | Musculus levator scapulae | Zieht vom Hals zum oberen Schulterblattwinkel und hebt das Schulterblatt („Achselzucken“).
rhomboid major | Großer Rautenmuskel | Musculus rhomboideus major | Zieht das Schulterblatt zur Wirbelsäule und fixiert es am Brustkorb.
rhomboid minor | Kleiner Rautenmuskel | Musculus rhomboideus minor | Oberhalb des großen Rautenmuskels; zieht das Schulterblatt zur Wirbelsäule.
descending part of trapezius | Trapezmuskel, absteigender Teil | Pars descendens musculi trapezii | Oberer Trapezanteil: hebt die Schulter und neigt den Kopf.
transverse part of trapezius | Trapezmuskel, querer Teil | Pars transversa musculi trapezii | Mittlerer Trapezanteil: zieht die Schulterblätter zusammen.
ascending part of trapezius | Trapezmuskel, aufsteigender Teil | Pars ascendens musculi trapezii | Unterer Trapezanteil: zieht das Schulterblatt nach unten innen.
serratus posterior superior | Oberer hinterer Sägemuskel | Musculus serratus posterior superior | Dünner Muskel, der die oberen Rippen hebt (Einatmung).
serratus posterior inferior | Unterer hinterer Sägemuskel | Musculus serratus posterior inferior | Dünner Muskel, der die unteren Rippen nach hinten unten zieht.
sternocleidomastoid | Kopfwender | Musculus sternocleidomastoideus | Kräftiger, schräg verlaufender Halsmuskel. Einseitig dreht er den Kopf zur Gegenseite, beidseitig hebt er das Kinn.
platysma | Halshautmuskel | Platysma | Dünner, hautnaher Muskel am Hals, der die Halshaut spannt und die Mundwinkel nach unten zieht.
scalenus anterior | Vorderer Treppenmuskel | Musculus scalenus anterior | Halsmuskel, der die erste Rippe hebt; zwischen ihm und dem mittleren Scalenus ziehen Armnerven und -arterie.
scalenus medius | Mittlerer Treppenmuskel | Musculus scalenus medius | Größter Treppenmuskel; hebt die erste Rippe und neigt den Hals.
scalenus posterior | Hinterer Treppenmuskel | Musculus scalenus posterior | Hebt die zweite Rippe; Atemhilfsmuskel.
omohyoid | Schulterblatt-Zungenbein-Muskel | Musculus omohyoideus | Zweibäuchiger Muskel vom Schulterblatt zum Zungenbein; zieht das Zungenbein nach unten.
sternohyoid | Brustbein-Zungenbein-Muskel | Musculus sternohyoideus | Unterer Zungenbeinmuskel, der Zungenbein und Kehlkopf senkt.
sternothyroid | Brustbein-Schildknorpel-Muskel | Musculus sternothyroideus | Senkt den Kehlkopf nach dem Schlucken.
thyrohyoid | Schildknorpel-Zungenbein-Muskel | Musculus thyrohyoideus | Nähert Kehlkopf und Zungenbein einander an.
digastric | Zweibäuchiger Kiefermuskel | Musculus digastricus | Muskel mit zwei Bäuchen und Zwischensehne; öffnet den Mund und hebt das Zungenbein.
stylohyoid | Griffel-Zungenbein-Muskel | Musculus stylohyoideus | Zieht das Zungenbein beim Schlucken nach hinten oben.
mylohyoid | Kieferzungenbeinmuskel | Musculus mylohyoideus | Bildet den muskulären Mundboden und hebt ihn beim Schlucken an.
geniohyoid | Kinn-Zungenbein-Muskel | Musculus geniohyoideus | Zieht das Zungenbein nach vorne und hilft beim Mundöffnen.
genioglossus | Kinn-Zungen-Muskel | Musculus genioglossus | Hauptmuskel der Zunge; streckt sie heraus. Verhindert im Schlaf das Zurückfallen der Zunge.
hyoglossus | Zungenbein-Zungen-Muskel | Musculus hyoglossus | Zieht die Zunge nach hinten unten.
longus capitis | Langer Kopfmuskel | Musculus longus capitis | Tiefer vorderer Halsmuskel; beugt den Kopf nach vorne.
superior oblique part of longus colli | Langer Halsmuskel, oberer schräger Teil | Pars obliqua superior musculi longi colli | Tiefer Halsmuskel vor der Halswirbelsäule; beugt den Hals. !
inferior oblique part of longus colli | Langer Halsmuskel, unterer schräger Teil | Pars obliqua inferior musculi longi colli | Tiefer Halsmuskel vor der Halswirbelsäule. !
vertical intermediate part of longus colli | Langer Halsmuskel, senkrechter Teil | Pars recta musculi longi colli | Senkrechter Anteil des langen Halsmuskels. !
rectus capitis anterior | Vorderer gerader Kopfmuskel | Musculus rectus capitis anterior | Kleiner Muskel zwischen Atlas und Schädelbasis; beugt den Kopf. !
rectus capitis lateralis | Seitlicher gerader Kopfmuskel | Musculus rectus capitis lateralis | Neigt den Kopf zur Seite. !
rectus capitis posterior major | Großer hinterer gerader Kopfmuskel | Musculus rectus capitis posterior major | Kurzer Nackenmuskel, der den Kopf streckt und dreht.
rectus capitis posterior minor | Kleiner hinterer gerader Kopfmuskel | Musculus rectus capitis posterior minor | Kurzer Nackenmuskel vom Atlas zum Hinterhaupt.
obliquus capitis superior | Oberer schräger Kopfmuskel | Musculus obliquus capitis superior | Kurzer Nackenmuskel; streckt und neigt den Kopf.
obliquus capitis inferior | Unterer schräger Kopfmuskel | Musculus obliquus capitis inferior | Kurzer Nackenmuskel; dreht den Atlas und damit den Kopf.
splenius capitis | Riemenmuskel des Kopfes | Musculus splenius capitis | Streckt den Kopf und dreht ihn zur gleichen Seite.
splenius cervicis | Riemenmuskel des Halses | Musculus splenius cervicis | Streckt und dreht die Halswirbelsäule.
semispinalis capitis | Halbdornmuskel des Kopfes | Musculus semispinalis capitis | Kräftiger Nackenmuskel, der den Kopf streckt.
semispinalis cervicis | Halbdornmuskel des Halses | Musculus semispinalis cervicis | Tiefer Rückenmuskel, der die Halswirbelsäule streckt.
semispinalis thoracis | Halbdornmuskel der Brust | Musculus semispinalis thoracis | Tiefer Rückenmuskel der Brustwirbelsäule.
longissimus capitis | Längster Kopfmuskel | Musculus longissimus capitis | Teil des Rückenstreckers, der den Kopf streckt und dreht.
longissimus cervicis | Längster Halsmuskel | Musculus longissimus cervicis | Teil des Rückenstreckers im Halsbereich.
longissimus thoracis | Längster Brustmuskel | Musculus longissimus thoracis | Größter Teil des Rückenstreckers; richtet die Wirbelsäule auf.
iliocostalis lumborum | Darmbein-Rippen-Muskel der Lende | Musculus iliocostalis lumborum | Seitlicher Teil des Rückenstreckers im Lendenbereich.
iliocostalis thoracis | Darmbein-Rippen-Muskel der Brust | Musculus iliocostalis thoracis | Seitlicher Teil des Rückenstreckers an den Rippen.
iliocostalis cervicis | Darmbein-Rippen-Muskel des Halses | Musculus iliocostalis cervicis | Oberster Teil des Darmbein-Rippen-Muskels.
spinalis thoracis | Dornmuskel der Brust | Musculus spinalis thoracis | Innerster Teil des Rückenstreckers zwischen den Dornfortsätzen.
spinalis | Dornmuskel | Musculus spinalis | Teil des Rückenstreckers zwischen den Dornfortsätzen.
interspinalis thoracis | Zwischendornmuskel der Brust | Musculus interspinalis thoracis | Kleiner Muskel zwischen benachbarten Dornfortsätzen. !
set of interspinales cervicis | Zwischendornmuskeln des Halses | Musculi interspinales cervicis | Kleine Muskeln zwischen den Dornfortsätzen der Halswirbel. !
set of interspinales lumborum | Zwischendornmuskeln der Lende | Musculi interspinales lumborum | Kleine Muskeln zwischen den Dornfortsätzen der Lendenwirbel. !
cervical rotator | Drehmuskeln des Halses | Musculi rotatores cervicis | Kurze, tiefe Rückenmuskeln, die die Wirbel gegeneinander drehen. !
thoracic rotator | Drehmuskeln der Brust | Musculi rotatores thoracis | Kurze, tiefe Rückenmuskeln der Brustwirbelsäule. !
lumbar rotator | Drehmuskeln der Lende | Musculi rotatores lumborum | Kurze, tiefe Rückenmuskeln der Lendenwirbelsäule. !
set of levatores costarum breves | Kurze Rippenheber | Musculi levatores costarum breves | Kleine Muskeln, die die Rippen anheben. !
set of levatores costarum longi | Lange Rippenheber | Musculi levatores costarum longi | Kleine Muskeln, die die Rippen anheben. !
set of anterior cervical intertransversarii | Vordere Zwischenquerfortsatzmuskeln des Halses | Musculi intertransversarii anteriores cervicis | Kleine Muskeln zwischen den Querfortsätzen. !
set of posterior cervical intertransversarii | Hintere Zwischenquerfortsatzmuskeln des Halses | Musculi intertransversarii posteriores cervicis | Kleine Muskeln zwischen den Querfortsätzen. !
lateral lumbar intertransversarius | Seitliche Zwischenquerfortsatzmuskeln der Lende | Musculi intertransversarii laterales lumborum | Neigen die Lendenwirbelsäule zur Seite. !
medial lumbar intertransversarius | Mittlere Zwischenquerfortsatzmuskeln der Lende | Musculi intertransversarii mediales lumborum | Kleine Muskeln zwischen den Lendenwirbeln. !
external intercostal muscle | Äußere Zwischenrippenmuskeln | Musculi intercostales externi | Heben die Rippen und erweitern den Brustkorb beim Einatmen.
internal intercostal muscle | Innere Zwischenrippenmuskeln | Musculi intercostales interni | Senken die Rippen und unterstützen die aktive Ausatmung.
innermost intercostal muscle | Innerste Zwischenrippenmuskeln | Musculi intercostales intimi | Innerste Schicht der Zwischenrippenmuskulatur.
coccygeus | Steißbeinmuskel | Musculus coccygeus | Hinterer Teil des Beckenbodens zwischen Sitzbeinstachel und Steißbein.
iliococcygeus | Darmbein-Steißbein-Muskel | Musculus iliococcygeus | Teil des Levator ani, der den Beckenboden trägt.
pubococcygeus | Schambein-Steißbein-Muskel | Musculus pubococcygeus | Teil des Levator ani; wird beim Beckenbodentraining gekräftigt.
puborectalis | Schambein-Mastdarm-Muskel | Musculus puborectalis | Muskelschlinge um den Enddarm, wichtig für die Stuhlkontinenz.
external anal sphincter | Äußerer Afterschließmuskel | Musculus sphincter ani externus | Willkürlich steuerbarer Ringmuskel um den Analkanal.
perineal muscle | Dammmuskel | Musculus perinei | Muskel des Damms zwischen After und Geschlechtsorganen. !
superior pharyngeal constrictor | Oberer Schlundschnürer | Musculus constrictor pharyngis superior | Oberer Rachenmuskel; schiebt beim Schlucken den Bissen nach unten.
middle pharyngeal constrictor | Mittlerer Schlundschnürer | Musculus constrictor pharyngis medius | Fächerförmiger Rachenmuskel am Zungenbein.
inferior pharyngeal constrictor | Unterer Schlundschnürer | Musculus constrictor pharyngis inferior | Kräftigster Schlundschnürer am Kehlkopf.
palatopharyngeus | Gaumen-Rachen-Muskel | Musculus palatopharyngeus | Hebt beim Schlucken den Rachen und Kehlkopf. !
salpingopharyngeus | Ohrtrompeten-Rachen-Muskel | Musculus salpingopharyngeus | Kleiner Rachenmuskel an der Ohrtrompete. !
stylopharyngeus | Griffel-Rachen-Muskel | Musculus stylopharyngeus | Hebt und weitet den Rachen beim Schlucken.
levator veli palatini | Gaumensegelheber | Musculus levator veli palatini | Hebt das Gaumensegel und verschließt beim Schlucken den Nasenrachen.
tensor veli palatini | Gaumensegelspanner | Musculus tensor veli palatini | Spannt das Gaumensegel und öffnet die Ohrtrompete (Druckausgleich).
uvular muscle | Zäpfchenmuskel | Musculus uvulae | Verkürzt und hebt das Gaumenzäpfchen. !
aryepiglotticus | Aryepiglottischer Muskel | Musculus aryepiglotticus | Verengt den Kehlkopfeingang beim Schlucken. !
oblique arytenoid | Schräger Stellknorpelmuskel | Musculus arytenoideus obliquus | Schließt die Stimmritze. !
transverse arytenoid | Querer Stellknorpelmuskel | Musculus arytenoideus transversus | Nähert die Stellknorpel einander an und schließt die Stimmritze. !
posterior crico-arytenoid | Hinterer Ringknorpel-Stellknorpel-Muskel | Musculus cricoarytenoideus posterior | Einziger Öffner der Stimmritze („Postikus“) – lebenswichtig für die Atmung.
lateral crico-arytenoid | Seitlicher Ringknorpel-Stellknorpel-Muskel | Musculus cricoarytenoideus lateralis | Schließt die Stimmritze. !
thyro-arytenoid | Schildknorpel-Stellknorpel-Muskel | Musculus thyroarytenoideus | Entspannt und verkürzt die Stimmlippen. !
vocalis | Stimmmuskel | Musculus vocalis | Feinregulierung der Stimmlippenspannung und damit der Tonhöhe.
straight part of cricothyroid | Ringknorpel-Schildknorpel-Muskel, gerader Teil | Pars recta musculi cricothyroidei | Spannt die Stimmlippen – erhöht die Tonhöhe. !
oblique part of cricothyroid | Ringknorpel-Schildknorpel-Muskel, schräger Teil | Pars obliqua musculi cricothyroidei | Spannt die Stimmlippen. !
superior rectus | Oberer gerader Augenmuskel | Musculus rectus superior | Hebt das Auge (Blick nach oben).
inferior rectus | Unterer gerader Augenmuskel | Musculus rectus inferior | Senkt das Auge (Blick nach unten).
medial rectus | Innerer gerader Augenmuskel | Musculus rectus medialis | Dreht das Auge zur Nase.
lateral rectus | Äußerer gerader Augenmuskel | Musculus rectus lateralis | Dreht das Auge zur Schläfe; versorgt vom VI. Hirnnerv.
superior oblique | Oberer schräger Augenmuskel | Musculus obliquus superior | Senkt und dreht das Auge nach innen; seine Sehne läuft über eine Knorpelrolle.
inferior oblique | Unterer schräger Augenmuskel | Musculus obliquus inferior | Hebt und dreht das Auge nach außen.
levator palpebrae superioris | Oberlidheber | Musculus levator palpebrae superioris | Hebt das Oberlid. Seine Schwäche führt zum hängenden Lid (Ptosis).

# ---------- Organe ----------
stomach | Magen | Gaster | Muskulöser Hohlraum unterhalb des Zwerchfells. Er speichert die Nahrung, durchmischt sie und beginnt mit Salzsäure und Enzymen die Eiweißverdauung.
esophagus | Speiseröhre | Oesophagus | Etwa 25 cm langer Muskelschlauch, der die Nahrung durch wellenförmige Bewegungen vom Rachen in den Magen transportiert.
duodenum | Zwölffingerdarm | Duodenum | C-förmiger erster Dünndarmabschnitt. Hier münden Gallen- und Bauchspeicheldrüsengang.
proximal part of jejunum | Leerdarm, oberer Abschnitt | Jejunum (Pars proximalis) | Leerdarm: Hauptort der Nährstoffaufnahme mit dichten Schleimhautfalten.
middle part of jejunum | Leerdarm, mittlerer Abschnitt | Jejunum (Pars media) | Mittlerer Abschnitt des Leerdarms.
distal part of jejunum | Leerdarm, unterer Abschnitt | Jejunum (Pars distalis) | Unterer Abschnitt des Leerdarms.
proximal part of ileum | Krummdarm, oberer Abschnitt | Ileum (Pars proximalis) | Krummdarm: letzter Dünndarmabschnitt, nimmt u. a. Vitamin B12 und Gallensäuren auf.
middle part of ileum | Krummdarm, mittlerer Abschnitt | Ileum (Pars media) | Mittlerer Abschnitt des Krummdarms.
distal part of ileum | Krummdarm, unterer Abschnitt | Ileum (Pars distalis) | Endabschnitt des Krummdarms vor der Einmündung in den Dickdarm.
ileocecal junction | Ileozäkalübergang | Ostium ileale | Übergang vom Dünn- in den Dickdarm mit der Bauhin-Klappe, die einen Rückfluss verhindert.
appendix | Wurmfortsatz | Appendix vermiformis | Fingerförmiger Anhang des Blinddarms mit viel lymphatischem Gewebe. Entzündet als „Blinddarmentzündung“ bekannt.
ascending colon | Aufsteigender Dickdarm | Colon ascendens | Steigt rechts im Bauch zur Leber auf. Der Dickdarm entzieht dem Darminhalt Wasser und Salze.
transverse colon | Querdickdarm | Colon transversum | Hängt beweglich quer durch den Oberbauch von der Leber zur Milz.
descending colon | Absteigender Dickdarm | Colon descendens | Zieht links im Bauch von der Milz zum Becken hinab.
rectum | Mastdarm | Rectum | Letzter Dickdarmabschnitt, der den Stuhl bis zur Entleerung speichert.
liver | Leber | Hepar | Größte Drüse des Körpers. Sie verarbeitet Nährstoffe, bildet Galle, speichert Energie und entgiftet das Blut.
caudate lobe of liver | Lobus caudatus der Leber | Lobus caudatus | Kleiner Leberlappen an der Rückseite nahe der Hohlvene (Segment I).
gallbladder | Gallenblase | Vesica biliaris | Birnenförmiger Speicher unter der Leber, der Galle eindickt und bei fettreichen Mahlzeiten in den Darm abgibt.
hepatic duct | Lebergang | Ductus hepaticus | Gallengang, der die Galle aus einem Leberlappen abführt.
common hepatic duct | Gemeinsamer Lebergang | Ductus hepaticus communis | Entsteht aus rechtem und linkem Lebergang und vereinigt sich mit dem Gallenblasengang zum Hauptgallengang.
cystic duct | Gallenblasengang | Ductus cysticus | Verbindet die Gallenblase mit dem Gallengangsystem.
duct of caudate lobe of liver | Gallengang des Lobus caudatus | Ductus lobi caudati | Kleiner Gallengang aus dem Lobus caudatus. !
pancreas | Bauchspeicheldrüse | Pancreas | Drüse hinter dem Magen mit zwei Aufgaben: Verdauungsenzyme für den Darm und Hormone wie Insulin für den Blutzucker.
pancreatic duct | Bauchspeicheldrüsengang | Ductus pancreaticus | Hauptausführungsgang, der den Verdauungssaft in den Zwölffingerdarm leitet.
pancreatic duct tree | Gangsystem der Bauchspeicheldrüse | Ductus pancreatici | Verzweigtes Gangsystem, das den Pankreassaft sammelt. !
spleen | Milz | Splen | Lymphatisches Organ im linken Oberbauch. Sie filtert gealterte rote Blutkörperchen und unterstützt die Immunabwehr.
kidney | Niere | Ren | Bohnenförmiges Organ, das täglich rund 180 Liter Primärharn filtert, den Wasser- und Salzhaushalt regelt und Hormone bildet.
ureter | Harnleiter | Ureter | Etwa 30 cm langer Muskelschlauch, der Urin von der Niere zur Blase transportiert.
urinary bladder | Harnblase | Vesica urinaria | Dehnbarer Hohlmuskel im Becken, der Urin speichert (etwa 300–500 ml).
urethra | Harnröhre | Urethra | Leitet den Urin aus der Blase nach außen; beim Mann zugleich Samenweg.
prostate | Vorsteherdrüse | Prostata | Kastaniengroße Drüse unter der Harnblase, die einen Teil der Samenflüssigkeit bildet.
testis | Hoden | Testis | Männliche Keimdrüse: bildet Spermien und das Hormon Testosteron.
epididymis | Nebenhoden | Epididymis | Liegt dem Hoden auf; hier reifen die Spermien und werden gespeichert.
deferent duct | Samenleiter | Ductus deferens | Transportiert die Spermien vom Nebenhoden zur Harnröhre.
seminal vesicle | Bläschendrüse | Glandula vesiculosa | Paarige Drüse hinter der Blase, die den Großteil der Samenflüssigkeit bildet.
corpus cavernosum of penis | Penisschwellkörper | Corpus cavernosum penis | Paariger Schwellkörper, der sich bei der Erektion mit Blut füllt.
corpus spongiosum of penis | Harnröhrenschwellkörper | Corpus spongiosum penis | Umgibt die Harnröhre und bildet die Eichel.
glans penis | Eichel | Glans penis | Vorderes, verdicktes Ende des Harnröhrenschwellkörpers.
lobe of thymus | Thymuslappen | Lobus thymi | Lappen des Thymus, in dem T-Lymphozyten heranreifen – besonders aktiv in Kindheit und Jugend.
adrenal gland | Nebenniere | Glandula suprarenalis | Hormondrüse auf der Niere. Sie bildet u. a. Cortisol, Aldosteron und Adrenalin.
pituitary gland | Hirnanhangsdrüse | Hypophysis | Erbsengroße Steuerzentrale des Hormonsystems an der Schädelbasis.
submandibular gland | Unterkieferspeicheldrüse | Glandula submandibularis | Speicheldrüse unter dem Unterkiefer; bildet den Großteil des Ruhespeichels.
sublingual gland | Unterzungenspeicheldrüse | Glandula sublingualis | Kleinste der großen Speicheldrüsen unter der Zunge.
lacrimal gland | Tränendrüse | Glandula lacrimalis | Liegt oben außen in der Augenhöhle und bildet die Tränenflüssigkeit.
tongue | Zunge | Lingua | Muskulöses Organ für Schlucken, Sprechen und Geschmack.
gingiva of upper jaw | Zahnfleisch des Oberkiefers | Gingiva maxillaris | Schleimhaut, die die Zahnhälse im Oberkiefer umschließt.
gingiva of lower jaw | Zahnfleisch des Unterkiefers | Gingiva mandibularis | Schleimhaut, die die Zahnhälse im Unterkiefer umschließt.
trachea | Luftröhre | Trachea | Etwa 12 cm lange, durch Knorpelspangen offengehaltene Röhre vom Kehlkopf zu den Bronchien.
main bronchus | Hauptbronchus | Bronchus principalis | Einer der beiden Äste der Luftröhre, die die Atemluft in den rechten und linken Lungenflügel führen.
main bronchus proper | Hauptbronchus | Bronchus principalis | Stamm des Hauptbronchus vor der Aufteilung in die Lappenbronchien.
sclera | Lederhaut | Sclera | Weiße, feste Außenhülle des Augapfels.
cornea | Hornhaut | Cornea | Klare, gewölbte Vorderfläche des Auges. Sie leistet den Großteil der Lichtbrechung.
iris | Regenbogenhaut | Iris | Farbiger Ring des Auges, der wie eine Blende die Pupillenweite regelt.
lens | Augenlinse | Lens | Elastische Linse, die durch Verformung das Scharfstellen auf nahe und ferne Objekte ermöglicht.
vitreous body | Glaskörper | Corpus vitreum | Gallertartige, klare Masse, die den Augapfel ausfüllt und formt.
anterior chamber of eyeball | Vordere Augenkammer | Camera anterior bulbi | Mit Kammerwasser gefüllter Raum zwischen Hornhaut und Iris. !
choroid | Aderhaut | Choroidea | Gefäßreiche Schicht zwischen Lederhaut und Netzhaut, die die Netzhaut ernährt.
optic part of retina | Netzhaut | Pars optica retinae | Lichtempfindliche Schicht des Auges mit Stäbchen und Zapfen.
corona ciliaris | Strahlenkranz | Corona ciliaris | Gefältelter Teil des Ziliarkörpers, der das Kammerwasser bildet. !
suspensory ligament of lens | Zonulafasern | Fibrae zonulares | Feine Fasern, an denen die Linse aufgehängt ist. !
lacrimal lake | Tränensee | Lacus lacrimalis | Sammelstelle der Tränen im inneren Augenwinkel. !
lacrimal canaliculus | Tränenkanälchen | Canaliculus lacrimalis | Kleiner Kanal, der Tränen vom Lidrand zum Tränensack leitet. !
lacrimal sac | Tränensack | Saccus lacrimalis | Sammelt die Tränen im inneren Augenwinkel und gibt sie in den Tränennasengang ab.
nasolacrimal duct | Tränennasengang | Ductus nasolacrimalis | Leitet die Tränen in die Nase – deshalb „läuft“ beim Weinen die Nase.
external ear | Ohrmuschel | Auricula | Knorpelige Ohrmuschel, die Schall auffängt und in den Gehörgang leitet.
wall of atrium | Vorhofwand | Paries atrii | Muskelwand eines Herzvorhofs. Die Vorhöfe sammeln das Blut und füllen die Kammern.
wall of ventricle | Kammerwand | Paries ventriculi | Muskelwand einer Herzkammer. Die linke Kammer ist besonders dick, weil sie Blut in den ganzen Körper pumpt.
anterior leaflet of mitral valve | Vorderes Segel der Mitralklappe | Cuspis anterior valvae mitralis | Segel der Klappe zwischen linkem Vorhof und linker Kammer.
posterior leaflet of mitral valve | Hinteres Segel der Mitralklappe | Cuspis posterior valvae mitralis | Segel der Mitralklappe zwischen linkem Vorhof und linker Kammer.
anterior leaflet of tricuspid valve | Vorderes Segel der Trikuspidalklappe | Cuspis anterior valvae tricuspidalis | Segel der Klappe zwischen rechtem Vorhof und rechter Kammer.
posterior leaflet of tricuspid valve | Hinteres Segel der Trikuspidalklappe | Cuspis posterior valvae tricuspidalis | Segel der Trikuspidalklappe.
septal leaflet of tricuspid valve | Septales Segel der Trikuspidalklappe | Cuspis septalis valvae tricuspidalis | Segel der Trikuspidalklappe an der Kammerscheidewand.
anterior cusp of aortic valve | Taschenklappe der Aortenklappe | Valvula semilunaris aortae | Taschenförmige Klappe am Abgang der Aorta. Hinter ihr entspringen die Herzkranzgefäße.
posterior cusp of aortic valve | Taschenklappe der Aortenklappe | Valvula semilunaris aortae | Taschenförmige Klappe am Abgang der Aorta.
anterior cusp of pulmonary valve | Taschenklappe der Pulmonalklappe | Valvula semilunaris trunci pulmonalis | Taschenklappe am Abgang des Lungenarterienstamms.
posterior cusp of pulmonary valve | Taschenklappe der Pulmonalklappe | Valvula semilunaris trunci pulmonalis | Taschenklappe am Abgang des Lungenarterienstamms.
anterior papillary muscle of ventricle | Vorderer Papillarmuskel | Musculus papillaris anterior | Hält über Sehnenfäden die Segelklappe.
posterior papillary muscle of ventricle | Hinterer Papillarmuskel | Musculus papillaris posterior | Hält über Sehnenfäden die Segelklappe.
septal papillary muscle of ventricle | Septaler Papillarmuskel | Musculus papillaris septalis | Kleiner Papillarmuskel der rechten Kammer. !
lateral papillary muscle of ventricle | Seitlicher Papillarmuskel | Musculus papillaris lateralis | Papillarmuskel der Kammer. !
anterolateral head of lateral papillary muscle of ventricle | Papillarmuskel, vorderer Kopf | Caput anterolaterale musculi papillaris | Kopf eines Papillarmuskels. !

# ---------- Gehirn & Nerven ----------
cerebellum | Kleinhirn | Cerebellum | Koordiniert Bewegungen, Gleichgewicht und Feinmotorik und ist am motorischen Lernen beteiligt.
pons | Brücke | Pons | Teil des Hirnstamms, der Großhirn und Kleinhirn verbindet und Atemzentren enthält.
medulla oblongata | Verlängertes Mark | Medulla oblongata | Unterster Hirnstammabschnitt mit lebenswichtigen Zentren für Atmung, Kreislauf und Schluckreflex.
midbrain | Mittelhirn | Mesencephalon | Hirnstammabschnitt mit Zentren für Augenbewegungen, Hör- und Sehreflexe.
thalamus | Thalamus | Thalamus | „Tor zum Bewusstsein“: Schaltstation, die fast alle Sinneseindrücke filtert und an die Großhirnrinde weiterleitet.
hypothalamus | Hypothalamus | Hypothalamus | Steuerzentrum für Körpertemperatur, Hunger, Durst, Schlaf und Hormone.
hippocampus | Hippocampus | Hippocampus | Seepferdchenförmige Struktur, die für das Bilden neuer Erinnerungen zentral ist.
amygdala | Mandelkern | Corpus amygdaloideum | Bewertet Reize emotional, insbesondere Angst und Bedrohung.
caudate nucleus | Schweifkern | Nucleus caudatus | Teil der Basalganglien, beteiligt an Bewegungsplanung und Lernen.
putamen | Schalenkern | Putamen | Teil der Basalganglien, der Bewegungsabläufe reguliert.
globus pallidus | Bleicher Kern | Globus pallidus | Kern der Basalganglien, der Bewegungen hemmt und feinsteuert.
corpus callosum | Balken | Corpus callosum | Breites Faserbündel, das beide Großhirnhälften verbindet.
fornix of forebrain | Fornix | Fornix | Bogenförmiges Faserbündel, das den Hippocampus mit dem Zwischenhirn verbindet.
internal capsule | Innere Kapsel | Capsula interna | Dichtes Faserbündel, durch das die Bahnen zwischen Großhirnrinde und Hirnstamm ziehen.
white matter of cerebral hemisphere | Weiße Substanz des Großhirns | Substantia alba hemispherii | Nervenfasern, die verschiedene Hirnregionen miteinander verbinden. !
insula | Inselrinde | Insula | Versteckter Rindenbereich in der Tiefe der seitlichen Hirnfurche; verarbeitet Geschmack, Schmerz und Körperwahrnehmung.
occipital lobe | Hinterhauptslappen | Lobus occipitalis | Sitz der Sehrinde, in der visuelle Informationen verarbeitet werden.
precentral gyrus | Vordere Zentralwindung | Gyrus precentralis | Primäre motorische Rinde: Von hier starten die Befehle für willkürliche Bewegungen.
postcentral gyrus | Hintere Zentralwindung | Gyrus postcentralis | Primäre sensible Rinde: verarbeitet Berührung, Temperatur und Schmerz.
superior frontal gyrus | Obere Stirnwindung | Gyrus frontalis superior | Windung des Stirnlappens, beteiligt an Selbstwahrnehmung und Arbeitsgedächtnis.
middle frontal gyrus | Mittlere Stirnwindung | Gyrus frontalis medius | Windung des Stirnlappens; wichtig für Planung und Aufmerksamkeit.
inferior frontal gyrus | Untere Stirnwindung | Gyrus frontalis inferior | Enthält links meist das Broca-Areal für die Sprachproduktion.
orbital gyrus | Orbitalwindung | Gyri orbitales | Windungen an der Unterseite des Stirnlappens über den Augenhöhlen; beteiligt an Entscheidungen und Belohnung.
anterior part of superior temporal gyrus | Obere Schläfenwindung, vorderer Teil | Gyrus temporalis superior (Pars anterior) | Vorderer Teil der oberen Schläfenwindung, beteiligt an der Hörverarbeitung.
posterior part of superior temporal gyrus | Obere Schläfenwindung, hinterer Teil | Gyrus temporalis superior (Pars posterior) | Enthält links meist das Wernicke-Areal für das Sprachverständnis.
middle temporal gyrus | Mittlere Schläfenwindung | Gyrus temporalis medius | Windung des Schläfenlappens; beteiligt an Sprache und Bewegungswahrnehmung.
inferior temporal gyrus | Untere Schläfenwindung | Gyrus temporalis inferior | Verarbeitet das Erkennen von Objekten und Formen.
fusiform gyrus | Spindelwindung | Gyrus fusiformis | Wichtig für das Erkennen von Gesichtern.
parahippocampal gyrus | Parahippocampale Windung | Gyrus parahippocampalis | Unterstützt das Gedächtnis für Orte und Szenen.
cingulate gyrus | Gürtelwindung | Gyrus cinguli | Teil des limbischen Systems; verbindet Emotionen mit Aufmerksamkeit und Verhalten.
angular gyrus | Winkelwindung | Gyrus angularis | Beteiligt an Lesen, Rechnen und räumlicher Orientierung.
supramarginal gyrus | Supramarginale Windung | Gyrus supramarginalis | Verarbeitet Sprache und Körperwahrnehmung.
superior parietal lobule | Oberes Scheitelläppchen | Lobulus parietalis superior | Verknüpft Sehen und Tasten für räumliches Handeln.
lateral ventricle | Seitenventrikel | Ventriculus lateralis | Mit Hirnwasser (Liquor) gefüllter Hohlraum in jeder Großhirnhälfte.
third ventricle | Dritter Ventrikel | Ventriculus tertius | Schmaler Liquorraum zwischen den beiden Thalamushälften.
fourth ventricle | Vierter Ventrikel | Ventriculus quartus | Liquorraum zwischen Hirnstamm und Kleinhirn.
cerebral aqueduct | Aquädukt | Aqueductus mesencephali | Enger Kanal im Mittelhirn zwischen drittem und viertem Ventrikel.
central canal of spinal cord | Zentralkanal | Canalis centralis | Feiner, liquorgefüllter Kanal in der Mitte des Rückenmarks. !
pineal body | Zirbeldrüse | Glandula pinealis | Kleine Drüse im Zwischenhirn, die das Schlafhormon Melatonin bildet.
habenula | Habenula | Habenula | Kleines Kerngebiet im Zwischenhirn, beteiligt an Motivation und Belohnung. !
mammillary body | Mamillarkörper | Corpus mammillare | Paariges Knötchen an der Hirnbasis, wichtig für das Gedächtnis.
tuber cinereum | Tuber cinereum | Tuber cinereum | Grauer Höcker an der Hirnbasis, an dem der Hypophysenstiel ansetzt. !
superior colliculus | Oberer Hügel | Colliculus superior | Zentrum im Mittelhirn für Blickbewegungen und visuelle Reflexe.
inferior colliculus | Unterer Hügel | Colliculus inferior | Hörbahn-Station im Mittelhirn.
lateral geniculate body | Seitlicher Kniehöcker | Corpus geniculatum laterale | Schaltstation der Sehbahn im Thalamus.
medial geniculate body | Innerer Kniehöcker | Corpus geniculatum mediale | Schaltstation der Hörbahn im Thalamus.
peduncle of midbrain | Hirnschenkel | Pedunculus cerebri | Faserbündel, das Großhirnrinde und Hirnstamm verbindet.
anterior commissure | Vordere Kommissur | Commissura anterior | Faserbündel zwischen den Schläfenlappen beider Seiten. !
posterior commissure | Hintere Kommissur | Commissura posterior | Faserbündel, beteiligt am Pupillenreflex. !
commissure of fornix of forebrain | Fornixkommissur | Commissura fornicis | Verbindet die beiden Fornixschenkel. !
optic chiasm | Sehnervenkreuzung | Chiasma opticum | Hier kreuzen die Fasern der inneren Netzhauthälften zur Gegenseite.
optic tract | Sehbahn | Tractus opticus | Fortsetzung der Sehnervenfasern hinter der Sehnervenkreuzung.
optic nerve | Sehnerv | Nervus opticus | II. Hirnnerv: leitet Seheindrücke von der Netzhaut zum Gehirn.
trochlear nerve | Rollnerv | Nervus trochlearis | IV. Hirnnerv: versorgt den oberen schrägen Augenmuskel.
ophthalmic nerve | Augennerv | Nervus ophthalmicus | Erster Ast des Trigeminus: versorgt Stirn, Auge und Nase sensibel.
frontal nerve | Stirnnerv | Nervus frontalis | Ast des Augennervs zur Stirn.
lacrimal nerve | Tränendrüsennerv | Nervus lacrimalis | Ast des Augennervs zur Tränendrüse und zum äußeren Augenwinkel.
nasociliary nerve | Nasen-Ziliar-Nerv | Nervus nasociliaris | Ast des Augennervs zu Augapfel und Nase.
supra-orbital nerve | Überaugenhöhlennerv | Nervus supraorbitalis | Versorgt die Haut der Stirn sensibel.
supratrochlear nerve | Nervus supratrochlearis | Nervus supratrochlearis | Versorgt die Haut der inneren Stirn sensibel. !
infratrochlear nerve | Nervus infratrochlearis | Nervus infratrochlearis | Versorgt den inneren Augenwinkel sensibel. !
long ciliary nerve | Lange Ziliarnerven | Nervi ciliares longi | Sensible Nerven zur Hornhaut. !
anterior ethmoidal nerve | Vorderer Siebbeinnerv | Nervus ethmoidalis anterior | Versorgt Nasenhöhle und Nasenspitze. !
posterior ethmoidal nerve | Hinterer Siebbeinnerv | Nervus ethmoidalis posterior | Versorgt die hinteren Siebbeinzellen. !
ciliary ganglion | Ziliarganglion | Ganglion ciliare | Nervenknoten hinter dem Auge, der Pupillenverengung und Linseneinstellung steuert. !
branch of ciliary ganglion | Ast des Ziliarganglions | Nervi ciliares breves | Kurze Ziliarnerven zum Augapfel. !
superior branch of oculomotor nerve | Augenmuskelnerv, oberer Ast | Ramus superior nervi oculomotorii | Versorgt den oberen geraden Augenmuskel und den Lidheber. !
inferior branch of oculomotor nerve | Augenmuskelnerv, unterer Ast | Ramus inferior nervi oculomotorii | Versorgt mehrere Augenmuskeln. !
communicating branch of nasociliary nerve with ciliary ganglion | Verbindungsast zum Ziliarganglion | Ramus communicans cum ganglio ciliari | Sensible Fasern vom Auge. !
region of dura mater | Harte Hirnhaut | Dura mater | Äußerste, derbe Hirnhaut, die Gehirn und Rückenmark schützt. !
choroid plexus of cerebral hemisphere | Adergeflecht | Plexus choroideus | Gefäßknäuel in den Ventrikeln, das das Hirnwasser bildet. !
septum of telencephalon | Septum pellucidum | Septum pellucidum | Dünne Scheidewand zwischen den Vorderhörnern der Seitenventrikel. !
lamina terminalis | Lamina terminalis | Lamina terminalis | Dünne Wand am vorderen Ende des dritten Ventrikels. !
stria terminalis | Stria terminalis | Stria terminalis | Faserbahn vom Mandelkern zum Hypothalamus. !
stria medullaris of thalamus | Stria medullaris | Stria medullaris thalami | Faserbündel zur Habenula. !
decussation | Kreuzung | Decussatio | Kreuzung von Nervenfasern zur Gegenseite. !
brachium of superior colliculus | Arm des oberen Hügels | Brachium colliculi superioris | Faserverbindung zum oberen Hügel. !
brachium of inferior colliculus | Arm des unteren Hügels | Brachium colliculi inferioris | Faserverbindung der Hörbahn. !

# ---------- Arterien ----------
ascending aorta | Aufsteigende Aorta | Aorta ascendens | Erster Abschnitt der Hauptschlagader direkt am Herzen; hier entspringen die Herzkranzgefäße.
arch of aorta | Aortenbogen | Arcus aortae | Bogen der Hauptschlagader, von dem die großen Gefäße für Kopf und Arme abgehen.
descending aorta | Absteigende Aorta | Aorta descendens | Absteigender Teil der Hauptschlagader.
descending thoracic aorta | Brustaorta | Pars thoracica aortae | Abschnitt der Aorta im Brustraum; versorgt Brustwand, Speiseröhre und Bronchien.
abdominal aorta | Bauchaorta | Pars abdominalis aortae | Abschnitt der Aorta unterhalb des Zwerchfells, der die Bauchorgane versorgt. Hier entstehen häufig Aneurysmen.
brachiocephalic artery | Armkopfarterie | Truncus brachiocephalicus | Erster großer Ast des Aortenbogens; teilt sich in rechte Schlüsselbein- und Halsschlagader.
common carotid artery | Gemeinsame Halsschlagader | Arteria carotis communis | Versorgt Kopf und Hals; ihr Puls ist seitlich am Hals tastbar.
internal carotid artery | Innere Halsschlagader | Arteria carotis interna | Hauptversorger des Gehirns und der Augen.
vertebral artery | Wirbelarterie | Arteria vertebralis | Zieht durch die Querfortsätze der Halswirbel zum Gehirn und versorgt Hirnstamm und Kleinhirn.
basilar artery | Basilararterie | Arteria basilaris | Entsteht aus beiden Wirbelarterien und versorgt Hirnstamm, Kleinhirn und Hinterhauptslappen.
anterior cerebral artery | Vordere Hirnarterie | Arteria cerebri anterior | Versorgt die Innenseite von Stirn- und Scheitellappen.
anterior communicating artery | Vordere Verbindungsarterie | Arteria communicans anterior | Verbindet beide vorderen Hirnarterien – Teil des Circulus arteriosus (Willisii).
posterior communicating artery | Hintere Verbindungsarterie | Arteria communicans posterior | Verbindet innere Halsschlagader und hintere Hirnarterie.
subclavian artery | Schlüsselbeinarterie | Arteria subclavia | Versorgt Arm, Teile von Hals und Brustwand.
axillary artery | Achselarterie | Arteria axillaris | Fortsetzung der Schlüsselbeinarterie in der Achselhöhle.
brachial artery | Oberarmarterie | Arteria brachialis | Hauptarterie des Oberarms; hier wird der Blutdruck gemessen.
deep brachial artery | Tiefe Oberarmarterie | Arteria profunda brachii | Versorgt die Streckseite des Oberarms.
radial artery | Speichenarterie | Arteria radialis | Läuft auf der Daumenseite des Unterarms; hier tastet man den Puls am Handgelenk.
ulnar artery | Ellenarterie | Arteria ulnaris | Läuft auf der Kleinfingerseite des Unterarms zur Hand.
common interosseous artery | Gemeinsame Zwischenknochenarterie | Arteria interossea communis | Kurzer Ast der Ellenarterie zur Zwischenknochenmembran.
anterior interosseous artery | Vordere Zwischenknochenarterie | Arteria interossea anterior | Versorgt die tiefen Beugemuskeln des Unterarms.
superficial palmar arterial arch | Oberflächlicher Hohlhandbogen | Arcus palmaris superficialis | Gefäßbogen in der Hohlhand, aus dem die Fingerarterien entspringen.
deep palmar arch | Tiefer Hohlhandbogen | Arcus palmaris profundus | Tiefer Arterienbogen der Hohlhand, gespeist vor allem von der Speichenarterie.
internal thoracic artery | Innere Brustkorbarterie | Arteria thoracica interna | Verläuft innen neben dem Brustbein; häufig als Bypass-Gefäß am Herzen verwendet.
thyrocervical trunk | Truncus thyrocervicalis | Truncus thyrocervicalis | Kurzer Arterienstamm, der Schilddrüse, Hals und Schulter versorgt.
costocervical trunk | Truncus costocervicalis | Truncus costocervicalis | Arterienstamm für die tiefe Nackenmuskulatur und die oberen Zwischenrippenräume.
celiac trunk | Truncus coeliacus | Truncus coeliacus | Erster unpaarer Ast der Bauchaorta; versorgt Magen, Leber, Milz und Bauchspeicheldrüse.
celiac artery | Truncus coeliacus | Truncus coeliacus | Erster unpaarer Ast der Bauchaorta; versorgt Magen, Leber, Milz und Bauchspeicheldrüse.
common hepatic artery | Gemeinsame Leberarterie | Arteria hepatica communis | Ast des Truncus coeliacus zu Leber, Magen und Zwölffingerdarm.
hepatic artery proper | Eigentliche Leberarterie | Arteria hepatica propria | Führt sauerstoffreiches Blut zur Leber und Gallenblase.
splenic artery | Milzarterie | Arteria splenica | Geschlängelte Arterie entlang der Bauchspeicheldrüse zur Milz.
gastric artery | Magenarterie | Arteria gastrica | Versorgt die kleine Kurvatur des Magens.
gastro-epiploic artery | Magen-Netz-Arterie | Arteria gastroomentalis | Verläuft entlang der großen Magenkurvatur.
superior mesenteric artery | Obere Eingeweidearterie | Arteria mesenterica superior | Versorgt Dünndarm und rechten Dickdarm.
inferior mesenteric artery | Untere Eingeweidearterie | Arteria mesenterica inferior | Versorgt den linken Dickdarm und den oberen Mastdarm.
renal artery | Nierenarterie | Arteria renalis | Führt rund ein Fünftel des Herzzeitvolumens zur Niere.
testicular artery | Hodenarterie | Arteria testicularis | Lange, dünne Arterie von der Bauchaorta zum Hoden.
common iliac artery | Gemeinsame Beckenarterie | Arteria iliaca communis | Endast der Bauchaorta; teilt sich in äußere und innere Beckenarterie.
external iliac artery | Äußere Beckenarterie | Arteria iliaca externa | Versorgt das Bein und wird unter dem Leistenband zur Oberschenkelarterie.
internal iliac artery | Innere Beckenarterie | Arteria iliaca interna | Versorgt Beckenorgane, Gesäß und Damm.
femoral artery | Oberschenkelarterie | Arteria femoralis | Hauptarterie des Beins; ihr Puls ist in der Leiste tastbar. Häufiger Zugang für Herzkatheter.
popliteal artery | Kniekehlenarterie | Arteria poplitea | Fortsetzung der Oberschenkelarterie in der Kniekehle.
anterior tibial artery | Vordere Schienbeinarterie | Arteria tibialis anterior | Versorgt die Streckmuskeln des Unterschenkels und den Fußrücken.
posterior tibial artery | Hintere Schienbeinarterie | Arteria tibialis posterior | Versorgt Wade und Fußsohle; ihr Puls ist hinter dem Innenknöchel tastbar.
dorsalis pedis artery | Fußrückenarterie | Arteria dorsalis pedis | Fortsetzung der vorderen Schienbeinarterie; Puls auf dem Fußrücken tastbar.
pulmonary trunk | Lungenarterienstamm | Truncus pulmonalis | Führt sauerstoffarmes Blut aus der rechten Kammer zur Lunge.
pulmonary artery | Lungenarterie | Arteria pulmonalis | Führt sauerstoffarmes Blut in einen Lungenflügel.
upper lobar artery | Oberlappenarterie | Arteria lobaris superior | Ast der Lungenarterie zum Oberlappen.
bronchial artery | Bronchialarterie | Ramus bronchialis | Kleine Arterie aus der Aorta, die das Lungengewebe selbst ernährt.
circumflex branch of coronary artery | Ramus circumflexus | Ramus circumflexus arteriae coronariae sinistrae | Ast der linken Herzkranzarterie, der um die linke Herzseite zieht.
posterior interventricular branch of coronary artery | Hintere Zwischenkammerarterie | Ramus interventricularis posterior | Läuft in der hinteren Furche zwischen den Herzkammern.
trunk of coronary artery | Hauptstamm der Herzkranzarterie | Arteria coronaria | Abgang einer Herzkranzarterie aus der Aorta.
marginal branch of coronary artery | Randast | Ramus marginalis | Ast der Herzkranzarterie am Herzrand.
lumbar artery | Lendenarterie | Arteria lumbalis | Paarige Äste der Bauchaorta zur Rückenmuskulatur und Bauchwand.
inferior phrenic artery | Untere Zwerchfellarterie | Arteria phrenica inferior | Versorgt die Unterseite des Zwerchfells.
inferior epigastric artery | Untere Bauchdeckenarterie | Arteria epigastrica inferior | Versorgt den geraden Bauchmuskel von unten.
superior epigastric artery | Obere Bauchdeckenarterie | Arteria epigastrica superior | Fortsetzung der inneren Brustkorbarterie zur Bauchwand.
lateral thoracic artery | Seitliche Brustkorbarterie | Arteria thoracica lateralis | Versorgt den vorderen Sägezahnmuskel und die seitliche Brustwand.
subscapular artery | Unterschulterblattarterie | Arteria subscapularis | Größter Ast der Achselarterie.
thoracodorsal artery | Arteria thoracodorsalis | Arteria thoracodorsalis | Versorgt den breiten Rückenmuskel.
suprascapular artery | Oberschulterblattarterie | Arteria suprascapularis | Versorgt Ober- und Untergrätenmuskel.
inferior thyroid artery | Untere Schilddrüsenarterie | Arteria thyroidea inferior | Versorgt die Schilddrüse von unten.
ophthalmic artery | Augenarterie | Arteria ophthalmica | Erster Ast der inneren Halsschlagader; versorgt Auge und Augenhöhle.
lateral circumflex femoral artery | Äußere Kranzarterie des Oberschenkels | Arteria circumflexa femoris lateralis | Versorgt den Quadrizeps und den Hüftkopf.
ileocolic artery | Arteria ileocolica | Arteria ileocolica | Versorgt Endabschnitt des Dünndarms, Blinddarm und Wurmfortsatz.
appendicular artery | Appendixarterie | Arteria appendicularis | Versorgt den Wurmfortsatz.
middle colic artery | Mittlere Dickdarmarterie | Arteria colica media | Versorgt den Querdickdarm.
colic artery | Dickdarmarterie | Arteria colica | Versorgt einen Abschnitt des Dickdarms.
sigmoid artery | Sigmaarterie | Arteria sigmoidea | Versorgt den S-förmigen Dickdarmabschnitt.
superior rectal artery | Obere Mastdarmarterie | Arteria rectalis superior | Endast der unteren Eingeweidearterie zum Mastdarm.
marginal artery of colon | Randarterie des Dickdarms | Arteria marginalis coli | Gefäßbogen entlang des Dickdarms, der die Dickdarmarterien verbindet.

# ---------- Venen ----------
superior vena cava | Obere Hohlvene | Vena cava superior | Sammelt das Blut aus Kopf, Hals und Armen und führt es in den rechten Vorhof.
inferior vena cava | Untere Hohlvene | Vena cava inferior | Größte Vene des Körpers; führt das Blut aus Beinen, Becken und Bauch zum Herzen.
brachiocephalic vein | Armkopfvene | Vena brachiocephalica | Entsteht aus innerer Drosselvene und Schlüsselbeinvene; beide vereinigen sich zur oberen Hohlvene.
internal jugular vein | Innere Drosselvene | Vena jugularis interna | Führt das Blut aus Gehirn und Gesicht ab; häufiger Zugang für zentrale Venenkatheter.
subclavian vein | Schlüsselbeinvene | Vena subclavia | Sammelt das Blut aus dem Arm.
axillary vein | Achselvene | Vena axillaris | Hauptvene der Achselhöhle.
cephalic vein | Kopfvene | Vena cephalica | Oberflächliche Vene an der Daumenseite des Arms.
basilic vein | Königsvene | Vena basilica | Oberflächliche Vene an der Kleinfingerseite des Arms.
median cubital vein | Mittlere Ellenbeugenvene | Vena mediana cubiti | Verbindet Kopf- und Königsvene in der Ellenbeuge – bevorzugte Stelle für Blutabnahmen.
median antebrachial vein | Mittlere Unterarmvene | Vena mediana antebrachii | Oberflächliche Vene in der Mitte des Unterarms.
azygos vein | Vena azygos | Vena azygos | Läuft rechts neben der Wirbelsäule und sammelt das Blut der Brustwand.
hemiazygos vein | Vena hemiazygos | Vena hemiazygos | Linksseitiges Gegenstück der Vena azygos im unteren Brustraum.
accessory hemiazygos vein | Vena hemiazygos accessoria | Vena hemiazygos accessoria | Sammelt Blut aus dem oberen linken Brustraum.
hepatic portal vein | Pfortader | Vena portae hepatis | Führt nährstoffreiches Blut aus Darm, Magen und Milz zur Leber.
portal vein | Pfortader | Vena portae hepatis | Führt nährstoffreiches Blut aus Darm, Magen und Milz zur Leber.
trunk of portal vein | Pfortaderstamm | Vena portae hepatis | Stamm der Pfortader vor der Leberpforte.
pre-hepatic portal vein | Pfortader (vor der Leber) | Vena portae hepatis | Abschnitt der Pfortader vor dem Eintritt in die Leber.
splenic vein | Milzvene | Vena splenica | Führt Blut aus Milz und Bauchspeicheldrüse zur Pfortader.
superior mesenteric vein | Obere Eingeweidevene | Vena mesenterica superior | Sammelt das Blut aus dem Dünndarm und rechten Dickdarm.
inferior mesenteric vein | Untere Eingeweidevene | Vena mesenterica inferior | Sammelt Blut aus dem linken Dickdarm.
hepatic vein | Lebervene | Vena hepatica | Führt das Blut aus der Leber in die untere Hohlvene.
middle hepatic vein | Mittlere Lebervene | Vena hepatica intermedia | Trennt rechten und linken Leberlappen funktionell.
renal vein | Nierenvene | Vena renalis | Führt das gefilterte Blut aus der Niere zur unteren Hohlvene.
suprarenal vein | Nebennierenvene | Vena suprarenalis | Führt Blut mit Hormonen aus der Nebenniere ab.
testicular vein | Hodenvene | Vena testicularis | Führt Blut aus dem Hoden ab.
common iliac vein | Gemeinsame Beckenvene | Vena iliaca communis | Vereinigt sich mit der Gegenseite zur unteren Hohlvene.
external iliac vein | Äußere Beckenvene | Vena iliaca externa | Fortsetzung der Oberschenkelvene im Becken.
internal iliac vein | Innere Beckenvene | Vena iliaca interna | Sammelt das Blut aus den Beckenorganen.
femoral vein | Oberschenkelvene | Vena femoralis | Tiefe Hauptvene des Oberschenkels neben der Arterie.
deep femoral vein | Tiefe Oberschenkelvene | Vena profunda femoris | Sammelt Blut aus der Oberschenkelmuskulatur.
popliteal vein | Kniekehlenvene | Vena poplitea | Tiefe Vene in der Kniekehle – häufiger Ort für Thrombosen.
great saphenous vein | Große Rosenvene | Vena saphena magna | Längste Vene des Körpers an der Innenseite des Beins; häufig von Krampfadern betroffen und als Bypass genutzt.
small saphenous vein | Kleine Rosenvene | Vena saphena parva | Oberflächliche Vene an der Rückseite der Wade.
anterior tibial vein | Vordere Schienbeinvene | Vena tibialis anterior | Tiefe Vene der Unterschenkel-Streckseite.
posterior tibial vein | Hintere Schienbeinvene | Vena tibialis posterior | Tiefe Vene der Wade.
fibular vein | Wadenbeinvene | Vena fibularis | Tiefe Vene neben dem Wadenbein.
coronary sinus | Sinus coronarius | Sinus coronarius | Sammelvene der Herzvenen, mündet in den rechten Vorhof.
great cardiac vein | Große Herzvene | Vena cardiaca magna | Läuft mit dem vorderen Ast der linken Herzkranzarterie.
middle cardiac vein | Mittlere Herzvene | Vena cardiaca media | Läuft in der hinteren Zwischenkammerfurche.
small cardiac vein | Kleine Herzvene | Vena cardiaca parva | Sammelt Blut von der rechten Herzseite.
anterior cardiac vein | Vordere Herzvene | Vena cardiaca anterior | Kleine Venen der rechten Kammer, die direkt in den Vorhof münden.
anterior interventricular vein | Vordere Zwischenkammervene | Vena interventricularis anterior | Verläuft in der vorderen Furche zwischen den Kammern.
posterior vein of ventricle | Hintere Vene der linken Kammer | Vena ventriculi sinistri posterior | Sammelt Blut aus der Hinterwand der linken Kammer.
marginal vein | Randvene | Vena marginalis | Herzvene am Herzrand.
inferior pulmonary vein | Untere Lungenvene | Vena pulmonalis inferior | Führt sauerstoffreiches Blut aus dem Unterlappen zum linken Vorhof.
superior pulmonary vein | Obere Lungenvene | Vena pulmonalis superior | Führt sauerstoffreiches Blut aus dem Oberlappen zum linken Vorhof.
trunk of pulmonary vein | Lungenvenenstamm | Vena pulmonalis | Mündungsabschnitt einer Lungenvene am linken Vorhof.
dorsal venous arch of foot | Venenbogen des Fußrückens | Arcus venosus dorsalis pedis | Oberflächlicher Venenbogen, aus dem die Rosenvenen entspringen.
dorsal venous network of hand | Venennetz des Handrückens | Rete venosum dorsale manus | Sichtbares Venennetz auf dem Handrücken – häufige Stelle für Venenzugänge.
inferior epigastric vein | Untere Bauchdeckenvene | Vena epigastrica inferior | Begleitvene der unteren Bauchdeckenarterie.
superior epigastric vein | Obere Bauchdeckenvene | Vena epigastrica superior | Begleitvene der oberen Bauchdeckenarterie.
internal thoracic vein | Innere Brustkorbvene | Vena thoracica interna | Begleitvene der inneren Brustkorbarterie.
lateral thoracic vein | Seitliche Brustkorbvene | Vena thoracica lateralis | Sammelt Blut der seitlichen Brustwand.
`;

export const DICT = {};
for (const line of RAW.split('\n')) {
  const l = line.trim();
  if (!l || l.startsWith('#')) continue;
  let noQuiz = false;
  let s = l;
  if (s.endsWith('!')) { noQuiz = true; s = s.slice(0, -1).trim(); }
  const [en, de, la, desc] = s.split('|').map((x) => x.trim());
  DICT[en] = [de, la, desc, !noQuiz];
}

// ---------- Kleine Gefäße: englisch | lateinischer Fachbegriff (deutsch wird die übliche Kurzform A./V./R.) ----------
const VESSELS = `
acromial branch of thoraco-acromial artery | Ramus acromialis arteriae thoracoacromialis
deltoid branch of thoraco-acromial artery | Ramus deltoideus arteriae thoracoacromialis
pectoral branch of thoraco-acromial artery | Rami pectorales arteriae thoracoacromialis
trunk of thoraco-acromial artery | Arteria thoracoacromialis
anterior cecal artery | Arteria caecalis anterior
posterior cecal artery | Arteria caecalis posterior
anterior choroidal artery | Arteria choroidea anterior
posterior medial choroidal artery | Ramus choroideus posterior medialis
anterior circumflex humeral artery | Arteria circumflexa humeri anterior
posterior circumflex humeral artery | Arteria circumflexa humeri posterior
anterior division of renal artery | Ramus anterior arteriae renalis
posterior division of renal artery | Ramus posterior arteriae renalis
inferior segmental branch of renal artery | Arteria segmenti inferioris renis
superior segmental branch of renal artery | Arteria segmenti superioris renis
posterior segmental branch of renal artery | Arteria segmenti posterioris renis
trunk of renal artery | Arteria renalis
ureteric segment of renal artery | Rami ureterici arteriae renalis
anterior inferior pancreaticoduodenal artery | Arteria pancreaticoduodenalis inferior anterior
posterior inferior pancreaticoduodenal artery | Arteria pancreaticoduodenalis inferior posterior
anterior superior pancreaticoduodenal artery | Arteria pancreaticoduodenalis superior anterior
posterior superior pancreaticoduodenal artery | Arteria pancreaticoduodenalis superior posterior
inferior pancreaticoduodenal artery | Arteria pancreaticoduodenalis inferior
anterior parietal artery | Arteria parietalis anterior
posterior parietal artery | Arteria parietalis posterior
anterior spinal artery | Arteria spinalis anterior
anterior temporal artery | Arteria temporalis anterior
polar temporal artery | Arteria temporopolaris
anterior temporal branch of lateral occipital artery | Ramus temporalis anterior arteriae occipitalis lateralis
middle temporal branch of lateral occipital artery | Ramus temporalis intermedius arteriae occipitalis lateralis
set of posterior temporal branches of lateral occipital artery | Rami temporales posteriores arteriae occipitalis lateralis
lateral occipital artery | Arteria occipitalis lateralis
medial occipital artery | Arteria occipitalis medialis
anterior tibial recurrent artery | Arteria recurrens tibialis anterior
anterior ulnar recurrent artery | Arteria recurrens ulnaris (Ramus anterior)
posterior ulnar recurrent artery | Arteria recurrens ulnaris (Ramus posterior)
radial recurrent artery | Arteria recurrens radialis
recurrent interosseous artery | Arteria interossea recurrens
anterolateral central branch of middle cerebral artery | Arteriae centrales anterolaterales
posteromedial central branch of posterior cerebral artery | Arteriae centrales posteromediales
sphenoid part of middle cerebral artery | Pars sphenoidalis arteriae cerebri mediae
insular part of middle cerebral artery | Pars insularis arteriae cerebri mediae
middle temporal branch of middle cerebral artery | Arteria temporalis media
posterior temporal branch of middle cerebral artery | Arteria temporalis posterior
temporo-occipital branch of middle cerebral artery | Arteria temporooccipitalis
trunk of inferior terminal branch of middle cerebral artery | Truncus terminalis inferior arteriae cerebri mediae
branch of middle cerebral artery to angular gyrus | Arteria gyri angularis
precommunicating part of posterior cerebral artery | Pars precommunicalis arteriae cerebri posterioris
postcommunicating part of posterior cerebral artery | Pars postcommunicalis arteriae cerebri posterioris
arcuate artery | Arteria arcuata pedis
arteria princeps pollicis | Arteria princeps pollicis
arteria radialis indicis | Arteria radialis indicis
artery of central sulcus | Arteria sulci centralis
artery of postcentral sulcus | Arteria sulci postcentralis
artery of precentral sulcus | Arteria sulci precentralis
ascending branch of colic artery | Ramus ascendens arteriae colicae sinistrae
descending branch of colic artery | Ramus descendens arteriae colicae sinistrae
ascending branch of inferior branch of ileocolic artery | Ramus ascendens arteriae ileocolicae
ileal branch of inferior branch of ileocolic artery | Ramus ilealis arteriae ileocolicae
bronchial branch of arch of aorta | Ramus bronchialis aortae
callosomarginal artery | Arteria callosomarginalis
intermediomedial branch of callosomarginal artery | Ramus frontalis intermediomedialis
paracentral branch of callosomarginal artery | Arteria paracentralis
posteromedial branch of callosomarginal artery | Ramus frontalis posteromedialis
pericallosal artery | Arteria pericallosa
precuneal branch of pericallosal artery | Arteria precunealis
splenial artery | Ramus splenii corporis callosi
caudal pancreatic artery | Arteria caudae pancreatis
dorsal pancreatic artery | Arteria pancreatica dorsalis
great pancreatic artery | Arteria pancreatica magna
inferior pancreatic artery | Arteria pancreatica inferior
circumflex scapular artery | Arteria circumflexa scapulae
conus artery | Arteria coni arteriosi
conus branch of anterior interventricular branch of coronary artery | Ramus coni arteriosi
deep cervical artery | Arteria cervicalis profunda
superficial cervical artery | Arteria cervicalis superficialis
transverse cervical artery | Arteria transversa colli
deep plantar artery | Arteria plantaris profunda
lateral plantar artery | Arteria plantaris lateralis
medial plantar artery | Arteria plantaris medialis
superficial medial plantar artery | Ramus superficialis arteriae plantaris medialis
plantar arch | Arcus plantaris profundus
plantar metatarsal artery | Arteria metatarsalis plantaris
set of common plantar digital arteries | Arteriae digitales plantares communes
set of plantar digital arteries proper | Arteriae digitales plantares propriae
dorsal digital artery of foot | Arteria digitalis dorsalis pedis
set of dorsal digital arteries | Arteriae digitales dorsales
set of dorsal metacarpal arteries | Arteriae metacarpales dorsales
set of calcaneal branches of posterior tibial artery | Rami calcanei arteriae tibialis posterioris
lateral tarsal artery | Arteria tarsalis lateralis
descending branch of lateral circumflex femoral artery | Ramus descendens arteriae circumflexae femoris lateralis
descending genicular artery | Arteria descendens genus
inferior lateral genicular artery | Arteria inferior lateralis genus
inferior medial genicular artery | Arteria inferior medialis genus
lateral superior genicular artery | Arteria superior lateralis genus
medial superior genicular artery | Arteria superior medialis genus
middle genicular artery | Arteria media genus
diagonal branch of anterior descending branch of coronary artery | Ramus diagonalis
first anterior branch of anterior interventricular branch of coronary artery | Ramus interventricularis anterior (1. Ast)
second anterior branch of anterior interventricular branch of coronary artery | Ramus interventricularis anterior (2. Ast)
third anterior branch of anterior interventricular branch of coronary artery | Ramus interventricularis anterior (3. Ast)
trunk of anterior interventricular branch of coronary artery | Ramus interventricularis anterior
first anterior ventricular branch of coronary artery | Ramus ventricularis anterior
first posterior ventricular branch of coronary artery | Ramus ventricularis posterior
posterior ventricular branch of coronary artery | Ramus ventricularis posterior
first septal branch of posterior interventricular artery | Ramus septalis interventricularis (1.)
second septal branch of posterior interventricular artery | Ramus septalis interventricularis (2.)
septal branch of anterior interventricular artery | Rami interventriculares septales
trunk of branch of coronary artery | Ramus arteriae coronariae
distal perforating artery | Arteria perforans distalis
set of perforating arteries | Arteriae perforantes
dorsal artery of penis | Arteria dorsalis penis
dorsal carpal branch of radial artery | Ramus carpalis dorsalis arteriae radialis
dorsal carpal branch of ulnar artery | Ramus carpalis dorsalis arteriae ulnaris
dorsal scapular artery | Arteria dorsalis scapulae
esophageal artery | Rami oesophageales
set of oesophageal branches of thoracic aorta | Rami oesophageales aortae thoracicae
first common palmar digital artery | Arteria digitalis palmaris communis I
second common palmar digital artery | Arteria digitalis palmaris communis II
third common palmar digital artery | Arteria digitalis palmaris communis III
fourth common palmar digital artery | Arteria digitalis palmaris communis IV
lateral proper palmar digital artery of little finger | Arteria digitalis palmaris propria (Kleinfinger)
lateral proper palmar digital artery of middle finger | Arteria digitalis palmaris propria (Mittelfinger, lateral)
lateral proper palmar digital artery of ring finger | Arteria digitalis palmaris propria (Ringfinger, lateral)
medial proper palmar digital artery of index finger | Arteria digitalis palmaris propria (Zeigefinger, medial)
medial proper palmar digital artery of middle finger | Arteria digitalis palmaris propria (Mittelfinger, medial)
medial proper palmar digital artery of ring finger | Arteria digitalis palmaris propria (Ringfinger, medial)
palmar metacarpal artery | Arteria metacarpalis palmaris
first posterior intercostal artery | Arteria intercostalis posterior I
second posterior intercostal artery | Arteria intercostalis posterior II
posterior intercostal arteries | Arteriae intercostales posteriores
superior intercostal artery | Arteria intercostalis suprema
subcostal artery | Arteria subcostalis
ileal artery | Arteriae ileales
inferior suprarenal artery | Arteria suprarenalis inferior
middle suprarenal artery | Arteria suprarenalis media
inferior ulnar collateral artery | Arteria collateralis ulnaris inferior
superior ulnar collateral artery | Arteria collateralis ulnaris superior
middle collateral branch of deep brachial artery | Arteria collateralis media
radial collateral branch of deep brachial artery | Arteria collateralis radialis
lateral frontobasal artery | Arteria frontobasalis lateralis
medial frontobasal artery | Arteria frontobasalis medialis
prefrontal artery | Arteria prefrontalis
lobe branch of hepatic artery | Ramus lobaris arteriae hepaticae
trunk of hepatic artery | Arteria hepatica
trunk of gastroduodenal artery | Arteria gastroduodenalis
trunk of superior mesenteric artery | Arteria mesenterica superior
lateral branch of pontine artery | Arteriae pontis (Rami laterales)
medial branch of pontine artery | Arteriae pontis (Rami mediales)
marginal colic artery | Arteria marginalis coli
musculophrenic artery | Arteria musculophrenica
superficial epigastric artery | Arteria epigastrica superficialis
anterior inferior cerebellar artery | Arteria inferior anterior cerebelli
posterior inferior cerebellar artery | Arteria inferior posterior cerebelli
superior cerebellar artery | Arteria superior cerebelli
lateral branch of superior cerebellar artery | Ramus lateralis arteriae superioris cerebelli
medial branch of superior cerebellar artery | Ramus medialis arteriae superioris cerebelli
superior vermian branch of medial branch of superior cerebellar artery | Ramus vermis superior
branch of anterior choroidal artery to posterior limb of internal capsule | Rami capsulae internae
hypothalamic branch of posterior communicating artery | Ramus hypothalamicus arteriae communicantis posterioris
thalamogeniculate artery | Arteria thalamogeniculata
thalamoperforating artery | Arteria thalamoperforans
variant artery | Arteria variabilis
anterior circumflex humeral vein | Vena circumflexa humeri anterior
ascending lumbar vein | Vena lumbalis ascendens
lumbar vein | Vena lumbalis
circumflex scapular vein | Vena circumflexa scapulae
colic vein | Vena colica
middle colic vein | Vena colica media
ileocolic vein | Vena ileocolica
ileal vein | Venae ileales
sigmoid vein | Venae sigmoideae
gastric vein | Vena gastrica
gastroepiploic vein | Vena gastroomentalis
pancreaticoduodenal vein | Vena pancreaticoduodenalis
superior rectal vein | Vena rectalis superior
common palmar digital vein | Vena digitalis palmaris communis
proper palmar digital vein of index finger | Vena digitalis palmaris propria (Zeigefinger)
proper palmar digital vein of little finger | Vena digitalis palmaris propria (Kleinfinger)
proper palmar digital vein of middle finger | Vena digitalis palmaris propria (Mittelfinger)
proper palmar digital vein of ring finger | Vena digitalis palmaris propria (Ringfinger)
deep dorsal vein of penis | Vena dorsalis profunda penis
superficial dorsal vein of penis | Venae dorsales superficiales penis
deep palmar venous arch | Arcus venosus palmaris profundus
superficial palmar venous arch | Arcus venosus palmaris superficialis
dorsal metacarpal vein | Venae metacarpales dorsales
palmar metacarpal vein | Venae metacarpales palmares
plantar metatarsal vein | Venae metatarsales plantares
plantar venous arch of foot | Arcus venosus plantaris
tributary of plantar venous arch | Zufluss des Arcus venosus plantaris
set of plantar digital veins | Venae digitales plantares
set of dorsal digital veins | Venae digitales dorsales
set of perforating veins | Venae perforantes
genicular vein | Venae genus
iliolumbar vein | Vena iliolumbalis
inferior gluteal vein | Vena glutea inferior
superior gluteal vein | Vena glutea superior
internal pudendal vein | Vena pudenda interna
tributary of internal pudendal vein | Zufluss der Vena pudenda interna
tributary of superficial external pudendal vein | Zufluss der Vena pudenda externa
lateral circumflex femoral vein | Vena circumflexa femoris lateralis
medial circumflex femoral vein | Vena circumflexa femoris medialis
lateral sacral vein | Vena sacralis lateralis
median sacral vein | Vena sacralis mediana
medial brachial vein | Vena brachialis medialis
musculophrenic vein | Venae musculophrenicae
obturator vein | Vena obturatoria
radial vein | Venae radiales
ulnar vein | Venae ulnares
set of anterior intercostal veins | Venae intercostales anteriores
subcostal vein | Vena subcostalis
subscapular vein | Vena subscapularis
superficial epigastric vein | Vena epigastrica superficialis
superior intercostal vein | Vena intercostalis superior
inferior phrenic vein | Vena phrenica inferior
superior phrenic vein | Venae phrenicae superiores
suprascapular vein | Vena suprascapularis
thoracodorsal vein | Vena thoracodorsalis
tributary of middle hepatic vein | Zufluss der Vena hepatica intermedia
trunk of apical segmental vein | Ramus apicalis venae pulmonalis
`;
for (const line of VESSELS.split('\n')) {
  const l = line.trim(); if (!l) continue;
  const [en, la] = l.split('|').map((x) => x.trim());
  if (DICT[en]) continue;
  const short = la.replace(/^Arteriae /, 'Aa. ').replace(/^Arteria /, 'A. ').replace(/^Venae /, 'Vv. ').replace(/^Vena /, 'V. ').replace(/^Rami /, 'Rr. ').replace(/^Ramus /, 'R. ');
  DICT[en] = [short, la.startsWith('Zufluss') ? '' : la, undefined, false];
}

// ---------- Ergänzungen ----------
const EXTRA = `
skin | Haut | Cutis | Größtes Organ des Körpers (bis zu 2 m²). Sie schützt vor Keimen, Strahlung und Austrocknung, regelt die Temperatur und enthält Sinnesrezeptoren.
hair of head | Kopfhaar | Capilli | Kopfhaare schützen vor Sonne und Kälte. Ein Mensch hat etwa 100.000 davon. !
hair of trunk | Rumpfbehaarung | Pili | Körperbehaarung des Rumpfes. !
eyebrow | Augenbraue | Supercilium | Leitet Schweiß und Regen von den Augen weg und dient der Mimik. !
pubic hair | Schambehaarung | Pubes | Behaarung der Schamregion. !
lip | Lippe | Labium oris | Bewegliche Begrenzung der Mundöffnung mit sehr vielen Tastrezeptoren. !
epiglottis | Kehldeckel | Epiglottis | Blattförmiger elastischer Knorpel, der beim Schlucken den Kehlkopf verschließt, damit keine Nahrung in die Luftröhre gelangt.
linea alba | Weiße Linie | Linea alba | Sehnige Mittellinie der Bauchwand zwischen den beiden geraden Bauchmuskeln. !
hyo-epiglottic ligament | Ligamentum hyoepiglotticum | Ligamentum hyoepiglotticum | Band zwischen Zungenbein und Kehldeckel. !
median cricothyroid ligament | Ligamentum cricothyroideum medianum | Ligamentum cricothyroideum medianum | Band zwischen Ring- und Schildknorpel – Zugangsort für eine Notfall-Koniotomie. !
tentorium cerebelli | Kleinhirnzelt | Tentorium cerebelli | Zeltförmige Duraplatte zwischen Großhirn und Kleinhirn. !
short ciliary nerve | Kurze Ziliarnerven | Nervi ciliares breves | Feine Nerven vom Ziliarganglion zum Augapfel. !
parenchyma of pancreas | Bauchspeicheldrüse | Pancreas | Drüse hinter dem Magen mit zwei Aufgaben: Verdauungsenzyme für den Darm und Hormone wie Insulin für den Blutzucker.
`;
for (const line of EXTRA.split('\n')) {
  let l = line.trim(); if (!l) continue;
  let noQuiz = false; if (l.endsWith('!')) { noQuiz = true; l = l.slice(0, -1).trim(); }
  const [en, de, la, desc] = l.split('|').map((x) => x.trim());
  DICT[en] = [de, la, desc, !noQuiz];
}
