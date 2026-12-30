// Une ligne = une question : Question|bonne réponse|cinq mauvaises réponses
// Un ~ au début : question jamais posée en mode « à écrire » (plusieurs réponses possibles).
// Trois blocs par thème : facile (Poussin), moyen (Poule), difficile (Coq).
// Pour en ajouter : écrire de nouvelles lignes à la FIN d'un bloc.
window.QUESTIONS = {
geo: [`
Quelle est la capitale de l'Italie ?|Rome|Milan|Naples|Venise|Florence|Turin
Dans quel pays se trouvent les pyramides de Gizeh ?|Égypte|Mexique|Pérou|Maroc|Tunisie|Turquie
Quel est le plus grand océan du monde ?|Pacifique|Atlantique|Indien|Arctique|Austral|Méditerranée
Quel fleuve traverse Paris ?|La Seine|La Loire|Le Rhône|La Garonne|La Marne|Le Rhin
Sur quel continent se trouve le Brésil ?|Amérique du Sud|Afrique|Europe|Océanie|Asie|Amérique du Nord
Quel pays a la forme d'une botte ?|Italie|Grèce|Portugal|Norvège|Croatie|Danemark
Quelle est la plus haute montagne du monde ?|L'Everest|Le mont Blanc|Le Kilimandjaro|Le K2|L'Aconcagua|Le mont Fuji
Quelle est la capitale de l'Espagne ?|Madrid|Barcelone|Séville|Valence|Bilbao|Grenade
Quel est le plus grand pays du monde en superficie ?|Russie|Canada|Chine|États-Unis|Brésil|Inde
Dans quelle ville se trouve Big Ben ?|Londres|Dublin|New York|Édimbourg|Manchester|Bruxelles
Quelle ville française est surnommée la cité phocéenne ?|Marseille|Nice|Toulon|Montpellier|Bordeaux|Perpignan
Quel pays a une feuille d'érable sur son drapeau ?|Canada|Suède|Japon|Australie|Autriche|Norvège
Quelle mer borde la Côte d'Azur ?|Méditerranée|Mer du Nord|Manche|Mer Noire|Océan Atlantique|Mer Baltique
Quelle est la capitale de l'Allemagne ?|Berlin|Munich|Hambourg|Francfort|Cologne|Bonn
Dans quelle ville se trouve la tour Eiffel ?|Paris|Lyon|Bordeaux|Lille|Nantes|Strasbourg
Quelle est la capitale du Portugal ?|Lisbonne|Porto|Faro|Coimbra|Braga|Madrid
Quel pays est célèbre pour ses kangourous ?|Australie|Afrique du Sud|Brésil|Inde|Kenya|Canada
Dans quelle ville se trouve la statue de la Liberté la plus célèbre ?|New York|Washington|Chicago|Boston|Miami|Los Angeles
Quelle est la capitale de la Belgique ?|Bruxelles|Anvers|Liège|Gand|Bruges|Namur
Quel grand désert couvre le nord de l'Afrique ?|Sahara|Gobi|Kalahari|Atacama|Namib|Néguev
Quelle île française est surnommée l'île de Beauté ?|La Corse|La Réunion|La Martinique|Oléron|Ré|Belle-Île
Quelle est la capitale du Japon ?|Tokyo|Kyoto|Osaka|Hiroshima|Séoul|Nagoya
Quel est le plus haut sommet des Alpes ?|Le mont Blanc|Le Cervin|La Meije|Le mont Rose|L'Eiger|Le Ventoux
De quel pays Athènes est-elle la capitale ?|Grèce|Chypre|Italie|Turquie|Malte|Albanie
Quelle ville italienne se visite en gondole ?|Venise|Rome|Milan|Naples|Florence|Bari
Quel tunnel relie la France à l'Angleterre ?|Le tunnel sous la Manche|Le tunnel du Mont-Blanc|Le tunnel du Fréjus|Le tunnel du Gothard|Le tunnel de Tende|Le tunnel du Somport
`,`
Quelle est la capitale de l'Australie ?|Canberra|Sydney|Melbourne|Perth|Brisbane|Adélaïde
Quel est le chef-lieu du département de la Meuse ?|Bar-le-Duc|Verdun|Commercy|Metz|Saint-Mihiel|Nancy
Quel détroit sépare l'Espagne du Maroc ?|Gibraltar|Bosphore|Ormuz|Béring|Magellan|Pas-de-Calais
Quelle est la capitale du Canada ?|Ottawa|Toronto|Montréal|Vancouver|Québec|Calgary
Dans quel pays se trouve le Machu Picchu ?|Pérou|Bolivie|Chili|Équateur|Colombie|Mexique
Quel est le plus long fleuve de France ?|La Loire|Le Rhône|La Seine|La Garonne|La Meuse|La Dordogne
Quelle est la capitale de la Turquie ?|Ankara|Istanbul|Izmir|Antalya|Bursa|Adana
Sur quelle île se trouve l'Etna ?|Sicile|Sardaigne|Crète|Corse|Malte|Santorin
Quel pays est entièrement entouré par l'Afrique du Sud ?|Lesotho|Botswana|Namibie|Zimbabwe|Mozambique|Eswatini
Quelle est la capitale de la Nouvelle-Zélande ?|Wellington|Auckland|Christchurch|Hamilton|Dunedin|Queenstown
Quelle chaîne de montagnes sépare la France de l'Espagne ?|Les Pyrénées|Les Alpes|Le Jura|Les Vosges|Le Massif central|Les Apennins
~Dans quel pays peut-on visiter la ville de Pétra ?|Jordanie|Liban|Tunisie|Syrie|Égypte|Irak
~Quelle ville est traversée par le Danube ?|Budapest|Prague|Varsovie|Munich|Cracovie|Zurich
Quelle est la capitale de la Suisse ?|Berne|Genève|Zurich|Lausanne|Bâle|Lucerne
Quelle est la capitale du Maroc ?|Rabat|Casablanca|Marrakech|Fès|Tanger|Agadir
Quelle est la capitale du Brésil ?|Brasilia|Rio de Janeiro|São Paulo|Salvador|Recife|Manaus
Quel canal relie la mer Rouge à la Méditerranée ?|Le canal de Suez|Le canal de Panama|Le canal de Corinthe|Le canal de Kiel|Le canal du Midi|Le canal Albert
Quelle est la capitale de l'Irlande ?|Dublin|Belfast|Cork|Galway|Limerick|Cardiff
Quel est le plus petit État du monde ?|Le Vatican|Monaco|Saint-Marin|Malte|Andorre|Le Liechtenstein
Quel pays a pour capitale Helsinki ?|Finlande|Norvège|Suède|Danemark|Estonie|Islande
Quelle est la préfecture du Finistère ?|Quimper|Brest|Morlaix|Lorient|Rennes|Vannes
Dans quel pays se trouve le temple d'Angkor Vat ?|Cambodge|Thaïlande|Laos|Vietnam|Birmanie|Indonésie
Quelle ville est à cheval sur l'Europe et l'Asie ?|Istanbul|Athènes|Sofia|Ankara|Tbilissi|Odessa
Quelle est la capitale de la Pologne ?|Varsovie|Cracovie|Gdansk|Poznan|Lodz|Prague
Quel fleuve traverse Londres ?|La Tamise|La Severn|La Mersey|La Clyde|Le Shannon|La Tyne
Quel est le plus grand pays d'Afrique en superficie ?|Algérie|Soudan|Égypte|Nigeria|Libye|Tchad
`,`
Quelle est la capitale du Kazakhstan ?|Astana|Almaty|Tachkent|Bichkek|Douchanbé|Achgabat
Quel est le plus petit pays d'Afrique continentale ?|Gambie|Eswatini|Djibouti|Togo|Bénin|Rwanda
Quel pays a pour capitale Paramaribo ?|Suriname|Guyana|Paraguay|Belize|Honduras|Guinée équatoriale
Quel est le lac le plus profond du monde ?|Baïkal|Tanganyika|Supérieur|Victoria|Titicaca|Malawi
Quelle est la capitale du Bhoutan ?|Thimphou|Katmandou|Dacca|Naypyidaw|Colombo|Vientiane
~Quel fleuve se jette dans la mer Caspienne ?|La Volga|Le Danube|Le Don|Le Dniepr|Le Rhin|Le Dniestr
Quel est le point culminant de l'Afrique ?|Le Kilimandjaro|Le mont Kenya|Le Toubkal|Le mont Cameroun|Le mont Stanley|Le Ras Dashen
Quel pays possède le plus de fuseaux horaires, outre-mer compris ?|France|Russie|États-Unis|Royaume-Uni|Chine|Australie
Quelle est la capitale du Burkina Faso ?|Ouagadougou|Bamako|Niamey|Lomé|Accra|Dakar
À quel pays appartient l'île de Pâques ?|Chili|Pérou|Équateur|Nouvelle-Zélande|Colombie|Polynésie française
Quel est le chef-lieu de la Lozère ?|Mende|Rodez|Aurillac|Privas|Le Puy-en-Velay|Millau
Quel désert s'étend entre la Mongolie et la Chine ?|Gobi|Thar|Karakoum|Atacama|Kalahari|Namib
Quelle est la capitale de la Slovénie ?|Ljubljana|Bratislava|Zagreb|Sarajevo|Skopje|Podgorica
Quelle est la capitale de la Mongolie ?|Oulan-Bator|Astana|Bichkek|Lhassa|Pékin|Irkoutsk
Quelle est la capitale du Vietnam ?|Hanoï|Hô Chi Minh-Ville|Hué|Da Nang|Vientiane|Phnom Penh
Quelle est la capitale de Madagascar ?|Antananarivo|Toamasina|Mahajanga|Antsirabe|Port-Louis|Moroni
Quel est le plus haut sommet d'Amérique du Sud ?|L'Aconcagua|Le Chimborazo|Le Huascarán|Le Cotopaxi|L'Illimani|Le Fitz Roy
Quelle est la capitale de l'Islande ?|Reykjavik|Akureyri|Nuuk|Tórshavn|Keflavik|Oslo
Dans quel archipel se trouve Ténérife ?|Les Canaries|Les Baléares|Les Açores|Madère|Le Cap-Vert|Les Cyclades
Quel pays a pour capitale Tallinn ?|Estonie|Lettonie|Lituanie|Finlande|Biélorussie|Moldavie
Quel détroit sépare l'Alaska de la Sibérie ?|Béring|Magellan|Hudson|Davis|Danemark|Ormuz
Quelle est la capitale de l'Éthiopie ?|Addis-Abeba|Asmara|Nairobi|Khartoum|Mogadiscio|Djibouti
Quel est le chef-lieu de la Creuse ?|Guéret|Aubusson|Tulle|Limoges|Montluçon|Châteauroux
Quelles chutes se trouvent entre la Zambie et le Zimbabwe ?|Les chutes Victoria|Les chutes d'Iguazú|Les chutes du Niagara|Le Salto Ángel|Les chutes de Boyoma|Les chutes de Gullfoss
Quelle est la capitale de l'Uruguay ?|Montevideo|Asunción|Buenos Aires|Punta del Este|La Paz|Santiago
Dans quel pays se trouve la ville de Tombouctou ?|Mali|Niger|Mauritanie|Sénégal|Tchad|Burkina Faso
`],
hist: [`
En quelle année a été prise la Bastille ?|1789|1515|1815|1914|1804|1848
Quel empereur français a perdu à Waterloo ?|Napoléon Ier|Napoléon III|Charlemagne|Clovis|Jules César|Louis-Philippe
Quel roi était surnommé le Roi-Soleil ?|Louis XIV|Louis XVI|François Ier|Henri IV|Louis XV|Charles X
En quelle année a commencé la Première Guerre mondiale ?|1914|1918|1939|1870|1916|1905
Qui a marché le premier sur la Lune ?|Neil Armstrong|Buzz Aldrin|Youri Gagarine|Thomas Pesquet|Michael Collins|John Glenn
Quel chef gaulois a affronté César à Alésia ?|Vercingétorix|Astérix|Clovis|Brennus|Ambiorix|Spartacus
Quel paquebot a coulé en 1912 après avoir heurté un iceberg ?|Le Titanic|Le France|Le Normandie|Le Queen Mary|Le Lusitania|Le Bismarck
Quelle reine d'Égypte a aimé Jules César ?|Cléopâtre|Néfertiti|Hatchepsout|Isis|Nefertari|Bérénice
Quel mur est tombé en novembre 1989 ?|Le mur de Berlin|La muraille de Chine|Le mur d'Hadrien|Le mur de l'Atlantique|Le mur des Lamentations|Le mur de Belfast
Quel navigateur a atteint l'Amérique en 1492 ?|Christophe Colomb|Vasco de Gama|Magellan|Jacques Cartier|Marco Polo|James Cook
Quelle héroïne française a délivré Orléans ?|Jeanne d'Arc|Sainte Geneviève|Marie Curie|Aliénor d'Aquitaine|Jeanne Hachette|Catherine de Médicis
Comment appelle-t-on les combattants des arènes romaines ?|Gladiateurs|Samouraïs|Mousquetaires|Hoplites|Légionnaires|Vikings
En quelle année s'est terminée la Seconde Guerre mondiale ?|1945|1940|1918|1950|1944|1939
Quel empereur s'est fait sacrer à Notre-Dame en 1804 ?|Napoléon Ier|Charlemagne|Napoléon III|Louis XVIII|Clovis|Charles X
Quel roi de France a été guillotiné en 1793 ?|Louis XVI|Louis XIV|Louis XV|Charles X|Henri IV|François Ier
Quelle reine était l'épouse de Louis XVI ?|Marie-Antoinette|Catherine de Médicis|Joséphine|Anne d'Autriche|Marie Leszczynska|Aliénor d'Aquitaine
Quel général a lancé l'appel du 18 juin 1940 ?|Charles de Gaulle|Philippe Pétain|Leclerc|Joffre|Foch|Giraud
Quel peuple a construit les pyramides de Gizeh ?|Les Égyptiens|Les Romains|Les Grecs|Les Mayas|Les Perses|Les Vikings
Quel peuple venu du Nord naviguait en drakkar ?|Les Vikings|Les Huns|Les Gaulois|Les Francs|Les Celtes|Les Wisigoths
Dans quel château Louis XIV a-t-il installé sa cour ?|Versailles|Chambord|Chenonceau|Fontainebleau|Amboise|Vincennes
En quelle année l'homme a-t-il marché sur la Lune ?|1969|1959|1975|1962|1981|1965
Quel dictateur dirigeait l'Allemagne nazie ?|Adolf Hitler|Benito Mussolini|Joseph Staline|Franco|Salazar|Bismarck
Comment s'appelaient les soldats français des tranchées ?|Les poilus|Les grognards|Les hussards|Les zouaves|Les bleuets|Les mousquetaires
Quel général romain a franchi le Rubicon avec son armée ?|Jules César|Néron|Auguste|Caligula|Trajan|Titus
Quel jour férié célèbre l'armistice de 1918 ?|Le 11 novembre|Le 8 mai|Le 14 juillet|Le 1er mai|Le 15 août|Le 1er novembre
Quel héros anglais volait aux riches pour donner aux pauvres ?|Robin des Bois|Ivanhoé|Lancelot|Guillaume Tell|Barbe Noire|Dick Turpin
`,`
Qui était roi de France lors de la bataille de Marignan ?|François Ier|Louis XI|Henri II|Charles VII|Louis XII|Charles VIII
En quelle année Charlemagne est-il couronné empereur ?|800|496|987|1066|732|1214
Quelle bataille de la Meuse a duré environ 300 jours en 1916 ?|Verdun|La Somme|La Marne|Ypres|Le Chemin des Dames|Bouvines
Quel ministre a porté l'abolition de la peine de mort en 1981 ?|Robert Badinter|Simone Veil|Jack Lang|Jacques Delors|Robert Schuman|Michel Rocard
Quel président américain a été assassiné à Dallas en 1963 ?|John F. Kennedy|Abraham Lincoln|Richard Nixon|Harry Truman|Ronald Reagan|Franklin Roosevelt
En quelle année les Françaises ont-elles obtenu le droit de vote ?|1944|1918|1936|1968|1946|1958
Quel édit de 1598 accordait des droits aux protestants ?|L'édit de Nantes|L'édit de Milan|L'édit de Paris|L'édit de Fontainebleau|L'édit de Villers-Cotterêts|L'édit de Caracalla
Quelle dynastie a régné sur la Russie jusqu'en 1917 ?|Les Romanov|Les Habsbourg|Les Tudor|Les Bourbons|Les Windsor|Les Hohenzollern
Qui fut le premier homme dans l'espace ?|Youri Gagarine|Neil Armstrong|John Glenn|Alan Shepard|Buzz Aldrin|Alexeï Leonov
Quelle ville a été ensevelie par le Vésuve en 79 ?|Pompéi|Carthage|Syracuse|Ostie|Paestum|Naples
Quel roi d'Angleterre a eu six épouses ?|Henri VIII|Richard III|Charles Ier|Georges V|Édouard VI|Jacques Ier
Sous quel président est-on passé du septennat au quinquennat ?|Jacques Chirac|François Mitterrand|Nicolas Sarkozy|Georges Pompidou|Valéry Giscard d'Estaing|Charles de Gaulle
Quelle guerre a opposé le Nord et le Sud des États-Unis ?|La guerre de Sécession|La guerre d'Indépendance|La guerre de Crimée|La guerre de Cent Ans|La guerre de Corée|La guerre hispano-américaine
En quelle année a eu lieu le débarquement de Normandie ?|1944|1943|1945|1942|1940|1941
Quelle ministre a fait voter la loi sur l'IVG en 1975 ?|Simone Veil|Édith Cresson|Françoise Giroud|Élisabeth Guigou|Gisèle Halimi|Lucie Aubrac
Quel roi a signé l'édit de Nantes ?|Henri IV|Louis XIII|François Ier|Henri III|Louis XIV|Charles IX
Quel roi franc aurait été baptisé à Reims par saint Remi ?|Clovis|Dagobert|Childéric|Charles Martel|Pépin le Bref|Mérovée
Qui a mené l'Inde à l'indépendance par la non-violence ?|Gandhi|Nehru|Jinnah|Tagore|Ambedkar|Bose
Quel président sud-africain a passé 27 ans en prison ?|Nelson Mandela|Thabo Mbeki|Desmond Tutu|Steve Biko|Frederik de Klerk|Jacob Zuma
Quel cardinal était le principal ministre de Louis XIII ?|Richelieu|Mazarin|Fleury|Dubois|Retz|Wolsey
Quel traité a mis fin à la Première Guerre mondiale avec l'Allemagne ?|Versailles|Trianon|Sèvres|Rome|Maastricht|Vienne
Quel préfet a transformé Paris sous Napoléon III ?|Haussmann|Poubelle|Rambuteau|Vauban|Garnier|Papon
Qui fut la première femme à recevoir un prix Nobel ?|Marie Curie|Irène Joliot-Curie|Bertha von Suttner|Selma Lagerlöf|Mère Teresa|Rosalind Franklin
Quel ingénieur militaire a fortifié la France de Louis XIV ?|Vauban|Colbert|Louvois|Le Nôtre|Mansart|Turenne
Quel ministre a rendu l'école gratuite et obligatoire en France ?|Jules Ferry|Léon Gambetta|Georges Clemenceau|Jean Jaurès|François Guizot|Victor Duruy
Quelle guerre a duré de 1337 à 1453 ?|La guerre de Cent Ans|La guerre de Trente Ans|La guerre de Sept Ans|La guerre des Deux-Roses|La première croisade|La guerre de Succession d'Espagne
`,`
Quel traité a partagé l'empire de Charlemagne en 843 ?|Verdun|Troyes|Utrecht|Westphalie|Versailles|Aix-la-Chapelle
En quelle année Constantinople est-elle prise par les Ottomans ?|1453|1204|1492|1571|1517|1348
Quel régime dirige la France de 1795 à 1799 ?|Le Directoire|Le Consulat|L'Empire|La Restauration|La Convention|La Commune
Quel roi de France est mort après un tournoi en 1559 ?|Henri II|François II|Charles IX|Louis XII|Henri III|François Ier
En quelle année a eu lieu la bataille d'Hastings ?|1066|1214|1346|1415|1099|1180
Qui a été le premier président de la République française ?|Louis-Napoléon Bonaparte|Adolphe Thiers|Mac Mahon|Jules Grévy|Sadi Carnot|Félix Faure
Quel général carthaginois a franchi les Alpes ?|Hannibal|Scipion|Hamilcar|Hasdrubal|Hannon|Massinissa
Où fut arrêté Louis XVI lors de sa fuite en 1791 ?|Varennes|Valmy|Sainte-Menehould|Montmédy|Reims|Châlons
Quelle bataille navale de 1805 a vu mourir l'amiral Nelson ?|Trafalgar|Aboukir|Lépante|Camaret|Waterloo|Austerlitz
Qui était le premier roi capétien ?|Hugues Capet|Robert le Pieux|Philippe Auguste|Pépin le Bref|Clovis|Louis le Gros
Quel empereur romain a fait construire un mur au nord de l'Angleterre ?|Hadrien|Néron|Auguste|Constantin|Trajan|Marc Aurèle
Quelle année marque la chute de l'Empire romain d'Occident ?|476|410|313|529|330|632
Quel pharaon a tenté d'imposer le culte d'Aton ?|Akhenaton|Ramsès II|Khéops|Séthi Ier|Toutânkhamon|Thoutmôsis III
En quelle année Louis XIV a-t-il révoqué l'édit de Nantes ?|1685|1598|1715|1661|1643|1701
Quel chef franc a arrêté une armée omeyyade à Poitiers en 732 ?|Charles Martel|Charlemagne|Clovis|Roland|Pépin le Bref|Eudes de Paris
Quel président du Conseil dirigeait le Front populaire en 1936 ?|Léon Blum|Édouard Daladier|Jean Jaurès|Édouard Herriot|Maurice Thorez|Pierre Laval
Quelle révolutionnaire a rédigé la Déclaration des droits de la femme en 1791 ?|Olympe de Gouges|Charlotte Corday|Madame Roland|Louise Michel|Théroigne de Méricourt|George Sand
Qui a assassiné Marat dans son bain ?|Charlotte Corday|Olympe de Gouges|Robespierre|Danton|Ravaillac|Madame Roland
Qui a assassiné Henri IV en 1610 ?|Ravaillac|Jacques Clément|Damiens|Cadoudal|Concini|Caserio
En quelle année le mur de Berlin a-t-il été construit ?|1961|1945|1949|1953|1968|1956
Quel empire avait Cuzco pour capitale ?|L'Empire inca|L'Empire aztèque|L'Empire maya|L'Empire olmèque|L'Empire toltèque|L'Empire mochica
Quel navigateur portugais a relié l'Europe à l'Inde par la mer en 1498 ?|Vasco de Gama|Magellan|Bartolomeu Dias|Pedro Cabral|Amerigo Vespucci|Henri le Navigateur
Quel roi a perdu la bataille d'Azincourt, sans y être présent, en 1415 ?|Charles VI|Charles VII|Jean le Bon|Philippe VI|Louis XI|Charles V
Quelle bataille Napoléon a-t-il gagnée le 2 décembre 1805 ?|Austerlitz|Iéna|Wagram|Marengo|Friedland|Eylau
De quoi l'Église est-elle séparée en France par la loi de 1905 ?|De l'État|De l'école|De l'armée|De la justice|De la presse|De la mairie
Quelle impératrice de Russie a renversé son mari Pierre III ?|Catherine II|Élisabeth Ire|Anne Ire|Alexandra|Catherine Ire|Marie Feodorovna
`],
sci: [`
Combien de planètes compte le système solaire ?|8|7|9|10|6|12
Quelle planète est surnommée la planète rouge ?|Mars|Vénus|Jupiter|Mercure|Saturne|Neptune
Quelle est la formule de l'eau ?|H2O|CO2|O2|NaCl|HCl|CH4
Combien de côtés a un hexagone ?|6|5|7|8|9|4
Quel organe pompe le sang ?|Le cœur|Le foie|Les poumons|Les reins|L'estomac|Le cerveau
À quelle température l'eau bout-elle au niveau de la mer ?|100 °C|90 °C|80 °C|120 °C|70 °C|150 °C
Combien font 7 fois 8 ?|56|54|64|48|58|63
Quel gaz respirons-nous pour vivre ?|Oxygène|Hélium|Hydrogène|Méthane|Azote|Néon
Quelle est l'étoile la plus proche de la Terre ?|Le Soleil|Sirius|L'étoile Polaire|Proxima du Centaure|Bételgeuse|Véga
Combien de minutes y a-t-il dans deux heures et demie ?|150|120|130|180|140|160
Qui est célèbre pour la formule E=mc² ?|Albert Einstein|Isaac Newton|Galilée|Louis Pasteur|Nikola Tesla|Charles Darwin
Combien de dents a un adulte, dents de sagesse comprises ?|32|28|30|36|24|34
Comment s'appelle le satellite naturel de la Terre ?|La Lune|Titan|Europe|Phobos|Io|Ganymède
Quel est le résultat de 9 fois 9 ?|81|72|90|99|89|64
Combien de jours compte une année bissextile ?|366|365|364|367|360|368
Quel instrument sert à observer les étoiles ?|Le télescope|Le microscope|Le périscope|Le stéthoscope|Le baromètre|Le sismographe
Quelle planète est entourée de grands anneaux bien visibles ?|Saturne|Mars|Vénus|Mercure|Jupiter|La Terre
Combien de côtés a un triangle ?|3|4|5|6|2|8
À quelle température l'eau gèle-t-elle ?|0 °C|10 °C|-10 °C|4 °C|-18 °C|5 °C
Avec quel organe respire-t-on ?|Les poumons|Le foie|Les reins|La rate|Le pancréas|L'estomac
Combien de grammes y a-t-il dans un kilogramme ?|1000|100|10|10000|500|1024
Quelle force nous retient au sol ?|La gravité|Le magnétisme|L'inertie|Le frottement|La pression|L'électricité
Quel instrument mesure la température ?|Le thermomètre|Le baromètre|L'altimètre|Le chronomètre|L'anémomètre|Le tachymètre
Combien de zéros y a-t-il dans un million ?|6|5|7|3|9|4
Quel savant français a mis au point le vaccin contre la rage ?|Louis Pasteur|Pierre Curie|Lavoisier|Ampère|Claude Bernard|Laennec
Combien de sens compte-t-on traditionnellement chez l'humain ?|5|4|6|7|3|8
`,`
Quel est le symbole chimique de l'or ?|Au|Or|Ag|Go|Or2|Fe
Quelle est la plus grande planète du système solaire ?|Jupiter|Saturne|Neptune|Uranus|La Terre|Mars
Quel est l'os le plus long du corps humain ?|Le fémur|Le tibia|L'humérus|Le péroné|Le radius|Le sternum
Quel gaz compose environ 78 % de l'air ?|Azote|Oxygène|Argon|Dioxyde de carbone|Hélium|Vapeur d'eau
Qui a découvert la pénicilline ?|Alexander Fleming|Louis Pasteur|Marie Curie|Robert Koch|Edward Jenner|Claude Bernard
Quelle est la racine carrée de 169 ?|13|12|14|17|11|19
Quel savant a énoncé la loi de la gravitation universelle ?|Isaac Newton|Copernic|Archimède|Blaise Pascal|Kepler|Galilée
Combien de chromosomes possède normalement une cellule humaine ?|46|23|44|48|42|52
Quelle unité mesure la tension électrique ?|Le volt|L'ampère|Le watt|L'ohm|Le joule|Le newton
Quel organe produit l'insuline ?|Le pancréas|Le foie|La rate|La thyroïde|L'estomac|Le rein
Quel métal est liquide à température ambiante ?|Le mercure|Le plomb|L'étain|Le zinc|Le cuivre|L'argent
Comment appelle-t-on un angle de plus de 90° et de moins de 180° ?|Obtus|Aigu|Droit|Plat|Rentrant|Nul
Quelle vitamine notre peau fabrique-t-elle au soleil ?|Vitamine D|Vitamine C|Vitamine A|Vitamine K|Vitamine E|Vitamine B12
Quel est le symbole chimique du fer ?|Fe|Fr|F|Ir|Fi|Fm
Quelle planète est la plus proche du Soleil ?|Mercure|Vénus|Mars|La Terre|Jupiter|Saturne
Combien de degrés y a-t-il dans la somme des angles d'un triangle ?|180|90|360|270|120|200
Quel est le plus grand organe du corps humain ?|La peau|Le foie|L'intestin|Le cerveau|Le poumon|Le cœur
Quel processus permet aux plantes de fabriquer leur matière grâce à la lumière ?|La photosynthèse|La fermentation|La respiration|L'osmose|La germination|La transpiration
Quel appareil mesure la pression atmosphérique ?|Le baromètre|Le thermomètre|L'hygromètre|Le voltmètre|L'anémomètre|Le pluviomètre
Quel est le nombre pi arrondi à deux décimales ?|3,14|3,41|3,12|3,16|2,72|1,62
Quel scientifique a écrit L'Origine des espèces ?|Charles Darwin|Gregor Mendel|Lamarck|Buffon|Carl von Linné|Alfred Wallace
Quel gaz est utilisé dans les ballons qui flottent ?|L'hélium|L'argon|L'oxygène|Le néon|L'azote|Le dioxyde de carbone
Quelles cellules transportent l'oxygène dans le sang ?|Les globules rouges|Les globules blancs|Les plaquettes|Les neurones|Les lymphocytes|Les ovocytes
Combien d'os environ possède un adulte ?|206|150|300|106|256|412
Quelle est la planète la plus chaude du système solaire ?|Vénus|Mercure|Mars|Jupiter|La Terre|Saturne
Qui a affirmé que la Terre tournait et fut jugé en 1633 ?|Galilée|Copernic|Giordano Bruno|Kepler|Newton|Ptolémée
`,`
Quel est le symbole chimique du tungstène ?|W|Tu|Tg|T|Ts|Tn
Combien de temps met environ la lumière du Soleil pour nous atteindre ?|8 minutes|8 secondes|1 heure|1 journée|1 minute|30 minutes
Quel est l'élément le plus abondant de l'Univers ?|Hydrogène|Hélium|Oxygène|Carbone|Azote|Fer
Quel est le plus petit os du corps humain ?|L'étrier|Le marteau|L'enclume|Le coccyx|La rotule|La phalange
Quelle planète tourne sur elle-même presque couchée sur le côté ?|Uranus|Neptune|Saturne|Mars|Jupiter|Vénus
Quel nombre premier vient juste après 89 ?|97|91|93|95|99|101
Quelle particule porte une charge négative ?|L'électron|Le proton|Le neutron|Le photon|Le quark|L'alpha
Qui a proposé le tableau périodique des éléments en 1869 ?|Mendeleïev|Lavoisier|Bohr|Rutherford|Dalton|Avogadro
Titan est une lune de quelle planète ?|Saturne|Jupiter|Uranus|Neptune|Mars|Pluton
Quelle couche de l'atmosphère contient l'essentiel de l'ozone ?|Stratosphère|Troposphère|Mésosphère|Thermosphère|Exosphère|Ionosphère
Combien vaut 2 puissance 10 ?|1024|1000|512|2048|1012|2024
Quel organite fournit l'énergie de la cellule ?|La mitochondrie|Le ribosome|Le noyau|L'appareil de Golgi|Le lysosome|La vacuole
Quelle échelle mesure la dureté des minéraux ?|Mohs|Richter|Beaufort|Kelvin|Fujita|Scoville
Quel est le symbole chimique du potassium ?|K|P|Po|Pt|Ka|Pm
Quel est le numéro atomique du carbone ?|6|12|8|14|4|7
Quelle unité mesure la résistance électrique ?|L'ohm|Le volt|L'ampère|Le farad|Le henry|Le tesla
Quelle est la valeur approchée de la vitesse du son dans l'air, en m/s ?|340|1500|120|3000|700|34
Quel nerf transmet la vision au cerveau ?|Le nerf optique|Le nerf vague|Le nerf facial|Le nerf sciatique|Le nerf auditif|Le nerf trijumeau
Quel mathématicien grec a donné son nom au théorème du triangle rectangle ?|Pythagore|Thalès|Euclide|Archimède|Ératosthène|Aristote
Quel astronome a proposé que la Terre tourne autour du Soleil en 1543 ?|Copernic|Galilée|Kepler|Tycho Brahe|Ptolémée|Halley
Quelle protéine transporte l'oxygène dans le sang ?|L'hémoglobine|L'insuline|La kératine|Le collagène|La myosine|L'albumine
Combien vaut 15 au carré ?|225|215|250|235|196|256
Quel est le nom de la galaxie qui contient notre système solaire ?|La Voie lactée|Andromède|Le Triangle|Le Sombrero|Le Tourbillon|Le Cigare
Quel élément chimique a pour symbole Na ?|Le sodium|L'azote|Le nickel|Le néon|Le magnésium|Le niobium
Quelle partie du cerveau gère surtout l'équilibre et la coordination ?|Le cervelet|L'hippocampe|Le bulbe olfactif|L'hypothalamus|L'amygdale|Le thalamus
Quelle roche se transforme en marbre ?|Le calcaire|Le granite|Le basalte|L'argile|Le grès|Le gypse
`],
nat: [`
Quel est l'animal terrestre le plus rapide ?|Le guépard|Le lion|Le cheval|L'antilope|Le lévrier|L'autruche
Combien de pattes a une araignée ?|8|6|10|12|4|14
Quel animal fabrique du miel ?|L'abeille|La fourmi|La libellule|La coccinelle|Le bourdon noir|Le papillon
Comment s'appelle le petit de la vache ?|Le veau|Le poulain|L'agneau|Le faon|Le chevreau|Le marcassin
Quel est le plus grand animal du monde ?|La baleine bleue|L'éléphant|Le requin-baleine|La girafe|Le cachalot|L'orque
De quoi se nourrit surtout le panda géant ?|De bambou|De poisson|De miel|D'eucalyptus|D'insectes|D'algues
Quel arbre produit des glands ?|Le chêne|Le sapin|Le bouleau|Le saule|Le hêtre|Le platane
Quel animal est célèbre pour changer de couleur ?|Le caméléon|L'iguane|Le crocodile|La salamandre|Le gecko|La tortue
~Quel oiseau ne vole pas mais nage très bien ?|Le manchot|L'albatros|Le goéland|Le pélican|Le cygne|La mouette
Comment s'appelle le cri du corbeau ?|Le croassement|Le hululement|Le roucoulement|Le gloussement|Le jacassement|Le piaillement
En quel insecte se transforme la chenille ?|Un papillon|Une mouche|Un grillon|Une guêpe|Une abeille|Un scarabée
Combien de bosses a un dromadaire ?|1|2|3|0|4|5
Quel animal est le mâle de la poule ?|Le coq|Le dindon|Le jars|Le canard|Le paon|La pintade
Comment s'appelle le petit de la jument ?|Le poulain|Le veau|L'agneau|Le chevreau|L'ânon|Le faon
Quel animal a une trompe et de grandes oreilles ?|L'éléphant|Le tapir|Le rhinocéros|L'hippopotame|Le fourmilier|Le phacochère
Quel animal porte sa maison sur son dos et laisse de la bave ?|L'escargot|La limace|Le hérisson|Le crabe|Le tatou|Le scarabée
Quel est le cri du chat ?|Le miaulement|L'aboiement|Le bêlement|Le braiment|Le hennissement|Le grognement
~Quel animal est un reptile ?|Le serpent|La grenouille|Le dauphin|Le hérisson|La truite|La chauve-souris
Quel mammifère marin est réputé pour son intelligence et son sonar ?|Le dauphin|Le requin|La raie|Le thon|La méduse|La tortue
Quelle fleur offre-t-on le 1er mai ?|Le muguet|La rose|La tulipe|Le lilas|L'œillet|Le mimosa
Quel animal a un très long cou ?|La girafe|Le zèbre|Le buffle|Le rhinocéros|La hyène|Le gnou
Quel félin porte une crinière ?|Le lion|Le tigre|La panthère|Le guépard|Le lynx|Le puma
Quel animal a des rayures noires et blanches ?|Le zèbre|Le gnou|Le koudou|L'âne|L'impala|La girafe
Quel insecte rouge à points noirs mange des pucerons ?|La coccinelle|La mouche|La punaise|Le hanneton|La cigale|La fourmi
Quel fruit donne le pommier ?|La pomme|La poire|Le coing|La prune|La pêche|La nèfle
Quel animal hiberne et se met en boule avec ses piquants ?|Le hérisson|Le porc-épic|La marmotte|Le blaireau|Le loir|L'oursin
`,`
Combien de temps environ faut-il pour couver un œuf de poule ?|21 jours|10 jours|35 jours|60 jours|14 jours|45 jours
Combien de cœurs possède une pieuvre ?|3|1|2|8|4|9
Quel mammifère est capable de voler vraiment ?|La chauve-souris|L'écureuil volant|Le lémurien|Le phalanger|Le poisson volant|La taupe
Comment appelle-t-on la femelle du sanglier ?|La laie|La biche|La hase|La chevrette|La truie|La brebis
Quel est le plus grand félin du monde ?|Le tigre|Le lion|Le jaguar|Le léopard|Le puma|La panthère des neiges
Quel arbre perd ses aiguilles en hiver ?|Le mélèze|L'épicéa|Le pin|Le cèdre|Le sapin|Le genévrier
~Où vit le lynx boréal en France, notamment ?|Dans le Jura|En Camargue|Dans les Landes|En Beauce|Dans le Finistère|En Vendée
Quel oiseau pond ses œufs dans le nid des autres ?|Le coucou|La pie|Le merle|Le geai|Le pinson|La mésange
~Quel animal dort debout et peut verrouiller ses pattes ?|Le cheval|Le cochon|Le lapin|Le renard|Le chien|Le hérisson
Quel est l'habitat naturel de l'ours polaire ?|L'Arctique|L'Antarctique|La Patagonie|L'Himalaya|Madagascar|Les Alpes
Comment appelle-t-on un animal qui mange de tout ?|Omnivore|Herbivore|Carnivore|Insectivore|Frugivore|Piscivore
Quel animal construit des barrages ?|Le castor|La loutre|Le ragondin|Le blaireau|Le vison|Le rat musqué
Quelle fleur suit le soleil pendant sa croissance ?|Le tournesol|Le coquelicot|La jonquille|Le muguet|La tulipe|La violette
Quel est le plus gros oiseau du monde ?|L'autruche|L'émeu|L'albatros|Le condor|Le casoar|Le nandou
Comment appelle-t-on la femelle du cerf ?|La biche|La laie|La chevrette|La hase|La daine|La renarde
Quel est le mâle de l'oie ?|Le jars|Le canard|Le cygne|Le dindon|Le coq|Le paon
Comment s'appelle le petit du sanglier ?|Le marcassin|Le porcelet|Le faon|Le levraut|Le blaireautin|Le renardeau
Quel marsupial australien mange des feuilles d'eucalyptus ?|Le koala|Le wombat|Le kangourou|L'opossum|Le diable de Tasmanie|L'ornithorynque
Quel arbre produit les samares, ces graines en hélicoptère ?|L'érable|Le chêne|Le marronnier|Le peuplier|Le noyer|Le saule
Quel champignon rouge à points blancs est toxique ?|L'amanite tue-mouches|La girolle|Le cèpe|La morille|Le bolet Satan|La trompette de la mort
Combien d'ailes possède une abeille ?|4|2|6|8|3|1
Quel animal hiberne et siffle dans les Alpes ?|La marmotte|Le bouquetin|Le chamois|L'hermine|Le lagopède|Le lièvre variable
Comment appelle-t-on un groupe de loups ?|Une meute|Un troupeau|Une harde|Un essaim|Un banc|Une colonie
Quel oiseau symbolise la paix ?|La colombe|Le cygne|La cigogne|L'hirondelle|L'aigle|Le rossignol
De quel animal provient l'ambre gris des parfumeurs ?|Le cachalot|La baleine bleue|Le castor|Le phoque|La civette|Le narval
Quel cétacé porte une longue dent torsadée ?|Le narval|Le béluga|L'orque|Le marsouin|Le cachalot|Le globicéphale
`,`
~Quelle est la forme des crottes du wombat ?|Cubique|Triangulaire|En spirale|Parfaitement ronde|Plate comme une pièce|En étoile
~Quel mammifère pond des œufs ?|L'ornithorynque|Le tatou|Le kangourou|Le pangolin|Le koala|Le paresseux
~Quel animal a la période de gestation la plus longue de cette liste ?|L'éléphant|Le cheval|La vache|Le chameau|La baleine à bosse|La girafe
Comment s'appelle le petit du lièvre ?|Le levraut|Le lapereau|Le marcassin|Le chevreau|Le faon|Le chaton
De quelle couleur est la peau de l'ours polaire sous ses poils ?|Noire|Blanche|Rose|Bleue|Grise|Brune
Quel est le plus grand lézard du monde ?|Le dragon de Komodo|L'iguane vert|Le varan du Nil|Le monstre de Gila|Le caméléon géant|Le basilic
Quel oiseau peut voler à reculons ?|Le colibri|Le martinet|Le faucon pèlerin|L'hirondelle|La chouette|L'albatros
Comment appelle-t-on l'étude des oiseaux ?|Ornithologie|Entomologie|Herpétologie|Ichtyologie|Mammalogie|Conchyliologie
Quel arbre ancien est surnommé l'arbre aux quarante écus ?|Le ginkgo|Le séquoia|Le baobab|L'if|Le platane|L'olivier
Combien de vertèbres cervicales a une girafe ?|7|14|21|25|9|12
Qu'est-ce qu'une hase ?|La femelle du lièvre|La femelle du blaireau|La femelle du furet|La femelle du cerf|La femelle du lapin|La femelle du chevreuil
De quelle couleur est le sang d'une pieuvre ?|Bleu|Vert|Jaune|Noir|Rouge|Transparent
Quel oiseau en piqué est l'animal le plus rapide du monde ?|Le faucon pèlerin|L'aigle royal|Le martinet noir|Le vautour fauve|L'albatros|La buse
Quel mammifère est couvert d'écailles ?|Le pangolin|Le tatou|Le hérisson|Le porc-épic|L'échidné|Le tamanoir
Comment appelle-t-on le petit de l'éléphant ?|L'éléphanteau|Le pachyderme|Le faon|Le barrisson|Le girafon|Le baleineau
Quel animal microscopique est surnommé l'ourson d'eau ?|Le tardigrade|Le rotifère|La daphnie|L'amibe|La paramécie|Le copépode
Quel amphibien mexicain garde ses branchies toute sa vie ?|L'axolotl|Le triton|La salamandre|Le crapaud|La rainette|Le protée
Quel est le cri du cerf ?|Le brame|Le grognement|Le glapissement|Le hennissement|Le vagissement|Le blatèrement
Comment appelle-t-on l'étude des insectes ?|Entomologie|Ornithologie|Étymologie|Mycologie|Herpétologie|Arachnologie
Quel est le cri du chameau ?|Le blatèrement|Le barrissement|Le brame|Le braiment|Le bêlement|Le mugissement
Quelle partie du safran récolte-t-on dans la fleur de crocus ?|Les stigmates|Les pétales|Les étamines|Les sépales|Le bulbe|Les feuilles
Quel conifère géant peut dépasser 100 mètres en Californie ?|Le séquoia|Le cèdre|Le pin sylvestre|L'épicéa|Le cyprès|Le mélèze
Combien d'estomacs, ou poches gastriques, possède une vache ?|4|2|1|3|6|8
Quel animal vit dans un terrier et a pour petit le blaireautin ?|Le blaireau|Le renard|La fouine|Le lapin|La belette|Le putois
Quel poisson remonte les rivières pour y pondre après avoir vécu en mer ?|Le saumon|La sardine|Le maquereau|La carpe|Le brochet|La perche
Quel oiseau alsacien niche sur les cheminées ?|La cigogne|La grue|Le héron|L'aigrette|Le corbeau|La chouette
`],
spo: [`
Combien de joueurs une équipe de foot aligne-t-elle sur le terrain ?|11|10|12|9|13|15
Quelle couleur de maillot porte le leader du Tour de France ?|Jaune|Vert|Rouge|Bleu|Blanc|Rose
Dans quel sport utilise-t-on un volant et une raquette ?|Le badminton|Le tennis|Le squash|Le ping-pong|Le padel|La pelote basque
Combien d'anneaux compte le drapeau olympique ?|5|4|6|7|8|3
Dans quel sport marque-t-on des essais ?|Le rugby|Le handball|Le basket|Le hockey|Le water-polo|Le volley
Quelle ceinture est associée à un haut niveau au judo ?|Noire|Verte|Orange|Blanche|Marron|Bleue
Combien vaut un panier marqué derrière la grande ligne au basket ?|3 points|2 points|1 point|4 points|5 points|6 points
Quel pays a gagné la Coupe du monde de foot en 1998 ?|France|Brésil|Italie|Allemagne|Argentine|Espagne
Quelle ville a accueilli les Jeux olympiques d'été 2024 ?|Paris|Tokyo|Londres|Los Angeles|Rio de Janeiro|Pékin
Combien de kilomètres environ fait un marathon ?|42|21|30|50|10|100
Quel sport pratiquait Zinédine Zidane ?|Le football|Le rugby|Le tennis|Le handball|Le cyclisme|La natation
Quel tournoi de tennis se joue à Paris sur terre battue ?|Roland-Garros|Wimbledon|L'US Open|L'Open d'Australie|Le Masters de Paris-Bercy|Monte-Carlo
Dans quel sport réalise-t-on un strike ?|Le bowling|Le golf|Le curling|La pétanque|Le billard|Les fléchettes
Combien de joueurs par équipe sont sur le terrain au basket ?|5|6|7|11|4|8
Combien de points marque-t-on avec un but au football ?|1|2|3|5|7|10
Dans quel sport s'affrontent Nadal et Federer ?|Le tennis|Le golf|Le football|Le badminton|Le squash|L'escrime
Quel sport se pratique sur un tatami avec un kimono et des projections ?|Le judo|La boxe|L'escrime|La lutte|Le tir à l'arc|Le sumo
Tous les combien d'années ont lieu les Jeux olympiques d'été ?|4 ans|2 ans|3 ans|5 ans|1 an|6 ans
Quelle médaille reçoit le deuxième ?|Argent|Or|Bronze|Platine|Cuivre|Étain
Dans quel sport utilise-t-on un ballon ovale ?|Le rugby|Le football|Le handball|Le volley|Le basket|Le water-polo
Quel sport se joue avec des boules et un cochonnet ?|La pétanque|Le bowling|Le billard|Le curling|Le croquet|Le golf
Quelle carte signifie l'expulsion au football ?|Rouge|Jaune|Bleue|Verte|Blanche|Noire
Quel sport d'hiver se pratique avec deux planches aux pieds ?|Le ski|Le snowboard|Le patinage|La luge|Le bobsleigh|Le curling
Sur quelle avenue se termine habituellement le Tour de France ?|Les Champs-Élysées|L'avenue Foch|La Croisette|L'avenue Montaigne|La Canebière|La rue de Rivoli
Quel footballeur français a gagné la Coupe du monde 2018 à 19 ans ?|Kylian Mbappé|Antoine Griezmann|Karim Benzema|Paul Pogba|Thierry Henry|Ousmane Dembélé
Combien de sets gagnants faut-il aux hommes pour gagner un match à Roland-Garros ?|3|2|4|5|1|6
`,`
Combien de joueurs compte une équipe de rugby à XV ?|15|13|14|11|12|16
Combien de joueurs, gardien compris, une équipe de hand aligne-t-elle ?|7|6|5|8|9|11
Quel athlète détient le record du monde du 100 m en 9 s 58 ?|Usain Bolt|Carl Lewis|Tyson Gay|Yohan Blake|Justin Gatlin|Maurice Greene
Combien d'épreuves comporte le décathlon ?|10|7|5|12|8|15
Quel sport pratique Teddy Riner ?|Le judo|La boxe|La lutte|L'escrime|Le karaté|Le taekwondo
Combien de trous compte un parcours de golf classique ?|18|9|12|20|16|24
Quel mouvement d'haltérophilie se fait en un seul temps ?|L'arraché|L'épaulé-jeté|Le soulevé de terre|Le développé couché|Le tirage nuque|Le clean
Quel joueur de tennis a gagné 14 fois Roland-Garros ?|Rafael Nadal|Roger Federer|Novak Djokovic|Björn Borg|Andy Murray|Gustavo Kuerten
Quel pays a remporté la première Coupe du monde de foot en 1930 ?|Uruguay|Argentine|Brésil|Italie|Allemagne|Hongrie
Quelle est la hauteur du filet de volley chez les hommes ?|2,43 m|2,24 m|2,60 m|2,10 m|2,00 m|2,80 m
Combien de temps dure un combat de judo senior, hors golden score ?|4 minutes|2 minutes|6 minutes|10 minutes|3 minutes|5 minutes
Dans quel sport s'est illustrée Laure Manaudou ?|La natation|L'athlétisme|Le ski|Le cyclisme|L'aviron|Le tennis
Quelle nage est la première du 4 nages individuel ?|Le papillon|Le dos|La brasse|Le crawl|La nage indienne|L'ondulation
Combien de joueurs par équipe sont sur le terrain au volley ?|6|5|7|8|4|11
Quelle est la longueur d'un bassin olympique ?|50 m|25 m|100 m|33 m|75 m|40 m
Quel nageur américain a gagné 23 médailles d'or olympiques ?|Michael Phelps|Mark Spitz|Ryan Lochte|Caeleb Dressel|Ian Thorpe|Matt Biondi
Quel perchiste français a franchi 6,16 m en 2014 ?|Renaud Lavillenie|Jean Galfione|Romain Mesnil|Thierry Vigneron|Pierre Quinon|Valentin Lavillenie
Quelle distance parcourt-on sur un tour de piste d'athlétisme ?|400 m|200 m|500 m|300 m|800 m|250 m
De quelle couleur est le maillot du meilleur grimpeur du Tour ?|Blanc à pois rouges|Vert|Blanc|Jaune|Rose|Bleu à pois blancs
Quel Français a remporté le Tour de France pour la dernière fois en 1985 ?|Bernard Hinault|Laurent Fignon|Raymond Poulidor|Jacques Anquetil|Thibaut Pinot|Richard Virenque
Combien de temps dure un match de rugby à XV ?|80 minutes|90 minutes|60 minutes|70 minutes|100 minutes|40 minutes
Quel boxeur se faisait appeler The Greatest ?|Mohamed Ali|Mike Tyson|Joe Frazier|George Foreman|Rocky Marciano|Sonny Liston
~Quelles sont les trois épreuves du triathlon, dans l'ordre ?|Natation, vélo, course|Vélo, natation, course|Course, vélo, natation|Course, natation, vélo|Natation, course, vélo|Vélo, course, natation
Quelle arme n'autorise que les touches au tronc en escrime ?|Le fleuret|L'épée|Le sabre|La rapière|Le glaive|Le katana
Dans quel pays est né le judo ?|Japon|Chine|Corée|Thaïlande|Brésil|Mongolie
Combien de points rapporte un panier marqué sur lancer franc ?|1|2|3|0,5|4|5
`,`
Quel exercice de CrossFit enchaîne front squat et poussée au-dessus de la tête ?|Le thruster|Le snatch|Le deadlift|Le muscle-up|Le clean|Le burpee
Quelle est la distance exacte d'un marathon ?|42,195 km|42,500 km|41,995 km|42,295 km|42,000 km|43,195 km
Dans quelle ville ont eu lieu les premiers JO d'hiver en 1924 ?|Chamonix|Grenoble|Saint-Moritz|Albertville|Innsbruck|Oslo
Combien de haies franchit-on sur un 110 m haies ?|10|8|12|9|11|14
Qui a été la première femme à réussir un 10 parfait en gymnastique aux JO ?|Nadia Comaneci|Olga Korbut|Simone Biles|Larissa Latynina|Věra Čáslavská|Mary Lou Retton
Quel est le poids du disque chez les hommes seniors ?|2 kg|1 kg|3 kg|1,5 kg|2,5 kg|4 kg
Quel sauteur a popularisé le saut en hauteur dos à la barre ?|Dick Fosbury|Bob Beamon|Javier Sotomayor|Sergueï Bubka|Carl Lewis|Stefan Holm
Quelle nation a gagné la Coupe du monde de rugby 1987, la première ?|Nouvelle-Zélande|Australie|Afrique du Sud|Angleterre|France|Pays de Galles
Combien de points vaut un essai au rugby à XV, sans transformation ?|5|4|6|7|3|8
Quel cycliste belge était surnommé le Cannibale ?|Eddy Merckx|Tom Boonen|Roger De Vlaeminck|Philippe Gilbert|Johan Museeuw|Freddy Maertens
Quelle est la hauteur d'un panier de basket ?|3,05 m|2,95 m|3,15 m|3,25 m|2,85 m|3,50 m
Dans quel art martial utilise-t-on un shinai ?|Le kendo|L'aïkido|Le karaté|Le taekwondo|Le judo|Le kung-fu
Quelle est la dernière épreuve de l'heptathlon ?|Le 800 m|Le 200 m|Le javelot|Le 1500 m|Le saut en longueur|Le saut en hauteur
Quel est le poids du javelot masculin senior ?|800 g|600 g|1 kg|700 g|500 g|900 g
Quel est le poids lancé par les hommes au lancer du poids senior ?|7,26 kg|6 kg|5 kg|8 kg|4 kg|7,50 kg
Quel Français a relancé les Jeux olympiques modernes ?|Pierre de Coubertin|Jules Rimet|Henri Desgrange|Georges Carpentier|Jean Bouin|Alice Milliat
Dans quelle ville ont eu lieu les premiers JO modernes en 1896 ?|Athènes|Paris|Londres|Olympie|Rome|Stockholm
~Quelle est la première des dix épreuves du décathlon ?|Le 100 m|Le saut en longueur|Le 400 m|Le poids|Le 1500 m|Le 110 m haies
Quelle technique de saut en hauteur dominait juste avant le fosbury ?|Le rouleau ventral|Le ciseau|Le rouleau costal|Le saut carpé|Le saut de l'ange|Le saut groupé
Combien de joueurs aligne une équipe de rugby à XIII ?|13|15|7|11|12|10
Quelle athlète française a gagné le 200 m et le 400 m aux JO d'Atlanta ?|Marie-José Pérec|Christine Arron|Colette Besson|Muriel Hurtis|Eunice Barber|Micheline Ostermeyer
Quelle est la longueur d'une poutre de gymnastique ?|5 m|4 m|6 m|3 m|7 m|10 m
Quel WOD de CrossFit enchaîne 21, 15 et 9 thrusters et tractions ?|Fran|Murph|Cindy|Grace|Helen|Diane
De quel pays venait Holger Nielsen, pionnier du handball ?|Danemark|France|Espagne|Suisse|Hongrie|Pologne
Quelle nation joue au hurling et au football gaélique ?|Irlande|Écosse|Pays de Galles|Angleterre|Islande|Norvège
Combien mesure un but de football en largeur ?|7,32 m|7,00 m|6,50 m|8,00 m|7,62 m|5,50 m
`],
art: [`
Qui a peint La Joconde ?|Léonard de Vinci|Michel-Ange|Picasso|Raphaël|Botticelli|Rembrandt
Qui a écrit Les Misérables ?|Victor Hugo|Émile Zola|Molière|Balzac|Alexandre Dumas|Stendhal
Quel peintre s'est coupé une partie de l'oreille ?|Van Gogh|Monet|Dalí|Renoir|Cézanne|Gauguin
Quel détective habite au 221B Baker Street ?|Sherlock Holmes|Hercule Poirot|Maigret|Arsène Lupin|Miss Marple|Rouletabille
Dans quel musée est exposée La Joconde ?|Le Louvre|Le musée d'Orsay|Le Prado|Le British Museum|Le musée Rodin|Les Offices
Qui a écrit Le Petit Prince ?|Antoine de Saint-Exupéry|Jules Verne|Marcel Pagnol|Albert Camus|Marcel Aymé|Jean de La Fontaine
Quel animal veut un fromage dans la fable avec le corbeau ?|Le renard|Le loup|La cigale|Le lièvre|Le chien|Le chat
Qui a écrit Roméo et Juliette ?|Shakespeare|Molière|Racine|Dickens|Oscar Wilde|Goethe
Quelles couleurs mélange-t-on pour faire du vert ?|Bleu et jaune|Rouge et bleu|Rouge et jaune|Jaune et noir|Rouge et blanc|Bleu et noir
Combien de cordes a une guitare classique ?|6|4|5|8|7|12
Quel est le chien de Tintin ?|Milou|Idéfix|Rantanplan|Bill|Pif|Boule
Qui a écrit L'Avare et Le Malade imaginaire ?|Molière|Corneille|Racine|Voltaire|Beaumarchais|Marivaux
Quelle ville est célèbre pour sa tour penchée ?|Pise|Florence|Bologne|Vérone|Sienne|Lucques
Qui a écrit les fables Le Corbeau et le Renard et La Cigale et la Fourmi ?|Jean de La Fontaine|Molière|Charles Perrault|Victor Hugo|Marcel Pagnol|Jacques Prévert
Quel conte met en scène une pantoufle de verre ?|Cendrillon|Blanche-Neige|La Belle au bois dormant|Raiponce|Peau d'âne|Barbe-Bleue
Quel héros gaulois boit de la potion magique ?|Astérix|Tintin|Lucky Luke|Spirou|Thorgal|Achille Talon
Quel instrument a des touches noires et blanches ?|Le piano|La flûte|Le violon|La harpe|La trompette|Le tambour
Quel compositeur autrichien était un enfant prodige né à Salzbourg ?|Mozart|Beethoven|Bach|Vivaldi|Liszt|Wagner
Quel pantin voit son nez s'allonger quand il ment ?|Pinocchio|Guignol|Polichinelle|Arlequin|Peter Pan|Gepetto
Quelles sont les trois couleurs primaires en peinture à l'école ?|Bleu, jaune, rouge|Vert, orange, violet|Noir, blanc, gris|Bleu, vert, rose|Rouge, vert, orange|Jaune, marron, violet
Quel personnage de Victor Hugo sonne les cloches de Notre-Dame ?|Quasimodo|Frollo|Jean Valjean|Gavroche|Javert|Phœbus
Combien de nains accompagnent Blanche-Neige ?|7|6|8|5|9|3
Quel cow-boy tire plus vite que son ombre ?|Lucky Luke|Blueberry|Buffalo Bill|Zorro|Joe Dalton|Billy the Kid
Quel cambrioleur est surnommé le gentleman ?|Arsène Lupin|Fantômas|Rocambole|Vidocq|Cartouche|Mandrin
Qui a écrit Le Tour du monde en 80 jours ?|Jules Verne|Victor Hugo|Hergé|Alexandre Dumas|Hector Malot|Jack London
Quel animal dévore la grand-mère du Petit Chaperon rouge ?|Le loup|L'ours|Le renard|Le lion|Le dragon|Le crocodile
`,`
Qui a peint Guernica ?|Pablo Picasso|Salvador Dalí|Joan Miró|Francisco de Goya|Georges Braque|Henri Matisse
Qui a écrit Germinal ?|Émile Zola|Stendhal|Gustave Flaubert|Guy de Maupassant|Honoré de Balzac|Victor Hugo
Quel compositeur devenu sourd a écrit la 9e symphonie avec l'Ode à la joie ?|Beethoven|Mozart|Bach|Chopin|Haydn|Schubert
Quel peintre est célèbre pour ses Nymphéas ?|Claude Monet|Édouard Manet|Paul Cézanne|Edgar Degas|Auguste Renoir|Camille Pissarro
Qui a écrit L'Étranger ?|Albert Camus|Jean-Paul Sartre|André Gide|Boris Vian|Raymond Queneau|Romain Gary
Qui a sculpté Le Penseur ?|Auguste Rodin|Camille Claudel|Donatello|Bartholdi|Aristide Maillol|Alberto Giacometti
Quel architecte a imaginé la Sagrada Família ?|Antoni Gaudí|Le Corbusier|Gustave Eiffel|Jean Nouvel|Oscar Niemeyer|Renzo Piano
Qui est l'auteur de Vingt mille lieues sous les mers ?|Jules Verne|Alexandre Dumas|H. G. Wells|Robert L. Stevenson|Edgar Allan Poe|Daniel Defoe
Quel tableau montre des montres molles ?|La Persistance de la mémoire|Le Cri|Le Fils de l'homme|Le Baiser|La Nuit étoilée|Guernica
Quel est le quatrième mousquetaire, avec Athos, Porthos et Aramis ?|D'Artagnan|Rochefort|Cyrano|Planchet|Tréville|Bussy
Qui a composé Les Quatre Saisons ?|Vivaldi|Verdi|Haendel|Schubert|Rossini|Puccini
Qui a peint Le Cri ?|Edvard Munch|Gustav Klimt|Egon Schiele|Paul Klee|Vassily Kandinsky|Ernst Ludwig Kirchner
Combien de vers compte un sonnet ?|14|12|10|16|8|20
Qui a écrit Les Trois Mousquetaires ?|Alexandre Dumas|Victor Hugo|Théophile Gautier|Paul Féval|Prosper Mérimée|Eugène Sue
Qui a écrit Les Fleurs du mal ?|Charles Baudelaire|Paul Verlaine|Arthur Rimbaud|Stéphane Mallarmé|Alfred de Musset|Lamartine
Qui a peint La Nuit étoilée en 1889 ?|Vincent van Gogh|Paul Gauguin|Claude Monet|Georges Seurat|Paul Cézanne|Edvard Munch
Dans quelle ville se trouve le musée du Prado ?|Madrid|Barcelone|Lisbonne|Séville|Rome|Florence
Qui a composé La Flûte enchantée ?|Mozart|Beethoven|Verdi|Haydn|Rossini|Bizet
Qui a sculpté la statue de la Liberté ?|Bartholdi|Rodin|Eiffel|Carpeaux|Maillol|Bourdelle
Quelle romancière a créé Hercule Poirot ?|Agatha Christie|Mary Higgins Clark|Patricia Highsmith|Fred Vargas|P. D. James|Daphné du Maurier
Qui a écrit Candide ?|Voltaire|Rousseau|Diderot|Montesquieu|Beaumarchais|Sade
Quel peintre espagnol a une moustache célèbre et aimait les éléphants aux longues pattes ?|Salvador Dalí|Joan Miró|Pablo Picasso|Goya|Vélasquez|Juan Gris
Qui a écrit Bel-Ami ?|Guy de Maupassant|Émile Zola|Gustave Flaubert|Balzac|Alphonse Daudet|Stendhal
Quel poète français a écrit Le Dormeur du val ?|Arthur Rimbaud|Paul Verlaine|Charles Baudelaire|Victor Hugo|Paul Éluard|Guillaume Apollinaire
Dans quelle ville se trouve la galerie des Offices ?|Florence|Rome|Milan|Venise|Naples|Turin
Qui a créé Tintin ?|Hergé|Franquin|Peyo|Morris|Uderzo|Jacobs
`,`
Qui a peint La Jeune Fille à la perle ?|Vermeer|Rembrandt|Rubens|Van Eyck|Frans Hals|Jan Steen
Qui a écrit Cent ans de solitude ?|Gabriel García Márquez|Pablo Neruda|Jorge Luis Borges|Isabel Allende|Mario Vargas Llosa|Octavio Paz
Dans quelle ville peut-on voir Les Ménines de Vélasquez ?|Madrid|Paris|Londres|Vienne|Séville|Barcelone
Quel roman de Flaubert raconte l'ennui d'une femme de médecin ?|Madame Bovary|Salammbô|L'Éducation sentimentale|Bouvard et Pécuchet|Un cœur simple|Thérèse Raquin
Qui a composé le Boléro ?|Maurice Ravel|Claude Debussy|Georges Bizet|Erik Satie|Camille Saint-Saëns|Gabriel Fauré
Qui a peint le plafond de la chapelle Sixtine ?|Michel-Ange|Raphaël|Botticelli|Le Caravage|Léonard de Vinci|Le Titien
Quel auteur a créé la madeleine la plus célèbre de la littérature ?|Marcel Proust|Colette|André Breton|Paul Valéry|André Gide|Louis Aragon
Qui a écrit 1984 ?|George Orwell|Aldous Huxley|Ray Bradbury|Isaac Asimov|H. G. Wells|Philip K. Dick
Quel peintre belge a écrit « Ceci n'est pas une pipe » sur une toile ?|René Magritte|Paul Delvaux|James Ensor|Pierre Alechinsky|Fernand Khnopff|Félicien Rops
Quel mouvement a été fondé par André Breton en 1924 ?|Le surréalisme|Le cubisme|Le romantisme|Le fauvisme|Le dadaïsme|L'impressionnisme
Quel opéra de Bizet se passe à Séville ?|Carmen|La Traviata|Tosca|Faust|Rigoletto|Manon
Qui a peint La Liberté guidant le peuple ?|Eugène Delacroix|Théodore Géricault|Jacques-Louis David|Gustave Courbet|Jean-Auguste-Dominique Ingres|Antoine-Jean Gros
Quel est le vrai nom de Molière ?|Jean-Baptiste Poquelin|François-Marie Arouet|Henri Beyle|Jean de La Bruyère|Charles-Louis de Secondat|Pierre Carlet
Qui a écrit Crime et Châtiment ?|Dostoïevski|Tolstoï|Tchekhov|Gogol|Pouchkine|Tourgueniev
Qui a peint Le Déjeuner sur l'herbe en 1863 ?|Édouard Manet|Claude Monet|Gustave Courbet|Edgar Degas|Auguste Renoir|Frédéric Bazille
Qui a écrit Le Nom de la rose ?|Umberto Eco|Italo Calvino|Primo Levi|Alberto Moravia|Dino Buzzati|Elena Ferrante
Qui a peint Le Baiser, couvert de feuilles d'or, vers 1908 ?|Gustav Klimt|Egon Schiele|Alfons Mucha|Edvard Munch|Oskar Kokoschka|Marc Chagall
Qui a composé Le Lac des cygnes ?|Tchaïkovski|Prokofiev|Stravinsky|Rachmaninov|Moussorgski|Chostakovitch
Qui a écrit Don Quichotte ?|Cervantès|Lope de Vega|Calderón|García Lorca|Góngora|Quevedo
Qui a écrit Les Liaisons dangereuses ?|Choderlos de Laclos|Marivaux|L'abbé Prévost|Diderot|Crébillon|Restif de La Bretonne
Quel peintre lorrain est célèbre pour ses scènes éclairées à la bougie ?|Georges de La Tour|Claude Gellée|Jacques Callot|Le Nain|Nicolas Poussin|Philippe de Champaigne
Qui a peint Le Radeau de la Méduse ?|Théodore Géricault|Eugène Delacroix|Jacques-Louis David|Ingres|William Turner|Camille Corot
Quelle autrice a écrit Mémoires d'Hadrien ?|Marguerite Yourcenar|Marguerite Duras|Simone de Beauvoir|Colette|Nathalie Sarraute|Françoise Sagan
Qui a écrit En attendant Godot ?|Samuel Beckett|Eugène Ionesco|Jean Genet|Jean Anouilh|Harold Pinter|Arthur Adamov
Quel artiste américain a peint des boîtes de soupe Campbell ?|Andy Warhol|Roy Lichtenstein|Jackson Pollock|Keith Haring|Jean-Michel Basquiat|Edward Hopper
Quel courant pictural peint par petits points juxtaposés ?|Le pointillisme|Le fauvisme|Le cubisme|L'expressionnisme|Le suprématisme|Le baroque
`],
pop: [`
Comment s'appelle l'école de sorciers de Harry Potter ?|Poudlard|Durmstrang|Azkaban|Pré-au-Lard|Beauxbâtons|Gryffondor
Quelle est la couleur des Schtroumpfs ?|Bleu|Vert|Jaune|Rouge|Violet|Orange
Quel personnage de jeu vidéo est un plombier moustachu ?|Mario|Sonic|Link|Pac-Man|Lara Croft|Rayman
Dans Titanic, quel acteur joue Jack ?|Leonardo DiCaprio|Brad Pitt|Tom Cruise|Johnny Depp|Matt Damon|George Clooney
Quel groupe a chanté Bohemian Rhapsody ?|Queen|The Beatles|ABBA|U2|The Rolling Stones|Genesis
~Quel est le métier d'Indiana Jones ?|Archéologue|Pilote|Policier|Médecin|Professeur de sport|Espion
Quel film se passe dans un parc rempli de dinosaures ?|Jurassic Park|King Kong|Avatar|Alien|Un cyclope|Un gobelin
Dans Star Wars, qui est le père de Luke ?|Dark Vador|Obi-Wan Kenobi|Yoda|Han Solo|Godzilla|Predator
Quel genre de créature est Shrek ?|Un ogre|Un troll|Un lutin|Un géant|L'empereur Palpatine|Qui-Gon Jinn
Quel chanteur est surnommé le King ?|Elvis Presley|Michael Jackson|Prince|Johnny Hallyday|Chuck Berry|Eddy Mitchell
Quel est le Pokémon jaune qui accompagne Sacha ?|Pikachu|Salamèche|Miaouss|Psykokwak|Bulbizarre|Évoli
Dans La Reine des neiges, comment s'appelle le bonhomme de neige ?|Olaf|Sven|Kristoff|Hans|Anna|Duc
Quel groupe suédois a chanté Dancing Queen ?|ABBA|Ace of Base|Europe|Roxette|A-ha|Boney M
Quel héros porte un costume de chauve-souris ?|Batman|Superman|Spider-Man|Iron Man|Flash|Daredevil
Dans quel film d'animation un lionceau s'appelle-t-il Simba ?|Le Roi lion|Madagascar|Le Livre de la jungle|Tarzan|Zootopie|Kung Fu Panda
Quel poisson-clown est recherché par son père dans un film ?|Nemo|Dory|Marin|Polochon|Bubulle|Gill
Quel agent secret porte le numéro 007 ?|James Bond|Jason Bourne|Ethan Hunt|OSS 117|Austin Powers|Jack Bauer
Quel chanteur français interprétait Allumer le feu ?|Johnny Hallyday|Eddy Mitchell|Michel Sardou|Florent Pagny|Jean-Jacques Goldman|Patrick Bruel
Comment s'appelle le cow-boy de Toy Story ?|Woody|Buzz|Andy|Rex|Zigzag|Stinky Pete
Quel hérisson bleu court très vite ?|Sonic|Crash|Tails|Knuckles|Rayman|Kirby
Quel petit personnage vert s'exprime à l'envers dans Star Wars ?|Yoda|Chewbacca|Jabba|R2-D2|Jar Jar Binks|Greedo
Quel jeu consiste à emboîter des blocs qui tombent ?|Tetris|Pac-Man|Pong|Snake|Candy Crush|Bomberman
~Quelle chanteuse française a interprété La Vie en rose en premier ?|Édith Piaf|Barbara|Dalida|Mireille Mathieu|Françoise Hardy|Juliette Gréco
Dans Friends, quel est le métier de Joey ?|Acteur|Cuisinier|Paléontologue|Avocat|Coiffeur|Pompier
Dans quel film une bande-son annonce l'arrivée d'un requin géant ?|Les Dents de la mer|Le Grand Bleu|Piranhas|Abyss|Orca|Waterworld
De quelle couleur est Shrek ?|Vert|Bleu|Rouge|Jaune|Gris|Marron
`,`
Dans quel film joue-t-on à Quidditch pour la première fois à l'écran ?|Harry Potter à l'école des sorciers|Eragon|Le Monde de Narnia|Willow|Le Seigneur des anneaux|Stardust
Qui a réalisé Pulp Fiction ?|Quentin Tarantino|Martin Scorsese|Steven Spielberg|David Fincher|Ridley Scott|Les frères Coen
Dans quel café se retrouvent les amis de Friends ?|Central Perk|MacLaren's|Monk's Café|Le Peach Pit|Le Bronze|Luke's Diner
Qui chantait Thriller ?|Michael Jackson|Stevie Wonder|Prince|Lionel Richie|Marvin Gaye|James Brown
Quel film français de 2011 réunit Omar Sy et François Cluzet ?|Intouchables|Samba|Hors normes|Le Prénom|Bienvenue chez les Ch'tis|Le Dîner de cons
Quel acteur joue Forrest Gump ?|Tom Hanks|Robin Williams|Kevin Costner|Bill Murray|Kevin Spacey|Dustin Hoffman
Dans Le Seigneur des anneaux, qui porte l'anneau jusqu'au Mordor ?|Frodon|Aragorn|Legolas|Gimli|Boromir|Pippin
Comment s'appelle la ville des Simpson ?|Springfield|Quahog|South Park|Riverdale|Langley Falls|Hawkins
Quel groupe anglais a sorti l'album Abbey Road ?|The Beatles|The Rolling Stones|Pink Floyd|The Who|Queen|The Kinks
Quel duo français casqué a chanté Get Lucky ?|Daft Punk|Justice|Air|Cassius|Modjo|Les Rita Mitsouko
Quelle série met en scène un professeur de chimie devenu trafiquant ?|Breaking Bad|Dexter|Narcos|Ozark|The Wire|Better Call Saul
Dans quelle ville se passe Ratatouille ?|Paris|Lyon|Nice|Rome|Bruxelles|Marseille
Qui est l'ennemi juré de Batman au sourire figé ?|Le Joker|Lex Luthor|Thanos|Magneto|Loki|Double-Face
Quelle actrice joue Amélie Poulain au cinéma ?|Audrey Tautou|Marion Cotillard|Mélanie Laurent|Juliette Binoche|Sophie Marceau|Virginie Ledoyen
Qui a réalisé E.T. l'extra-terrestre ?|Steven Spielberg|George Lucas|James Cameron|Ridley Scott|Robert Zemeckis|Tim Burton
Dans Le Père Noël est une ordure, que tricote Thérèse pour Pierre ?|Un gilet|Un bonnet|Une écharpe|Des moufles|Un poncho|Des chaussettes
Quel rappeur marseillais appartient au groupe IAM ?|Akhenaton|MC Solaar|Kool Shen|JoeyStarr|Oxmo Puccino|Doc Gynéco
Quelle voiture sert de machine à voyager dans le temps à Marty McFly ?|La DeLorean|La Ford Mustang|La Coccinelle|L'Aston Martin|La Cadillac|La Corvette
Quel groupe américain chantait Smells Like Teen Spirit ?|Nirvana|Pearl Jam|Soundgarden|Metallica|Green Day|Foo Fighters
Quel réalisateur a tourné Titanic et Avatar ?|James Cameron|Steven Spielberg|Peter Jackson|Michael Bay|Christopher Nolan|Ridley Scott
Quelle famille règne à Winterfell dans Game of Thrones ?|Les Stark|Les Lannister|Les Targaryen|Les Baratheon|Les Tyrell|Les Greyjoy
Quel belge chantait Ne me quitte pas ?|Jacques Brel|Stromae|Adamo|Arno|Pierre Rapsat|Plastic Bertrand
Quel chanteur belge interprète Papaoutai ?|Stromae|Damso|Arno|Jacques Brel|Roméo Elvis|Adamo
Quel acteur incarne Jack Sparrow ?|Johnny Depp|Orlando Bloom|Geoffrey Rush|Leonardo DiCaprio|Javier Bardem|Keanu Reeves
Quel jeu vidéo se joue avec des cubes, une pioche et des Creepers ?|Minecraft|Fortnite|Roblox|Terraria|Among Us|Portal
Quelle princesse Disney a les cheveux longs de plusieurs mètres ?|Raiponce|Ariel|Belle|Aurore|Jasmine|Mulan
`,`
Quel film coréen a reçu l'Oscar du meilleur film en 2020 ?|Parasite|Oldboy|Minari|Burning|Memories of Murder|Poetry
Qui a composé la musique de Star Wars ?|John Williams|Hans Zimmer|Ennio Morricone|Danny Elfman|Howard Shore|James Horner
Quel est le prénom du héros du jeu The Legend of Zelda ?|Link|Zelda|Ganon|Epona|Navi|Tingle
Qui a réalisé Le Voyage de Chihiro ?|Hayao Miyazaki|Isao Takahata|Akira Toriyama|Satoshi Kon|Mamoru Hosoda|Makoto Shinkai
Quel acteur a joué James Bond en premier au cinéma dans James Bond contre Dr No ?|Sean Connery|Roger Moore|George Lazenby|Timothy Dalton|Pierce Brosnan|David Niven
Quel est le nom du vaisseau de Han Solo ?|Faucon Millenium|Enterprise|Nostromo|Serenity|Discovery|Étoile de la mort
Dans Matrix, quelle pilule Neo choisit-il ?|La rouge|La bleue|La verte|La noire|La jaune|Les deux
Quel groupe a sorti l'album The Dark Side of the Moon ?|Pink Floyd|Led Zeppelin|Genesis|Deep Purple|Yes|King Crimson
Qui a réalisé Les Quatre Cents Coups ?|François Truffaut|Jean-Luc Godard|Claude Chabrol|Louis Malle|Éric Rohmer|Jacques Demy
Dans Kaamelott, qui interprète le roi Arthur ?|Alexandre Astier|Franck Pitiot|Lionnel Astier|Thomas Cousseau|Simon Astier|Nicolas Gabion
Quel est le nom de famille de Walter dans Breaking Bad ?|White|Pinkman|Goodman|Fring|Schrader|Ehrmantraut
Combien de cases compte un plateau de Monopoly ?|40|36|44|48|32|50
Quel film de Kubrick se déroule à l'hôtel Overlook ?|Shining|Orange mécanique|Barry Lyndon|Eyes Wide Shut|Lolita|Full Metal Jacket
Qui a réalisé Psychose ?|Alfred Hitchcock|Stanley Kubrick|Orson Welles|Billy Wilder|Fritz Lang|Brian De Palma
Quel était le vrai prénom de Freddie Mercury ?|Farrokh|Frederick|Francis|Reginald|Farhad|Zubin
Quel compositeur italien a signé la musique du film Le Bon, la Brute et le Truand ?|Ennio Morricone|Nino Rota|Nicola Piovani|Luis Bacalov|Riz Ortolani|Giorgio Moroder
Qui a réalisé Metropolis en 1927 ?|Fritz Lang|Friedrich Murnau|Robert Wiene|Sergueï Eisenstein|Charlie Chaplin|Buster Keaton
Quel est le nom du robot rouillé héros de Pixar qui compacte des déchets ?|WALL-E|EVE|Bender|Baymax|Sonny|Marvin
Quel premier long métrage d'animation Disney est sorti en 1937 ?|Blanche-Neige et les Sept Nains|Pinocchio|Fantasia|Dumbo|Bambi|Cendrillon
Quel film de Bong Joon-ho se passe dans un train sans fin ?|Snowpiercer|Okja|The Host|Mother|Dernier Train pour Busan|Bullet Train
Quelle console Nintendo est sortie en 2006 avec une manette à détection de mouvement ?|La Wii|La GameCube|La Switch|La Nintendo 64|La DS|La Wii U
Quel groupe a sorti l'album OK Computer en 1997 ?|Radiohead|Oasis|Blur|Muse|Coldplay|Pulp
Quel acteur interprète le Joker dans The Dark Knight ?|Heath Ledger|Joaquin Phoenix|Jack Nicholson|Jared Leto|Christian Bale|Willem Dafoe
Quel film français a gagné l'Oscar du meilleur film en 2012 ?|The Artist|Intouchables|Amour|Un prophète|La Môme|La Famille Bélier
Qui a réalisé La Haine ?|Mathieu Kassovitz|Luc Besson|Jacques Audiard|Cédric Klapisch|Gaspar Noé|Jan Kounen
Dans la série Lost, quel est le numéro du vol qui s'écrase ?|815|714|180|316|747|108
`],
mia: [`
Avec quel fruit fait-on du vin ?|Le raisin|La pomme|La cerise|La prune|La figue|La mûre
Quel pays a inventé la pizza ?|Italie|États-Unis|Grèce|France|Espagne|Turquie
Quel ingrédient principal trouve-t-on dans le guacamole ?|L'avocat|Le concombre|Le petit pois|Le poivron vert|La courgette|Le kiwi
Avec quoi fait-on des frites ?|Des pommes de terre|Des navets|Des panais|Des courgettes|Des topinambours|Des carottes
Quel fromage met-on dans une tartiflette ?|Le reblochon|Le camembert|Le roquefort|La feta|Le comté|Le munster
De quelle région vient la quiche au lard et à la crème ?|La Lorraine|La Bretagne|La Provence|La Normandie|L'Alsace|La Bourgogne
~Quel poisson trouve-t-on souvent fumé à Noël ?|Le saumon|La sardine|Le merlan|La sole|Le thon|Le cabillaud
~De quoi est faite principalement une omelette ?|D'œufs|De farine|De lait|De fromage|De semoule|De beurre
Quelle crêpe bretonne est faite de farine de sarrasin ?|La galette|Le blini|La gaufre|Le pancake|La fougasse|Le beignet
Quel légume fait pleurer quand on le coupe ?|L'oignon|La carotte|Le poireau|Le radis|Le navet|Le concombre
Quelle boisson obtient-on en pressant des pommes et en les faisant fermenter ?|Le cidre|La bière|Le rhum|La limonade|Le poiré|Le kir
Quel plat japonais associe riz vinaigré et poisson ?|Le sushi|Le ramen|Le gyoza|Le tempura|Le mochi|Le tonkatsu
Quel pays est connu pour la paella ?|Espagne|Portugal|Mexique|Argentine|Pérou|Italie
Quel ingrédient principal compose le chocolat ?|Le cacao|Le café|La vanille|La noisette|La caroube|Le caramel
Avec quel fruit fait-on une tarte Tatin ?|La pomme|La poire|L'abricot|La prune|La rhubarbe|La fraise
De quel animal vient le jambon ?|Le porc|Le bœuf|Le mouton|Le veau|La chèvre|Le canard
Quelle viennoiserie a une forme de lune ?|Le croissant|Le chausson|La brioche|Le pain aux raisins|La chouquette|L'oranais
Quel gâteau mange-t-on à l'Épiphanie ?|La galette des Rois|La bûche|Les crêpes|Le quatre-quarts|La forêt-noire|Le fraisier
Que mange-t-on à la Chandeleur ?|Des crêpes|Des bugnes|Des huîtres|Une bûche|Des macarons|Des œufs
Quel légume orange est réputé rendre aimable ?|La carotte|Le potiron|Le poivron|La patate douce|Le radis|Le navet
De quel pays viennent les tacos et les tortillas de maïs ?|Mexique|Espagne|Brésil|Cuba|Portugal|Italie
Quel légume est la base du ketchup ?|La tomate|Le poivron|La betterave|La carotte|Le piment|L'oignon
Avec quoi fait-on le beurre ?|De la crème|De la farine|De l'huile|Des œufs|Du sucre|De la levure
Quelle sauce verte italienne contient du basilic ?|Le pesto|L'aïoli|La bolognaise|La carbonara|Le ketchup|Le tzatziki
Quel plat alsacien associe chou fermenté et saucisses ?|La choucroute|Le cassoulet|La potée|Le pot-au-feu|Le baeckeoffe|La tartiflette
Quelle boisson chaude prépare-t-on avec des feuilles de camellia infusées ?|Le thé|Le café|Le chocolat|Le vin chaud|Le lait|Le cidre
`,`
De quelle ville de la Meuse vient la célèbre madeleine ?|Commercy|Verdun|Bar-le-Duc|Saint-Mihiel|Ligny-en-Barrois|Stenay
Quel fruit sec trouve-t-on dans la frangipane ?|L'amande|La noix|La noisette|La pistache|Le pignon de pin|La noix de pécan
Quelle épice jaune est la plus chère du monde ?|Le safran|Le curcuma|Le cumin|Le gingembre|Le paprika|La cannelle
Avec quel lait fait-on le roquefort ?|Brebis|Vache|Chèvre|Bufflonne|Jument|Ânesse
Quel légume est à la base du baba ganoush, un caviar libanais ?|L'aubergine|La courgette|Le poivron|La betterave|L'artichaut|Le concombre
Quelle sauce émulsionne jaune d'œuf, moutarde et huile ?|La mayonnaise|La béchamel|Le pesto|La sauce tomate|La vinaigrette|La sauce hollandaise
De quel pays vient la feta ?|Grèce|Bulgarie|Italie|Chypre|Turquie|Roumanie
De quel pays vient le kimchi ?|Corée|Japon|Vietnam|Thaïlande|Chine|Mongolie
Quelle pâtisserie en forme de roue rend hommage à une course cycliste ?|Le Paris-Brest|Le Saint-Honoré|L'opéra|Le mille-feuille|Le kouglof|La religieuse
Quel est l'ingrédient principal du houmous ?|Le pois chiche|La lentille|La fève|Le haricot rouge|Le maïs|La semoule
Quelle plante parfume le pastis ?|L'anis|La menthe|Le thym|Le romarin|La lavande|L'estragon
Quel fromage italien utilise-t-on dans le tiramisu ?|Le mascarpone|La ricotta|La mozzarella|Le gorgonzola|Le parmesan|Le pecorino
De quelle ville vient la bouillabaisse ?|Marseille|Bordeaux|Brest|Strasbourg|Nice|La Rochelle
Quel haricot trouve-t-on dans le cassoulet ?|Le haricot blanc|Le haricot vert|Le pois chiche|La lentille|Le haricot rouge|Le petit pois
Quelle ville est réputée pour sa moutarde ?|Dijon|Lyon|Reims|Nancy|Tours|Limoges
Quelle ville lorraine est célèbre pour ses bergamotes et ses macarons ?|Nancy|Metz|Épinal|Verdun|Toul|Thionville
Quel fruit jaune est l'emblème de la Lorraine ?|La mirabelle|Le citron|Le coing|La quetsche|La pêche|L'abricot
Quel vin pétillant vient de la région de Reims et d'Épernay ?|Le champagne|Le prosecco|Le cava|Le crémant|La clairette|Le lambrusco
De quel animal provient la viande du magret ?|Le canard|Le poulet|La dinde|Le bœuf|Le lapin|La caille
Quelle pâte utilise-t-on pour les éclairs et les profiteroles ?|La pâte à choux|La pâte feuilletée|La pâte brisée|La pâte sablée|La pâte filo|La pâte à crêpes
Quel fromage à trous est un classique suisse ?|L'emmental|Le brie|Le cantal|Le reblochon|Le saint-nectaire|Le maroilles
Quelle soupe froide andalouse est à base de tomates ?|Le gaspacho|Le minestrone|La vichyssoise|Le bortsch|Le velouté|La garbure
Quelle viande trouve-t-on dans l'osso buco ?|Le veau|Le bœuf|Le porc|L'agneau|Le poulet|Le lapin
Quel plat grec superpose aubergines, viande hachée et béchamel ?|La moussaka|La spanakopita|Le souvlaki|Les dolmas|Le gyros|Le tzatziki
De quel fruit est fait le calvados ?|La pomme|Le raisin|La prune|La cerise|La framboise|La figue
Quelle herbe est la base du taboulé libanais ?|Le persil|Le basilic|Le thym|L'aneth|La ciboulette|Le laurier
`,`
Avec quoi épépine-t-on traditionnellement la groseille à Bar-le-Duc ?|Une plume d'oie|Une aiguille|Une paille|Un cure-dent|Une épingle à cheveux|Une arête de poisson
Quelle céréale sert à faire le saké ?|Le riz|L'orge|Le blé|Le millet|Le maïs|Le sarrasin
Quel alcool entre dans la composition du mojito ?|Le rhum|La tequila|La vodka|Le gin|La cachaça|Le whisky
De quelle plante vient la vanille ?|Une orchidée|Un palmier|Un cactus|Une fougère|Un bananier|Un acacia
Quelle unité mesure le piquant des piments ?|L'échelle de Scoville|L'échelle de Mohs|L'échelle de Brix|L'échelle de Plato|L'échelle de Richter|L'échelle de Beaufort
Quel fromage est fabriqué en Franche-Comté et vendu dans une boîte en épicéa ?|Le mont d'or|Le comté|Le morbier|Le bleu de Gex|Le munster|Le langres
Quelle sauce accompagne traditionnellement les œufs Bénédicte ?|Hollandaise|Béchamel|Gribiche|Ravigote|Mornay|Béarnaise
De quel poisson vient traditionnellement la poutargue ?|Le mulet|L'esturgeon|Le thon rouge|Le cabillaud|Le saumon|La morue
Quel sucre est naturellement présent dans le lait ?|Le lactose|Le fructose|Le saccharose|Le maltose|Le glucose|L'aspartame
Quel cépage blanc est la base du chablis ?|Chardonnay|Sauvignon|Riesling|Aligoté|Pinot noir|Gewurztraminer
Que contient surtout le pesto alla genovese, avec l'ail et les pignons ?|Du basilic|Du persil|De la coriandre|De la roquette|De la menthe|De l'origan
Quel plat hongrois est relevé au paprika ?|Le goulasch|Le bortsch|La moussaka|Le strudel|Le pierogi|La fondue
Comment appelle-t-on une bouteille de champagne de 3 litres ?|Un jéroboam|Un magnum|Un mathusalem|Un nabuchodonosor|Un salmanazar|Une chopine
Quel légume donne sa couleur au bortsch ?|La betterave|La tomate|Le chou rouge|Le poivron|La carotte|Le radis
Quel bouillon japonais est à base d'algue kombu et de bonite séchée ?|Le dashi|Le miso|Le ponzu|Le mirin|Le tamari|Le wasabi
Quel cuisinier français a codifié les brigades de cuisine ?|Auguste Escoffier|Antonin Carême|Paul Bocuse|Vatel|Joël Robuchon|Alain Ducasse
Quel chef lyonnais a créé la soupe VGE aux truffes ?|Paul Bocuse|Alain Chapel|Pierre Troisgros|Bernard Loiseau|Michel Guérard|Marc Veyrat
Quelle ville de Loire-Atlantique est célèbre pour son sel ?|Guérande|Pornic|Clisson|Ancenis|Châteaubriant|Saint-Nazaire
Comment appelle-t-on des légumes taillés en très petits dés ?|Brunoise|Julienne|Mirepoix|Chiffonnade|Paysanne|Bâtonnets
Quel champignon noir du Périgord est surnommé le diamant noir ?|La truffe|La morille|Le cèpe|La girolle|La trompette de la mort|Le pleurote
Quel riz italien utilise-t-on classiquement pour le risotto ?|Arborio|Basmati|Thaï|Gluant|Sauvage|Rouge de Camargue
De quel pays le plat national est-il la feijoada ?|Brésil|Argentine|Cuba|Chili|Mexique|Colombie
Quel fromage est un bleu italien ?|Le gorgonzola|La mozzarella|Le provolone|L'asiago|Le taleggio|La burrata
Quel cépage rouge domine en Bourgogne ?|Pinot noir|Merlot|Syrah|Cabernet franc|Grenache|Malbec
Quelle réaction chimique fait dorer et parfume la viande grillée ?|La réaction de Maillard|La caramélisation|La fermentation|L'émulsion|La gélification|La réaction de Haber
Quelle racine sert à fabriquer le tapioca ?|Le manioc|L'igname|Le taro|La patate douce|Le gingembre|Le konjac
`]
};
