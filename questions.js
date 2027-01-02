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
Quelle est la capitale du Royaume-Uni ?|Londres|Mexico|Tunis|Vienne|Copenhague|Alger
Quelle est la capitale de la Russie ?|Moscou|Copenhague|Mexico|Londres|Amsterdam|Tunis
Quelle est la capitale de la Chine ?|Pékin|Le Caire|Amsterdam|Tunis|Washington|Copenhague
Quelle est la capitale des États-Unis ?|Washington|Pékin|Stockholm|Amsterdam|Vienne|Tunis
Quelle est la capitale de l'Autriche ?|Vienne|Stockholm|Tunis|Le Caire|Amsterdam|New Delhi
Quelle est la capitale des Pays-Bas ?|Amsterdam|Stockholm|Mexico|Londres|Vienne|Washington
Quelle est la capitale du Danemark ?|Copenhague|Le Caire|Alger|Vienne|Londres|Pékin
Quelle est la capitale de la Tunisie ?|Tunis|Moscou|Amsterdam|Mexico|Washington|Alger
Quelle est la capitale de l'Algérie ?|Alger|Copenhague|Pékin|Vienne|New Delhi|Le Caire
Quelle est la capitale du Mexique ?|Mexico|Alger|New Delhi|Amsterdam|Tunis|Pékin
Quelle est la capitale de l'Égypte ?|Le Caire|Washington|Stockholm|Tunis|Copenhague|Alger
Quelle est la capitale de l'Inde ?|New Delhi|Washington|Amsterdam|Alger|Copenhague|Pékin
Quelle est la capitale de la Suède ?|Stockholm|New Delhi|Londres|Le Caire|Moscou|Copenhague
Quel cours d'eau traverse Toulouse ?|La Garonne|La Loire|Le Nil|La Meuse|Le Tibre|Le Rhin
Quel cours d'eau traverse Le Caire ?|Le Nil|La Meuse|La Loire|La Garonne|Le Tibre|Le Rhin
Quel cours d'eau traverse Nantes ?|La Loire|La Meuse|Le Nil|La Garonne|Le Tibre|Le Rhin
Quel cours d'eau traverse Verdun ?|La Meuse|La Loire|La Garonne|Le Nil|Le Tibre|Le Rhin
Dans quel pays peut-on voir le Taj Mahal ?|Inde|Grèce|États-Unis|Russie|Maroc|Japon
Dans quel pays peut-on voir le mont Fuji ?|Japon|Inde|Maroc|Russie|États-Unis|Grèce
Dans quel pays peut-on voir le Kremlin ?|Russie|États-Unis|Japon|Maroc|Inde|Grèce
Dans quel pays peut-on voir le Grand Canyon ?|États-Unis|Inde|Japon|Maroc|Russie|Grèce
Dans quel pays peut-on voir l'Acropole ?|Grèce|Maroc|États-Unis|Japon|Inde|Russie
Dans quel pays peut-on voir la place Jemaa el-Fna ?|Maroc|Japon|États-Unis|Grèce|Inde|Russie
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
Quelle est la capitale de la Norvège ?|Oslo|Buenos Aires|Prague|Bangkok|Beyrouth|Bogota
Quelle est la capitale de la Hongrie ?|Budapest|Séoul|Lima|Bangkok|Beyrouth|Oslo
Quelle est la capitale de la Tchéquie ?|Prague|Nairobi|Bucarest|Dakar|Beyrouth|Bangkok
Quelle est la capitale de la Roumanie ?|Bucarest|Lima|Bogota|Prague|Nairobi|Dakar
Quelle est la capitale de l'Argentine ?|Buenos Aires|Kiev|Dakar|Katmandou|Lima|Bucarest
Quelle est la capitale de la Colombie ?|Bogota|Kiev|Nairobi|Prague|La Havane|Oslo
Quelle est la capitale du Pérou ?|Lima|Katmandou|Budapest|Nairobi|Buenos Aires|Séoul
Quelle est la capitale du Sénégal ?|Dakar|Beyrouth|Buenos Aires|Budapest|Lima|Bucarest
Quelle est la capitale de Cuba ?|La Havane|Kiev|Séoul|Nairobi|Katmandou|Bogota
Quelle est la capitale du Liban ?|Beyrouth|Nairobi|Bangkok|Zagreb|Bucarest|Buenos Aires
Quelle est la capitale du Kenya ?|Nairobi|Buenos Aires|Kiev|Séoul|Katmandou|Bogota
Quelle est la capitale de la Croatie ?|Zagreb|Katmandou|Kiev|Prague|Bucarest|Beyrouth
Quelle est la capitale de la Corée du Sud ?|Séoul|Dakar|Katmandou|Nairobi|Lima|Bucarest
Quelle est la capitale de la Thaïlande ?|Bangkok|Buenos Aires|Beyrouth|Kiev|Lima|Zagreb
Quelle est la capitale de l'Ukraine ?|Kiev|Bucarest|Katmandou|Beyrouth|Lima|Budapest
Quelle est la capitale du Népal ?|Katmandou|Prague|Zagreb|Bogota|Nairobi|Buenos Aires
Quel cours d'eau traverse Rome ?|Le Tibre|Le Rhin|La Moskova|La Moselle|Le Tage|Le Danube
Quel cours d'eau traverse Cologne ?|Le Rhin|Le Tibre|Le Tage|Le Danube|La Moselle|La Moskova
Quel cours d'eau traverse Lisbonne ?|Le Tage|La Moselle|Le Tibre|Le Rhin|La Moskova|Le Danube
Quel cours d'eau traverse Moscou ?|La Moskova|Le Tibre|Le Tage|Le Rhin|La Moselle|Le Danube
Quel cours d'eau traverse Metz ?|La Moselle|Le Danube|Le Tibre|Le Rhin|Le Tage|La Moskova
Quel cours d'eau traverse Vienne, en Autriche ?|Le Danube|Le Tibre|Le Tage|La Moselle|Le Rhin|La Moskova
Dans quel pays peut-on voir la pyramide de Chichén Itzá ?|Mexique|Australie|Croatie|Danemark|Royaume-Uni|Turquie
Dans quel pays peut-on voir le Loch Ness ?|Royaume-Uni|Australie|Croatie|Danemark|Égypte|Mexique
Dans quel pays peut-on voir les cheminées de fée de Cappadoce ?|Turquie|Égypte|Australie|Danemark|Croatie|Royaume-Uni
Dans quel pays peut-on voir la statue de la Petite Sirène ?|Danemark|Turquie|Mexique|Croatie|Égypte|Royaume-Uni
Dans quel pays peut-on voir le rocher d'Uluru ?|Australie|Royaume-Uni|Danemark|Mexique|Turquie|Égypte
Dans quel pays peut-on voir les temples d'Abou Simbel ?|Égypte|Australie|Royaume-Uni|Mexique|Croatie|Danemark
Dans quel pays peut-on voir la vieille ville de Dubrovnik ?|Croatie|Australie|Turquie|Égypte|Mexique|Royaume-Uni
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
Quelle est la capitale de la Côte d'Ivoire ?|Yamoussoukro|Naypyidaw|Riga|Abuja|Chisinau|Tbilissi
Quelle est la capitale du Nigeria ?|Abuja|Naypyidaw|Suva|Vilnius|Windhoek|Riga
Quelle est la capitale de la Birmanie ?|Naypyidaw|Bakou|Tachkent|Chisinau|Asunción|Suva
Quelle est la capitale de la Moldavie ?|Chisinau|Maputo|Vilnius|Windhoek|Abuja|Yamoussoukro
Quelle est la capitale du Paraguay ?|Asunción|Yamoussoukro|Abuja|Vientiane|Bakou|Suva
Quelle est la capitale de l'Équateur ?|Quito|Naypyidaw|Vientiane|Abuja|Chisinau|Yamoussoukro
Quelle est la capitale de la Lettonie ?|Riga|Chisinau|Erevan|Yamoussoukro|Tachkent|Naypyidaw
Quelle est la capitale de la Lituanie ?|Vilnius|Abuja|Suva|Yamoussoukro|Tachkent|Maputo
Quelle est la capitale de la Géorgie ?|Tbilissi|Chisinau|Bakou|Windhoek|Yamoussoukro|Asunción
Quelle est la capitale de l'Arménie ?|Erevan|Dodoma|Tbilissi|Vilnius|Asunción|Bakou
Quelle est la capitale de l'Azerbaïdjan ?|Bakou|Lusaka|Chisinau|Riga|Maputo|Naypyidaw
Quelle est la capitale de l'Ouzbékistan ?|Tachkent|Naypyidaw|Vientiane|Bakou|Lusaka|Tbilissi
Quelle est la capitale de la Zambie ?|Lusaka|Yamoussoukro|Vientiane|Tbilissi|Tachkent|Dodoma
Quelle est la capitale du Mozambique ?|Maputo|Bakou|Erevan|Suva|Vientiane|Riga
Quelle est la capitale de la Namibie ?|Windhoek|Vientiane|Tachkent|Suva|Tbilissi|Erevan
Quelle est la capitale des Fidji ?|Suva|Dodoma|Lusaka|Chisinau|Naypyidaw|Tbilissi
Quelle est la capitale de la Tanzanie ?|Dodoma|Riga|Tbilissi|Abuja|Maputo|Bakou
Quelle est la capitale du Laos ?|Vientiane|Maputo|Riga|Suva|Abuja|Asunción
Quel cours d'eau traverse Florence ?|L'Arno|Le Tigre|La Vistule|La Vltava|Le Tibre|Le Rhin
Quel cours d'eau traverse Bagdad ?|Le Tigre|La Vistule|La Vltava|L'Arno|Le Tibre|Le Rhin
Quel cours d'eau traverse Varsovie ?|La Vistule|Le Tigre|L'Arno|La Vltava|Le Tibre|Le Rhin
Quel cours d'eau traverse Prague ?|La Vltava|La Vistule|L'Arno|Le Tigre|Le Tibre|Le Rhin
Dans quel pays peut-on voir le temple de Borobudur ?|Indonésie|Éthiopie|Ouzbékistan|Tanzanie|Bolivie|Iran
Dans quel pays peut-on voir le parc du Serengeti ?|Tanzanie|Éthiopie|Bolivie|Ouzbékistan|Iran|Indonésie
Dans quel pays peut-on voir le salar d'Uyuni ?|Bolivie|Tanzanie|Iran|Éthiopie|Indonésie|Ouzbékistan
Dans quel pays peut-on voir les ruines de Persépolis ?|Iran|Ouzbékistan|Éthiopie|Bolivie|Tanzanie|Indonésie
Dans quel pays peut-on voir la ville de Samarcande ?|Ouzbékistan|Tanzanie|Iran|Bolivie|Éthiopie|Indonésie
Dans quel pays peut-on voir l'église troglodyte de Lalibela ?|Éthiopie|Tanzanie|Indonésie|Iran|Bolivie|Ouzbékistan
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
En quelle année l'euro est-il arrivé dans les porte-monnaie ?|2002|2001|2014|1990|1992|2017
En quelle année ont eu lieu les attentats du World Trade Center ?|2001|1999|2003|1996|2013|1994
En quelle année ont éclaté en France les grandes révoltes étudiantes de mai ?|1968|1964|1983|1963|1953|1967
En quelle année la bombe atomique a-t-elle frappé Hiroshima ?|1945|1943|1948|1949|1930|1946
Quel personnage historique est surnommé « la Dame de fer » ?|Margaret Thatcher|Gandhi|Richard Ier d'Angleterre|Guillaume de Normandie|Napoléon Ier|Ernesto Guevara
Quel personnage historique est surnommé « le Petit Caporal » ?|Napoléon Ier|Guillaume de Normandie|Ernesto Guevara|Gandhi|Richard Ier d'Angleterre|Margaret Thatcher
Quel personnage historique est surnommé « Cœur de Lion » ?|Richard Ier d'Angleterre|Guillaume de Normandie|Ernesto Guevara|Margaret Thatcher|Napoléon Ier|Gandhi
Quel personnage historique est surnommé « le Conquérant » ?|Guillaume de Normandie|Gandhi|Richard Ier d'Angleterre|Margaret Thatcher|Napoléon Ier|Ernesto Guevara
Quel personnage historique est surnommé « le Che » ?|Ernesto Guevara|Guillaume de Normandie|Napoléon Ier|Richard Ier d'Angleterre|Margaret Thatcher|Gandhi
Quel personnage historique est surnommé « le Mahatma » ?|Gandhi|Margaret Thatcher|Napoléon Ier|Guillaume de Normandie|Ernesto Guevara|Richard Ier d'Angleterre
Quel pays a été dirigé par Winston Churchill ?|Royaume-Uni|Italie|Inde|URSS|Cuba|Chine
Quel pays a été dirigé par Benito Mussolini ?|Italie|Chine|Cuba|Inde|URSS|Royaume-Uni
Quel pays a été dirigé par Fidel Castro ?|Cuba|Royaume-Uni|URSS|Italie|Inde|Chine
Quel pays a été dirigé par Mao Zedong ?|Chine|Inde|Italie|URSS|Royaume-Uni|Cuba
Quel pays a été dirigé par Indira Gandhi ?|Inde|Royaume-Uni|Italie|Chine|URSS|Cuba
Quel pays a été dirigé par Joseph Staline ?|URSS|Cuba|Chine|Inde|Royaume-Uni|Italie
Quel peuple a construit le Colisée ?|Les Romains|Les Huns|Les Mongols|Les Grecs|Les Égyptiens|Les Gaulois
Quel peuple vénérait Osiris et Anubis ?|Les Égyptiens|Les Grecs|Les Huns|Les Gaulois|Les Mongols|Les Romains
Quel peuple suivait Attila ?|Les Huns|Les Romains|Les Mongols|Les Grecs|Les Gaulois|Les Égyptiens
Quel peuple suivait Gengis Khan ?|Les Mongols|Les Romains|Les Grecs|Les Égyptiens|Les Huns|Les Gaulois
Quel peuple a inventé les Jeux olympiques antiques ?|Les Grecs|Les Mongols|Les Égyptiens|Les Huns|Les Gaulois|Les Romains
Quel peuple avait des druides et suivait Vercingétorix ?|Les Gaulois|Les Grecs|Les Mongols|Les Égyptiens|Les Romains|Les Huns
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
En quelle année est née la Ve République ?|1958|1953|1973|1970|1963|1959
En quelle année la France a-t-elle définitivement aboli l'esclavage ?|1848|1843|1847|1838|1858|1853
En quelle année la tour Eiffel a-t-elle été inaugurée ?|1889|1890|1899|1896|1888|1901
En quelle année a eu lieu la catastrophe de Tchernobyl ?|1986|1989|1979|1983|1982|1993
En quelle année les États-Unis ont-ils déclaré leur indépendance ?|1776|1779|1788|1766|1761|1778
En quelle année a eu lieu l'attaque de Pearl Harbor ?|1941|1926|1944|1940|1938|1936
En quelle année le traité de Maastricht a-t-il été signé ?|1992|2007|1988|1996|1987|2002
En quelle année la guerre d'Algérie a-t-elle pris fin ?|1962|1966|1969|1947|1963|1950
En quelle année a eu lieu le krach de Wall Street ?|1929|1933|1927|1939|1917|1914
En quelle année a éclaté la révolution russe ?|1917|1932|1907|1920|1921|1919
En quelle année les Français ont-ils obtenu les congés payés ?|1936|1931|1938|1926|1933|1948
Quel personnage historique est surnommé « le Vert-Galant » ?|Henri IV|Manfred von Richthofen|Bayard|Georges Clemenceau|Robespierre|Ivan IV
Quel personnage historique est surnommé « le Tigre » ?|Georges Clemenceau|Ivan IV|Erwin Rommel|Robespierre|Henri IV|Manfred von Richthofen
Quel personnage historique est surnommé « l'Incorruptible » ?|Robespierre|Georges Clemenceau|Ivan IV|Manfred von Richthofen|Erwin Rommel|Henri IV
Quel personnage historique est surnommé « le Baron rouge » ?|Manfred von Richthofen|Henri IV|Bayard|Ivan IV|Erwin Rommel|Robespierre
Quel personnage historique est surnommé « le Renard du désert » ?|Erwin Rommel|Ivan IV|Manfred von Richthofen|Robespierre|Bayard|Georges Clemenceau
Quel personnage historique est surnommé « le Terrible » ?|Ivan IV|Manfred von Richthofen|Robespierre|Erwin Rommel|Bayard|Henri IV
Quel personnage historique est surnommé « le chevalier sans peur et sans reproche » ?|Bayard|Erwin Rommel|Henri IV|Georges Clemenceau|Ivan IV|Manfred von Richthofen
Quel pays a été dirigé par le général Franco ?|Espagne|Roumanie|Israël|Chili|Japon|Turquie
Quel pays a été dirigé par Tito ?|Yougoslavie|Turquie|Japon|Israël|Roumanie|Chili
Quel pays a été dirigé par Nicolae Ceausescu ?|Roumanie|Turquie|Japon|Yougoslavie|Chili|Espagne
Quel pays a été dirigé par Mustafa Kemal Atatürk ?|Turquie|Roumanie|Yougoslavie|Espagne|Japon|Israël
Quel pays a été dirigé par Augusto Pinochet ?|Chili|Turquie|Espagne|Japon|Israël|Yougoslavie
Quel pays a été dirigé par Golda Meir ?|Israël|Yougoslavie|Japon|Chili|Espagne|Turquie
Quel pays a été dirigé par l'empereur Hirohito ?|Japon|Yougoslavie|Espagne|Turquie|Israël|Roumanie
Quel peuple écrivait en cunéiforme à Ur ?|Les Sumériens|Les Perses|Les Aztèques|Les Mayas|Les Romains|Les Égyptiens
Quel peuple a fondé Tenochtitlan ?|Les Aztèques|Les Sumériens|Les Perses|Les Mayas|Les Romains|Les Égyptiens
Quel peuple suivait Darius et Xerxès ?|Les Perses|Les Aztèques|Les Mayas|Les Sumériens|Les Romains|Les Égyptiens
Quel peuple a bâti la cité de Tikal ?|Les Mayas|Les Sumériens|Les Perses|Les Aztèques|Les Romains|Les Égyptiens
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
En quelle année Jeanne d'Arc est-elle morte ?|1431|1454|1442|1437|1408|1502
En quelle année Napoléon est-il mort à Sainte-Hélène ?|1821|1824|1819|1836|1828|1806
En quelle année a eu lieu la Commune de Paris ?|1871|1869|1875|1878|1856|1883
En quelle année la Grande Charte anglaise a-t-elle été signée ?|1215|1226|1198|1204|1232|1238
En quelle année a été conclue la paix de Westphalie ?|1648|1665|1637|1700|1577|1596
En quelle année Nelson Mandela est-il devenu président ?|1994|1990|1979|1998|1995|1992
En quelle année le canal de Suez a-t-il été inauguré ?|1869|1857|1881|1876|1872|1865
En quelle année l'ordonnance de Villers-Cotterêts a-t-elle été signée ?|1539|1545|1573|1550|1591|1505
En quelle année Charlemagne est-il mort ?|814|866|885|848|808|820
Quel personnage historique est surnommé « le Bien-Aimé » ?|Louis XV|Napoléon II|Élisabeth Ire|Louis-Philippe|Simón Bolívar|Louise Michel
Quel personnage historique est surnommé « le Libertador » ?|Simón Bolívar|Louis-Philippe|Élisabeth Ire|Louise Michel|Louis XV|Napoléon II
Quel personnage historique est surnommé « la Reine vierge » ?|Élisabeth Ire|Louis XV|Napoléon II|Louis-Philippe|Simón Bolívar|Louise Michel
Quel personnage historique est surnommé « l'Aiglon » ?|Napoléon II|Élisabeth Ire|Louise Michel|Simón Bolívar|Louis-Philippe|Louis XV
Quel personnage historique est surnommé « la Vierge rouge » ?|Louise Michel|Napoléon II|Simón Bolívar|Élisabeth Ire|Louis XV|Louis-Philippe
Quel personnage historique est surnommé « le Roi citoyen » ?|Louis-Philippe|Louise Michel|Élisabeth Ire|Simón Bolívar|Napoléon II|Louis XV
Quel pays a été dirigé par António Salazar ?|Portugal|Argentine|Centrafrique|Égypte|Éthiopie|Burkina Faso
Quel pays a été dirigé par Gamal Abdel Nasser ?|Égypte|Portugal|Argentine|Centrafrique|Burkina Faso|Éthiopie
Quel pays a été dirigé par Thomas Sankara ?|Burkina Faso|Argentine|Égypte|Portugal|Centrafrique|Éthiopie
Quel pays a été dirigé par Jean-Bedel Bokassa ?|Centrafrique|Égypte|Argentine|Éthiopie|Burkina Faso|Portugal
Quel pays a été dirigé par Juan Perón ?|Argentine|Égypte|Éthiopie|Burkina Faso|Portugal|Centrafrique
Quel pays a été dirigé par Hailé Sélassié ?|Éthiopie|Portugal|Burkina Faso|Centrafrique|Égypte|Argentine
Quel peuple a fondé Carthage ?|Les Phéniciens|Les Étrusques|Les Minoens|Les Wisigoths|Les Sumériens|Les Aztèques
Quel peuple vivait autour du palais de Cnossos ?|Les Minoens|Les Étrusques|Les Wisigoths|Les Phéniciens|Les Sumériens|Les Aztèques
Quel peuple dominait la Toscane avant Rome ?|Les Étrusques|Les Wisigoths|Les Phéniciens|Les Minoens|Les Sumériens|Les Aztèques
Quel peuple a pris Rome en 410 avec Alaric ?|Les Wisigoths|Les Minoens|Les Phéniciens|Les Étrusques|Les Sumériens|Les Aztèques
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
Quel élément chimique a pour symbole H ?|L'hydrogène|Le zinc|L'oxygène|Le chlore|L'uranium|Le calcium
Quel élément chimique a pour symbole O ?|L'oxygène|L'hydrogène|Le zinc|Le chlore|L'aluminium|Le carbone
Quel élément chimique a pour symbole C ?|Le carbone|Le zinc|L'aluminium|Le calcium|L'hydrogène|L'oxygène
Quel élément chimique a pour symbole Ca ?|Le calcium|L'uranium|Le carbone|L'aluminium|Le chlore|L'oxygène
Quel élément chimique a pour symbole He ?|L'hélium|L'oxygène|Le carbone|L'aluminium|L'uranium|Le calcium
Quel élément chimique a pour symbole Al ?|L'aluminium|L'hélium|Le calcium|L'uranium|Le zinc|L'oxygène
Quel élément chimique a pour symbole Zn ?|Le zinc|L'hélium|Le chlore|L'aluminium|Le carbone|L'oxygène
Quel élément chimique a pour symbole Cl ?|Le chlore|Le calcium|L'aluminium|Le carbone|L'uranium|L'oxygène
Quel élément chimique a pour symbole U ?|L'uranium|L'oxygène|Le zinc|Le chlore|L'hydrogène|Le carbone
Quelle science étudie les astres ?|L'astronomie|La paléontologie|La virologie|La volcanologie|La météorologie|La botanique
Quelle science étudie les volcans ?|La volcanologie|La virologie|La météorologie|L'astronomie|La botanique|La paléontologie
Quelle science étudie les fossiles ?|La paléontologie|La météorologie|L'astronomie|L'océanographie|La virologie|La volcanologie
Quelle science étudie les plantes ?|La botanique|L'océanographie|L'astronomie|La paléontologie|La volcanologie|La météorologie
Quelle science étudie les océans ?|L'océanographie|La volcanologie|La botanique|La paléontologie|La météorologie|La virologie
Quelle science étudie les virus ?|La virologie|La paléontologie|La volcanologie|L'astronomie|La météorologie|L'océanographie
Quelle science étudie le temps qu'il fait ?|La météorologie|La volcanologie|La botanique|L'astronomie|La virologie|L'océanographie
Quel instrument mesure la durée d'une course ?|Le chronomètre|Le pluviomètre|Le rapporteur|Le sismographe|La balance|L'anémomètre
Quel instrument mesure les secousses d'un séisme ?|Le sismographe|Le pluviomètre|Le chronomètre|La balance|Le rapporteur|L'anémomètre
Quel instrument mesure la quantité de pluie ?|Le pluviomètre|La balance|Le chronomètre|Le rapporteur|Le sismographe|L'anémomètre
Quel instrument mesure un angle sur une feuille ?|Le rapporteur|Le chronomètre|Le pluviomètre|Le sismographe|La balance|L'anémomètre
Quel instrument mesure la masse ?|La balance|Le rapporteur|Le chronomètre|Le sismographe|Le pluviomètre|L'anémomètre
Quelle unité mesure le niveau sonore ?|Le décibel|Le kilogramme|L'octet|Le litre|Le newton|Le watt
Quelle unité mesure la quantité de données informatiques ?|L'octet|Le litre|Le kilogramme|Le décibel|Le newton|Le watt
Quelle unité mesure le volume d'une bouteille ?|Le litre|Le décibel|Le kilogramme|L'octet|Le newton|Le watt
Quelle unité mesure la masse d'un sac de farine ?|Le kilogramme|Le litre|Le décibel|L'octet|Le newton|Le watt
Combien font 7 fois 6 ?|42|49|40|51|34|39
Combien font 100 moins 37 ?|63|70|53|55|64|54
Combien font 25 fois 4 ?|100|90|99|105|102|108
Combien font 8 fois 9 ?|72|64|74|77|82|69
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
Quel élément chimique a pour symbole N ?|L'azote|Le silicium|L'iode|Le lithium|Le magnésium|Le plomb
Quel élément chimique a pour symbole Cu ?|Le cuivre|Le soufre|Le magnésium|Le plomb|Le titane|L'iode
Quel élément chimique a pour symbole Ag ?|L'argent|Le lithium|Le silicium|L'azote|Le titane|Le cuivre
Quel élément chimique a pour symbole Pb ?|Le plomb|Le magnésium|Le titane|L'azote|Le lithium|L'iode
Quel élément chimique a pour symbole Hg ?|Le mercure|Le soufre|Le cuivre|L'argent|Le lithium|Le titane
Quel élément chimique a pour symbole S ?|Le soufre|L'iode|Le plomb|Le lithium|L'argent|Le silicium
Quel élément chimique a pour symbole I ?|L'iode|Le plomb|Le silicium|L'azote|Le lithium|L'argent
Quel élément chimique a pour symbole Si ?|Le silicium|L'iode|Le plomb|Le cuivre|Le lithium|L'azote
Quel élément chimique a pour symbole Ti ?|Le titane|Le lithium|L'azote|Le silicium|Le soufre|Le mercure
Quel élément chimique a pour symbole Li ?|Le lithium|Le silicium|L'argent|Le plomb|Le magnésium|Le soufre
Quel élément chimique a pour symbole Mg ?|Le magnésium|Le titane|L'iode|Le soufre|Le cuivre|L'argent
Quelle science étudie les séismes ?|La sismologie|La spéléologie|La glaciologie|La mycologie|La génétique|La gérontologie
Quelle science étudie les champignons ?|La mycologie|La génétique|La gérontologie|La spéléologie|La sismologie|La glaciologie
Quelle science étudie l'hérédité ?|La génétique|La glaciologie|La gérontologie|La sismologie|La spéléologie|La mycologie
Quelle science étudie les grottes ?|La spéléologie|La glaciologie|La sismologie|La mycologie|La génétique|La gérontologie
Quelle science étudie les glaciers ?|La glaciologie|La sismologie|La génétique|La spéléologie|La mycologie|La gérontologie
Quelle science étudie le vieillissement ?|La gérontologie|La mycologie|La sismologie|La spéléologie|La génétique|La glaciologie
Quel instrument mesure la vitesse du vent ?|L'anémomètre|Le compteur Geiger|Le tensiomètre|L'ampèremètre|Le podomètre|L'altimètre
Quel instrument mesure l'altitude ?|L'altimètre|Le compteur Geiger|Le tensiomètre|Le podomètre|L'anémomètre|L'ampèremètre
Quel instrument mesure l'intensité électrique ?|L'ampèremètre|Le podomètre|Le compteur Geiger|L'anémomètre|L'altimètre|Le tensiomètre
Quel instrument mesure la radioactivité ?|Le compteur Geiger|L'altimètre|L'anémomètre|Le podomètre|L'ampèremètre|Le tensiomètre
Quel instrument mesure la pression artérielle ?|Le tensiomètre|L'altimètre|L'ampèremètre|Le podomètre|L'anémomètre|Le compteur Geiger
Quel instrument mesure le nombre de pas ?|Le podomètre|Le tensiomètre|L'anémomètre|L'altimètre|L'ampèremètre|Le compteur Geiger
Quelle unité mesure une force ?|Le newton|Le pascal|L'ampère|Le hertz|Le watt|Le joule
Quelle unité mesure la puissance ?|Le watt|Le hertz|Le joule|L'ampère|Le pascal|Le newton
Quelle unité mesure l'énergie ?|Le joule|Le hertz|Le newton|L'ampère|Le watt|Le pascal
Quelle unité mesure l'intensité électrique ?|L'ampère|Le hertz|Le watt|Le joule|Le newton|Le pascal
Quelle unité mesure la fréquence ?|Le hertz|Le watt|Le newton|L'ampère|Le pascal|Le joule
Quelle unité mesure la pression ?|Le pascal|Le watt|L'ampère|Le newton|Le hertz|Le joule
Combien font 12 fois 12 ?|144|141|139|146|147|152
Combien font 15 % de 200 ?|30|18|33|20|25|31
Combien font 13 fois 7 ?|91|86|99|88|90|84
Combien font 1000 divisé par 8 ?|125|130|128|115|116|113
`,`
Quel est le symbole chimique du tungstène ?|W|Tu|Tg|T|Ts|Tn
Combien de temps met environ la lumière du Soleil pour nous atteindre ?|8 minutes|8 secondes|1 heure|1 journée|1 minute|30 minutes
Quel est l'élément le plus abondant de l'Univers ?|Hydrogène|Hélium|Oxygène|Carbone|Azote|Fer
Quel est le plus petit os du corps humain ?|L'étrier|Le marteau|L'enclume|Le coccyx|La rotule|La phalange
Quelle planète tourne sur elle-même presque couchée sur le côté ?|Uranus|Neptune|Saturne|Mars|Jupiter|Vénus
Quel nombre premier vient juste après 89 ?|97|91|93|95|99|101
Quelle particule porte une charge négative ?|L'électron|Le proton|Le neutron|Le photon|Le positon|L'alpha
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
Quel élément chimique a pour symbole Sn ?|L'étain|Le radon|L'arsenic|Le cobalt|Le brome|Le xénon
Quel élément chimique a pour symbole Sb ?|L'antimoine|Le brome|Le manganèse|Le rubidium|L'étain|Le xénon
Quel élément chimique a pour symbole Rn ?|Le radon|Le brome|Le manganèse|L'étain|Le rubidium|L'arsenic
Quel élément chimique a pour symbole Mn ?|Le manganèse|Le radon|L'antimoine|Le cobalt|L'arsenic|Le rubidium
Quel élément chimique a pour symbole Co ?|Le cobalt|L'antimoine|L'arsenic|Le bismuth|Le radon|Le rubidium
Quel élément chimique a pour symbole Br ?|Le brome|L'arsenic|Le manganèse|L'antimoine|Le rubidium|Le bismuth
Quel élément chimique a pour symbole As ?|L'arsenic|Le bismuth|Le cobalt|Le radon|Le brome|L'antimoine
Quel élément chimique a pour symbole Bi ?|Le bismuth|Le manganèse|L'arsenic|Le cobalt|Le radon|Le rubidium
Quel élément chimique a pour symbole Xe ?|Le xénon|Le bismuth|Le brome|L'antimoine|Le cobalt|Le rubidium
Quel élément chimique a pour symbole Rb ?|Le rubidium|L'arsenic|Le xénon|Le brome|L'antimoine|Le bismuth
Quelle science étudie les poissons ?|L'ichtyologie|La cytologie|La cétologie|L'éthologie|La conchyliologie|L'herpétologie
Quelle science étudie les cellules ?|La cytologie|La conchyliologie|L'histologie|L'éthologie|L'herpétologie|L'ichtyologie
Quelle science étudie les tissus vivants ?|L'histologie|La cytologie|La cétologie|L'herpétologie|L'ichtyologie|La conchyliologie
Quelle science étudie les cétacés ?|La cétologie|La cytologie|La conchyliologie|L'éthologie|L'ichtyologie|L'herpétologie
Quelle science étudie les reptiles et amphibiens ?|L'herpétologie|La conchyliologie|L'ichtyologie|L'histologie|L'éthologie|La cytologie
Quelle science étudie les coquillages ?|La conchyliologie|La cytologie|L'éthologie|L'histologie|La cétologie|L'herpétologie
Quelle science étudie le comportement animal ?|L'éthologie|L'herpétologie|La cytologie|La cétologie|L'ichtyologie|L'histologie
Quel instrument mesure l'humidité de l'air ?|L'hygromètre|Le dynamomètre|Le tachymètre|Le luxmètre|Le densimètre|L'anémomètre
Quel instrument mesure une force ?|Le dynamomètre|Le luxmètre|L'hygromètre|Le tachymètre|Le densimètre|L'anémomètre
Quel instrument mesure l'éclairement ?|Le luxmètre|Le tachymètre|Le dynamomètre|Le densimètre|L'hygromètre|L'anémomètre
Quel instrument mesure la densité d'un liquide ?|Le densimètre|Le tachymètre|L'hygromètre|Le dynamomètre|Le luxmètre|L'anémomètre
Quel instrument mesure la vitesse de rotation ?|Le tachymètre|Le densimètre|Le dynamomètre|Le luxmètre|L'hygromètre|L'anémomètre
Quelle unité mesure la capacité électrique ?|Le farad|Le tesla|Le lumen|Le becquerel|La mole|La dioptrie
Quelle unité mesure la quantité de matière ?|La mole|Le farad|Le becquerel|La dioptrie|Le lumen|Le tesla
Quelle unité mesure le champ magnétique ?|Le tesla|La dioptrie|Le becquerel|Le farad|Le lumen|La mole
Quelle unité mesure l'activité radioactive ?|Le becquerel|La dioptrie|Le tesla|La mole|Le farad|Le lumen
Quelle unité mesure le flux lumineux ?|Le lumen|Le becquerel|Le tesla|La dioptrie|La mole|Le farad
Quelle unité mesure la puissance d'un verre de lunettes ?|La dioptrie|La mole|Le becquerel|Le farad|Le lumen|Le tesla
Combien font 17 fois 17 ?|289|280|281|298|286|288
Combien font 2 puissance 8 ?|256|264|248|249|258|261
Combien font 19 fois 21 ?|399|387|401|406|397|389
Combien font 35 % de 140 ?|49|40|42|41|61|46
`],
nat: [`
Quel est l'animal terrestre le plus rapide ?|Le guépard|Le lion|Le cheval|L'antilope|Le lévrier|L'autruche
Combien de pattes a une araignée ?|8|6|10|12|4|14
Quel animal fabrique du miel ?|L'abeille|La fourmi|La libellule|La coccinelle|Le frelon|Le papillon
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
Comment s'appelle le petit de la poule ?|Le poussin|Le louveteau|Le lionceau|Le chevreau|Le têtard|Le caneton
Comment s'appelle le petit du chien ?|Le chiot|Le têtard|Le louveteau|Le porcelet|L'ourson|L'agneau
Comment s'appelle le petit du chat ?|Le chaton|Le chevreau|Le caneton|Le poussin|Le porcelet|L'ânon
Comment s'appelle le petit de la chèvre ?|Le chevreau|L'ânon|Le louveteau|Le chaton|Le faon|Le poussin
Comment s'appelle le petit du cochon ?|Le porcelet|Le lionceau|Le têtard|Le chevreau|Le caneton|L'ânon
Comment s'appelle le petit du lion ?|Le lionceau|Le faon|Le porcelet|L'ânon|Le chiot|L'agneau
Comment s'appelle le petit du canard ?|Le caneton|Le chiot|L'ourson|Le faon|Le têtard|L'agneau
Comment s'appelle le petit de l'ours ?|L'ourson|Le faon|Le têtard|Le caneton|L'agneau|Le chevreau
Comment s'appelle le petit du loup ?|Le louveteau|Le poussin|Le porcelet|Le chiot|Le caneton|L'agneau
Comment s'appelle le petit du cerf ?|Le faon|L'agneau|Le poussin|Le louveteau|Le chevreau|Le têtard
Comment s'appelle le petit de la grenouille ?|Le têtard|Le faon|Le chiot|Le porcelet|L'ourson|Le louveteau
Comment s'appelle le petit de la brebis ?|L'agneau|Le chiot|Le poussin|Le lionceau|L'ânon|Le porcelet
Comment s'appelle le petit de l'âne ?|L'ânon|L'ourson|Le chevreau|Le porcelet|Le lionceau|Le caneton
Quel animal aboie ?|Le chien|L'abeille|Le panda|Le termite|L'âne|La poule
Quel animal hennit ?|Le cheval|La poule|L'âne|L'araignée|Le lion|Le panda
Quel animal rugit ?|Le lion|Le chien|Le cheval|La chauve-souris|Le panda|La poule
Quel animal caquette ?|La poule|Le termite|Le lion|L'abeille|Le pigeon|La chauve-souris
Quel animal roucoule ?|Le pigeon|L'araignée|L'abeille|Le cheval|Le panda|L'âne
Quel animal brait ?|L'âne|Le panda|L'araignée|Le chien|L'abeille|Le pigeon
Quel animal dort la tête en bas ?|La chauve-souris|Le chien|L'âne|Le termite|Le lion|L'araignée
Quel animal est l'emblème du WWF ?|Le panda|Le termite|La poule|Le lion|Le pigeon|Le chien
Quel animal meurt souvent après avoir piqué ?|L'abeille|Le panda|Le lion|Le cheval|Le termite|Le chien
Quel animal construit des termitières ?|Le termite|La chauve-souris|Le cheval|L'âne|L'abeille|L'araignée
Quel animal tisse des toiles ?|L'araignée|L'âne|Le cheval|La poule|La chauve-souris|Le chien
Quelle est la femelle du taureau ?|La vache|La jument|La louve|La chèvre|La brebis|La truie
Quelle est la femelle de l'étalon ?|La jument|La vache|La brebis|La chèvre|La louve|La truie
Quelle est la femelle du bélier ?|La brebis|La louve|La vache|La chèvre|La jument|La truie
Quelle est la femelle du bouc ?|La chèvre|La louve|La jument|La brebis|La vache|La truie
Quelle est la femelle du loup ?|La louve|La jument|La chèvre|La brebis|La vache|La truie
De quelle plante vient le raisin ?|La vigne|Le maïs|La pomme de terre|Le blé|Le cacaoyer|L'hévéa
De quelle plante vient le pain blanc ?|Le blé|La vigne|Le cacaoyer|La pomme de terre|Le maïs|L'hévéa
De quelle plante vient la frite ?|La pomme de terre|Le cacaoyer|Le blé|Le maïs|La vigne|L'hévéa
De quelle plante vient le chocolat ?|Le cacaoyer|La pomme de terre|La vigne|Le maïs|Le blé|L'hévéa
De quelle plante vient le pop-corn ?|Le maïs|Le blé|La vigne|Le cacaoyer|La pomme de terre|L'hévéa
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
Comment s'appelle le petit du lapin ?|Le lapereau|L'aiglon|Le cigogneau|Le baleineau|L'oison|Le souriceau
Comment s'appelle le petit de l'aigle ?|L'aiglon|Le dindonneau|Le girafon|Le lapereau|Le souriceau|Le renardeau
Comment s'appelle le petit de l'oie ?|L'oison|Le baleineau|Le renardeau|Le girafon|Le souriceau|Le lapereau
Comment s'appelle le petit de la souris ?|Le souriceau|L'aiglon|Le cigogneau|Le renardeau|Le baleineau|Le dindonneau
Comment s'appelle le petit de la baleine ?|Le baleineau|Le girafon|Le dindonneau|L'aiglon|Le cigogneau|Le lapereau
Comment s'appelle le petit de la cigogne ?|Le cigogneau|Le souriceau|Le girafon|Le dindonneau|Le renardeau|L'oison
Comment s'appelle le petit du dindon ?|Le dindonneau|Le baleineau|Le renardeau|Le lapereau|L'oison|Le cigogneau
Comment s'appelle le petit du renard ?|Le renardeau|L'oison|Le baleineau|Le lapereau|Le girafon|Le souriceau
Comment s'appelle le petit de la girafe ?|Le girafon|Le dindonneau|Le cigogneau|L'oison|Le souriceau|Le lapereau
Quel animal coasse ?|La grenouille|L'albatros|La hyène|L'hippocampe|L'huître|Le renard
Quel animal barrit ?|L'éléphant|La pie|La chouette|La hyène|L'albatros|Le moustique
Quel animal glapit ?|Le renard|La hyène|L'huître|L'albatros|L'hippocampe|La chouette
Quel animal hulule ?|La chouette|La hyène|L'huître|La pie|Le moustique|Le canard
Quel animal cancane ?|Le canard|Le moustique|Le renard|La chouette|Le capybara|L'hippocampe
Quel animal jacasse ?|La pie|L'hippocampe|Le renard|La chouette|Le capybara|Le canard
Quel animal ricane dans la savane ?|La hyène|L'éléphant|La chouette|Le canard|L'huître|Le renard
Quel animal a la plus grande envergure des oiseaux ?|L'albatros|L'huître|Le capybara|L'hippocampe|La grenouille|La hyène
Quel animal fabrique des perles ?|L'huître|L'éléphant|Le canard|Le moustique|L'hippocampe|La hyène
Quel animal est le plus gros rongeur du monde ?|Le capybara|La grenouille|La chouette|La pie|Le renard|Le moustique
Quel animal tue le plus d'humains dans le monde ?|Le moustique|La hyène|L'éléphant|La pie|La chouette|L'hippocampe
Quel animal voit le mâle porter les petits dans une poche ?|L'hippocampe|Le renard|Le canard|Le moustique|Le capybara|La pie
Quelle est la femelle du verrat ?|La truie|La dinde|La cane|La guenon|La vache|La jument
Quelle est la femelle du singe ?|La guenon|La dinde|La cane|La truie|La vache|La jument
Quelle est la femelle du canard ?|La cane|La dinde|La guenon|La truie|La vache|La jument
Quelle est la femelle du dindon ?|La dinde|La truie|La cane|La guenon|La vache|La jument
De quelle plante vient le caoutchouc naturel ?|L'hévéa|La canne à sucre|Le pavot|Le chêne-liège|Le soja|L'agave
De quelle plante vient la tequila ?|L'agave|La canne à sucre|L'hévéa|Le chêne-liège|Le pavot|Le soja
De quelle plante vient l'opium ?|Le pavot|Le soja|L'hévéa|La canne à sucre|Le chêne-liège|L'agave
De quelle plante vient le tofu ?|Le soja|Le pavot|La canne à sucre|Le chêne-liège|L'agave|L'hévéa
De quelle plante vient le liège des bouchons ?|Le chêne-liège|L'agave|Le pavot|L'hévéa|La canne à sucre|Le soja
De quelle plante vient le sucre roux des Antilles ?|La canne à sucre|Le soja|Le pavot|L'agave|Le chêne-liège|L'hévéa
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
Qu'est-ce qu'une hase ?|La femelle du lièvre|La femelle du blaireau|La femelle du furet|La femelle du cerf|La femelle du renard|La femelle du chevreuil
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
Comment s'appelle le petit de la vipère ?|Le vipereau|La civelle|Le pintadeau|Le chamelon|Le bisonneau|Le cria
Comment s'appelle le petit du chameau ?|Le chamelon|Le vipereau|La civelle|Le cria|Le perdreau|Le bisonneau
Comment s'appelle le petit de la pintade ?|Le pintadeau|Le vipereau|La civelle|Le cria|Le bisonneau|Le chamelon
Comment s'appelle le petit de l'anguille ?|La civelle|Le perdreau|Le chamelon|Le pintadeau|Le vipereau|Le cria
Comment s'appelle le petit de la perdrix ?|Le perdreau|Le chamelon|Le pintadeau|Le vipereau|Le cria|Le bisonneau
Comment s'appelle le petit du lama ?|Le cria|La civelle|Le pintadeau|Le vipereau|Le bisonneau|Le perdreau
Comment s'appelle le petit du bison ?|Le bisonneau|Le chamelon|Le cria|Le pintadeau|Le perdreau|La civelle
Quel animal cacarde ?|L'oie|La cigogne|Le koala|Le requin du Groenland|Le poisson-clown|Le murex
Quel animal feule ?|Le tigre|Le murex|La mésange|Le requin du Groenland|Le dindon|Le koala
Quel animal grisolle ?|L'alouette|Le koala|Le murex|L'oie|La mésange|Le poisson-clown
Quel animal craquette ?|La cigogne|Le murex|Le poisson-clown|La mésange|Le dindon|Le tigre
Quel animal zinzinule ?|La mésange|L'oie|Le dindon|Le murex|Le koala|Le tigre
Quel animal glougloute ?|Le dindon|L'alouette|La mésange|Le requin du Groenland|Le murex|Le poisson-clown
Quel animal a des empreintes digitales proches des nôtres ?|Le koala|Le dindon|L'oie|La cigogne|Le murex|Le poisson-clown
Quel animal peut vivre plus de 250 ans dans l'Arctique ?|Le requin du Groenland|La mésange|La cigogne|Le koala|Le dindon|L'alouette
Quel animal donnait la pourpre antique ?|Le murex|Le koala|La mésange|L'alouette|Le requin du Groenland|Le poisson-clown
Quel animal peut passer de mâle à femelle dans son anémone ?|Le poisson-clown|Le dindon|Le koala|Le tigre|Le requin du Groenland|Le murex
Quelle est la femelle du lévrier ?|La levrette|La daine|La faisane|La mule|La truie|La guenon
Quelle est la femelle du daim ?|La daine|La mule|La faisane|La levrette|La truie|La guenon
Quelle est la femelle du faisan ?|La faisane|La levrette|La daine|La mule|La truie|La guenon
Quelle est la femelle du mulet ?|La mule|La faisane|La levrette|La daine|La truie|La guenon
De quelle plante vient la faine ?|Le hêtre|Le saule|La glycyrrhize|Le pin parasol|L'armoise|L'hévéa
De quelle plante vient le pignon de pin ?|Le pin parasol|Le saule|Le hêtre|L'armoise|La glycyrrhize|L'hévéa
De quelle plante vient la vraie réglisse ?|La glycyrrhize|L'armoise|Le hêtre|Le pin parasol|Le saule|L'hévéa
De quelle plante vient l'aspirine à l'origine ?|Le saule|Le hêtre|L'armoise|Le pin parasol|La glycyrrhize|L'hévéa
De quelle plante vient l'absinthe ?|L'armoise|Le pin parasol|Le saule|Le hêtre|La glycyrrhize|L'hévéa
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
Dans quel sport Nadal et Federer se sont-ils affrontés ?|Le tennis|Le golf|Le football|Le badminton|Le squash|L'escrime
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
Dans quel sport s'est illustré ou illustrée Michael Jordan ?|Le basket|La Formule 1|La natation|Le skateboard|Le tennis|Le handball
Dans quel sport s'est illustré ou illustrée Tiger Woods ?|Le golf|La Formule 1|Le skateboard|Le tennis de table|Le handball|Le biathlon
Dans quel sport s'est illustré ou illustrée Ayrton Senna ?|La Formule 1|La gymnastique|Le tennis de table|Le biathlon|Le basket|La natation
Dans quel sport s'est illustré ou illustrée Serena Williams ?|Le tennis|Le basket|Le golf|Le rugby|La gymnastique|La natation
Dans quel sport s'est illustré ou illustrée Nikola Karabatic ?|Le handball|La gymnastique|Le football|Le skateboard|Le rugby|Le rallye
Dans quel sport s'est illustré ou illustrée Antoine Dupont ?|Le rugby|Le basket|La natation|Le tennis de table|Le handball|Le skateboard
Dans quel sport s'est illustré ou illustrée Léon Marchand ?|La natation|Le rallye|Le skateboard|Le basket|Le biathlon|Le rugby
Dans quel sport s'est illustré ou illustrée Martin Fourcade ?|Le biathlon|Le rugby|Le golf|La Formule 1|La natation|Le football
Dans quel sport s'est illustré ou illustrée Tony Hawk ?|Le skateboard|Le rallye|Le tennis de table|Le handball|La gymnastique|Le biathlon
Dans quel sport s'est illustré ou illustrée Pelé ?|Le football|La gymnastique|Le biathlon|Le rallye|Le tennis de table|Le basket
Dans quel sport s'est illustré ou illustrée Simone Biles ?|La gymnastique|Le football|Le rugby|Le tennis de table|Le golf|Le handball
Dans quel sport s'est illustré ou illustrée Sébastien Loeb ?|Le rallye|Le basket|Le biathlon|Le football|Le tennis|Le rugby
Dans quel sport s'est illustré ou illustrée Félix Lebrun ?|Le tennis de table|Le biathlon|Le tennis|Le basket|Le handball|La gymnastique
Dans quel sport parle-t-on d'une mêlée ?|Le rugby|Le basket|La Formule 1|Le cyclisme|Le football|La boxe
Dans quel sport parle-t-on d'un uppercut ?|La boxe|La Formule 1|Le rugby|Le curling|Le football|Le basket
Dans quel sport parle-t-on d'un corner ?|Le football|Le cyclisme|Le rugby|Le curling|La boxe|Le basket
Dans quel sport parle-t-on d'un slam dunk ?|Le basket|Le football|Le curling|Le rugby|Le cyclisme|La Formule 1
Dans quel sport parle-t-on d'un arrêt aux stands ?|La Formule 1|Le football|Le curling|Le basket|La boxe|Le rugby
Dans quel sport parle-t-on d'un balai et d'une pierre ?|Le curling|Le rugby|Le basket|Le football|La Formule 1|La boxe
Dans quel sport parle-t-on d'une échappée et d'un peloton ?|Le cyclisme|La boxe|Le rugby|La Formule 1|Le curling|Le basket
Dans quelle ville ont eu lieu les Jeux olympiques d'été de 2016 ?|Rio de Janeiro|Londres|Pékin|Athènes|Sydney|Atlanta
Dans quelle ville ont eu lieu les Jeux olympiques d'été de 2012 ?|Londres|Pékin|Rio de Janeiro|Athènes|Sydney|Atlanta
Dans quelle ville ont eu lieu les Jeux olympiques d'été de 2008 ?|Pékin|Londres|Rio de Janeiro|Athènes|Sydney|Atlanta
Quel pays a gagné la Coupe du monde de football de 2022 ?|Argentine|Italie|France|Allemagne|Espagne|Brésil
Quel pays a gagné la Coupe du monde de football de 2018 ?|France|Italie|Argentine|Allemagne|Espagne|Brésil
Quel pays a gagné la Coupe du monde de football de 2006 ?|Italie|Argentine|France|Allemagne|Espagne|Brésil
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
Dans quel sport s'est illustré ou illustrée Clarisse Agbégnénou ?|Le judo|Le football américain|Le hockey sur glace|Le surf|L'escrime|Les échecs
Dans quel sport s'est illustré ou illustrée Kelly Slater ?|Le surf|Le judo|Les échecs|Le hockey sur glace|Le volley|La moto
Dans quel sport s'est illustré ou illustrée Philippe Candeloro ?|Le patinage artistique|Le football américain|Le surf|Le ski alpin|Le judo|Les échecs
Dans quel sport s'est illustré ou illustrée Jean-Claude Killy ?|Le ski alpin|Le patinage artistique|Le canoë|Le surf|Le hockey sur glace|Les échecs
Dans quel sport s'est illustré ou illustrée Earvin Ngapeth ?|Le volley|Les échecs|Le surf|La moto|Le ski alpin|La voile
Dans quel sport s'est illustré ou illustrée Valentino Rossi ?|La moto|L'escrime|Le volley|Le canoë|Le judo|La voile
Dans quel sport s'est illustré ou illustrée Florence Arthaud ?|La voile|Le ski alpin|Le surf|Le volley|Le canoë|La moto
Dans quel sport s'est illustré ou illustrée Laura Flessel ?|L'escrime|Le patinage artistique|Le volley|Le judo|Les échecs|Le canoë
Dans quel sport s'est illustré ou illustrée Magnus Carlsen ?|Les échecs|La moto|Le canoë|Le volley|Le judo|Le football américain
Dans quel sport s'est illustré ou illustrée Wayne Gretzky ?|Le hockey sur glace|Le volley|Le canoë|La moto|Les échecs|Le judo
Dans quel sport s'est illustré ou illustrée Tom Brady ?|Le football américain|Le surf|Le hockey sur glace|Le canoë|Les échecs|Le ski alpin
Dans quel sport s'est illustré ou illustrée Tony Estanguet ?|Le canoë|Le ski alpin|Le patinage artistique|Les échecs|Le hockey sur glace|Le football américain
Dans quel sport parle-t-on d'un birdie ?|Le golf|Le patinage artistique|La pétanque|Le football américain|Le skateboard|Le judo
Dans quel sport parle-t-on d'un ippon ?|Le judo|Le patinage artistique|La pelote basque|Le football américain|Le bowling|La voile
Dans quel sport parle-t-on d'un home run ?|Le baseball|Le golf|Le judo|La pétanque|La voile|Le football américain
Dans quel sport parle-t-on d'un touchdown ?|Le football américain|La pétanque|Le skateboard|Le patinage artistique|Le judo|Le bowling
Dans quel sport parle-t-on d'un carreau ?|La pétanque|Le skateboard|Le football américain|Le baseball|Le bowling|Le judo
Dans quel sport parle-t-on d'un spare ?|Le bowling|Le football américain|La pétanque|Le judo|Le golf|Le baseball
Dans quel sport parle-t-on d'un spinnaker ?|La voile|Le football américain|Le bowling|La pétanque|Le skateboard|Le baseball
Dans quel sport parle-t-on d'un kickflip ?|Le skateboard|Le patinage artistique|La pétanque|La voile|Le football américain|Le golf
Dans quel sport parle-t-on d'un double axel ?|Le patinage artistique|Le skateboard|Le baseball|Le golf|La voile|La pétanque
Dans quel sport parle-t-on d'une chistera ?|La pelote basque|Le baseball|La pétanque|La voile|Le bowling|Le judo
Dans quelle ville ont eu lieu les Jeux olympiques d'été de 2004 ?|Athènes|Atlanta|Moscou|Sydney|Barcelone|Berlin
Dans quelle ville ont eu lieu les Jeux olympiques d'été de 2000 ?|Sydney|Moscou|Athènes|Berlin|Barcelone|Atlanta
Dans quelle ville ont eu lieu les Jeux olympiques d'été de 1996 ?|Atlanta|Berlin|Barcelone|Moscou|Athènes|Sydney
Dans quelle ville ont eu lieu les Jeux olympiques d'été de 1992 ?|Barcelone|Athènes|Sydney|Atlanta|Berlin|Moscou
Dans quelle ville ont eu lieu les Jeux olympiques d'été de 1980 ?|Moscou|Athènes|Berlin|Barcelone|Atlanta|Sydney
Dans quelle ville ont eu lieu les Jeux olympiques d'été de 1936 ?|Berlin|Sydney|Athènes|Moscou|Atlanta|Barcelone
Quel pays a gagné la Coupe du monde de football de 2014 ?|Allemagne|Espagne|Angleterre|Brésil|Argentine|France
Quel pays a gagné la Coupe du monde de football de 2010 ?|Espagne|Brésil|Allemagne|Angleterre|Argentine|France
Quel pays a gagné la Coupe du monde de football de 2002 ?|Brésil|Allemagne|Angleterre|Espagne|Argentine|France
Quel pays a gagné la Coupe du monde de football de 1966 ?|Angleterre|Allemagne|Brésil|Espagne|Argentine|France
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
Dans quel sport s'est illustré ou illustrée Perrine Laffont ?|Le ski de bosses|Le baseball|Le marathon|Le snooker|L'escalade|Le squash
Dans quel sport s'est illustré ou illustrée Jahangir Khan ?|Le squash|Le ski de bosses|Le badminton|Le CrossFit|Le baseball|L'escalade
Dans quel sport s'est illustré ou illustrée Babe Ruth ?|Le baseball|Le squash|Le CrossFit|Le ski de bosses|Le badminton|Les fléchettes
Dans quel sport s'est illustré ou illustrée Lin Dan ?|Le badminton|Le squash|Le snooker|Le ski de bosses|Le CrossFit|Le baseball
Dans quel sport s'est illustré ou illustrée Phil Taylor ?|Les fléchettes|Le CrossFit|Le snooker|Le marathon|L'escalade|Le squash
Dans quel sport s'est illustré ou illustrée Ronnie O'Sullivan ?|Le snooker|Le badminton|L'escalade|Les fléchettes|Le squash|Le ski de bosses
Dans quel sport s'est illustré ou illustrée Adam Ondra ?|L'escalade|Les fléchettes|Le marathon|Le snooker|Le ski de bosses|Le squash
Dans quel sport s'est illustré ou illustrée Mat Fraser ?|Le CrossFit|L'escalade|Le squash|Les fléchettes|Le ski de bosses|Le snooker
Dans quel sport s'est illustré ou illustrée Eliud Kipchoge ?|Le marathon|Le CrossFit|Les fléchettes|Le baseball|L'escalade|Le snooker
Dans quel sport parle-t-on d'un esquimautage ?|Le kayak|Le sumo|L'escalade|L'escrime|Le surf|La gymnastique
Dans quel sport parle-t-on d'une dégaine ?|L'escalade|Le kayak|L'escrime|Les échecs|La gymnastique|Le surf
Dans quel sport parle-t-on d'un dohyō ?|Le sumo|L'escrime|La gymnastique|Le kayak|Le surf|Les échecs
Dans quel sport parle-t-on d'une flèche et d'une prise de fer ?|L'escrime|Le surf|Le kayak|Les échecs|Le sumo|L'escalade
Dans quel sport parle-t-on d'un gambit ?|Les échecs|La gymnastique|Le sumo|L'escalade|L'escrime|Le kayak
Dans quel sport parle-t-on d'un wipeout ?|Le surf|La gymnastique|Le sumo|L'escrime|L'escalade|Le kayak
Dans quel sport parle-t-on d'une chandelle et d'un cheval d'arçons ?|La gymnastique|Les échecs|L'escalade|L'escrime|Le sumo|Le kayak
Dans quelle ville ont eu lieu les Jeux olympiques d'été de 1988 ?|Séoul|Mexico|Los Angeles|Montréal|Helsinki|Munich
Dans quelle ville ont eu lieu les Jeux olympiques d'été de 1984 ?|Los Angeles|Mexico|Rome|Montréal|Munich|Helsinki
Dans quelle ville ont eu lieu les Jeux olympiques d'été de 1976 ?|Montréal|Séoul|Mexico|Rome|Helsinki|Los Angeles
Dans quelle ville ont eu lieu les Jeux olympiques d'été de 1972 ?|Munich|Helsinki|Montréal|Rome|Séoul|Los Angeles
Dans quelle ville ont eu lieu les Jeux olympiques d'été de 1968 ?|Mexico|Montréal|Los Angeles|Rome|Séoul|Munich
Dans quelle ville ont eu lieu les Jeux olympiques d'été de 1960 ?|Rome|Séoul|Montréal|Los Angeles|Munich|Helsinki
Dans quelle ville ont eu lieu les Jeux olympiques d'été de 1952 ?|Helsinki|Mexico|Montréal|Séoul|Los Angeles|Rome
Quel pays a gagné la Coupe du monde de football de 1950 ?|Uruguay|Argentine|Italie|Brésil|Allemagne|Espagne
Quel pays a gagné la Coupe du monde de football de 1978 ?|Argentine|Uruguay|Brésil|Italie|Allemagne|Espagne
Quel pays a gagné la Coupe du monde de football de 1970 ?|Brésil|Uruguay|Italie|Argentine|Allemagne|Espagne
Quel pays a gagné la Coupe du monde de football de 1982 ?|Italie|Argentine|Brésil|Uruguay|Allemagne|Espagne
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
Qui a écrit Le Comte de Monte-Cristo ?|Alexandre Dumas|Marcel Pagnol|J. R. R. Tolkien|J. K. Rowling|Dan Brown|Victor Hugo
Qui a écrit Notre-Dame de Paris ?|Victor Hugo|Marcel Pagnol|Molière|Stephen King|Alexandre Dumas|Roald Dahl
Qui a écrit Les Fourberies de Scapin ?|Molière|Victor Hugo|Homère|Stephen King|J. K. Rowling|Shakespeare
Qui a écrit Harry Potter ?|J. K. Rowling|Alexandre Dumas|Homère|Victor Hugo|Marcel Pagnol|J. R. R. Tolkien
Qui a écrit Le Seigneur des anneaux ?|J. R. R. Tolkien|Dan Brown|Victor Hugo|Lewis Carroll|Alexandre Dumas|Marcel Pagnol
Qui a écrit Hamlet ?|Shakespeare|Roald Dahl|Lewis Carroll|Victor Hugo|Marcel Pagnol|Stephen King
Qui a écrit La Gloire de mon père ?|Marcel Pagnol|Roald Dahl|Homère|J. K. Rowling|Molière|Lewis Carroll
Qui a écrit l'Odyssée ?|Homère|Alexandre Dumas|Shakespeare|J. R. R. Tolkien|Marcel Pagnol|Roald Dahl
Qui a écrit Da Vinci Code ?|Dan Brown|Alexandre Dumas|Victor Hugo|Homère|Shakespeare|Stephen King
Qui a écrit Ça, avec un clown terrifiant ?|Stephen King|Alexandre Dumas|J. R. R. Tolkien|Homère|Roald Dahl|Shakespeare
Qui a écrit Charlie et la Chocolaterie ?|Roald Dahl|Alexandre Dumas|Victor Hugo|J. R. R. Tolkien|Lewis Carroll|Marcel Pagnol
Qui a écrit Alice au pays des merveilles ?|Lewis Carroll|Victor Hugo|Marcel Pagnol|Homère|Dan Brown|Alexandre Dumas
Qui a peint Impression, soleil levant ?|Claude Monet|Vincent van Gogh|Léonard de Vinci|Sandro Botticelli|Rembrandt|Pablo Picasso
Qui a peint Les Tournesols ?|Vincent van Gogh|Claude Monet|Léonard de Vinci|Sandro Botticelli|Rembrandt|Pablo Picasso
Qui a peint La Cène, à Milan ?|Léonard de Vinci|Claude Monet|Vincent van Gogh|Sandro Botticelli|Rembrandt|Pablo Picasso
Qui a créé Les Schtroumpfs ?|Peyo|Goscinny et Uderzo|Akira Toriyama|Philippe Geluck|Zep|André Franquin
Qui a créé Titeuf ?|Zep|Akira Toriyama|Goscinny et Uderzo|Peyo|Philippe Geluck|André Franquin
Qui a créé Le Chat, en bande dessinée ?|Philippe Geluck|Akira Toriyama|Goscinny et Uderzo|Zep|Peyo|André Franquin
Qui a créé Astérix ?|Goscinny et Uderzo|Philippe Geluck|Zep|Peyo|Akira Toriyama|André Franquin
Qui a créé Dragon Ball ?|Akira Toriyama|Peyo|Goscinny et Uderzo|Philippe Geluck|Zep|André Franquin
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
Qui a écrit Le Rouge et le Noir ?|Stendhal|Charles Dickens|Jane Austen|Franz Kafka|Boris Vian|Louis-Ferdinand Céline
Qui a écrit Cyrano de Bergerac ?|Edmond Rostand|Léon Tolstoï|Franz Kafka|Boris Vian|Jean-Paul Sartre|Françoise Sagan
Qui a écrit La Peste ?|Albert Camus|Pierre Corneille|Ernest Hemingway|Mary Shelley|Bram Stoker|Léon Tolstoï
Qui a écrit Phèdre ?|Jean Racine|Louis-Ferdinand Céline|Ernest Hemingway|Léon Tolstoï|Charles Dickens|Jean-Paul Sartre
Qui a écrit Le Cid ?|Pierre Corneille|Charles Dickens|Jane Austen|Bram Stoker|Françoise Sagan|Franz Kafka
Qui a écrit L'Écume des jours ?|Boris Vian|Françoise Sagan|Mary Shelley|Ernest Hemingway|Pierre Corneille|Jean-Paul Sartre
Qui a écrit Voyage au bout de la nuit ?|Louis-Ferdinand Céline|Pierre Corneille|Bram Stoker|Mary Shelley|Jean Racine|Honoré de Balzac
Qui a écrit Le Père Goriot ?|Honoré de Balzac|Ernest Hemingway|Boris Vian|Charles Dickens|Franz Kafka|Léon Tolstoï
Qui a écrit Frankenstein ?|Mary Shelley|Jane Austen|Léon Tolstoï|Albert Camus|Pierre Corneille|Jean Racine
Qui a écrit Dracula ?|Bram Stoker|Jane Austen|Louis-Ferdinand Céline|Léon Tolstoï|Edmond Rostand|Pierre Corneille
Qui a écrit Le Vieil Homme et la Mer ?|Ernest Hemingway|Franz Kafka|Charles Dickens|Mary Shelley|Edmond Rostand|Bram Stoker
Qui a écrit La Métamorphose ?|Franz Kafka|Léon Tolstoï|Bram Stoker|Ernest Hemingway|Boris Vian|Stendhal
Qui a écrit Guerre et Paix ?|Léon Tolstoï|Louis-Ferdinand Céline|Boris Vian|Albert Camus|Edmond Rostand|Bram Stoker
Qui a écrit Orgueil et Préjugés ?|Jane Austen|Ernest Hemingway|Léon Tolstoï|Jean Racine|Edmond Rostand|Albert Camus
Qui a écrit Oliver Twist ?|Charles Dickens|Stendhal|Louis-Ferdinand Céline|Pierre Corneille|Mary Shelley|Jane Austen
Qui a écrit Bonjour tristesse ?|Françoise Sagan|Léon Tolstoï|Jean Racine|Ernest Hemingway|Mary Shelley|Jean-Paul Sartre
Qui a écrit Huis clos ?|Jean-Paul Sartre|Honoré de Balzac|Jane Austen|Charles Dickens|Louis-Ferdinand Céline|Franz Kafka
Qui a peint La Naissance de Vénus ?|Sandro Botticelli|Edgar Degas|Gustave Courbet|Paul Cézanne|Raphaël|Rembrandt
Qui a peint La Ronde de nuit ?|Rembrandt|Auguste Renoir|Edgar Degas|Raphaël|Jacques-Louis David|Frida Kahlo
Qui a peint Les Demoiselles d'Avignon ?|Pablo Picasso|Gustave Courbet|Auguste Renoir|Edgar Degas|Frida Kahlo|Sandro Botticelli
Qui a peint Les Joueurs de cartes ?|Paul Cézanne|Auguste Renoir|Rembrandt|Gustave Courbet|Pablo Picasso|Frida Kahlo
Qui a peint L'Origine du monde ?|Gustave Courbet|Pablo Picasso|Jacques-Louis David|Raphaël|Sandro Botticelli|Frida Kahlo
Qui a peint le Bal du moulin de la Galette ?|Auguste Renoir|Raphaël|Paul Cézanne|Edgar Degas|Pablo Picasso|Rembrandt
Qui a peint Le Sacre de Napoléon ?|Jacques-Louis David|Pablo Picasso|Sandro Botticelli|Gustave Courbet|Frida Kahlo|Raphaël
Qui a peint L'École d'Athènes ?|Raphaël|Gustave Courbet|Sandro Botticelli|Frida Kahlo|Edgar Degas|Jacques-Louis David
Qui a peint La Classe de danse ?|Edgar Degas|Pablo Picasso|Sandro Botticelli|Frida Kahlo|Rembrandt|Paul Cézanne
Qui a peint Les Deux Fridas ?|Frida Kahlo|Raphaël|Pablo Picasso|Jacques-Louis David|Paul Cézanne|Sandro Botticelli
Qui a créé Gaston Lagaffe ?|André Franquin|Morris|Quino|Marjane Satrapi|Jean Roba|Charles Schulz
Qui a créé Boule et Bill ?|Jean Roba|André Franquin|Charles Schulz|Morris|Marjane Satrapi|Quino
Qui a créé Persepolis ?|Marjane Satrapi|André Franquin|Jean Roba|Charles Schulz|Quino|Morris
Qui a créé Mafalda ?|Quino|André Franquin|Morris|Marjane Satrapi|Jean Roba|Charles Schulz
Qui a créé Snoopy ?|Charles Schulz|Morris|André Franquin|Jean Roba|Quino|Marjane Satrapi
Qui a créé Lucky Luke ?|Morris|Quino|Marjane Satrapi|Jean Roba|Charles Schulz|André Franquin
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
Qui a écrit Ulysse, en 1922 ?|James Joyce|J. M. Barrie|Michel Tournier|Goethe|F. Scott Fitzgerald|Jean-Jacques Rousseau
Qui a écrit Les Hauts de Hurlevent ?|Emily Brontë|J. M. Barrie|James Joyce|Goethe|Marguerite Duras|Jean-Jacques Rousseau
Qui a écrit Moby Dick ?|Herman Melville|Jean-Jacques Rousseau|Emily Brontë|James Joyce|Carlo Collodi|Marguerite Duras
Qui a écrit Gatsby le Magnifique ?|F. Scott Fitzgerald|Goethe|Carlo Collodi|Marguerite Duras|Louisa May Alcott|Alain-Fournier
Qui a écrit L'Amant ?|Marguerite Duras|Louisa May Alcott|Jean-Jacques Rousseau|Goethe|J. M. Barrie|F. Scott Fitzgerald
Qui a écrit Le Grand Meaulnes ?|Alain-Fournier|James Joyce|F. Scott Fitzgerald|Carlo Collodi|Goethe|Herman Melville
Qui a écrit Vendredi ou la Vie sauvage ?|Michel Tournier|Jean-Jacques Rousseau|Alain-Fournier|J. M. Barrie|Carlo Collodi|James Joyce
Qui a écrit Jacques le Fataliste ?|Denis Diderot|Emily Brontë|J. M. Barrie|Goethe|F. Scott Fitzgerald|Carlo Collodi
Qui a écrit Les Confessions, au XVIIIe siècle ?|Jean-Jacques Rousseau|Carlo Collodi|Alain-Fournier|Marguerite Duras|Michel Tournier|Goethe
Qui a écrit Les Souffrances du jeune Werther ?|Goethe|F. Scott Fitzgerald|Denis Diderot|Marguerite Duras|Louisa May Alcott|Herman Melville
Qui a écrit Peter Pan ?|J. M. Barrie|Herman Melville|Marguerite Duras|Michel Tournier|Jean-Jacques Rousseau|Emily Brontë
Qui a écrit Les Aventures de Pinocchio ?|Carlo Collodi|Louisa May Alcott|Goethe|J. M. Barrie|Alain-Fournier|Herman Melville
Qui a écrit Les Quatre Filles du docteur March ?|Louisa May Alcott|F. Scott Fitzgerald|James Joyce|Herman Melville|Marguerite Duras|Emily Brontë
Qui a peint Nighthawks ?|Edward Hopper|Caspar David Friedrich|Piet Mondrian|Ingres|Grant Wood|Jan van Eyck
Qui a peint Un dimanche après-midi à l'île de la Grande Jatte ?|Georges Seurat|Jérôme Bosch|Grant Wood|Piet Mondrian|Edward Hopper|Ingres
Qui a peint La Grande Odalisque ?|Ingres|Jérôme Bosch|Jan van Eyck|Edward Hopper|Francisco de Goya|Grant Wood
Qui a peint Le Jardin des délices ?|Jérôme Bosch|Caspar David Friedrich|Piet Mondrian|Ingres|Grant Wood|Francisco de Goya
Qui a peint Les Époux Arnolfini ?|Jan van Eyck|Jérôme Bosch|Piet Mondrian|Caspar David Friedrich|Georges Seurat|Grant Wood
Qui a peint Tres de mayo ?|Francisco de Goya|Edward Hopper|Piet Mondrian|Caspar David Friedrich|Ingres|Jérôme Bosch
Qui a peint American Gothic ?|Grant Wood|Jan van Eyck|Georges Seurat|Jérôme Bosch|Francisco de Goya|Edward Hopper
Qui a peint Le Voyageur contemplant une mer de nuages ?|Caspar David Friedrich|Ingres|Grant Wood|Georges Seurat|Edward Hopper|Francisco de Goya
Qui a peint Broadway Boogie-Woogie ?|Piet Mondrian|Edward Hopper|Jérôme Bosch|Grant Wood|Caspar David Friedrich|Francisco de Goya
Qui a créé Blake et Mortimer ?|Edgar P. Jacobs|Eiichirō Oda|Jacques Tardi|Jim Davis|Hugo Pratt|Masashi Kishimoto
Qui a créé Corto Maltese ?|Hugo Pratt|Jacques Tardi|Edgar P. Jacobs|Masashi Kishimoto|Eiichirō Oda|Jim Davis
Qui a créé One Piece ?|Eiichirō Oda|Masashi Kishimoto|Jacques Tardi|Jim Davis|Hugo Pratt|Edgar P. Jacobs
Qui a créé Naruto ?|Masashi Kishimoto|Edgar P. Jacobs|Jacques Tardi|Jim Davis|Eiichirō Oda|Hugo Pratt
Qui a créé Adèle Blanc-Sec ?|Jacques Tardi|Eiichirō Oda|Hugo Pratt|Jim Davis|Masashi Kishimoto|Edgar P. Jacobs
Qui a créé Garfield ?|Jim Davis|Eiichirō Oda|Edgar P. Jacobs|Jacques Tardi|Hugo Pratt|Masashi Kishimoto
`],
pop: [`
Comment s'appelle l'école de sorciers de Harry Potter ?|Poudlard|Durmstrang|Azkaban|Pré-au-Lard|Beauxbâtons|Gryffondor
Quelle est la couleur des Schtroumpfs ?|Bleu|Vert|Jaune|Rouge|Violet|Orange
Quel personnage de jeu vidéo est un plombier moustachu ?|Mario|Sonic|Link|Pac-Man|Lara Croft|Rayman
Dans Titanic, quel acteur joue Jack ?|Leonardo DiCaprio|Brad Pitt|Tom Cruise|Johnny Depp|Matt Damon|George Clooney
Quel groupe a chanté Bohemian Rhapsody ?|Queen|The Beatles|ABBA|U2|The Rolling Stones|Genesis
~Quel est le métier d'Indiana Jones ?|Archéologue|Pilote|Policier|Médecin|Professeur de sport|Espion
Quel film se passe dans un parc rempli de dinosaures ?|Jurassic Park|King Kong|Avatar|Alien|Godzilla|Predator
Dans Star Wars, qui est le père de Luke ?|Dark Vador|Obi-Wan Kenobi|Yoda|Han Solo|L'empereur Palpatine|Qui-Gon Jinn
Quel genre de créature est Shrek ?|Un ogre|Un troll|Un lutin|Un géant|Un cyclope|Un gobelin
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
~Quelle chanteuse française a écrit et rendu célèbre La Vie en rose ?|Édith Piaf|Barbara|Dalida|Mireille Mathieu|Françoise Hardy|Juliette Gréco
Dans Friends, quel est le métier de Joey ?|Acteur|Cuisinier|Paléontologue|Avocat|Coiffeur|Pompier
Dans quel film une bande-son annonce l'arrivée d'un requin géant ?|Les Dents de la mer|Le Grand Bleu|Piranhas|Abyss|Orca|Waterworld
De quelle couleur est Shrek ?|Vert|Bleu|Rouge|Jaune|Gris|Marron
Qui a réalisé Jurassic Park ?|Steven Spielberg|Charlie Chaplin|Luc Besson|James Cameron|Dany Boon|Christopher Nolan
Qui a réalisé Le Grand Bleu ?|Luc Besson|James Cameron|Charlie Chaplin|Dany Boon|Steven Spielberg|Christopher Nolan
Qui a réalisé Les Temps modernes ?|Charlie Chaplin|Luc Besson|James Cameron|Steven Spielberg|Dany Boon|Christopher Nolan
Qui a réalisé Bienvenue chez les Ch'tis ?|Dany Boon|Luc Besson|James Cameron|Steven Spielberg|Charlie Chaplin|Christopher Nolan
Qui a réalisé Titanic ?|James Cameron|Luc Besson|Dany Boon|Steven Spielberg|Charlie Chaplin|Christopher Nolan
Qui joue Harry Potter au cinéma ?|Daniel Radcliffe|Rowan Atkinson|Gérard Depardieu|Emma Watson|Christian Clavier|Harrison Ford
Qui joue Hermione Granger au cinéma ?|Emma Watson|Christian Clavier|Harrison Ford|Sylvester Stallone|Rowan Atkinson|Arnold Schwarzenegger
Qui joue Terminator ?|Arnold Schwarzenegger|Gérard Depardieu|Christian Clavier|Jean Dujardin|Daniel Radcliffe|Rowan Atkinson
Qui joue Rocky Balboa ?|Sylvester Stallone|Gérard Depardieu|Rowan Atkinson|Christian Clavier|Jean Dujardin|Harrison Ford
Qui joue Astérix dans Mission Cléopâtre ?|Christian Clavier|Emma Watson|Daniel Radcliffe|Sylvester Stallone|Gérard Depardieu|Harrison Ford
Qui joue Obélix dans Mission Cléopâtre ?|Gérard Depardieu|Sylvester Stallone|Daniel Radcliffe|Arnold Schwarzenegger|Emma Watson|Rowan Atkinson
Qui joue OSS 117 depuis 2006 ?|Jean Dujardin|Sylvester Stallone|Daniel Radcliffe|Christian Clavier|Arnold Schwarzenegger|Gérard Depardieu
Qui joue Indiana Jones ?|Harrison Ford|Rowan Atkinson|Christian Clavier|Emma Watson|Arnold Schwarzenegger|Gérard Depardieu
Qui joue Mr. Bean ?|Rowan Atkinson|Daniel Radcliffe|Sylvester Stallone|Arnold Schwarzenegger|Jean Dujardin|Christian Clavier
Dans quelle série trouve-t-on Onze et le Démogorgon ?|Stranger Things|Game of Thrones|Kaamelott|Grey's Anatomy|La Casa de papel|The Big Bang Theory
Dans quelle série trouve-t-on Tokyo, Berlin et le Professeur ?|La Casa de papel|Kaamelott|Grey's Anatomy|Stranger Things|Game of Thrones|The Big Bang Theory
Dans quelle série trouve-t-on Sheldon Cooper ?|The Big Bang Theory|Game of Thrones|Kaamelott|La Casa de papel|Grey's Anatomy|Stranger Things
Dans quelle série trouve-t-on Daenerys et ses dragons ?|Game of Thrones|Kaamelott|La Casa de papel|Stranger Things|Grey's Anatomy|The Big Bang Theory
Dans quelle série trouve-t-on Perceval et Karadoc ?|Kaamelott|La Casa de papel|The Big Bang Theory|Grey's Anatomy|Game of Thrones|Stranger Things
Dans quelle série trouve-t-on Meredith, chirurgienne ?|Grey's Anatomy|The Big Bang Theory|La Casa de papel|Stranger Things|Game of Thrones|Kaamelott
Dans quel jeu vidéo trouve-t-on Lara Croft ?|Tomb Raider|Minecraft|Street Fighter|Pokémon Go|Halo|God of War
Dans quel jeu vidéo trouve-t-on Ryu et Ken ?|Street Fighter|Tomb Raider|Pokémon Go|Minecraft|Halo|God of War
Dans quel jeu vidéo trouve-t-on Steve et des Creepers ?|Minecraft|Pokémon Go|Tomb Raider|Street Fighter|Halo|God of War
Dans quel jeu vidéo trouve-t-on Pikachu à capturer dans la rue ?|Pokémon Go|Tomb Raider|Minecraft|Street Fighter|Halo|God of War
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
Quel duo français casqué a sorti Get Lucky ?|Daft Punk|Justice|Air|Cassius|Modjo|Les Rita Mitsouko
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
Qui a réalisé Inception ?|Christopher Nolan|Francis Ford Coppola|Peter Jackson|Greta Gerwig|Tim Burton|Jean-Pierre Jeunet
Qui a réalisé Gladiator ?|Ridley Scott|Gérard Oury|Tim Burton|Jean-Pierre Jeunet|Christopher Nolan|Quentin Tarantino
Qui a réalisé Kill Bill ?|Quentin Tarantino|Peter Jackson|Greta Gerwig|Tim Burton|Christopher Nolan|Ridley Scott
Qui a réalisé Le Parrain ?|Francis Ford Coppola|Christopher Nolan|Greta Gerwig|Ridley Scott|Jean-Pierre Jeunet|Gérard Oury
Qui a réalisé Taxi Driver ?|Martin Scorsese|Ridley Scott|Peter Jackson|Gérard Oury|Greta Gerwig|Quentin Tarantino
Qui a réalisé Edward aux mains d'argent ?|Tim Burton|Peter Jackson|Ridley Scott|Martin Scorsese|Gérard Oury|Greta Gerwig
Qui a réalisé La Grande Vadrouille ?|Gérard Oury|Peter Jackson|Francis Ford Coppola|Greta Gerwig|Tim Burton|Martin Scorsese
Qui a réalisé Le Fabuleux Destin d'Amélie Poulain ?|Jean-Pierre Jeunet|Gérard Oury|Greta Gerwig|Christopher Nolan|Quentin Tarantino|Francis Ford Coppola
Qui a réalisé la trilogie du Seigneur des anneaux ?|Peter Jackson|Greta Gerwig|Tim Burton|Ridley Scott|Jean-Pierre Jeunet|Martin Scorsese
Qui a réalisé Barbie, en 2023 ?|Greta Gerwig|Peter Jackson|Ridley Scott|Christopher Nolan|Gérard Oury|Martin Scorsese
Qui joue Iron Man chez Marvel ?|Robert Downey Jr.|Julia Roberts|Hugh Laurie|Hugh Jackman|Jim Carrey|Scarlett Johansson
Qui joue Neo dans Matrix ?|Keanu Reeves|Jennifer Lawrence|Julia Roberts|Hugh Laurie|Jean Reno|Russell Crowe
Qui joue Wolverine dans X-Men ?|Hugh Jackman|Monica Bellucci|Jean Reno|Hugh Laurie|Keanu Reeves|Scarlett Johansson
Qui joue Cléopâtre dans Mission Cléopâtre ?|Monica Bellucci|Jean Reno|Hugh Laurie|Hugh Jackman|Jim Carrey|Chris Hemsworth
Qui joue Katniss dans Hunger Games ?|Jennifer Lawrence|Robert Downey Jr.|Jean Reno|Jim Carrey|Chris Hemsworth|Hugh Jackman
Qui joue Maximus dans Gladiator ?|Russell Crowe|Hugh Jackman|Jean Reno|Julia Roberts|Robert Downey Jr.|Scarlett Johansson
Qui joue Thor chez Marvel ?|Chris Hemsworth|Jennifer Lawrence|Julia Roberts|Scarlett Johansson|Hugh Jackman|Jim Carrey
Qui joue Black Widow chez Marvel ?|Scarlett Johansson|Chris Hemsworth|Hugh Laurie|Monica Bellucci|Keanu Reeves|Jennifer Lawrence
Qui joue l'héroïne de Pretty Woman ?|Julia Roberts|Monica Bellucci|Chris Hemsworth|Scarlett Johansson|Jean Reno|Hugh Jackman
Qui joue Léon dans le film de Besson ?|Jean Reno|Monica Bellucci|Russell Crowe|Hugh Jackman|Jim Carrey|Chris Hemsworth
Qui joue le docteur House ?|Hugh Laurie|Julia Roberts|Jennifer Lawrence|Russell Crowe|Jean Reno|Robert Downey Jr.
Qui joue Ace Ventura ?|Jim Carrey|Hugh Jackman|Jean Reno|Chris Hemsworth|Julia Roberts|Russell Crowe
Dans quelle série trouve-t-on Rick Grimes ?|The Walking Dead|Prison Break|Peaky Blinders|24 Heures chrono|Squid Game|X-Files
Dans quelle série trouve-t-on Jack Bauer ?|24 Heures chrono|Prison Break|The Walking Dead|X-Files|How I Met Your Mother|Squid Game
Dans quelle série trouve-t-on Mulder et Scully ?|X-Files|Prison Break|How I Met Your Mother|Squid Game|Peaky Blinders|24 Heures chrono
Dans quelle série trouve-t-on Thomas Shelby ?|Peaky Blinders|The Walking Dead|Prison Break|How I Met Your Mother|Squid Game|X-Files
Dans quelle série trouve-t-on Assane Diop ?|Lupin|Prison Break|24 Heures chrono|The Walking Dead|X-Files|How I Met Your Mother
Dans quelle série trouve-t-on Barney Stinson ?|How I Met Your Mother|Prison Break|Lupin|24 Heures chrono|Squid Game|X-Files
Dans quelle série trouve-t-on Michael Scofield ?|Prison Break|How I Met Your Mother|Lupin|Peaky Blinders|The Walking Dead|24 Heures chrono
Dans quelle série trouve-t-on Seong Gi-hun ?|Squid Game|24 Heures chrono|Lupin|X-Files|Prison Break|How I Met Your Mother
Dans quel jeu vidéo trouve-t-on Master Chief ?|Halo|Mortal Kombat|Assassin's Creed|God of War|The Last of Us|Hitman
Dans quel jeu vidéo trouve-t-on Kratos ?|God of War|Halo|Mortal Kombat|The Last of Us|Assassin's Creed|Hitman
Dans quel jeu vidéo trouve-t-on Ezio Auditore ?|Assassin's Creed|Halo|Hitman|Mortal Kombat|God of War|The Last of Us
Dans quel jeu vidéo trouve-t-on Joel et Ellie ?|The Last of Us|Halo|Assassin's Creed|Hitman|God of War|Mortal Kombat
Dans quel jeu vidéo trouve-t-on Scorpion et Sub-Zero ?|Mortal Kombat|Assassin's Creed|Hitman|God of War|The Last of Us|Halo
Dans quel jeu vidéo trouve-t-on l'agent 47 ?|Hitman|Halo|Assassin's Creed|The Last of Us|God of War|Mortal Kombat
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
Qui a réalisé À bout de souffle ?|Jean-Luc Godard|Stanley Kubrick|Federico Fellini|Akira Kurosawa|Jacques Tati|Denis Villeneuve
Qui a réalisé Fight Club ?|David Fincher|Denis Villeneuve|Stanley Kubrick|Federico Fellini|Jacques Tati|Jean-Luc Godard
Qui a réalisé 2001, l'Odyssée de l'espace ?|Stanley Kubrick|Jacques Tati|David Fincher|Jean-Luc Godard|Federico Fellini|George Miller
Qui a réalisé La Dolce Vita ?|Federico Fellini|Wes Anderson|Jean Renoir|Denis Villeneuve|Stanley Kubrick|Akira Kurosawa
Qui a réalisé Les Sept Samouraïs ?|Akira Kurosawa|Denis Villeneuve|Jean-Luc Godard|Jean Renoir|Jacques Tati|George Miller
Qui a réalisé Mulholland Drive ?|David Lynch|Federico Fellini|Jacques Tati|Wes Anderson|Akira Kurosawa|Denis Villeneuve
Qui a réalisé Mad Max ?|George Miller|David Lynch|Wes Anderson|Stanley Kubrick|Denis Villeneuve|David Fincher
Qui a réalisé Dune, en 2021 ?|Denis Villeneuve|Wes Anderson|Jacques Tati|David Fincher|George Miller|Jean-Luc Godard
Qui a réalisé Playtime ?|Jacques Tati|George Miller|Akira Kurosawa|Stanley Kubrick|Wes Anderson|Federico Fellini
Qui a réalisé La Règle du jeu ?|Jean Renoir|Jacques Tati|Federico Fellini|Denis Villeneuve|Stanley Kubrick|Jean-Luc Godard
Qui a réalisé The Grand Budapest Hotel ?|Wes Anderson|George Miller|Federico Fellini|Akira Kurosawa|Jean Renoir|Stanley Kubrick
Qui joue Gandalf dans Le Seigneur des anneaux ?|Ian McKellen|Sigourney Weaver|Robert De Niro|Benedict Cumberbatch|Marlon Brando|Anthony Hopkins
Qui joue Vito Corleone dans Le Parrain ?|Marlon Brando|Benedict Cumberbatch|Sigourney Weaver|Al Pacino|Anthony Hopkins|James Gandolfini
Qui joue Hannibal Lecter dans Le Silence des agneaux ?|Anthony Hopkins|Marlon Brando|James Gandolfini|Sigourney Weaver|Benedict Cumberbatch|Robert De Niro
Qui joue Ripley dans Alien ?|Sigourney Weaver|Ian McKellen|James Gandolfini|Anthony Hopkins|Benedict Cumberbatch|Robert De Niro
Qui joue Sherlock dans la série de la BBC ?|Benedict Cumberbatch|Sigourney Weaver|Marlon Brando|Robert De Niro|Anthony Hopkins|James Gandolfini
Qui joue Tony Soprano ?|James Gandolfini|Ian McKellen|Sigourney Weaver|Marlon Brando|Benedict Cumberbatch|Anthony Hopkins
Qui joue Travis Bickle dans Taxi Driver ?|Robert De Niro|Anthony Hopkins|Ian McKellen|Benedict Cumberbatch|Sigourney Weaver|James Gandolfini
Dans quelle série trouve-t-on Don Draper ?|Mad Men|Mr. Robot|Twin Peaks|The Wire|Killing Eve|House of Cards
Dans quelle série trouve-t-on Jimmy McNulty ?|The Wire|House of Cards|Killing Eve|Mr. Robot|Twin Peaks|Mad Men
Dans quelle série trouve-t-on Dale Cooper ?|Twin Peaks|The Wire|Mad Men|Mr. Robot|Killing Eve|House of Cards
Dans quelle série trouve-t-on Frank Underwood ?|House of Cards|Mr. Robot|The Wire|Killing Eve|Mad Men|Twin Peaks
Dans quelle série trouve-t-on Villanelle ?|Killing Eve|Mad Men|House of Cards|Twin Peaks|The Wire|Mr. Robot
Dans quelle série trouve-t-on Elliot Alderson ?|Mr. Robot|Twin Peaks|Killing Eve|House of Cards|Mad Men|The Wire
Dans quel jeu vidéo trouve-t-on Cloud Strife ?|Final Fantasy VII|Half-Life|Metroid|Resident Evil|Red Dead Redemption 2|Metal Gear Solid
Dans quel jeu vidéo trouve-t-on Solid Snake ?|Metal Gear Solid|Resident Evil|Half-Life|Red Dead Redemption 2|Final Fantasy VII|Portal
Dans quel jeu vidéo trouve-t-on Gordon Freeman ?|Half-Life|Portal|Resident Evil|Red Dead Redemption 2|Metal Gear Solid|Final Fantasy VII
Dans quel jeu vidéo trouve-t-on GLaDOS ?|Portal|Metal Gear Solid|Red Dead Redemption 2|Final Fantasy VII|Half-Life|Resident Evil
Dans quel jeu vidéo trouve-t-on Samus Aran ?|Metroid|Portal|Red Dead Redemption 2|Half-Life|Resident Evil|Metal Gear Solid
Dans quel jeu vidéo trouve-t-on Chris Redfield ?|Resident Evil|Portal|Half-Life|Final Fantasy VII|Metal Gear Solid|Metroid
Dans quel jeu vidéo trouve-t-on Arthur Morgan ?|Red Dead Redemption 2|Metal Gear Solid|Half-Life|Metroid|Portal|Resident Evil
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
De quel pays vient le tzatziki ?|Grèce|Italie|Royaume-Uni|Japon|Suisse|Vietnam
De quel pays viennent les tapas ?|Espagne|Grèce|Suisse|Turquie|Vietnam|Italie
De quel pays viennent les lasagnes ?|Italie|Espagne|Suisse|Turquie|Vietnam|Grèce
De quel pays vient le fish and chips ?|Royaume-Uni|Suisse|Turquie|Vietnam|Espagne|Grèce
De quel pays vient la fondue au fromage ?|Suisse|Grèce|Italie|Royaume-Uni|Espagne|Canada
De quel pays viennent les ramen modernes ?|Japon|Canada|Grèce|Turquie|Vietnam|Royaume-Uni
De quel pays vient la poutine ?|Canada|Japon|Suisse|Espagne|Turquie|Italie
De quel pays vient le döner kebab ?|Turquie|Canada|Italie|Grèce|Japon|Espagne
De quel pays viennent les nems ?|Vietnam|Royaume-Uni|Espagne|Italie|Suisse|Turquie
Quelle ville de France est réputée pour son nougat ?|Montélimar|Grenoble|Le Puy-en-Velay|Espelette|Bordeaux|Bayonne
Quelle ville de France est réputée pour ses cannelés ?|Bordeaux|Grenoble|Montélimar|Cavaillon|Bayonne|Espelette
Quelle ville de France est réputée pour son piment rouge ?|Espelette|Montélimar|Bordeaux|Le Puy-en-Velay|Bayonne|Cavaillon
Quelle ville de France est réputée pour son jambon cru ?|Bayonne|Montélimar|Cavaillon|Espelette|Bordeaux|Le Puy-en-Velay
Quelle ville de France est réputée pour ses lentilles vertes ?|Le Puy-en-Velay|Montélimar|Cavaillon|Bayonne|Grenoble|Espelette
Quelle ville de France est réputée pour ses noix ?|Grenoble|Le Puy-en-Velay|Espelette|Montélimar|Cavaillon|Bayonne
Quelle ville de France est réputée pour ses melons ?|Cavaillon|Montélimar|Grenoble|Espelette|Bordeaux|Bayonne
Quel est l'ingrédient de base de l'aïoli ?|L'ail|Le citron|Le piment|La pomme de terre|La canne à sucre|La pomme
Quel est l'ingrédient de base des marrons glacés ?|La châtaigne|La canne à sucre|Le citron|L'ail|La pomme|La pomme de terre
Quel est l'ingrédient de base de la harissa ?|Le piment|La canne à sucre|Le citron|La châtaigne|L'ail|La pomme de terre
Quel est l'ingrédient de base du limoncello ?|Le citron|La châtaigne|La pomme|L'ail|La canne à sucre|La pomme de terre
Quel est l'ingrédient de base du rhum ?|La canne à sucre|La pomme de terre|La châtaigne|Le piment|La pomme|L'ail
Quel est l'ingrédient de base de la purée classique ?|La pomme de terre|La canne à sucre|La pomme|La châtaigne|Le piment|Le citron
Quel est l'ingrédient de base de la compote la plus courante ?|La pomme|L'ail|Le piment|Le citron|La châtaigne|La pomme de terre
~En cuisine, que veut dire « émincer » ?|Couper en tranches fines|Cuire à feu très vif|Cuire doucement et longtemps|Recouvrir de sauce|Laisser tremper dans un liquide parfumé|Plonger un instant dans l'eau bouillante
~En cuisine, que veut dire « napper » ?|Recouvrir de sauce|Laisser tremper dans un liquide parfumé|Cuire à feu très vif|Couper en tranches fines|Cuire doucement et longtemps|Plonger un instant dans l'eau bouillante
~En cuisine, que veut dire « mariner » ?|Laisser tremper dans un liquide parfumé|Recouvrir de sauce|Cuire à feu très vif|Couper en tranches fines|Cuire doucement et longtemps|Plonger un instant dans l'eau bouillante
~En cuisine, que veut dire « saisir » ?|Cuire à feu très vif|Cuire doucement et longtemps|Recouvrir de sauce|Couper en tranches fines|Laisser tremper dans un liquide parfumé|Plonger un instant dans l'eau bouillante
~En cuisine, que veut dire « mijoter » ?|Cuire doucement et longtemps|Couper en tranches fines|Laisser tremper dans un liquide parfumé|Recouvrir de sauce|Cuire à feu très vif|Plonger un instant dans l'eau bouillante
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
De quel pays vient le ceviche ?|Pérou|Portugal|Thaïlande|Chine|Sénégal|Belgique
De quel pays vient le pad thaï ?|Thaïlande|Chine|Inde|Pérou|Portugal|Belgique
De quel pays viennent les pierogi ?|Pologne|Belgique|Corée du Sud|Inde|Thaïlande|Chine
De quel pays vient le poulet yassa ?|Sénégal|Chine|Maroc|Thaïlande|Corée du Sud|Pologne
De quel pays vient le waterzooi ?|Belgique|Maroc|Inde|Pérou|Portugal|Thaïlande
De quel pays vient le bibimbap ?|Corée du Sud|Portugal|Pologne|Inde|Pérou|Sénégal
De quel pays viennent les pastéis de nata ?|Portugal|Pérou|Thaïlande|Chine|Corée du Sud|Inde
De quel pays vient le biryani ?|Inde|Thaïlande|Pérou|Corée du Sud|Sénégal|Portugal
De quel pays viennent les dim sum ?|Chine|Portugal|Belgique|Maroc|Sénégal|Thaïlande
De quel pays vient la pastilla ?|Maroc|Pologne|Belgique|Corée du Sud|Thaïlande|Sénégal
Quelle ville de France est réputée pour ses calissons ?|Aix-en-Provence|Nice|Caen|Toulouse|Cambrai|Reims
Quelle ville de France est réputée pour ses bêtises ?|Cambrai|Nice|Toulouse|Le Mans|Aix-en-Provence|Nîmes
Quelle ville de France est réputée pour ses dragées ?|Verdun|Reims|Aix-en-Provence|Caen|Nîmes|Le Mans
Quelle ville de France est réputée pour ses rillettes ?|Le Mans|Toulouse|Nîmes|Caen|Reims|Vire
Quelle ville de France est réputée pour ses tripes ?|Caen|Vire|Toulouse|Reims|Verdun|Le Mans
Quelle ville de France est réputée pour ses bonbons à la violette ?|Toulouse|Aix-en-Provence|Reims|Caen|Nice|Verdun
Quelle ville de France est réputée pour ses biscuits roses ?|Reims|Nice|Nîmes|Le Mans|Toulouse|Cambrai
Quelle ville de France est réputée pour son andouille ?|Vire|Verdun|Nîmes|Nice|Aix-en-Provence|Toulouse
Quelle ville de France est réputée pour sa socca ?|Nice|Reims|Le Mans|Toulouse|Verdun|Cambrai
Quelle ville de France est réputée pour sa brandade ?|Nîmes|Vire|Nice|Toulouse|Reims|Aix-en-Provence
Quel est l'ingrédient de base du tzatziki, avec le yaourt ?|Le concombre|Le pois chiche|L'olive|Les œufs d'esturgeon|La cerise|Le maïs
Quel est l'ingrédient de base de la tapenade ?|L'olive|Le sésame|Le pois chiche|Le concombre|La cerise|Le poisson
Quel est l'ingrédient de base de la polenta ?|Le maïs|Le pois chiche|Les œufs d'esturgeon|Le concombre|L'olive|La cerise
Quel est l'ingrédient de base du falafel ?|Le pois chiche|Les œufs d'esturgeon|Le maïs|La cerise|Le concombre|Le poisson
Quel est l'ingrédient de base du tahini ?|Le sésame|Les œufs d'esturgeon|Le maïs|Le pois chiche|Le concombre|Le poisson
Quel est l'ingrédient de base du kirsch ?|La cerise|Le poisson|Le concombre|Le sésame|Les œufs d'esturgeon|L'olive
Quel est l'ingrédient de base du nuoc-mâm ?|Le poisson|Le sésame|Le maïs|Le pois chiche|Les œufs d'esturgeon|La cerise
Quel est l'ingrédient de base du caviar ?|Les œufs d'esturgeon|Le pois chiche|Le poisson|Le concombre|L'olive|La cerise
~En cuisine, que veut dire « blanchir » ?|Plonger un instant dans l'eau bouillante|Couper très finement des herbes|Râper l'écorce d'un agrume|Tapisser l'intérieur d'un moule|Dissoudre les sucs avec un liquide|Couper en tranches fines
~En cuisine, que veut dire « déglacer » ?|Dissoudre les sucs avec un liquide|Tapisser l'intérieur d'un moule|Couper très finement des herbes|Râper l'écorce d'un agrume|Plonger un instant dans l'eau bouillante|Couper en tranches fines
~En cuisine, que veut dire « chemiser » ?|Tapisser l'intérieur d'un moule|Râper l'écorce d'un agrume|Couper très finement des herbes|Plonger un instant dans l'eau bouillante|Dissoudre les sucs avec un liquide|Couper en tranches fines
~En cuisine, que veut dire « ciseler » ?|Couper très finement des herbes|Plonger un instant dans l'eau bouillante|Tapisser l'intérieur d'un moule|Râper l'écorce d'un agrume|Dissoudre les sucs avec un liquide|Couper en tranches fines
~En cuisine, que veut dire « zester » ?|Râper l'écorce d'un agrume|Dissoudre les sucs avec un liquide|Tapisser l'intérieur d'un moule|Couper très finement des herbes|Plonger un instant dans l'eau bouillante|Couper en tranches fines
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
De quel pays vient le nasi goreng ?|Indonésie|Mexique|Philippines|Éthiopie|Géorgie|Suède
De quel pays vient le gravlax ?|Suède|Éthiopie|Mexique|Géorgie|Indonésie|Bosnie-Herzégovine
De quel pays vient l'injera ?|Éthiopie|Géorgie|Mexique|Indonésie|Suède|Danemark
De quel pays vient le khatchapouri ?|Géorgie|Danemark|Suède|Éthiopie|Mexique|Indonésie
De quel pays vient le mole poblano ?|Mexique|Bosnie-Herzégovine|Géorgie|Philippines|Suède|Éthiopie
De quel pays vient le smørrebrød ?|Danemark|Géorgie|Philippines|Suède|Mexique|Indonésie
De quel pays vient le ćevapi ?|Bosnie-Herzégovine|Philippines|Suède|Géorgie|Mexique|Éthiopie
De quel pays vient l'adobo de poulet au vinaigre et soja ?|Philippines|Bosnie-Herzégovine|Éthiopie|Danemark|Indonésie|Suède
Quelle ville de France est réputée pour son kouign-amann ?|Douarnenez|Collioure|Carpentras|Montargis|Condrieu|Provins
Quelle ville de France est réputée pour ses niflettes ?|Provins|Collioure|Douarnenez|Condrieu|Montargis|Carpentras
Quelle ville de France est réputée pour ses berlingots ?|Carpentras|Condrieu|Montargis|Collioure|Douarnenez|Provins
Quelle ville de France est réputée pour ses pralines ?|Montargis|Douarnenez|Provins|Carpentras|Collioure|Condrieu
Quelle ville de France est réputée pour ses anchois ?|Collioure|Douarnenez|Condrieu|Provins|Carpentras|Montargis
Quelle ville de France est réputée pour sa rigotte ?|Condrieu|Douarnenez|Provins|Carpentras|Montargis|Collioure
Quel est l'ingrédient de base du seitan ?|Le gluten de blé|Le lait|L'amande|Le blé dur|La maranta|L'agave
Quel est l'ingrédient de base du sirop d'orgeat ?|L'amande|Le blé dur|L'agave|La maranta|Le lait|La prune
Quel est l'ingrédient de base du mezcal ?|L'agave|Le blé dur|La prune|L'amande|Le gluten de blé|La maranta
Quel est l'ingrédient de base de l'arrow-root ?|La maranta|Le gluten de blé|L'agave|Le lait|L'amande|Le blé dur
Quel est l'ingrédient de base de la slivovitz ?|La prune|L'agave|Le gluten de blé|Le lait|La maranta|L'amande
Quel est l'ingrédient de base du kéfir ?|Le lait|Le blé dur|L'agave|La maranta|Le gluten de blé|La prune
Quel est l'ingrédient de base du boulgour ?|Le blé dur|L'amande|Le gluten de blé|L'agave|La prune|La maranta
~En cuisine, que veut dire « monder » ?|Retirer la peau après ébouillantage|Garnir un moule de pâte|Ficeler une volaille|Étaler une pâte au rouleau|Saupoudrer de farine en cours de cuisson|Plonger un instant dans l'eau bouillante
~En cuisine, que veut dire « abaisser » ?|Étaler une pâte au rouleau|Garnir un moule de pâte|Ficeler une volaille|Saupoudrer de farine en cours de cuisson|Retirer la peau après ébouillantage|Plonger un instant dans l'eau bouillante
~En cuisine, que veut dire « singer » ?|Saupoudrer de farine en cours de cuisson|Ficeler une volaille|Garnir un moule de pâte|Étaler une pâte au rouleau|Retirer la peau après ébouillantage|Plonger un instant dans l'eau bouillante
~En cuisine, que veut dire « foncer » ?|Garnir un moule de pâte|Ficeler une volaille|Saupoudrer de farine en cours de cuisson|Étaler une pâte au rouleau|Retirer la peau après ébouillantage|Plonger un instant dans l'eau bouillante
~En cuisine, que veut dire « brider » ?|Ficeler une volaille|Retirer la peau après ébouillantage|Étaler une pâte au rouleau|Saupoudrer de farine en cours de cuisson|Garnir un moule de pâte|Plonger un instant dans l'eau bouillante
`],
fra: [`
Quelle est la préfecture du Rhône ?|Lyon|Strasbourg|Grenoble|Nancy|Toulouse|Lille
Quelle est la préfecture de la Gironde ?|Bordeaux|Toulouse|Strasbourg|Lyon|Montpellier|Grenoble
Quelle est la préfecture du Nord ?|Lille|Strasbourg|Montpellier|Grenoble|Bordeaux|Lyon
Quelle est la préfecture de la Haute-Garonne ?|Toulouse|Bordeaux|Montpellier|Strasbourg|Metz|Lille
Quelle est la préfecture du Bas-Rhin ?|Strasbourg|Montpellier|Metz|Nancy|Bordeaux|Lyon
Quelle est la préfecture de la Moselle ?|Metz|Toulouse|Grenoble|Bordeaux|Lyon|Lille
Quelle est la préfecture de Meurthe-et-Moselle ?|Nancy|Lyon|Grenoble|Strasbourg|Lille|Toulouse
Quelle est la préfecture de l'Hérault ?|Montpellier|Lyon|Bordeaux|Toulouse|Metz|Grenoble
Quelle est la préfecture de l'Isère ?|Grenoble|Strasbourg|Bordeaux|Lyon|Montpellier|Nancy
Quel département porte le numéro 13 ?|Bouches-du-Rhône|Meuse|Rhône|Nord|Gironde|Moselle
Quel département porte le numéro 69 ?|Rhône|Moselle|Meuse|Nord|Bouches-du-Rhône|Gironde
Quel département porte le numéro 33 ?|Gironde|Bouches-du-Rhône|Moselle|Meuse|Rhône|Nord
Quel département porte le numéro 59 ?|Nord|Rhône|Bouches-du-Rhône|Meuse|Gironde|Moselle
Quel département porte le numéro 55 ?|Meuse|Rhône|Moselle|Gironde|Bouches-du-Rhône|Nord
Quel département porte le numéro 57 ?|Moselle|Nord|Bouches-du-Rhône|Meuse|Gironde|Rhône
Dans quelle ville se trouve la basilique Notre-Dame de la Garde ?|Marseille|Cannes|Avignon|Toulouse|Nice|Nancy
Dans quelle ville se trouve la place Stanislas ?|Nancy|Avignon|Nice|Cannes|Marseille|Toulouse
Dans quelle ville se trouve le palais des Papes ?|Avignon|Nancy|Cannes|Marseille|Le Mans|Nice
Dans quelle ville se trouve la promenade des Anglais ?|Nice|Avignon|Nancy|Le Mans|Marseille|Cannes
Dans quelle ville se trouve la Cité de l'espace ?|Toulouse|Avignon|Marseille|Cannes|Nice|Nancy
Dans quelle ville se trouve le circuit des 24 Heures ?|Le Mans|Nancy|Marseille|Avignon|Toulouse|Nice
Dans quelle ville se trouve la Croisette ?|Cannes|Nancy|Avignon|Toulouse|Le Mans|Marseille
`,`
Quelle est la préfecture des Vosges ?|Épinal|Vannes|Amiens|Limoges|Charleville-Mézières|Poitiers
Quelle est la préfecture de la Côte-d'Or ?|Dijon|Besançon|Limoges|Vannes|Amiens|Épinal
Quelle est la préfecture du Doubs ?|Besançon|Amiens|Vannes|Caen|Annecy|Charleville-Mézières
Quelle est la préfecture de la Somme ?|Amiens|Charleville-Mézières|Annecy|Besançon|Dijon|Caen
Quelle est la préfecture du Calvados ?|Caen|Épinal|Amiens|Charleville-Mézières|Chambéry|Dijon
Quelle est la préfecture du Morbihan ?|Vannes|Clermont-Ferrand|Caen|Annecy|Chambéry|Poitiers
Quelle est la préfecture du Puy-de-Dôme ?|Clermont-Ferrand|Limoges|Amiens|Annecy|Poitiers|Troyes
Quelle est la préfecture de la Vienne ?|Poitiers|Troyes|Limoges|Charleville-Mézières|Amiens|Vannes
Quelle est la préfecture de la Haute-Vienne ?|Limoges|Caen|Amiens|Dijon|Chambéry|Épinal
Quelle est la préfecture de l'Aube ?|Troyes|Limoges|Clermont-Ferrand|Besançon|Vannes|Charleville-Mézières
Quelle est la préfecture de la Haute-Savoie ?|Annecy|Troyes|Vannes|Clermont-Ferrand|Épinal|Poitiers
Quelle est la préfecture de la Savoie ?|Chambéry|Caen|Dijon|Amiens|Vannes|Clermont-Ferrand
Quelle est la préfecture des Ardennes ?|Charleville-Mézières|Poitiers|Amiens|Limoges|Vannes|Dijon
Quel département porte le numéro 29 ?|Finistère|Alpes-Maritimes|Pas-de-Calais|La Réunion|Haute-Garonne|Ain
Quel département porte le numéro 01 ?|Ain|Finistère|Alpes-Maritimes|Loire-Atlantique|Pas-de-Calais|Vosges
Quel département porte le numéro 06 ?|Alpes-Maritimes|Loire-Atlantique|Vosges|Haute-Garonne|La Réunion|Finistère
Quel département porte le numéro 44 ?|Loire-Atlantique|Pas-de-Calais|Haute-Garonne|Finistère|La Réunion|Alpes-Maritimes
Quel département porte le numéro 31 ?|Haute-Garonne|Vosges|Ain|Finistère|Pas-de-Calais|Alpes-Maritimes
Quel département porte le numéro 974 ?|La Réunion|Ain|Vosges|Haute-Garonne|Loire-Atlantique|Finistère
Quel département porte le numéro 88 ?|Vosges|Alpes-Maritimes|Finistère|Pas-de-Calais|Loire-Atlantique|Ain
Quel département porte le numéro 62 ?|Pas-de-Calais|Ain|Vosges|Alpes-Maritimes|La Réunion|Finistère
Dans quelle ville se trouve la Maison carrée ?|Nîmes|Angoulême|Lyon|Strasbourg|Belfort|Nantes
Dans quelle ville se trouve la place Bellecour ?|Lyon|Bayeux|Strasbourg|Nantes|Belfort|Nîmes
Dans quelle ville se trouve le quartier de la Petite France ?|Strasbourg|Nîmes|Bayeux|Belfort|Angoulême|Nantes
Dans quelle ville se trouve le château des ducs de Bretagne ?|Nantes|Bayeux|Nîmes|Lyon|Angoulême|Belfort
Quelle ville a donné son autre nom à la tapisserie de la reine Mathilde ?|Bayeux|Angoulême|Belfort|Strasbourg|Lyon|Nîmes
Dans quelle ville se trouve le célèbre Lion de Bartholdi ?|Belfort|Bayeux|Nîmes|Angoulême|Nantes|Lyon
Dans quelle ville se trouve la Cité internationale de la bande dessinée ?|Angoulême|Bayeux|Nantes|Nîmes|Belfort|Lyon
`,`
Quelle est la préfecture de la Marne ?|Châlons-en-Champagne|Mont-de-Marsan|Cahors|Privas|Foix|Nevers
Quelle est la préfecture des Landes ?|Mont-de-Marsan|Châlons-en-Champagne|Privas|Auch|Nevers|Alençon
Quelle est la préfecture du Gers ?|Auch|Privas|Lons-le-Saunier|Nevers|Alençon|La Roche-sur-Yon
Quelle est la préfecture de l'Ariège ?|Foix|Chaumont|Lons-le-Saunier|Nevers|Privas|La Roche-sur-Yon
Quelle est la préfecture du Cantal ?|Aurillac|Foix|Alençon|La Roche-sur-Yon|Mont-de-Marsan|Tulle
Quelle est la préfecture de l'Ardèche ?|Privas|Alençon|Nevers|Auch|Foix|Châlons-en-Champagne
Quelle est la préfecture de la Haute-Marne ?|Chaumont|Alençon|Mont-de-Marsan|Saint-Lô|Auch|Nevers
Quelle est la préfecture du Jura ?|Lons-le-Saunier|La Roche-sur-Yon|Mont-de-Marsan|Saint-Lô|Privas|Châlons-en-Champagne
Quelle est la préfecture de la Vendée ?|La Roche-sur-Yon|Châlons-en-Champagne|Foix|Nevers|Mont-de-Marsan|Saint-Lô
Quelle est la préfecture de l'Orne ?|Alençon|Cahors|Aurillac|Chaumont|La Roche-sur-Yon|Mont-de-Marsan
Quelle est la préfecture de la Manche ?|Saint-Lô|Mont-de-Marsan|Chaumont|Privas|Auch|Châlons-en-Champagne
Quelle est la préfecture de la Nièvre ?|Nevers|La Roche-sur-Yon|Privas|Auch|Châlons-en-Champagne|Lons-le-Saunier
Quelle est la préfecture de la Corrèze ?|Tulle|Auch|Lons-le-Saunier|Privas|Alençon|Saint-Lô
Quelle est la préfecture du Lot ?|Cahors|Châlons-en-Champagne|Chaumont|Tulle|Lons-le-Saunier|Aurillac
Quel département porte le numéro 971 ?|Guadeloupe|Charente-Maritime|Guyane|Var|Pyrénées-Atlantiques|Marne
Quel département porte le numéro 64 ?|Pyrénées-Atlantiques|Var|Marne|Charente-Maritime|Guadeloupe|Doubs
Quel département porte le numéro 25 ?|Doubs|Guadeloupe|Guyane|Pyrénées-Atlantiques|Var|Charente-Maritime
Quel département porte le numéro 83 ?|Var|Pyrénées-Atlantiques|Guadeloupe|Guyane|Charente-Maritime|Marne
Quel département porte le numéro 17 ?|Charente-Maritime|Doubs|Guadeloupe|Marne|Guyane|Var
Quel département porte le numéro 51 ?|Marne|Guyane|Pyrénées-Atlantiques|Doubs|Charente-Maritime|Var
Quel département porte le numéro 973 ?|Guyane|Pyrénées-Atlantiques|Charente-Maritime|Doubs|Var|Marne
Dans quelle ville se trouve la maison natale de Victor Hugo ?|Besançon|Montpellier|Albi|Colmar|Rodez|Roubaix
Dans quelle ville se trouve le musée Soulages ?|Rodez|Roubaix|Montpellier|Besançon|Albi|Colmar
Dans quelle ville se trouve le musée Fabre ?|Montpellier|Rodez|Albi|Besançon|Colmar|Roubaix
Dans quelle ville se trouve le musée Unterlinden ?|Colmar|Montpellier|Roubaix|Albi|Besançon|Rodez
Dans quelle ville se trouve le musée La Piscine ?|Roubaix|Besançon|Rodez|Colmar|Albi|Montpellier
Dans quelle ville se trouve le musée Toulouse-Lautrec ?|Albi|Rodez|Roubaix|Colmar|Montpellier|Besançon
`],
mon: [`
Quelle est la monnaie du Japon ?|Le yen|Le rouble|Le dollar|La livre sterling|Le franc suisse|L'euro
Quelle est la monnaie du Royaume-Uni ?|La livre sterling|L'euro|Le rouble|Le dollar|Le yen|Le franc suisse
Quelle est la monnaie des États-Unis ?|Le dollar|Le rouble|La livre sterling|L'euro|Le franc suisse|Le yen
Quelle est la monnaie de la Suisse ?|Le franc suisse|Le dollar|La livre sterling|L'euro|Le yen|Le rouble
Quelle est la monnaie de la France ?|L'euro|Le dollar|Le franc suisse|Le rouble|Le yen|La livre sterling
Quelle est la monnaie de la Russie ?|Le rouble|L'euro|Le dollar|Le franc suisse|Le yen|La livre sterling
Quelle langue parle-t-on surtout au Brésil ?|Le portugais|L'anglais|Le néerlandais|L'allemand|L'arabe|L'espagnol
Quelle langue parle-t-on surtout en Argentine ?|L'espagnol|L'anglais|L'arabe|Le portugais|L'allemand|Le néerlandais
Quelle langue parle-t-on surtout en Autriche ?|L'allemand|Le néerlandais|L'anglais|L'espagnol|Le portugais|L'arabe
Quelle langue parle-t-on surtout en Égypte ?|L'arabe|L'allemand|Le néerlandais|L'espagnol|Le portugais|L'anglais
Quelle langue parle-t-on surtout en Australie ?|L'anglais|L'espagnol|Le portugais|L'arabe|L'allemand|Le néerlandais
Quelle langue parle-t-on surtout aux Pays-Bas ?|Le néerlandais|L'espagnol|L'arabe|L'allemand|L'anglais|Le portugais
Quel pays a un drapeau blanc avec un disque rouge ?|Japon|États-Unis|Suisse|Turquie|Israël|Suède
Quel pays a un drapeau rouge avec un croissant et une étoile blancs ?|Turquie|Israël|Japon|États-Unis|Suède|Suisse
Quel pays a un drapeau blanc et bleu avec une étoile à six branches ?|Israël|Japon|Turquie|Suède|Suisse|États-Unis
Quel pays a un drapeau bleu avec une croix jaune ?|Suède|États-Unis|Japon|Israël|Suisse|Turquie
Quel pays a un drapeau portant cinquante étoiles ?|États-Unis|Suède|Turquie|Japon|Israël|Suisse
Quel pays a un drapeau carré et rouge avec une croix blanche ?|Suisse|États-Unis|Japon|Suède|Turquie|Israël
De quel pays vient l'origami ?|Japon|Russie|Nouvelle-Zélande|Jamaïque|Brésil|Espagne
De quel pays vient le flamenco ?|Espagne|Corée du Sud|Brésil|Russie|Japon|Inde
De quel pays vient la samba ?|Brésil|Japon|Corée du Sud|Jamaïque|Inde|Nouvelle-Zélande
De quel pays vient le haka ?|Nouvelle-Zélande|Inde|Japon|Corée du Sud|Mexique|Espagne
De quel pays vient le yoga ?|Inde|Japon|Jamaïque|Brésil|Mexique|Corée du Sud
De quel pays vient le reggae ?|Jamaïque|Mexique|Espagne|Corée du Sud|Russie|Brésil
De quel pays vient la poupée matriochka ?|Russie|Espagne|Jamaïque|Inde|Corée du Sud|Mexique
De quel pays vient le sombrero ?|Mexique|Japon|Jamaïque|Brésil|Espagne|Russie
De quel pays vient la K-pop ?|Corée du Sud|Mexique|Brésil|Inde|Japon|Espagne
`,`
Quelle est la monnaie de l'Inde ?|La roupie|Le zloty|Le shekel|Le won|Le yuan|Le dinar
Quelle est la monnaie de la Chine ?|Le yuan|Le baht|Le dinar|Le dirham|Le real|Le zloty
Quelle est la monnaie de la Corée du Sud ?|Le won|La roupie|Le shekel|Le real|Le yuan|Le baht
Quelle est la monnaie de la Pologne ?|Le zloty|Le shekel|Le dinar|La roupie|Le won|Le peso
Quelle est la monnaie de la Thaïlande ?|Le baht|Le zloty|Le dirham|Le won|La roupie|Le real
Quelle est la monnaie du Brésil ?|Le real|Le yuan|La roupie|Le baht|Le dinar|Le shekel
Quelle est la monnaie du Maroc ?|Le dirham|Le won|Le yuan|Le dinar|Le baht|La roupie
Quelle est la monnaie de l'Algérie ?|Le dinar|Le peso|Le yuan|Le dirham|Le zloty|Le won
Quelle est la monnaie d'Israël ?|Le shekel|Le yuan|Le won|Le zloty|Le peso|Le real
Quelle est la monnaie du Mexique ?|Le peso|Le dirham|Le yuan|Le zloty|Le dinar|La roupie
Quelle langue parle-t-on surtout en Iran ?|Le persan|L'hébreu|Le hongrois|Le finnois|Le portugais|L'espagnol
Quelle langue parle-t-on surtout en Finlande ?|Le finnois|L'hébreu|Le persan|Le hongrois|Le portugais|L'espagnol
Quelle langue parle-t-on surtout en Hongrie ?|Le hongrois|Le persan|L'hébreu|Le finnois|Le portugais|L'espagnol
Quelle langue parle-t-on surtout en Israël ?|L'hébreu|Le persan|Le finnois|Le hongrois|Le portugais|L'espagnol
Quel pays a un drapeau orné d'un cèdre vert ?|Liban|Finlande|Brésil|Chypre|Inde|Népal
Quel pays a un drapeau blanc avec une croix bleue ?|Finlande|Brésil|Inde|Albanie|Népal|Liban
Quel pays a un drapeau rouge avec un aigle noir à deux têtes ?|Albanie|Chypre|Liban|Finlande|Brésil|Népal
Quel pays a un drapeau formé de deux triangles, non rectangulaire ?|Népal|Finlande|Brésil|Inde|Chypre|Liban
Quel pays a un drapeau portant la carte de l'île entière ?|Chypre|Finlande|Brésil|Liban|Inde|Népal
Quel pays a un drapeau orné d'une roue bleue à 24 rayons ?|Inde|Brésil|Népal|Albanie|Finlande|Chypre
Quel pays a un drapeau vert avec un losange jaune ?|Brésil|Inde|Népal|Chypre|Liban|Finlande
De quel pays vient le sauna ?|Finlande|Portugal|Argentine|Brésil|Chine|Australie
De quel pays vient le fado ?|Portugal|Brésil|Grèce|Chine|Finlande|Argentine
De quel pays vient le didgeridoo ?|Australie|Grèce|Portugal|Argentine|Finlande|Algérie
De quel pays vient le sirtaki ?|Grèce|Brésil|Argentine|Australie|Chine|Finlande
De quel pays vient le raï ?|Algérie|Finlande|Argentine|Brésil|Grèce|Chine
De quel pays vient le feng shui ?|Chine|Grèce|Finlande|Algérie|Portugal|Australie
De quel pays vient le tango ?|Argentine|Grèce|Portugal|Chine|Australie|Algérie
De quel pays vient la capoeira ?|Brésil|Portugal|Australie|Finlande|Grèce|Chine
`,`
Quelle est la monnaie de la Hongrie ?|Le forint|Le ringgit|Le quetzal|Le naira|Le sol|La hryvnia
Quelle est la monnaie du Vietnam ?|Le dong|Le naira|Le sol|Le ringgit|Le quetzal|Le rand
Quelle est la monnaie de l'Ukraine ?|La hryvnia|Le quetzal|Le dong|Le sol|Le ringgit|Le forint
Quelle est la monnaie de l'Afrique du Sud ?|Le rand|Le quetzal|Le ringgit|Le dong|Le leu|Le sol
Quelle est la monnaie de la Géorgie ?|Le lari|Le dong|Le ringgit|La hryvnia|Le leu|Le forint
Quelle est la monnaie de la Malaisie ?|Le ringgit|Le forint|La hryvnia|Le lari|Le dong|Le rand
Quelle est la monnaie du Pérou ?|Le sol|Le quetzal|Le ringgit|Le lari|Le dong|Le leu
Quelle est la monnaie du Guatemala ?|Le quetzal|La hryvnia|Le dong|Le ringgit|Le naira|Le rand
Quelle est la monnaie du Nigeria ?|Le naira|Le sol|Le quetzal|La hryvnia|Le forint|Le rand
Quelle est la monnaie de la Roumanie ?|Le leu|Le lari|Le forint|Le sol|La hryvnia|Le rand
Quelle langue a longtemps été la seule langue de travail de l'État en Éthiopie ?|L'amharique|Le lao|Le tagalog|Le khmer|Le persan|Le finnois
Quelle langue parle-t-on surtout au Cambodge ?|Le khmer|Le tagalog|L'amharique|Le lao|Le persan|Le finnois
Quelle langue parle-t-on surtout à Manille, aux Philippines ?|Le tagalog|L'amharique|Le lao|Le khmer|Le persan|Le finnois
Quelle langue parle-t-on surtout au Laos ?|Le lao|Le khmer|L'amharique|Le tagalog|Le persan|Le finnois
Quel pays a un drapeau orné du temple d'Angkor ?|Cambodge|Mozambique|Ouganda|Qatar|Bhoutan|Géorgie
Quel pays a un drapeau portant un fusil, une houe et un livre ?|Mozambique|Qatar|Bhoutan|Ouganda|Géorgie|Cambodge
Quel pays a un drapeau blanc avec cinq croix rouges ?|Géorgie|Ouganda|Mozambique|Bhoutan|Qatar|Cambodge
Quel pays a un drapeau bordeaux et blanc aux bords dentelés ?|Qatar|Ouganda|Mozambique|Bhoutan|Cambodge|Géorgie
Quel pays a un drapeau jaune et orange avec un dragon blanc ?|Bhoutan|Géorgie|Ouganda|Qatar|Cambodge|Mozambique
Quel pays a un drapeau orné d'un oiseau, la grue royale ?|Ouganda|Cambodge|Géorgie|Bhoutan|Qatar|Mozambique
De quel pays vient le batik ?|Indonésie|Danemark|Ukraine|République dominicaine|République tchèque|Colombie
De quel pays vient le hopak, danse cosaque ?|Ukraine|République tchèque|Danemark|Indonésie|République dominicaine|Colombie
De quel pays vient la cumbia ?|Colombie|Indonésie|République tchèque|Danemark|Ukraine|République dominicaine
De quel pays vient le merengue ?|République dominicaine|Colombie|Ukraine|Indonésie|République tchèque|Danemark
De quel pays vient la polka ?|République tchèque|République dominicaine|Colombie|Ukraine|Danemark|Indonésie
De quel pays vient le hygge ?|Danemark|République dominicaine|Indonésie|Colombie|Ukraine|République tchèque
`],
esp: [`
Quelle planète est la troisième en partant du Soleil ?|La Terre|Mars|Jupiter|Vénus|Neptune|Mercure
Quelle planète est surnommée l'étoile du Berger ?|Vénus|Jupiter|La Terre|Mercure|Mars|Neptune
Quelle planète porte le nom du dieu romain de la guerre ?|Mars|Mercure|Neptune|Jupiter|La Terre|Vénus
Quelle planète porte le nom du dieu romain des mers ?|Neptune|Mars|Jupiter|Vénus|La Terre|Mercure
Quelle planète porte le nom du messager des dieux ?|Mercure|Jupiter|La Terre|Mars|Neptune|Vénus
Quelle planète porte le nom du roi des dieux romains ?|Jupiter|La Terre|Mercure|Vénus|Mars|Neptune
Quel voyageur de l'espace français a passé six mois dans l'ISS en 2016-2017 ?|Thomas Pesquet|Neil Armstrong|Valentina Terechkova|Buzz Aldrin|Jean-Loup Chrétien|Claudie Haigneré
Quel voyageur de l'espace a dit « un petit pas pour l'homme » ?|Neil Armstrong|Thomas Pesquet|Valentina Terechkova|Buzz Aldrin|Jean-Loup Chrétien|Claudie Haigneré
Quelle constellation porte le nom latin Ursa Major ?|La Grande Ourse|Le Dragon|Le Lion|Le Taureau|Le Scorpion|Pégase
Quelle constellation porte le nom latin Leo ?|Le Lion|Le Dragon|Le Scorpion|Pégase|La Grande Ourse|Le Taureau
Quelle constellation porte le nom latin Taurus ?|Le Taureau|Le Dragon|La Grande Ourse|Le Scorpion|Pégase|Le Lion
Quelle constellation porte le nom latin Draco ?|Le Dragon|Pégase|La Grande Ourse|Le Taureau|Le Lion|Le Scorpion
Quelle constellation porte le nom latin Pegasus ?|Pégase|Le Scorpion|Le Dragon|La Grande Ourse|Le Taureau|Le Lion
Quelle constellation porte le nom latin Scorpius ?|Le Scorpion|La Grande Ourse|Pégase|Le Lion|Le Taureau|Le Dragon
Quel engin spatial ou quelle mission a déposé les premiers hommes sur la Lune ?|Apollo 11|Ariane|Spoutnik 1|Hubble|Apollo 13|L'ISS
Quel engin spatial ou quelle mission a été le premier satellite artificiel ?|Spoutnik 1|Apollo 13|L'ISS|Apollo 11|Hubble|Ariane
Quel engin spatial ou quelle mission est un télescope lancé en 1990 ?|Hubble|Apollo 11|Spoutnik 1|Apollo 13|Ariane|L'ISS
Quel engin spatial ou quelle mission est une station habitée en continu depuis 2000 ?|L'ISS|Ariane|Spoutnik 1|Hubble|Apollo 11|Apollo 13
Quel engin spatial ou quelle mission est la famille de fusées européennes lancées de Kourou ?|Ariane|Hubble|Apollo 11|Spoutnik 1|Apollo 13|L'ISS
Quel engin spatial ou quelle mission a failli tourner au drame en 1970 ?|Apollo 13|Spoutnik 1|Ariane|L'ISS|Hubble|Apollo 11
Quelle étoile éclaire la Terre ?|Le Soleil|Sirius|Véga|Bételgeuse|Polaris|Antarès
Comment appelle-t-on une pluie d'étoiles filantes venue d'un même point ?|Un essaim|Une éclipse|Une marée|Une aurore|Un trou noir|Un quasar
Quel phénomène se produit quand la Lune cache le Soleil ?|Une éclipse|Une aurore|Un équinoxe|Un solstice|Une comète|Une supernova
Combien de temps met la Terre pour faire le tour du Soleil ?|365 jours|30 jours|24 heures|100 jours|500 jours|7 jours
`,`
Quelle planète a une Grande Tache rouge ?|Jupiter|Saturne|Mars|Neptune|La Terre|Vénus
Quelle planète a pour lunes Phobos et Déimos ?|Mars|Neptune|Jupiter|Saturne|La Terre|Vénus
Quelle planète est la plus éloignée du Soleil ?|Neptune|Saturne|Mars|Jupiter|La Terre|Vénus
Quelle planète a pour lune Titan et des anneaux de glace ?|Saturne|Neptune|Mars|Jupiter|La Terre|Vénus
Quelle planète a pour lune Ganymède ?|Jupiter|Neptune|Mars|Saturne|La Terre|Vénus
Quel voyageur de l'espace a été la première femme dans l'espace ?|Valentina Terechkova|Claudie Haigneré|Jean-Loup Chrétien|Buzz Aldrin|Thomas Pesquet|Neil Armstrong
Quel voyageur de l'espace a marché sur la Lune juste après Armstrong ?|Buzz Aldrin|Claudie Haigneré|Jean-Loup Chrétien|Valentina Terechkova|Thomas Pesquet|Neil Armstrong
Quel voyageur de l'espace a été le premier Français dans l'espace ?|Jean-Loup Chrétien|Buzz Aldrin|Valentina Terechkova|Claudie Haigneré|Thomas Pesquet|Neil Armstrong
Quel voyageur de l'espace a été la première Française dans l'espace ?|Claudie Haigneré|Valentina Terechkova|Jean-Loup Chrétien|Buzz Aldrin|Thomas Pesquet|Neil Armstrong
Quelle constellation porte le nom latin Cygnus ?|Le Cygne|Le Grand Chien|L'Aigle|Le Corbeau|La Vierge|Le Loup
Quelle constellation porte le nom latin Aquila ?|L'Aigle|Le Grand Chien|Le Dauphin|La Vierge|Le Loup|Le Corbeau
Quelle constellation porte le nom latin Canis Major ?|Le Grand Chien|La Vierge|Le Loup|Le Dauphin|Le Cygne|L'Aigle
Quelle constellation porte le nom latin Delphinus ?|Le Dauphin|La Vierge|L'Aigle|Le Corbeau|Le Grand Chien|Le Loup
Quelle constellation porte le nom latin Corvus ?|Le Corbeau|La Vierge|Le Loup|Le Cygne|Le Grand Chien|L'Aigle
Quelle constellation porte le nom latin Lupus ?|Le Loup|La Vierge|Le Grand Chien|Le Dauphin|Le Cygne|Le Corbeau
Quelle constellation porte le nom latin Virgo ?|La Vierge|Le Cygne|Le Dauphin|L'Aigle|Le Loup|Le Grand Chien
Quel engin spatial ou quelle mission a survolé Pluton en 2015 ?|New Horizons|Voyager 1|Perseverance|James Webb|Philae|Curiosity
Quel engin spatial ou quelle mission s'est posé sur la comète Tchouri ?|Philae|Challenger|Mir|New Horizons|Perseverance|Voyager 1
Quel engin spatial ou quelle mission emporte un disque d'or hors du système solaire ?|Voyager 1|Philae|James Webb|Curiosity|Challenger|Mir
Quel engin spatial ou quelle mission est un télescope infrarouge lancé fin 2021 ?|James Webb|Perseverance|Mir|Challenger|New Horizons|Voyager 1
Quel engin spatial ou quelle mission est un rover arrivé sur Mars en 2021 ?|Perseverance|New Horizons|Mir|Curiosity|Voyager 1|James Webb
Quel engin spatial ou quelle mission est un rover arrivé sur Mars en 2012 ?|Curiosity|James Webb|Challenger|Philae|Perseverance|Voyager 1
Quel engin spatial ou quelle mission était une station soviétique lancée en 1986 ?|Mir|Perseverance|Curiosity|James Webb|Philae|Voyager 1
Quel engin spatial ou quelle mission est une navette détruite au décollage en 1986 ?|Challenger|New Horizons|Philae|Perseverance|Curiosity|James Webb
Combien de jours environ dure un cycle complet de la Lune ?|29|7|14|45|60|21
Comment appelle-t-on un astre si dense que la lumière ne s'en échappe pas ?|Un trou noir|Une naine blanche|Une nébuleuse|Un pulsar|Une comète|Un astéroïde
Quel corps céleste a perdu son statut de planète en 2006 ?|Pluton|Cérès|Éris|Triton|Charon|Sedna
Entre quelles planètes se trouve la ceinture principale d'astéroïdes ?|Mars et Jupiter|La Terre et Mars|Jupiter et Saturne|Vénus et la Terre|Saturne et Uranus|Mercure et Vénus
`,`
Quelle planète a été découverte par Herschel en 1781 ?|Uranus|Saturne|Vénus|Mars|Mercure|Neptune
Quelle planète possède le mont Olympe, un volcan géant ?|Mars|Uranus|Saturne|Vénus|Neptune|Mercure
Quelle planète fait le tour du Soleil en 88 jours ?|Mercure|Saturne|Neptune|Mars|Uranus|Vénus
Quelle planète tourne sur elle-même à l'envers en 243 jours ?|Vénus|Saturne|Uranus|Neptune|Mercure|Mars
Quelle planète est moins dense que l'eau ?|Saturne|Neptune|Mercure|Vénus|Mars|Uranus
Quelle planète a pour lune Triton ?|Neptune|Mercure|Saturne|Mars|Uranus|Vénus
Quelle planète a pour lunes Miranda et Titania ?|Uranus|Vénus|Neptune|Mercure|Mars|Saturne
Quel voyageur de l'espace a réalisé la première sortie dans le vide ?|Alexeï Leonov|John Glenn|Alan Shepard|Michael Collins|Eugene Cernan|Valentina Terechkova
Quel voyageur de l'espace est resté en orbite pendant qu'Apollo 11 se posait ?|Michael Collins|Alan Shepard|John Glenn|Alexeï Leonov|Eugene Cernan|Valentina Terechkova
Quel voyageur de l'espace a été le premier Américain en orbite ?|John Glenn|Eugene Cernan|Alexeï Leonov|Alan Shepard|Michael Collins|Valentina Terechkova
Quel voyageur de l'espace a été le dernier à marcher sur la Lune ?|Eugene Cernan|Alexeï Leonov|Michael Collins|John Glenn|Alan Shepard|Valentina Terechkova
Quel voyageur de l'espace a joué au golf sur la Lune ?|Alan Shepard|Alexeï Leonov|Eugene Cernan|John Glenn|Michael Collins|Valentina Terechkova
Quelle constellation porte le nom latin Lepus ?|Le Lièvre|Le Petit Renard|Le Triangle|La Coupe|La Girafe|La Licorne
Quelle constellation porte le nom latin Vulpecula ?|Le Petit Renard|Le Triangle|La Girafe|La Licorne|Le Lièvre|La Coupe
Quelle constellation porte le nom latin Monoceros ?|La Licorne|Le Triangle|La Coupe|Le Lièvre|La Girafe|Le Petit Renard
Quelle constellation porte le nom latin Camelopardalis ?|La Girafe|Le Lièvre|Le Petit Renard|La Licorne|La Coupe|Le Triangle
Quelle constellation porte le nom latin Triangulum ?|Le Triangle|La Licorne|La Coupe|Le Lièvre|La Girafe|Le Petit Renard
Quelle constellation porte le nom latin Crater ?|La Coupe|Le Triangle|Le Petit Renard|Le Lièvre|La Licorne|La Girafe
Quel engin spatial ou quelle mission est un petit hélicoptère qui a volé sur Mars ?|Ingenuity|Cassini|Columbia|Giotto|Spoutnik 2|Parker Solar Probe
Quel engin spatial ou quelle mission a emporté la chienne Laïka ?|Spoutnik 2|Ingenuity|Giotto|Columbia|Cassini|Parker Solar Probe
Quel engin spatial ou quelle mission frôle le Soleil depuis 2018 ?|Parker Solar Probe|Columbia|Giotto|Cassini|Gaia|Ingenuity
Quel engin spatial ou quelle mission a étudié Saturne de 2004 à 2017 ?|Cassini|Giotto|Spoutnik 2|Columbia|Gaia|Ingenuity
Quel engin spatial ou quelle mission a survolé la comète de Halley en 1986 ?|Giotto|Parker Solar Probe|Columbia|Gaia|Spoutnik 2|Cassini
Quel engin spatial ou quelle mission est une navette détruite à son retour en 2003 ?|Columbia|Ingenuity|Gaia|Cassini|Giotto|Parker Solar Probe
Quel engin spatial ou quelle mission a cartographié les étoiles de la Voie lactée ?|Gaia|Spoutnik 2|Ingenuity|Columbia|Parker Solar Probe|Cassini
Quelle est l'étoile la plus brillante du ciel nocturne ?|Sirius|Véga|Polaris|Bételgeuse|Arcturus|Canopus
Quelle galaxie géante est la plus proche de la nôtre ?|Andromède|Le Triangle|Le Sombrero|Le Cigare|Le Tourbillon|Centaurus A
Quel est l'âge approximatif de l'Univers ?|13,8 milliards d'années|4,5 milliards d'années|1 milliard d'années|25 milliards d'années|100 milliards d'années|7 milliards d'années
`],
cor: [`
Quel organe filtre le sang pour fabriquer l'urine ?|Le rein|La vessie|La langue|L'estomac|L'utérus|Le cerveau
Quel organe commande les pensées et les mouvements ?|Le cerveau|Le rein|L'estomac|La langue|La vessie|L'utérus
Quel organe porte les papilles du goût ?|La langue|L'utérus|Le rein|La vessie|L'estomac|Le cerveau
Quel organe stocke l'urine ?|La vessie|La langue|Le cerveau|L'estomac|Le rein|L'utérus
Quel organe baigne les aliments dans un suc acide ?|L'estomac|Le rein|La langue|L'utérus|Le cerveau|La vessie
Quel organe abrite le bébé pendant la grossesse ?|L'utérus|La vessie|Le cerveau|Le rein|La langue|L'estomac
Où se trouve le tibia ?|Dans la jambe|Dans le bras|Dans le genou|Dans la cuisse|Dans la poitrine|Dans l'avant-bras
Où se trouve l'humérus ?|Dans le bras|Dans la poitrine|Dans la cuisse|Dans la jambe|Dans le genou|Dans l'avant-bras
Où se trouve la rotule ?|Dans le genou|Dans la jambe|Dans la cuisse|Dans la poitrine|Dans le bras|Dans l'avant-bras
Où se trouve le sternum ?|Dans la poitrine|Dans la cuisse|Dans le bras|Dans le genou|Dans la jambe|Dans l'avant-bras
Où se trouve le fémur ?|Dans la cuisse|Dans la jambe|Dans la poitrine|Dans le genou|Dans le bras|Dans l'avant-bras
Dans quelle partie du corps se trouve le muscle biceps brachial ?|Le bras|La poitrine|La fesse|La cuisse|Le dos|Le ventre
Dans quelle partie du corps se trouve le muscle quadriceps ?|La cuisse|La poitrine|La fesse|Le ventre|Le dos|Le bras
Dans quelle partie du corps se trouve le muscle grand pectoral ?|La poitrine|La fesse|La cuisse|Le dos|Le ventre|Le bras
Dans quelle partie du corps se trouve le muscle grand dorsal ?|Le dos|La fesse|La poitrine|Le ventre|Le bras|La cuisse
Dans quelle partie du corps se trouve le muscle grand fessier ?|La fesse|Le bras|Le dos|La cuisse|La poitrine|Le ventre
Dans quelle partie du corps se trouve le muscle grand droit de l'abdomen ?|Le ventre|Le bras|La fesse|La poitrine|Le dos|La cuisse
Quel spécialiste soigne la peau ?|Le dermatologue|Le dentiste|Le cardiologue|Le pédiatre|L'ophtalmologue|L'ORL
Quel spécialiste soigne les dents ?|Le dentiste|Le pédiatre|L'ophtalmologue|Le dermatologue|Le podologue|L'ORL
Quel spécialiste soigne le cœur ?|Le cardiologue|Le podologue|L'ophtalmologue|Le pédiatre|Le dermatologue|Le dentiste
Quel spécialiste soigne les yeux ?|L'ophtalmologue|Le podologue|L'ORL|Le dermatologue|Le pédiatre|Le dentiste
Quel spécialiste soigne les enfants ?|Le pédiatre|Le cardiologue|L'ORL|Le dentiste|Le podologue|L'ophtalmologue
Quel spécialiste soigne le nez, la gorge et les oreilles ?|L'ORL|Le cardiologue|L'ophtalmologue|Le podologue|Le pédiatre|Le dermatologue
Quel spécialiste soigne les pieds ?|Le podologue|Le dermatologue|L'ORL|Le cardiologue|L'ophtalmologue|Le dentiste
Combien de doigts a-t-on au total aux deux mains ?|10|8|12|5|20|14
De quelle couleur est le sang humain ?|Rouge|Bleu|Vert|Jaune|Violet|Noir
Quel sens utilise-t-on avec le nez ?|L'odorat|Le goût|Le toucher|La vue|L'ouïe|L'équilibre
Quelle est la température normale du corps, environ ?|37 °C|35 °C|39 °C|40 °C|33 °C|42 °C
`,`
Quel organe fabrique la bile ?|Le foie|L'œsophage|Le diaphragme|La vésicule biliaire|La trachée|L'intestin grêle
Quel organe stocke la bile ?|La vésicule biliaire|L'œsophage|La trachée|Le foie|L'intestin grêle|Le diaphragme
Quel organe absorbe la plupart des nutriments ?|L'intestin grêle|La vésicule biliaire|L'œsophage|La trachée|Le diaphragme|Le foie
Quel organe relie la bouche à l'estomac ?|L'œsophage|La vésicule biliaire|L'intestin grêle|Le diaphragme|Le foie|La trachée
Quel organe conduit l'air vers les bronches ?|La trachée|La vésicule biliaire|L'œsophage|Le diaphragme|L'intestin grêle|Le foie
Quel organe est le principal muscle de la respiration ?|Le diaphragme|Le foie|La vésicule biliaire|L'intestin grêle|La trachée|L'œsophage
Où se trouve le radius ?|Dans l'avant-bras|En bas du dos|Dans la mâchoire|Dans le crâne|Dans le talon|Dans la jambe
Où se trouve le sacrum ?|En bas du dos|Dans le talon|Dans le crâne|Dans l'avant-bras|Dans la mâchoire|Dans la jambe
Où se trouve la mandibule ?|Dans la mâchoire|Dans l'avant-bras|Dans le talon|En bas du dos|Dans le bassin|Dans la jambe
Où se trouve l'os pariétal ?|Dans le crâne|Dans le talon|En bas du dos|Dans la mâchoire|Dans l'avant-bras|Dans la jambe
Où se trouve le calcanéus ?|Dans le talon|Dans le crâne|Dans la mâchoire|En bas du dos|Dans l'avant-bras|Dans la jambe
Dans quelle partie du corps se trouve le muscle deltoïde ?|L'épaule|Le mollet|La cuisse|Le bras|La poitrine|Le dos
Dans quelle partie du corps se trouve le muscle gastrocnémien ?|Le mollet|L'épaule|Le bras|La cuisse|La poitrine|Le dos
Dans quelle partie du corps se trouve le muscle triceps brachial ?|Le bras|La cuisse|Le mollet|L'épaule|La poitrine|Le dos
Dans quelle partie du corps se trouve le muscle ischio-jambier ?|La cuisse|Le bras|Le mollet|L'épaule|La poitrine|Le dos
Quel spécialiste soigne les articulations ?|Le rhumatologue|Le neurologue|Le gastro-entérologue|Le gériatre|Le pneumologue|L'oncologue
Quel spécialiste soigne les poumons ?|Le pneumologue|Le rhumatologue|Le gériatre|L'urologue|Le neurologue|L'oncologue
Quel spécialiste soigne les cancers ?|L'oncologue|L'urologue|Le gastro-entérologue|Le gériatre|Le neurologue|Le rhumatologue
Quel spécialiste soigne le système nerveux ?|Le neurologue|L'oncologue|Le rhumatologue|Le gériatre|Le gastro-entérologue|Le pneumologue
Quel spécialiste soigne l'estomac et les intestins ?|Le gastro-entérologue|Le rhumatologue|L'urologue|Le pneumologue|L'oncologue|Le neurologue
Quel spécialiste soigne les personnes âgées ?|Le gériatre|Le neurologue|L'urologue|Le pneumologue|L'oncologue|Le rhumatologue
Quel spécialiste soigne les voies urinaires ?|L'urologue|Le gastro-entérologue|Le rhumatologue|L'oncologue|Le pneumologue|Le neurologue
Quel est le nom courant de la céphalée ?|Le mal de tête|La chute des cheveux|Le rot|Le rhume|La démangeaison|Le bleu
Quel est le nom courant de la rhinite aiguë ?|Le rhume|La démangeaison|Le mal de tête|Le bleu|La chute des cheveux|Le rot
Quel est le nom courant de l'ecchymose ?|Le bleu|La démangeaison|Le rot|La chute des cheveux|Le mal de tête|Le rhume
Quel est le nom courant de l'éructation ?|Le rot|Le rhume|Le bleu|La chute des cheveux|La démangeaison|Le mal de tête
Quel est le nom courant du prurit ?|La démangeaison|Le rot|La chute des cheveux|Le mal de tête|Le rhume|Le bleu
Quel est le nom courant de l'alopécie ?|La chute des cheveux|Le mal de tête|Le rhume|La démangeaison|Le bleu|Le rot
Quel est le muscle le plus volumineux du corps ?|Le grand fessier|Le biceps|Le deltoïde|Le grand dorsal|Le trapèze|Le mollet
Combien de litres de sang possède environ un adulte ?|5|2|10|15|1|20
Quel groupe sanguin est donneur universel de globules rouges ?|O négatif|AB positif|A positif|B négatif|O positif|AB négatif
Comment appelle-t-on la partie colorée de l'œil ?|L'iris|La pupille|La cornée|La rétine|Le cristallin|La sclère
`,`
Quel organe fabrique l'adrénaline ?|La glande surrénale|La thyroïde|L'hypophyse|La moelle osseuse|Le thymus|La rate
Quel organe fabrique les globules rouges ?|La moelle osseuse|La glande surrénale|Le thymus|La thyroïde|L'hypophyse|La rate
Quel organe fait mûrir les lymphocytes T ?|Le thymus|La glande surrénale|La moelle osseuse|La thyroïde|L'hypophyse|La rate
Quel organe est la glande qui commande les autres, sous le cerveau ?|L'hypophyse|La glande surrénale|La moelle osseuse|La rate|La thyroïde|Le thymus
Quel organe règle le métabolisme depuis le cou ?|La thyroïde|La rate|La glande surrénale|La moelle osseuse|Le thymus|L'hypophyse
Quel organe filtre le sang et recycle les vieux globules rouges ?|La rate|L'hypophyse|La glande surrénale|Le thymus|La thyroïde|La moelle osseuse
Où se trouve l'atlas, une vertèbre ?|Dans le cou|Dans le poignet|Dans l'oreille|Dans le bassin|Dans le nez|Dans l'avant-bras
Où se trouve l'ilion ?|Dans le bassin|Dans l'oreille|Dans le poignet|Dans le nez|Dans le cou|Dans l'avant-bras
Où se trouve le pisiforme ?|Dans le poignet|Dans le nez|Dans l'oreille|Dans le bassin|Dans le cou|Dans l'avant-bras
Où se trouve l'étrier ?|Dans l'oreille|Dans le cou|Dans le bassin|Dans le poignet|Dans le nez|Dans l'avant-bras
Où se trouve le vomer ?|Dans le nez|Dans le bassin|Dans le cou|Dans le poignet|Dans l'oreille|Dans l'avant-bras
Dans quelle partie du corps se trouve le muscle masséter ?|La mâchoire|Le cou|L'épaule|L'avant-bras|Le mollet|La cuisse
Dans quelle partie du corps se trouve le muscle soléaire ?|Le mollet|Le cou|L'épaule|La cuisse|L'avant-bras|La mâchoire
Dans quelle partie du corps se trouve le muscle sartorius, ou couturier ?|La cuisse|Le cou|Le mollet|L'avant-bras|L'épaule|La mâchoire
Dans quelle partie du corps se trouve le muscle supra-épineux ?|L'épaule|Le cou|La mâchoire|Le mollet|La cuisse|L'avant-bras
Dans quelle partie du corps se trouve le muscle fléchisseur profond des doigts ?|L'avant-bras|La mâchoire|L'épaule|Le mollet|Le cou|La cuisse
Dans quelle partie du corps se trouve le muscle sterno-cléido-mastoïdien ?|Le cou|Le mollet|L'avant-bras|La cuisse|L'épaule|La mâchoire
Quel spécialiste soigne les maladies du sang ?|L'hématologue|Le phlébologue|Le néphrologue|L'hépatologue|L'endocrinologue|Le rhumatologue
Quel spécialiste soigne les reins ?|Le néphrologue|L'hépatologue|Le phlébologue|L'hématologue|L'endocrinologue|Le rhumatologue
Quel spécialiste soigne les hormones ?|L'endocrinologue|L'hématologue|Le néphrologue|L'hépatologue|Le phlébologue|Le rhumatologue
Quel spécialiste soigne le foie ?|L'hépatologue|L'endocrinologue|L'hématologue|Le néphrologue|Le phlébologue|Le rhumatologue
Quel spécialiste soigne les veines ?|Le phlébologue|L'hépatologue|L'endocrinologue|L'hématologue|Le néphrologue|Le rhumatologue
Quel est le nom courant de l'épistaxis ?|Le saignement de nez|Le grincement de dents|Le hoquet|La fièvre|La chair de poule|L'éternuement
Quel est le nom courant de la pyrexie ?|La fièvre|L'éternuement|Le grincement de dents|La chair de poule|Le saignement de nez|Le hoquet
Quel est le nom courant du singultus ?|Le hoquet|Le grincement de dents|La chair de poule|L'éternuement|La fièvre|Le saignement de nez
Quel est le nom courant de l'horripilation ?|La chair de poule|L'éternuement|La fièvre|Le hoquet|Le saignement de nez|Le grincement de dents
Quel est le nom courant de la sternutation ?|L'éternuement|Le grincement de dents|Le hoquet|La chair de poule|Le saignement de nez|La fièvre
Quel est le nom courant du bruxisme ?|Le grincement de dents|L'éternuement|Le hoquet|Le saignement de nez|La fièvre|La chair de poule
Combien de vertèbres cervicales possède l'être humain ?|7|5|12|9|4|10
Quel tendon relie le mollet au talon ?|Le tendon d'Achille|Le tendon rotulien|Le tendon quadricipital|Le ligament croisé|Le ménisque|Le fascia plantaire
Quelle carence provoque le scorbut ?|Vitamine C|Vitamine D|Vitamine A|Vitamine K|Vitamine B12|Vitamine E
`],
lan: [`
~Que veut dire l'expression « poser un lapin » ?|Ne pas venir à un rendez-vous|Mentir|Être triste|Savoir s'occuper des plantes|S'enfuir|Être enroué
~Que veut dire l'expression « avoir le cafard » ?|Être triste|Savoir s'occuper des plantes|Être enroué|Ne pas venir à un rendez-vous|Être très cher|Mentir
~Que veut dire l'expression « tomber dans les pommes » ?|S'évanouir|Savoir s'occuper des plantes|Renoncer à deviner|Être très cher|Être triste|S'enfuir
~Que veut dire l'expression « donner sa langue au chat » ?|Renoncer à deviner|Savoir s'occuper des plantes|Être très cher|S'évanouir|Ne pas venir à un rendez-vous|S'enfuir
~Que veut dire l'expression « coûter les yeux de la tête » ?|Être très cher|Ne pas venir à un rendez-vous|S'enfuir|Être enroué|Être triste|Renoncer à deviner
~Que veut dire l'expression « avoir un chat dans la gorge » ?|Être enroué|Savoir s'occuper des plantes|S'enfuir|Mentir|S'évanouir|Être très cher
~Que veut dire l'expression « prendre ses jambes à son cou » ?|S'enfuir|Être enroué|S'évanouir|Renoncer à deviner|Savoir s'occuper des plantes|Mentir
~Que veut dire l'expression « raconter des salades » ?|Mentir|Être très cher|S'évanouir|Être enroué|Être triste|Renoncer à deviner
~Que veut dire l'expression « avoir la main verte » ?|Savoir s'occuper des plantes|Renoncer à deviner|Ne pas venir à un rendez-vous|S'évanouir|Mentir|Être très cher
~Quel est un synonyme de « docile » ?|Obéissant|Rapide|Dangereux|Sans importance|Drôle|De l'hiver
~Quel est un synonyme de « immense » ?|Gigantesque|Rapide|Sans importance|Obéissant|Dangereux|Drôle
~Quel est un synonyme de « périlleux » ?|Dangereux|Obéissant|Gigantesque|De l'hiver|Rapide|Drôle
~Quel est un synonyme de « cocasse » ?|Drôle|De l'hiver|Gigantesque|Rapide|Sans importance|Dangereux
~Quel est un synonyme de « véloce » ?|Rapide|Dangereux|Drôle|De l'hiver|Gigantesque|Obéissant
~Quel est un synonyme de « futile » ?|Sans importance|Obéissant|Drôle|Dangereux|Gigantesque|De l'hiver
~Quel est un synonyme de « hivernal » ?|De l'hiver|Drôle|Sans importance|Obéissant|Dangereux|Gigantesque
De quelle langue vient le mot « spaghetti » ?|L'italien|L'anglais|Le russe|L'espagnol|Le japonais|L'arabe
De quelle langue vient le mot « week-end » ?|L'anglais|L'espagnol|Le japonais|Le russe|L'italien|L'arabe
De quelle langue vient le mot « tsunami » ?|Le japonais|L'anglais|L'italien|Le russe|L'espagnol|L'arabe
De quelle langue vient le mot « vodka » ?|Le russe|L'italien|L'anglais|Le japonais|L'espagnol|L'arabe
De quelle langue vient le mot « guérilla » ?|L'espagnol|L'italien|Le russe|Le japonais|L'anglais|L'arabe
Quelle figure de style compare deux choses avec « comme » ?|La comparaison|La métaphore|La personnification|L'onomatopée|L'hyperbole|L'oxymore
Quelle figure de style compare sans outil, comme « une pluie de cadeaux » ?|La métaphore|La personnification|La comparaison|L'onomatopée|L'hyperbole|L'oxymore
Quelle figure de style prête des traits humains à un objet ?|La personnification|La comparaison|La métaphore|L'onomatopée|L'hyperbole|L'oxymore
Quelle figure de style imite un bruit ?|L'onomatopée|La comparaison|La métaphore|La personnification|L'hyperbole|L'oxymore
~Quel mot est bien écrit ? (l'endroit où l'on reçoit les visiteurs)|accueil|acceuil|accueuil|aceuil|acueil|accueill
~Quel mot est bien écrit ? (se déplacer vite à pied)|courir|courrir|courire|courrire|courrirre|coûrir
~Quel mot est bien écrit ? (au milieu de)|parmi|parmis|parmit|parmie|parmies|parmy
~Quel mot est bien écrit ? (la faculté de parler)|langage|language|langague|langaje|languaje|langgage
Quel est le pluriel de « cheval » ?|chevaux|chevals|chevaus|chevales|chevaulx|cheveaux
Combien de lettres compte l'alphabet français ?|26|24|25|27|28|30
Quel est le contraire de « lent » ?|Rapide|Lourd|Calme|Doux|Mou|Tardif
`,`
~Que veut dire l'expression « vendre la mèche » ?|Révéler un secret|Embrouiller pour éviter un sujet|Rire à contrecœur|Se mettre vite en colère|Faire un travail inutile|Manquer d'argent
~Que veut dire l'expression « peigner la girafe » ?|Faire un travail inutile|Rire à contrecœur|Avoir beaucoup de travail|Révéler un secret|Manquer d'argent|Embrouiller pour éviter un sujet
~Que veut dire l'expression « être soupe au lait » ?|Se mettre vite en colère|Avoir beaucoup de travail|Révéler un secret|Embrouiller pour éviter un sujet|Rire à contrecœur|Agir dans le désordre
~Que veut dire l'expression « tirer le diable par la queue » ?|Manquer d'argent|Révéler un secret|Se mettre vite en colère|Faire un travail inutile|Rire à contrecœur|Avoir beaucoup de travail
~Que veut dire l'expression « noyer le poisson » ?|Embrouiller pour éviter un sujet|Avoir beaucoup de travail|Se mettre vite en colère|Rire à contrecœur|Faire un travail inutile|Agir dans le désordre
~Que veut dire l'expression « mettre la charrue avant les bœufs » ?|Agir dans le désordre|Avoir beaucoup de travail|Embrouiller pour éviter un sujet|Révéler un secret|Manquer d'argent|Se mettre vite en colère
~Que veut dire l'expression « rire jaune » ?|Rire à contrecœur|Avoir beaucoup de travail|Manquer d'argent|Révéler un secret|Embrouiller pour éviter un sujet|Se mettre vite en colère
~Que veut dire l'expression « avoir du pain sur la planche » ?|Avoir beaucoup de travail|Révéler un secret|Manquer d'argent|Embrouiller pour éviter un sujet|Faire un travail inutile|Se mettre vite en colère
~Quel est un synonyme de « obsolète » ?|Dépassé|Bavard|Imprévu|Bref|Pauvre|Grincheux
~Quel est un synonyme de « laconique » ?|Bref|Naïf|Bavard|Dépassé|De la forêt|Imprévu
~Quel est un synonyme de « loquace » ?|Bavard|Imprévu|De la forêt|Bref|Pauvre|Naïf
~Quel est un synonyme de « indigent » ?|Pauvre|Grincheux|Dépassé|Naïf|Imprévu|Bavard
~Quel est un synonyme de « acariâtre » ?|Grincheux|Bref|Naïf|De la forêt|Dépassé|Imprévu
~Quel est un synonyme de « inopiné » ?|Imprévu|Bref|Dépassé|Naïf|Grincheux|Bavard
~Quel est un synonyme de « candide » ?|Naïf|De la forêt|Bref|Grincheux|Pauvre|Bavard
~Quel est un synonyme de « sylvestre » ?|De la forêt|Pauvre|Naïf|Bavard|Imprévu|Dépassé
De quelle langue vient le mot « algèbre » ?|L'arabe|Le norvégien|Le turc|Le finnois|L'allemand|Le swahili
De quelle langue vient le mot « yaourt » ?|Le turc|Le norvégien|L'arabe|L'allemand|Le finnois|Le swahili
De quelle langue vient le mot « hamster » ?|L'allemand|Le norvégien|Le swahili|Le finnois|Le turc|L'arabe
De quelle langue vient le mot « sauna » ?|Le finnois|L'allemand|Le turc|L'arabe|Le norvégien|Le swahili
De quelle langue vient le mot « safari » ?|Le swahili|Le turc|Le norvégien|Le finnois|Le zoulou|L'allemand
De quelle langue vient le mot « ski » ?|Le norvégien|Le finnois|L'allemand|L'arabe|Le turc|Le swahili
Quelle figure de style exagère, comme « mourir de rire » ?|L'hyperbole|L'euphémisme|L'oxymore|Le pléonasme|La comparaison|La métaphore
Quelle figure de style associe deux mots contraires, comme « obscure clarté » ?|L'oxymore|Le pléonasme|L'hyperbole|L'euphémisme|La comparaison|La métaphore
Quelle figure de style adoucit une réalité pénible ?|L'euphémisme|L'hyperbole|Le pléonasme|L'oxymore|La comparaison|La métaphore
Quelle figure de style répète inutilement, comme « monter en haut » ?|Le pléonasme|L'euphémisme|L'hyperbole|L'oxymore|La comparaison|La métaphore
~Quel mot est bien écrit ? (un choix difficile)|dilemme|dilemne|dilème|dillemme|dilemnne|dylemme
~Quel mot est bien écrit ? (à ce qu'il semble)|apparemment|apparament|apparemant|aparemment|apparamment|apparement
~Quel mot est bien écrit ? (une perte de sang)|hémorragie|hémoragie|hémorragy|hémorrhagie|hémmoragie|émorragie
~Quel mot est bien écrit ? (la liaison à Internet)|connexion|connection|conexion|connextion|conection|connecsion
Quel est le pluriel de « bal » ?|bals|baux|bales|bal|balles|baus
Comment appelle-t-on un mot qui se lit dans les deux sens ?|Un palindrome|Une anagramme|Un synonyme|Un acronyme|Un homonyme|Un pangramme
`,`
~Que veut dire l'expression « avoir maille à partir » ?|Être en conflit|Couvrir d'éloges|Pouvoir donner son avis|Ne pas être plus avancé|Avoir du succès|Reconnaître ses torts
~Que veut dire l'expression « battre sa coulpe » ?|Reconnaître ses torts|Être laissé à l'abandon|Avoir du succès|Être en conflit|Pouvoir donner son avis|Couvrir d'éloges
~Que veut dire l'expression « tomber en quenouille » ?|Être laissé à l'abandon|Reconnaître ses torts|Avoir du succès|Pouvoir donner son avis|Ne pas être plus avancé|Couvrir d'éloges
~Que veut dire l'expression « faire florès » ?|Avoir du succès|Couvrir d'éloges|Reconnaître ses torts|Pouvoir donner son avis|Être laissé à l'abandon|Être en conflit
~Que veut dire l'expression « porter au pinacle » ?|Couvrir d'éloges|Reconnaître ses torts|Ne pas être plus avancé|Avoir du succès|Être laissé à l'abandon|Être en conflit
~Que veut dire l'expression « avoir voix au chapitre » ?|Pouvoir donner son avis|Reconnaître ses torts|Avoir du succès|Être laissé à l'abandon|Couvrir d'éloges|Ne pas être plus avancé
~Que veut dire l'expression « être Gros-Jean comme devant » ?|Ne pas être plus avancé|Pouvoir donner son avis|Couvrir d'éloges|Reconnaître ses torts|Être en conflit|Avoir du succès
~Quel est un synonyme de « pusillanime » ?|Lâche|Trompeur|Translucide|Du soir|Très élogieux|Financier
~Quel est un synonyme de « sibyllin » ?|Énigmatique|Très élogieux|Du soir|Trompeur|Lâche|Approprié
~Quel est un synonyme de « fallacieux » ?|Trompeur|Du soir|Translucide|Approprié|Très élogieux|Lâche
~Quel est un synonyme de « dithyrambique » ?|Très élogieux|Approprié|Lâche|Translucide|Du soir|Financier
~Quel est un synonyme de « diaphane » ?|Translucide|Financier|Du soir|Très élogieux|Énigmatique|Trompeur
~Quel est un synonyme de « vespéral » ?|Du soir|Approprié|Énigmatique|Financier|Lâche|Translucide
~Quel est un synonyme de « pécuniaire » ?|Financier|Translucide|Énigmatique|Trompeur|Lâche|Très élogieux
~Quel est un synonyme de « idoine » ?|Approprié|Trompeur|Lâche|Financier|Très élogieux|Énigmatique
De quelle langue vient le mot « chocolat » ?|Le nahuatl|Le tahitien|Le suédois|Le tchèque|Le breton|L'islandais
De quelle langue vient le mot « geyser » ?|L'islandais|Le tahitien|Le tchèque|Le nahuatl|Le breton|Le suédois
De quelle langue vient le mot « robot » ?|Le tchèque|Le nahuatl|Le tahitien|L'islandais|Le suédois|Le breton
De quelle langue vient le mot « bijou » ?|Le breton|Le nahuatl|Le suédois|Le tahitien|L'islandais|Le tchèque
De quelle langue vient le mot « ombudsman » ?|Le suédois|L'islandais|Le tahitien|Le tchèque|Le nahuatl|Le breton
De quelle langue vient le mot « tatouage » ?|Le tahitien|Le nahuatl|L'islandais|Le suédois|Le tchèque|Le breton
Quelle figure de style répète un mot en début de phrases ?|L'anaphore|L'allitération|La litote|Le chiasme|L'assonance|L'hyperbole
Quelle figure de style répète une même consonne ?|L'allitération|L'assonance|La litote|L'anaphore|Le chiasme|L'hyperbole
Quelle figure de style répète une même voyelle ?|L'assonance|La litote|L'anaphore|Le chiasme|L'allitération|L'hyperbole
Quelle figure de style dit moins pour suggérer plus, comme « je ne te hais point » ?|La litote|L'allitération|Le chiasme|L'anaphore|L'assonance|L'hyperbole
Quelle figure de style croise les termes en miroir ?|Le chiasme|L'allitération|La litote|L'assonance|L'anaphore|L'hyperbole
~Quel mot est bien écrit ? (un arbuste à fleurs)|rhododendron|rododendron|rhododindron|rhodhodendron|rhododandron|rododhendron
~Quel mot est bien écrit ? (la fleur de la Toussaint)|chrysanthème|chrisanthème|chrysantème|crysanthème|chrysanthéme|chrisantème
~Quel mot est bien écrit ? (le fait de se présenter, un cas)|occurrence|occurence|ocurrence|occurrance|occurance|ocurence
Quels mots deviennent féminins au pluriel ?|Amour, délice et orgue|Hôtel, aide et poste|Cheval, bal et festival|Œil, ciel et aïeul|Bijou, caillou et chou|Hymne, tour et mode
Comment appelle-t-on une phrase qui contient toutes les lettres de l'alphabet ?|Un pangramme|Un palindrome|Un lipogramme|Une anagramme|Un acrostiche|Un calembour
`],
myt: [`
Dans la mythologie grecque, qui est le roi des dieux ?|Zeus|Athéna|Héra|Aphrodite|Éros|Hadès
Dans la mythologie grecque, qui est le dieu de la mer ?|Poséidon|Zeus|Éros|Héra|Hadès|Aphrodite
Dans la mythologie grecque, qui est la déesse de l'amour ?|Aphrodite|Poséidon|Éros|Zeus|Hadès|Héra
Dans la mythologie grecque, qui est le dieu des Enfers ?|Hadès|Aphrodite|Poséidon|Zeus|Éros|Athéna
Dans la mythologie grecque, qui est la déesse de la sagesse ?|Athéna|Éros|Hadès|Poséidon|Héra|Aphrodite
Dans la mythologie grecque, qui est l'épouse de Zeus ?|Héra|Poséidon|Hadès|Éros|Athéna|Aphrodite
Dans la mythologie grecque, qui est le petit dieu ailé de l'amour ?|Éros|Hadès|Aphrodite|Zeus|Héra|Athéna
Quel est le nom romain de Zeus ?|Jupiter|Cupidon|Neptune|Vénus|Mars|Hercule
Quel est le nom romain de Poséidon ?|Neptune|Mars|Vénus|Jupiter|Hercule|Cupidon
Quel est le nom romain d'Aphrodite ?|Vénus|Jupiter|Mars|Hercule|Neptune|Cupidon
Quel est le nom romain d'Arès ?|Mars|Cupidon|Jupiter|Neptune|Hercule|Vénus
Quel est le nom romain d'Éros ?|Cupidon|Mars|Hercule|Jupiter|Neptune|Vénus
Quel est le nom romain d'Héraclès ?|Hercule|Jupiter|Cupidon|Neptune|Mars|Vénus
Quel personnage des mythes grecs accomplit douze travaux ?|Héraclès|Pandore|Ulysse|Narcisse|Icare|Achille
Quel personnage des mythes grecs met dix ans à rentrer à Ithaque ?|Ulysse|Pandore|Achille|Narcisse|Héraclès|Icare
Quel personnage des mythes grecs vole trop près du Soleil ?|Icare|Achille|Pandore|Narcisse|Ulysse|Héraclès
Quel personnage des mythes grecs n'est vulnérable qu'au talon ?|Achille|Pandore|Héraclès|Ulysse|Icare|Narcisse
Quel personnage des mythes grecs ouvre une jarre pleine de malheurs ?|Pandore|Ulysse|Achille|Icare|Narcisse|Héraclès
Quel personnage des mythes grecs tombe amoureux de son reflet ?|Narcisse|Héraclès|Ulysse|Pandore|Achille|Icare
Quelle créature légendaire est mi-homme, mi-cheval ?|Le centaure|Le cyclope|Le yéti|Cerbère|La sirène|Le phénix
Quelle créature légendaire a trois têtes et garde les Enfers ?|Cerbère|La sirène|La licorne|Le cyclope|Le yéti|Le centaure
Quelle créature légendaire n'a qu'un œil ?|Le cyclope|Le phénix|La licorne|Le yéti|Le centaure|Cerbère
Quelle créature légendaire renaît de ses cendres ?|Le phénix|La sirène|Le cyclope|La licorne|Le yéti|Cerbère
Quelle créature légendaire est mi-femme, mi-poisson ?|La sirène|Le yéti|Le centaure|La licorne|Cerbère|Le cyclope
Quelle créature légendaire est un cheval avec une corne ?|La licorne|Le yéti|Le cyclope|Le centaure|Le phénix|La sirène
Quelle créature légendaire vit dans les neiges de l'Himalaya ?|Le yéti|Le centaure|Le cyclope|Le phénix|La sirène|Cerbère
Quelle divinité nordique porte un marteau ?|Thor|Loki|Odin|Anubis|Horus|Osiris
Quelle divinité nordique est maître de la ruse ?|Loki|Thor|Odin|Anubis|Horus|Osiris
Dans la légende du roi Arthur, qui est l'enchanteur ?|Merlin|Lancelot|Arthur|Guenièvre|Morgane|Tristan
Dans la légende du roi Arthur, qui retire l'épée du rocher ?|Arthur|Lancelot|Merlin|Guenièvre|Morgane|Tristan
Dans la légende du roi Arthur, qui est le chevalier du Lac ?|Lancelot|Merlin|Arthur|Guenièvre|Morgane|Tristan
`,`
Dans la mythologie grecque, qui est le dieu de la guerre ?|Arès|Apollon|Héphaïstos|Déméter|Dionysos|Artémis
Dans la mythologie grecque, qui est le messager des dieux ?|Hermès|Artémis|Apollon|Arès|Déméter|Dionysos
Dans la mythologie grecque, qui est le dieu du vin ?|Dionysos|Héphaïstos|Déméter|Arès|Artémis|Hermès
Dans la mythologie grecque, qui est le dieu forgeron ?|Héphaïstos|Hermès|Dionysos|Déméter|Artémis|Apollon
Dans la mythologie grecque, qui est la déesse de la chasse ?|Artémis|Apollon|Arès|Dionysos|Héphaïstos|Déméter
Dans la mythologie grecque, qui est le dieu des arts et de la lumière ?|Apollon|Dionysos|Héphaïstos|Niké|Hermès|Artémis
Dans la mythologie grecque, qui est la déesse des moissons ?|Déméter|Hermès|Apollon|Arès|Artémis|Héphaïstos
Dans la mythologie grecque, qui est la déesse de la victoire ?|Niké|Apollon|Déméter|Héphaïstos|Hermès|Dionysos
Quel est le nom romain d'Hermès ?|Mercure|Minerve|Bacchus|Diane|Vulcain|Junon
Quel est le nom romain de Dionysos ?|Bacchus|Junon|Vulcain|Diane|Mercure|Minerve
Quel est le nom romain d'Artémis ?|Diane|Minerve|Pluton|Bacchus|Junon|Vulcain
Quel est le nom romain d'Héra ?|Junon|Diane|Minerve|Mercure|Bacchus|Pluton
Quel est le nom romain d'Athéna ?|Minerve|Vulcain|Junon|Mercure|Diane|Bacchus
Quel est le nom romain d'Héphaïstos ?|Vulcain|Junon|Minerve|Bacchus|Diane|Pluton
Quel est le nom romain d'Hadès ?|Pluton|Mercure|Bacchus|Minerve|Vulcain|Junon
Quel personnage des mythes grecs tue le Minotaure ?|Thésée|Midas|Sisyphe|Persée|Prométhée|Jason
Quel personnage des mythes grecs tranche la tête de Méduse ?|Persée|Jason|Sisyphe|Œdipe|Atlas|Midas
Quel personnage des mythes grecs vole le feu aux dieux ?|Prométhée|Œdipe|Persée|Midas|Jason|Orphée
Quel personnage des mythes grecs porte la voûte céleste ?|Atlas|Œdipe|Orphée|Midas|Sisyphe|Thésée
Quel personnage des mythes grecs pousse un rocher sans fin ?|Sisyphe|Jason|Œdipe|Persée|Prométhée|Atlas
Quel personnage des mythes grecs cherche la Toison d'or ?|Jason|Thésée|Œdipe|Orphée|Prométhée|Atlas
Quel personnage des mythes grecs va chercher Eurydice aux Enfers ?|Orphée|Jason|Persée|Atlas|Thésée|Sisyphe
Quel personnage des mythes grecs résout l'énigme du Sphinx ?|Œdipe|Jason|Persée|Prométhée|Atlas|Midas
Quel personnage des mythes grecs change en or tout ce qu'il touche ?|Midas|Œdipe|Orphée|Persée|Jason|Thésée
Quelle créature légendaire est mi-aigle, mi-lion ?|Le griffon|L'hydre|Le satyre|Le golem|Le sphinx|Le kraken
Quelle créature légendaire a des têtes qui repoussent ?|L'hydre|Le kraken|Le golem|Le griffon|Le sphinx|Le satyre
Quelle créature légendaire est mi-homme, mi-bouc ?|Le satyre|Le golem|L'hydre|Le sphinx|Le griffon|Le kraken
Quelle créature légendaire est une statue d'argile animée à Prague ?|Le golem|Le sphinx|L'hydre|Le griffon|Le satyre|Le kraken
Quelle créature légendaire est un monstre marin de Scandinavie ?|Le kraken|Le sphinx|L'hydre|Le satyre|Le griffon|Le golem
Quelle créature légendaire a un corps de lion et une tête humaine ?|Le sphinx|Le golem|Le satyre|L'hydre|Le griffon|Le kraken
Quelle divinité nordique est borgne et règne sur les Ases ?|Odin|Ganesh|Horus|Osiris|Anubis|Thor
Quelle divinité égyptienne a une tête de chacal ?|Anubis|Odin|Ganesh|Osiris|Horus|Thor
Quelle divinité égyptienne a une tête de faucon et venge son père ?|Horus|Osiris|Odin|Anubis|Ganesh|Thor
Quelle divinité égyptienne est ressuscitée par Isis ?|Osiris|Horus|Odin|Ganesh|Anubis|Thor
Quelle divinité hindoue a une tête d'éléphant ?|Ganesh|Horus|Odin|Osiris|Anubis|Thor
Dans la légende du roi Arthur, qui est l'épouse du roi ?|Guenièvre|Tristan|Morgane|Merlin|Arthur|Lancelot
Dans la légende du roi Arthur, qui est la demi-sœur magicienne du roi ?|Morgane|Guenièvre|Tristan|Merlin|Arthur|Lancelot
Dans la légende du roi Arthur, qui aime Iseut ?|Tristan|Morgane|Guenièvre|Merlin|Arthur|Lancelot
`,`
Dans la mythologie grecque, qui est la déesse du foyer ?|Hestia|Iris|Thanatos|Hypnos|Pan|Nyx
Dans la mythologie grecque, qui est le dieu du sommeil ?|Hypnos|Hestia|Pan|Iris|Thanatos|Némésis
Dans la mythologie grecque, qui est la déesse de la vengeance ?|Némésis|Thanatos|Hypnos|Iris|Hestia|Pan
Dans la mythologie grecque, qui est la messagère associée à l'arc-en-ciel ?|Iris|Némésis|Hestia|Nyx|Pan|Hypnos
Dans la mythologie grecque, qui est le dieu des bergers, mi-bouc ?|Pan|Hypnos|Iris|Hestia|Némésis|Thanatos
Dans la mythologie grecque, qui est la personnification de la mort ?|Thanatos|Pan|Hypnos|Némésis|Nyx|Iris
Dans la mythologie grecque, qui est la déesse de la nuit ?|Nyx|Némésis|Hestia|Thanatos|Pan|Iris
Quel est le nom romain de Déméter ?|Cérès|Vesta|Saturne|Victoria|Proserpine|Mercure
Quel est le nom romain d'Hestia ?|Vesta|Saturne|Victoria|Proserpine|Cérès|Mercure
Quel est le nom romain de Cronos ?|Saturne|Victoria|Vesta|Proserpine|Cérès|Mercure
Quel est le nom romain de Perséphone ?|Proserpine|Saturne|Victoria|Cérès|Vesta|Mercure
Quel est le nom romain de Niké ?|Victoria|Proserpine|Cérès|Vesta|Saturne|Mercure
Quel personnage des mythes grecs construit le Labyrinthe ?|Dédale|Énée|Cassandre|Tantale|Éole|Bellérophon
Quel personnage des mythes grecs est condamné à une faim et une soif éternelles ?|Tantale|Cassandre|Arachné|Dédale|Énée|Éole
Quel personnage des mythes grecs dompte Pégase et tue la Chimère ?|Bellérophon|Arachné|Tantale|Dédale|Cassandre|Énée
Quel personnage des mythes grecs fuit Troie et mène aux origines de Rome ?|Énée|Cassandre|Arachné|Bellérophon|Tantale|Dédale
Quel personnage des mythes grecs prédit l'avenir sans être crue ?|Cassandre|Bellérophon|Éole|Tantale|Dédale|Arachné
Quel personnage des mythes grecs est maître des vents ?|Éole|Énée|Tantale|Arachné|Bellérophon|Cassandre
Quel personnage des mythes grecs est changée en araignée ?|Arachné|Bellérophon|Dédale|Tantale|Énée|Cassandre
Quelle créature légendaire tue d'un seul regard ?|Le basilic|La harpie|La chimère|Fenrir|Mélusine|Le griffon
Quelle créature légendaire est mi-lion, mi-chèvre, avec une queue de serpent ?|La chimère|Mélusine|Fenrir|La harpie|Le basilic|Le griffon
Quelle créature légendaire est mi-femme, mi-oiseau et vole la nourriture ?|La harpie|Fenrir|Le basilic|Mélusine|La chimère|Le griffon
Quelle créature légendaire est une fée bâtisseuse à queue de serpent ?|Mélusine|La chimère|La harpie|Fenrir|Le basilic|Le griffon
Quelle créature légendaire est un loup géant de la mythologie nordique ?|Fenrir|La chimère|Le basilic|Mélusine|La harpie|Le griffon
Quelle divinité égyptienne a une tête de chat ?|Bastet|Taranis|Balder|Shiva|Thot|Quetzalcóatl
Quelle divinité égyptienne a une tête d'ibis ?|Thot|Balder|Bastet|Quetzalcóatl|Taranis|Shiva
Quelle divinité aztèque est un serpent à plumes ?|Quetzalcóatl|Balder|Thot|Taranis|Bastet|Shiva
Quelle divinité hindoue danse et détruit le monde ?|Shiva|Thot|Bastet|Quetzalcóatl|Balder|Taranis
Quelle divinité gauloise lance le tonnerre ?|Taranis|Bastet|Balder|Thot|Quetzalcóatl|Shiva
Quelle divinité nordique meurt à cause du gui ?|Balder|Taranis|Shiva|Bastet|Thot|Quetzalcóatl
Dans la légende du roi Arthur, qui blesse mortellement le roi ?|Mordred|Uther Pendragon|Galaad|Guenièvre|Morgane|Tristan
Dans la légende du roi Arthur, qui est assez pur pour trouver le Graal ?|Galaad|Uther Pendragon|Mordred|Guenièvre|Morgane|Tristan
Dans la légende du roi Arthur, qui est le père du roi ?|Uther Pendragon|Galaad|Mordred|Guenièvre|Morgane|Tristan
`],
inv: [`
Qui a inventé ou mis au point l'imprimerie à caractères mobiles en Europe ?|Gutenberg|Thomas Edison|Samuel Morse|Louis Braille|Les frères Wright|Graham Bell
Qui a inventé ou mis au point la dynamite ?|Alfred Nobel|Thomas Edison|Gutenberg|Graham Bell|Louis Braille|Samuel Morse
Qui a inventé ou mis au point le cinématographe ?|Les frères Lumière|Alfred Nobel|Thomas Edison|Les frères Montgolfier|Ernő Rubik|Samuel Morse
Qui a inventé ou mis au point le ballon à air chaud ?|Les frères Montgolfier|Louis Braille|Graham Bell|Les frères Wright|Ernő Rubik|Les frères Lumière
Qui a inventé ou mis au point l'alphabet en points pour aveugles ?|Louis Braille|Graham Bell|Ernő Rubik|Thomas Edison|Les frères Wright|Les frères Montgolfier
Qui a inventé ou mis au point un code de points et de traits ?|Samuel Morse|Les frères Montgolfier|Gutenberg|Thomas Edison|Graham Bell|Les frères Wright
Qui a inventé ou mis au point le téléphone, breveté en 1876 ?|Graham Bell|Les frères Lumière|Thomas Edison|Ernő Rubik|Samuel Morse|Les frères Wright
Qui a inventé ou mis au point l'ampoule électrique commercialisée ?|Thomas Edison|Gutenberg|Samuel Morse|Ernő Rubik|Les frères Lumière|Les frères Montgolfier
Qui a inventé ou mis au point le célèbre cube casse-tête ?|Ernő Rubik|Louis Braille|Les frères Lumière|Samuel Morse|Les frères Montgolfier|Gutenberg
Qui a inventé ou mis au point le premier avion à moteur qui vole vraiment ?|Les frères Wright|Ernő Rubik|Louis Braille|Gutenberg|Graham Bell|Alfred Nobel
Quelle marque fabrique ou a créé l'iPhone ?|Apple|Nintendo|Sony|Microsoft|Samsung|Airbus
Quelle marque fabrique ou a créé Windows ?|Microsoft|Boeing|Apple|Renault|Sony|Citroën
Quelle marque fabrique ou a créé la PlayStation ?|Sony|Renault|Nintendo|Citroën|Samsung|Airbus
Quelle marque fabrique ou a créé le Galaxy S ?|Samsung|Renault|Sony|Citroën|Nintendo|Apple
Quelle marque fabrique ou a créé la console Switch ?|Nintendo|Microsoft|Volkswagen|Renault|Apple|Samsung
Quelle marque fabrique ou a créé la Twingo ?|Renault|Sony|Samsung|Volkswagen|Citroën|Microsoft
Quelle marque fabrique ou a créé la 2CV ?|Citroën|Airbus|Renault|Microsoft|Volkswagen|Apple
Quelle marque fabrique ou a créé la Coccinelle ?|Volkswagen|Nintendo|Renault|Citroën|Boeing|Apple
Quelle marque fabrique ou a créé l'avion A380 ?|Airbus|Apple|Renault|Boeing|Sony|Nintendo
Quelle marque fabrique ou a créé l'avion 747 ?|Boeing|Renault|Nintendo|Microsoft|Samsung|Volkswagen
Quel appareil sert à imprimer des documents ?|L'imprimante|Le scanner|Le routeur|Le clavier|La souris|Le vidéoprojecteur
Que mange Pac-Man ?|Des pastilles|Des champignons|Des briques|Des étoiles|Des pièces|Des œufs
Quel véhicule roule sur deux rails ?|Le train|Le camion|L'hélicoptère|Le vélo|Le ferry|Le scooter
Quel objet indique le nord ?|La boussole|Le sextant|Le baromètre|Le compas à dessin|La longue-vue|Le métronome
`,`
Qui a inventé ou mis au point le World Wide Web ?|Tim Berners-Lee|Joseph Jacquard|Alessandro Volta|Guglielmo Marconi|Blaise Pascal|Benjamin Franklin
Qui a inventé ou mis au point la pile électrique ?|Alessandro Volta|Roland Moreno|Blaise Pascal|Guglielmo Marconi|Edward Jenner|René Laennec
Qui a inventé ou mis au point le paratonnerre ?|Benjamin Franklin|Adolphe Sax|Blaise Pascal|Guglielmo Marconi|René Laennec|Alessandro Volta
Qui a inventé ou mis au point la télégraphie sans fil ?|Guglielmo Marconi|Tim Berners-Lee|Alessandro Volta|Nicéphore Niépce|Benjamin Franklin|Blaise Pascal
Qui a inventé ou mis au point le stéthoscope ?|René Laennec|Blaise Pascal|Adolphe Sax|Alessandro Volta|Joseph Jacquard|Guglielmo Marconi
Qui a inventé ou mis au point une machine à calculer en 1642 ?|Blaise Pascal|Joseph Jacquard|Adolphe Sax|Alessandro Volta|Tim Berners-Lee|René Laennec
Qui a inventé ou mis au point la carte à puce ?|Roland Moreno|Blaise Pascal|Adolphe Sax|Nicéphore Niépce|Joseph Jacquard|Benjamin Franklin
Qui a inventé ou mis au point le métier à tisser à cartes perforées ?|Joseph Jacquard|Adolphe Sax|Roland Moreno|Benjamin Franklin|Alessandro Volta|Nicéphore Niépce
Qui a inventé ou mis au point le saxophone ?|Adolphe Sax|Joseph Jacquard|Tim Berners-Lee|René Laennec|Guglielmo Marconi|Alessandro Volta
Qui a inventé ou mis au point la première photographie ?|Nicéphore Niépce|Guglielmo Marconi|Adolphe Sax|Benjamin Franklin|Blaise Pascal|Edward Jenner
Qui a inventé ou mis au point le vaccin contre la variole ?|Edward Jenner|Guglielmo Marconi|Joseph Jacquard|Adolphe Sax|Roland Moreno|René Laennec
Quelle marque fabrique ou a créé Photoshop ?|Adobe|3M|Alstom|Dassault|Sega|Amazon
Quelle marque fabrique ou a créé le Post-it ?|3M|Adobe|Amazon|Ford|Nvidia|Sega
Quelle marque fabrique ou a créé la Mustang ?|Ford|Porsche|3M|Dassault|Amazon|Nvidia
Quelle marque fabrique ou a créé les cartes GeForce ?|Nvidia|Alstom|Adobe|Amazon|Dassault|3M
Quelle marque fabrique ou a créé la liseuse Kindle ?|Amazon|Porsche|Ford|Nvidia|3M|Sega
Quelle marque fabrique ou a créé la Megadrive ?|Sega|Amazon|Nvidia|Porsche|Dassault|Alstom
Quelle marque fabrique ou a créé le Rafale ?|Dassault|Sega|Adobe|Porsche|3M|Amazon
Quelle marque fabrique ou a créé le TGV ?|Alstom|3M|Amazon|Porsche|Nvidia|Adobe
Quelle marque fabrique ou a créé la 911 ?|Porsche|Amazon|Dassault|Nvidia|Alstom|Adobe
~Que signifie le sigle GPS ?|Global Positioning System|Portable Document Format|Quick Response|Virtual Private Network|Short Message Service|Universal Serial Bus
~Que signifie le sigle USB ?|Universal Serial Bus|Virtual Private Network|Short Message Service|Portable Document Format|Global Positioning System|Quick Response
~Que signifie le sigle SMS ?|Short Message Service|Portable Document Format|Global Positioning System|Virtual Private Network|Quick Response|Universal Serial Bus
~Que signifie le sigle PDF ?|Portable Document Format|Universal Serial Bus|Global Positioning System|Quick Response|Virtual Private Network|Short Message Service
~Que signifie le sigle VPN ?|Virtual Private Network|Short Message Service|Universal Serial Bus|Global Positioning System|Quick Response|Portable Document Format
~Que signifie le sigle QR, dans « QR code » ?|Quick Response|Portable Document Format|Virtual Private Network|Universal Serial Bus|Short Message Service|Global Positioning System
En quelle année est sorti le premier iPhone ?|2007|2019|1995|2008|2022|2002
En quelle année Facebook a-t-il été lancé ?|2004|2009|2011|2002|2008|2005
En quelle année le tunnel sous la Manche a-t-il été inauguré ?|1994|1991|1999|2009|1984|1998
`,`
Qui a inventé ou mis au point le stylo à bille moderne ?|László Bíró|George de Mestral|Wilhelm Röntgen|Elisha Otis|Barthélemy Thimonnier|Wallace Carothers
Qui a inventé ou mis au point la conserve alimentaire ?|Nicolas Appert|László Bíró|Elisha Otis|Barthélemy Thimonnier|Alexeï Pajitnov|George de Mestral
Qui a inventé ou mis au point l'ascenseur à frein de sécurité ?|Elisha Otis|László Bíró|George de Mestral|Nicolas Appert|Barthélemy Thimonnier|Linus Torvalds
Qui a inventé ou mis au point le noyau Linux ?|Linus Torvalds|Wallace Carothers|László Bíró|Elisha Otis|George de Mestral|Nicolas Appert
Qui a inventé ou mis au point le Velcro ?|George de Mestral|Alexeï Pajitnov|Elisha Otis|László Bíró|Wilhelm Röntgen|Wallace Carothers
Qui a inventé ou mis au point les rayons X ?|Wilhelm Röntgen|Alexeï Pajitnov|Nicolas Appert|Elisha Otis|László Bíró|George de Mestral
Qui a inventé ou mis au point le jeu Tetris ?|Alexeï Pajitnov|Elisha Otis|László Bíró|Wallace Carothers|Linus Torvalds|Wilhelm Röntgen
Qui a inventé ou mis au point le nylon ?|Wallace Carothers|Wilhelm Röntgen|Barthélemy Thimonnier|Elisha Otis|László Bíró|Alexeï Pajitnov
Qui a inventé ou mis au point une machine à coudre dès 1830 ?|Barthélemy Thimonnier|Wallace Carothers|Nicolas Appert|Elisha Otis|Alexeï Pajitnov|Wilhelm Röntgen
Quelle marque fabrique ou a créé le ThinkPad à l'origine ?|IBM|Leitz|Sun Microsystems|Fender|Lamborghini|Piaggio
Quelle marque fabrique ou a créé le langage Java ?|Sun Microsystems|Fender|Piaggio|Leitz|Intel|Lamborghini
Quelle marque fabrique ou a créé la Vespa ?|Piaggio|Leitz|Intel|Lamborghini|IBM|Fender
Quelle marque fabrique ou a créé la guitare Stratocaster ?|Fender|Piaggio|Sun Microsystems|Lamborghini|Leitz|IBM
Quelle marque fabrique ou a créé la Countach ?|Lamborghini|Sun Microsystems|Fender|Intel|Piaggio|IBM
Quelle marque fabrique ou a créé l'appareil photo Leica ?|Leitz|IBM|Sun Microsystems|Intel|Piaggio|Lamborghini
Quelle marque fabrique ou a créé le processeur Pentium ?|Intel|Leitz|IBM|Piaggio|Fender|Sun Microsystems
~Que signifie le sigle URL ?|Uniform Resource Locator|Light-Emitting Diode|Subscriber Identity Module|HyperText Markup Language|Central Processing Unit|Random Access Memory
~Que signifie le sigle HTML ?|HyperText Markup Language|Subscriber Identity Module|Random Access Memory|Uniform Resource Locator|Central Processing Unit|Light-Emitting Diode
~Que signifie le sigle RAM ?|Random Access Memory|Central Processing Unit|HyperText Markup Language|Light-Emitting Diode|Subscriber Identity Module|Uniform Resource Locator
~Que signifie le sigle SIM, dans « carte SIM » ?|Subscriber Identity Module|Random Access Memory|HyperText Markup Language|Light-Emitting Diode|Central Processing Unit|Uniform Resource Locator
~Que signifie le sigle CPU ?|Central Processing Unit|Random Access Memory|Light-Emitting Diode|Subscriber Identity Module|Uniform Resource Locator|HyperText Markup Language
~Que signifie le sigle LED ?|Light-Emitting Diode|HyperText Markup Language|Uniform Resource Locator|Subscriber Identity Module|Central Processing Unit|Random Access Memory
En quelle année Wikipédia a-t-elle été lancée ?|2001|2002|1996|2006|2011|2013
En quelle année le premier TGV a-t-il transporté des voyageurs ?|1981|1985|1996|1976|1983|1980
En quelle année le Concorde a-t-il fait son premier vol ?|1969|1973|1970|1959|1967|1968
En quelle année est sorti le premier Walkman ?|1979|1964|1976|1980|1991|1969
`],
mus: [`
Quel artiste ou quel groupe a chanté « Billie Jean » ?|Michael Jackson|Madonna|John Lennon|Adele|Billie Eilish|Beyoncé
Quel artiste ou quel groupe a chanté « Let It Be » ?|The Beatles|John Lennon|Bob Marley|Coldplay|Ed Sheeran|Billie Eilish
Quel artiste ou quel groupe a chanté « Like a Virgin » ?|Madonna|AC/DC|Prince|Ed Sheeran|Michael Jackson|The Beatles
Quel artiste ou quel groupe a chanté « Purple Rain » ?|Prince|Adele|Coldplay|Rihanna|The Rolling Stones|Madonna
Quel artiste ou quel groupe a chanté « Imagine » ?|John Lennon|The Rolling Stones|Ed Sheeran|Bob Marley|Adele|Michael Jackson
Quel artiste ou quel groupe a chanté « Rolling in the Deep » ?|Adele|Ed Sheeran|John Lennon|Madonna|The Rolling Stones|Bob Marley
Quel artiste ou quel groupe a chanté « Shape of You » ?|Ed Sheeran|Coldplay|Billie Eilish|Bob Marley|Prince|John Lennon
Quel artiste ou quel groupe a chanté « Umbrella » ?|Rihanna|Madonna|Ed Sheeran|John Lennon|The Rolling Stones|Beyoncé
Quel artiste ou quel groupe a chanté « Halo » ?|Beyoncé|Madonna|AC/DC|Rihanna|Michael Jackson|Billie Eilish
Quel artiste ou quel groupe a chanté « Highway to Hell » ?|AC/DC|Michael Jackson|John Lennon|Coldplay|Bob Marley|The Rolling Stones
Quel artiste ou quel groupe a chanté « No Woman, No Cry » ?|Bob Marley|John Lennon|Michael Jackson|Billie Eilish|Ed Sheeran|Madonna
Quel artiste ou quel groupe a chanté « Viva la Vida » ?|Coldplay|The Rolling Stones|Prince|AC/DC|Ed Sheeran|Rihanna
Quel artiste ou quel groupe a chanté « Bad Guy » ?|Billie Eilish|Madonna|Coldplay|John Lennon|Adele|Michael Jackson
Quel artiste ou quel groupe a chanté « Satisfaction » ?|The Rolling Stones|Prince|Rihanna|Billie Eilish|Michael Jackson|John Lennon
Qui chante « La Bohème » ?|Charles Aznavour|Claude François|Renaud|Joe Dassin|France Gall|Georges Brassens
Qui chante « Non, je ne regrette rien » ?|Édith Piaf|Joe Dassin|Jean-Jacques Goldman|Renaud|Charles Aznavour|Francis Cabrel
Qui chante « Les Lacs du Connemara » ?|Michel Sardou|Jean-Jacques Goldman|Gims|Angèle|Renaud|Charles Aznavour
Qui chante « Mistral gagnant » ?|Renaud|Aya Nakamura|Dalida|Georges Brassens|France Gall|Joe Dassin
Qui chante « Laissez-moi danser » ?|Dalida|Michel Sardou|Georges Brassens|Jean-Jacques Goldman|Angèle|Renaud
Qui chante « Je l'aime à mourir » ?|Francis Cabrel|Michel Sardou|Aya Nakamura|France Gall|Georges Brassens|Charles Aznavour
Qui chante « Balance ton quoi » ?|Angèle|Michel Sardou|France Gall|Dalida|Charles Aznavour|Édith Piaf
Qui chante « Djadja » ?|Aya Nakamura|Michel Sardou|Charles Aznavour|Renaud|Angèle|Francis Cabrel
Qui chante « Envole-moi » ?|Jean-Jacques Goldman|France Gall|Georges Brassens|Charles Aznavour|Renaud|Dalida
Qui chante « Résiste » ?|France Gall|Angèle|Joe Dassin|Charles Aznavour|Claude François|Jean-Jacques Goldman
Qui chante « Comme d'habitude » ?|Claude François|Charles Aznavour|Aya Nakamura|Georges Brassens|Angèle|Renaud
Qui chante « L'Été indien » ?|Joe Dassin|Renaud|Édith Piaf|Michel Sardou|Charles Aznavour|Georges Brassens
Qui chante « Bella » ?|Gims|France Gall|Aya Nakamura|Claude François|Charles Aznavour|Georges Brassens
Qui chante « Les Copains d'abord » ?|Georges Brassens|Édith Piaf|Aya Nakamura|France Gall|Gims|Michel Sardou
De quel instrument joue ou jouait surtout Jimi Hendrix ?|La guitare|La trompette|La batterie|L'accordéon|Le piano|La basse
De quel instrument joue ou jouait surtout Frédéric Chopin ?|Le piano|L'accordéon|La trompette|La guitare|La batterie|La basse
De quel instrument joue ou jouait surtout Ringo Starr ?|La batterie|La guitare|Le piano|La trompette|L'accordéon|La basse
De quel instrument joue ou jouait surtout Louis Armstrong ?|La trompette|La batterie|La guitare|Le piano|L'accordéon|La basse
De quel instrument joue ou jouait surtout Yvette Horner ?|L'accordéon|La guitare|Le piano|La trompette|La batterie|La basse
Qui a composé La Marseillaise ?|Rouget de Lisle|Mozart|Beethoven|Verdi|Tchaïkovski|Rossini
Qui a composé la Lettre à Élise ?|Beethoven|Rouget de Lisle|Mozart|Verdi|Tchaïkovski|Rossini
Qui a composé La Petite Musique de nuit ?|Mozart|Beethoven|Rouget de Lisle|Verdi|Tchaïkovski|Rossini
`,`
Quel artiste ou quel groupe a chanté « Hotel California » ?|Eagles|A-ha|The Weeknd|Deep Purple|Led Zeppelin|Radiohead
Quel artiste ou quel groupe a chanté « Wonderwall » ?|Oasis|The Cranberries|Deep Purple|Pink Floyd|Toto|Radiohead
Quel artiste ou quel groupe a chanté « Another Brick in the Wall » ?|Pink Floyd|The Cranberries|Toto|The Weeknd|A-ha|Radiohead
Quel artiste ou quel groupe a chanté « Stairway to Heaven » ?|Led Zeppelin|The Police|Pink Floyd|A-ha|Radiohead|David Bowie
Quel artiste ou quel groupe a chanté « Smoke on the Water » ?|Deep Purple|Eagles|David Bowie|Pink Floyd|The Weeknd|Oasis
Quel artiste ou quel groupe a chanté « Space Oddity » ?|David Bowie|Oasis|The Police|U2|Eagles|The Cranberries
Quel artiste ou quel groupe a chanté « Every Breath You Take » ?|The Police|U2|Eagles|A-ha|The Cranberries|The Weeknd
Quel artiste ou quel groupe a chanté « Africa » ?|Toto|Deep Purple|Led Zeppelin|The Weeknd|The Cranberries|Pink Floyd
Quel artiste ou quel groupe a chanté « With or Without You » ?|U2|The Cranberries|Pink Floyd|Deep Purple|Eagles|Toto
Quel artiste ou quel groupe a chanté « Creep » ?|Radiohead|Oasis|Led Zeppelin|The Weeknd|Pink Floyd|The Police
Quel artiste ou quel groupe a chanté « Zombie » ?|The Cranberries|A-ha|The Police|Led Zeppelin|Toto|The Weeknd
Quel artiste ou quel groupe a chanté « Take On Me » ?|A-ha|The Cranberries|U2|Eagles|The Police|Pink Floyd
Quel artiste ou quel groupe a chanté « Blinding Lights » ?|The Weeknd|Led Zeppelin|Toto|Eagles|Deep Purple|David Bowie
Qui chante « L'Aventurier » ?|Indochine|Mylène Farmer|Indila|Alain Bashung|Charles Trenet|Alain Souchon
Qui chante « Dernière danse » ?|Indila|Mylène Farmer|Léo Ferré|Alain Bashung|Nino Ferrer|Christophe
Qui chante « Foule sentimentale » ?|Alain Souchon|Indochine|Christophe|Indila|Mylène Farmer|Serge Gainsbourg
Qui chante « La Javanaise » ?|Serge Gainsbourg|Christophe|Barbara|Charles Trenet|Indochine|Nino Ferrer
Qui chante « Avec le temps » ?|Léo Ferré|Indila|Alain Bashung|Barbara|Mylène Farmer|Jean Ferrat
Qui chante « La Montagne » ?|Jean Ferrat|Nino Ferrer|Alain Souchon|Christophe|Serge Gainsbourg|Léo Ferré
Qui chante « Aline » ?|Christophe|Mylène Farmer|Jean Ferrat|Alain Souchon|Charles Trenet|Léo Ferré
Qui chante « Boum ! » ?|Charles Trenet|Christophe|Alain Souchon|Indochine|Léo Ferré|Alain Bashung
Qui chante « Göttingen » ?|Barbara|Serge Gainsbourg|Alain Bashung|Nino Ferrer|Jean Ferrat|Christophe
Qui chante « Le Sud » ?|Nino Ferrer|Léo Ferré|Jean Ferrat|Indila|Serge Gainsbourg|Indochine
Qui chante « Osez Joséphine » ?|Alain Bashung|Indila|Indochine|Mylène Farmer|Nino Ferrer|Christophe
Qui chante « Libertine » ?|Mylène Farmer|Nino Ferrer|Indila|Jean Ferrat|Indochine|Christophe
De quel instrument joue ou jouait surtout Paul McCartney dans les Beatles ?|La basse|La guitare|La trompette|Le violon|Le piano|La batterie
De quel instrument joue ou jouait surtout Niccolò Paganini ?|Le violon|La trompette|La guitare|La basse|Le piano|La batterie
De quel instrument joue ou jouait surtout Miles Davis ?|La trompette|Le violon|La guitare|La basse|Le piano|La batterie
De quel instrument joue ou jouait surtout Django Reinhardt ?|La guitare|Le violon|La basse|La trompette|Le piano|La batterie
Qui a composé La Traviata ?|Verdi|Saint-Saëns|Johann Strauss|Tchaïkovski|Prokofiev|Rossini
Qui a composé Casse-Noisette ?|Tchaïkovski|Verdi|Rossini|Johann Strauss|Prokofiev|Saint-Saëns
Qui a composé Le Barbier de Séville ?|Rossini|Tchaïkovski|Johann Strauss|Saint-Saëns|Verdi|Prokofiev
Qui a composé Le Carnaval des animaux ?|Saint-Saëns|Tchaïkovski|Rossini|Verdi|Johann Strauss|Prokofiev
Qui a composé Pierre et le Loup ?|Prokofiev|Tchaïkovski|Verdi|Johann Strauss|Saint-Saëns|Rossini
Qui a composé Le Beau Danube bleu ?|Johann Strauss|Prokofiev|Verdi|Rossini|Tchaïkovski|Saint-Saëns
`,`
Quel artiste ou quel groupe a chanté « Sweet Dreams » ?|Eurythmics|Bruce Springsteen|Depeche Mode|The Clash|Fleetwood Mac|R.E.M.
Quel artiste ou quel groupe a chanté « Losing My Religion » ?|R.E.M.|The Clash|The Who|Eurythmics|Fleetwood Mac|New Order
Quel artiste ou quel groupe a chanté « Born to Run » ?|Bruce Springsteen|The Who|New Order|Depeche Mode|The Clash|Fleetwood Mac
Quel artiste ou quel groupe a chanté « London Calling » ?|The Clash|R.E.M.|Depeche Mode|New Order|Eurythmics|The Who
Quel artiste ou quel groupe a chanté « Blue Monday » ?|New Order|The Clash|Depeche Mode|Bruce Springsteen|Eurythmics|Fleetwood Mac
Quel artiste ou quel groupe a chanté « Enjoy the Silence » ?|Depeche Mode|The Clash|Fleetwood Mac|Bruce Springsteen|The Who|R.E.M.
Quel artiste ou quel groupe a chanté « Go Your Own Way » ?|Fleetwood Mac|The Who|R.E.M.|Bruce Springsteen|The Clash|New Order
Quel artiste ou quel groupe a chanté « Baba O'Riley » ?|The Who|Bruce Springsteen|The Clash|Depeche Mode|Fleetwood Mac|New Order
Qui chante « Caravane » ?|Raphael|Clara Luciani|Noir Désir|Claudio Capéo|Christine and the Queens|Jacques Brel
Qui chante « Né quelque part » ?|Maxime Le Forestier|Raphael|Noir Désir|Jacques Brel|Clara Luciani|Claudio Capéo
Qui chante « L'Homme pressé » ?|Noir Désir|Christine and the Queens|Claudio Capéo|Jacques Brel|Raphael|Maxime Le Forestier
Qui chante « Saint Claude » ?|Christine and the Queens|Jacques Brel|Noir Désir|Clara Luciani|Claudio Capéo|Maxime Le Forestier
Qui chante « Un homme debout » ?|Claudio Capéo|Noir Désir|Raphael|Clara Luciani|Maxime Le Forestier|Christine and the Queens
Qui chante « La Grenade » ?|Clara Luciani|Christine and the Queens|Jacques Brel|Claudio Capéo|Maxime Le Forestier|Noir Désir
Qui chante « Amsterdam, sur scène à l'Olympia » ?|Jacques Brel|Clara Luciani|Christine and the Queens|Raphael|Claudio Capéo|Noir Désir
De quel instrument joue ou jouait surtout Yo-Yo Ma ?|Le violoncelle|La harpe|Le violon|Le saxophone|La flûte traversière|Le sitar
De quel instrument joue ou jouait surtout Charlie Parker ?|Le saxophone|Le sitar|La flûte traversière|Le violoncelle|La harpe|Le violon
De quel instrument joue ou jouait surtout Jean-Pierre Rampal ?|La flûte traversière|Le sitar|Le violoncelle|La harpe|Le violon|Le saxophone
De quel instrument joue ou jouait surtout Lily Laskine ?|La harpe|Le violoncelle|Le violon|La flûte traversière|Le sitar|Le saxophone
De quel instrument joue ou jouait surtout Ravi Shankar ?|Le sitar|Le saxophone|La flûte traversière|Le violoncelle|La harpe|Le violon
De quel instrument joue ou jouait surtout Stéphane Grappelli ?|Le violon|La flûte traversière|Le saxophone|Le violoncelle|La harpe|Le sitar
Qui a composé Tosca ?|Puccini|Satie|Gershwin|Debussy|Haendel|Grieg
Qui a composé Le Sacre du printemps ?|Stravinsky|Satie|Gershwin|Paul Dukas|Puccini|Grieg
Qui a composé Clair de lune, dans la Suite bergamasque ?|Debussy|Satie|Stravinsky|Gershwin|Puccini|Bach
Qui a composé les Gymnopédies ?|Satie|Wagner|Debussy|Paul Dukas|Grieg|Bach
Qui a composé Le Messie ?|Haendel|Grieg|Paul Dukas|Stravinsky|Debussy|Wagner
Qui a composé L'Anneau du Nibelung ?|Wagner|Debussy|Puccini|Stravinsky|Satie|Paul Dukas
Qui a composé Rhapsody in Blue ?|Gershwin|Puccini|Stravinsky|Grieg|Satie|Paul Dukas
Qui a composé les Variations Goldberg ?|Bach|Haendel|Puccini|Stravinsky|Gershwin|Paul Dukas
Qui a composé Peer Gynt ?|Grieg|Paul Dukas|Haendel|Satie|Wagner|Debussy
Qui a composé L'Apprenti sorcier ?|Paul Dukas|Puccini|Grieg|Wagner|Satie|Haendel
`]
};
