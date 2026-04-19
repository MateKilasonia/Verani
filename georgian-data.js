// ═══════════════════════════════════════════════════════
// VERANI — ქართული კინოს მონაცემთა ბაზა
// Curated dataset: Georgian films, directors, decades
// All descriptions in Georgian. TMDB IDs for poster/data.
// ═══════════════════════════════════════════════════════

const GEORGIAN_DATA = {

  // ──────────────────────────────────────────────────────
  // DIRECTORS
  // ──────────────────────────────────────────────────────
  directors: [
    {
      id: 'abuladze',
      name: 'თენგიზ აბულაძე',
      name_en: 'Tengiz Abuladze',
      years: '1924 – 1994',
      portrait_tmdb: null,
      role: 'ქართული კინოს ლეგენდა',
      bio: 'თენგიზ აბულაძე ქართული კინოს ისტორიის ყველაზე დიდი სახელია. მისი ტრილოგია — "ვედრება", "ნატვრის ხე" და "მონანიება" — განსაზღვრავს ქართულ კინოს მსოფლიო დონეზე. "მონანიება" (1984), სტალინიზმის ალეგორია, გახდა ერთ-ერთი ყველაზე გამბედავი ანტისაბჭოური ნამუშევარი კინოს ისტორიაში. ფილმი კანნის კინოფესტივალზე ჟიური პრემიის ლაურეატი გახდა.',
      awards: ['კანნის კინოფესტივალი — ჟიური პრემია (1987)', 'სახალხო არტისტი'],
      key_films: ['მონანიება', 'ნატვრის ხე', 'ვედრება'],
      tmdb_films: [11458, 44217, 340275]
    },
    {
      id: 'iosseliani',
      name: 'ოთარ იოსელიანი',
      name_en: 'Otar Iosseliani',
      years: '1934 – 2023',
      portrait_tmdb: null,
      role: 'პოეტური კინოს ოსტატი',
      bio: 'ოთარ იოსელიანი — ქართველი, რომელმაც ევროპული კინო შეცვალა. საფრანგეთში გადასული რეჟისორი ქართული პოეზიური ტრადიციის ევროპული ხელოვნებისთვის გადამუშავებით გახდა ცნობილი. მისი ფილმები — მსუბუქი, ირონიული, ადამიანური — ახლაც ითვლება ევროპული კინოს ეტალონად. ბერლინის კინოფესტივალზე "ვერცხლის დათვი" მიიღო.',
      awards: ['ბერლინის კინოფესტივალი — ვერცხლის დათვი', 'ვენეციის კინოფესტივალი — კომიტეტის სპეციალური პრემია'],
      key_films: ['იყო შაშვი მგალობელი', 'პასტორალი', 'Chantrapas'],
      tmdb_films: [381284, 454293]
    },
    {
      id: 'ekvtimishvili',
      name: 'ნანა ეკვტიმიშვილი',
      name_en: 'Nana Ekvtimishvili',
      years: '1978 –',
      portrait_tmdb: null,
      role: 'ახალი ტალღის ხმა',
      bio: 'ნანა ეკვტიმიშვილი — თანამედროვე ქართული კინოს ყველაზე მნიშვნელოვანი ხმა. მისი "გაზაფხული" (In Bloom, 2013) — 90-იანი წლების თბილისი, ორი გოგოს ამბავი, ომისა და სიღარიბის ჩრდილში — საერთაშორისო კრიტიკის ერთხმად პრიზიორი გახდა. "ჩემი ბედნიერი ოჯახი" (My Happy Family, 2017) Netflix-ის კატალოგში შეიყვანეს.',
      awards: ['ბერლინის კინოფესტივალი — FIPRESCI პრემია', 'Tribeca Film Festival — სცენარი'],
      key_films: ['გაზაფხული (In Bloom)', 'ჩემი ბედნიერი ოჯახი'],
      tmdb_films: [340275, 381284]
    },
    {
      id: 'kulumbegashvili',
      name: 'დეა კულუმბეგაშვილი',
      name_en: 'Dea Kulumbegashvili',
      years: '1986 –',
      portrait_tmdb: null,
      role: 'ახალი თაობის ლიდერი',
      bio: 'დეა კულუმბეგაშვილი — ახალი ქართული კინოს ყველაზე ძლიერი ხმა. მისი პირველი სრულმეტრაჟიანი ფილმი "დასაწყისი" (Beginning, 2020) სან-სებასტიანის კინოფესტივალზე ოთხ პრიზს — საუკეთესო ფილმი, რეჟისორი, მსახიობი, სცენარი — ფლობს. კოლუმბიის უნივერსიტეტში განათლებამიღებული რეჟისორი პატრიარქალური საზოგადოების, რელიგიისა და ქალობის თემებს იკვლევს.',
      awards: ['სან-სებასტიანი 2020 — ოქროს ჭინჭარი (საუკეთესო ფილმი)', 'სან-სებასტიანი — საუკეთესო რეჟისორი, მსახიობი, სცენარი', 'ვენეცია 2024 — ჟიური სპეციალური პრემია (April)'],
      key_films: ['დასაწყისი (Beginning)', 'აპრილი (April)'],
      tmdb_films: [809149]
    },
    {
      id: 'urushadze',
      name: 'ზაზა ურუშაძე',
      name_en: 'Zaza Urushadze',
      years: '1965 – 2019',
      portrait_tmdb: null,
      role: 'ადამიანობის ფილმი',
      bio: 'ზაზა ურუშაძე — რეჟისორი, რომელმაც ოსკარის ნომინაციამდე მიაღწია. "მანდარინები" (Tangerines, 2013) ესტონეთ-საქართველოს ერთობლივი პროექტია — მშვიდობის, ომისა და ადამიანობის შესახებ. ფილმი ოსკარზე ორი ქვეყნის ოფიციალური კანდიდატი გახდა — ეს პრეცედენტი კინოს ისტორიაში.',
      awards: ['ოსკარი — ნომინაცია (საუკეთესო უცხოენოვანი ფილმი, 2015)', 'Golden Globe — ნომინაცია'],
      key_films: ['მანდარინები (Tangerines)', 'Ak tendeba'],
      tmdb_films: [454293]
    },
    {
      id: 'akin',
      name: 'ლევან აკინი',
      name_en: 'Levan Akin',
      years: '1979 –',
      portrait_tmdb: null,
      role: 'შვედეთ-საქართველო',
      bio: 'ლევან აკინი — შვედეთში მცხოვრები ქართველი რეჟისორი. "და მიჩვენა სიო" (And Then We Danced, 2019) — ქართული ტრადიციული ცეკვისა და თავისუფლების ამბავი — კანნის ოფიციალურ სექციაში პრეზენტირდა. ფილმმა საქართველოში სულ სხვა სახის საუბრები გამოიწვია.',
      awards: ['კანნი 2019 — Un Certain Regard სექცია', 'ჩრდილოეთ ევროპის კინოპრემიები'],
      key_films: ['და მიჩვენა სიო (And Then We Danced)', 'Zaza'],
      tmdb_films: []
    },
    {
      id: 'shengelaia_giorgi',
      name: 'გიორგი შენგელაია',
      name_en: 'Giorgi Shengelaia',
      years: '1937 – 2021',
      portrait_tmdb: null,
      role: 'ოქროს ხანის ოსტატი',
      bio: 'გიორგი შენგელაია — ქართული კინოს "ოქროს ხანის" ერთ-ერთი ყველაზე მნიშვნელოვანი რეჟისორი. მისი "პიროსმანი" (1969) — ქართველი გენიალური მხატვრის შესახებ — ევროპული კინოს ისტორიაში შევიდა. ნიკოლოზ შენგელაიას ვაჟი.',
      awards: ['საბჭოთა სახელმწიფო პრემია', 'სახალხო არტისტი'],
      key_films: ['პიროსმანი', 'Sherekilebi (შერეკილები)'],
      tmdb_films: []
    },
    {
      id: 'ovashvili',
      name: 'გიორგი ოვაშვილი',
      name_en: 'George Ovashvili',
      years: '1963 –',
      portrait_tmdb: null,
      role: 'სამხრეთ კავკასიის ეპოსი',
      bio: 'გიორგი ოვაშვილი — რეჟისორი, რომელიც ისტორიის, ომისა და ბუნების თემებს ეძახის. "სიმინდის კუნძული" (Corn Island, 2014) — ოკუპირებულ ქართულ ტერიტორიაზე გადაღებული ფილმი — კარლოვი ვარის კინოფესტივალზე Crystal Globe-ით დაჯილდოვდა. ოსკარის შემოკლებულ სიაში მოხვდა.',
      awards: ['კარლოვი ვარი 2014 — Crystal Globe', 'ოსკარი — შემოკლებული სია'],
      key_films: ['სიმინდის კუნძული (Corn Island)', 'The Other Bank', 'Khibula'],
      tmdb_films: [270846]
    }
  ],

  // ──────────────────────────────────────────────────────
  // FILMS — curated with Georgian descriptions
  // ──────────────────────────────────────────────────────
  films: [
    {
      id: 'repentance',
      tmdb_id: 11458,
      title_ka: 'მონანიება',
      title_en: 'Repentance',
      year: 1984,
      director: 'თენგიზ აბულაძე',
      director_id: 'abuladze',
      decade: '1980s',
      genre_ka: 'დრამა · ალეგორია',
      runtime: 155,
      poster_path: '/mDfJG3LC3Dqb67AZ52x3Z0jU0uB.jpg',
      description_ka: 'ქართული კინოს უდიდესი შედევრი. ქალი, რომელიც მომაკვდინებელი ქალაქის მერის ცხედარს არ ასვენებს — ეს ალეგორია სტალინიზმის შესახებ ფარულად გადაიღეს 1984 წელს და 1986-მდე ეკრანს ვერ გამოვიდა. კანნის კინოფესტივალი, ჟიური პრემია. ფილმი, რომელმაც საბჭოთა კავშირი შეძრა.',
      significance: 'ქართული კინოს ყველაზე მნიშვნელოვანი ფილმი',
      awards: ['კანნი 1987 — ჟიური სპეციალური პრემია'],
      tags: ['Soviet Era', 'Political', 'Allegory', 'Must Watch']
    },
    {
      id: 'in-bloom',
      tmdb_id: 340275,
      title_ka: 'გაზაფხული',
      title_en: 'In Bloom',
      year: 2013,
      director: 'ნანა ეკვტიმიშვილი, სიმონ გროსი',
      director_id: 'ekvtimishvili',
      decade: '2010s',
      genre_ka: 'დრამა · Coming of Age',
      runtime: 102,
      poster_path: null,
      description_ka: 'ორი მეგობარი გოგო — 90-იანი წლების თბილისი, შიმშილი, ომი, მშობლების ალკოჰოლიზმი. ეს ფილმი ჩვენი ისტორიაა: ის, ვინც ამ ეპოქაში გაიზარდა, ამოიცნობს ყველა დეტალს. ბერლინის კინოფესტივალი, FIPRESCI პრემია.',
      significance: 'ახალი ქართული კინოს გარიჟრაჟი',
      awards: ['ბერლინი 2013 — FIPRESCI', 'Tribeca — სცენარის პრემია'],
      tags: ['New Georgian Wave', 'Tbilisi', '90s', 'Coming of Age']
    },
    {
      id: 'tangerines',
      tmdb_id: 454293,
      title_ka: 'მანდარინები',
      title_en: 'Tangerines',
      year: 2013,
      director: 'ზაზა ურუშაძე',
      director_id: 'urushadze',
      decade: '2010s',
      genre_ka: 'ომის დრამა',
      runtime: 87,
      poster_path: null,
      description_ka: 'აფხაზეთი, 1992. ხნიერი ესტონელი, ომი, ორი მტერი — ერთი სახლის ქვეშ. ადამიანობის შესახებ ფილმი, რომელმაც ოსკარის ნომინაციამდე მიაღწია ერთდროულად ორი ქვეყნიდან — ეს პრეცედენტი კინოს ისტორიაში არ ყოფილა. პოლიტიკის მიღმა — ადამიანი.',
      significance: 'ქართული კინოს ყველაზე ცნობილი ფილმი დასავლეთში',
      awards: ['ოსკარი 2015 — ნომინაცია', 'Golden Globe — ნომინაცია'],
      tags: ['War', 'Humanist', 'Abkhazia', 'Oscar Nominated']
    },
    {
      id: 'beginning',
      tmdb_id: 809149,
      title_ka: 'დასაწყისი',
      title_en: 'Beginning',
      year: 2020,
      director: 'დეა კულუმბეგაშვილი',
      director_id: 'kulumbegashvili',
      decade: '2020s',
      genre_ka: 'დრამა · ფსიქოლოგიური',
      runtime: 130,
      poster_path: null,
      description_ka: 'იეჰოვას მოწმეთა თემის ლიდერის ცოლი, ლაგოდეხი — კავკასიის მთების ძირი. ქალის ისტორია, გარემოცვის ისტორია, ძალაუფლების ისტორია. სან-სებასტიანში ოთხი პრიზი: საუკეთესო ფილმი, რეჟისორი, მსახიობი, სცენარი. ქართული კინოს ახალი ეტალონი.',
      significance: 'პირველი ქართული ფილმი, რომელმაც სან-სებასტიანში Golden Shell მოიგო',
      awards: ['სან-სებასტიანი 2020 — ოქროს ჭინჭარი', 'სან-სებასტიანი — 4 პრიზი', 'TIFF — FIPRESCI'],
      tags: ['New Georgian Wave', 'Feminist', 'Rural Georgia', 'Masterpiece']
    },
    {
      id: 'corn-island',
      tmdb_id: 270846,
      title_ka: 'სიმინდის კუნძული',
      title_en: 'Corn Island',
      year: 2014,
      director: 'გიორგი ოვაშვილი',
      director_id: 'ovashvili',
      decade: '2010s',
      genre_ka: 'დრამა · ბუნება',
      runtime: 100,
      poster_path: null,
      description_ka: 'ოკუპირებული ქართული ტერიტორია — ენგურის მდინარე. ბაბუა და შვილიშვილი კუნძულზე სიმინდს ამუშავებენ. ომი მიდის გვერდით, ბუნება თავისით. ფილმი თითქმის სიტყვებს არ შეიცავს — ყველაფერი სახეა. კარლოვი ვარის Grand Prix.',
      significance: 'ქართული კინოს ჩუმი შედევრი',
      awards: ['კარლოვი ვარი 2014 — Crystal Globe', 'ოსკარი — შემოკლებული სია (2015)'],
      tags: ['Visual Poetry', 'Conflict', 'Nature', 'Silent']
    },
    {
      id: 'my-happy-family',
      tmdb_id: 381284,
      title_ka: 'ჩემი ბედნიერი ოჯახი',
      title_en: 'My Happy Family',
      year: 2017,
      director: 'ნანა ეკვტიმიშვილი, სიმონ გროსი',
      director_id: 'ekvtimishvili',
      decade: '2010s',
      genre_ka: 'დრამა',
      runtime: 120,
      poster_path: null,
      description_ka: '52 წლის ქალი, რომელიც ოჯახს ტოვებს — არა განქორწინებისთვის, არამედ თავი საკუთარ სახლში იპოვოს. Sundance-ის გამარჯვებული, Netflix-ის კატალოგში. ეს ფილმი ქართული ოჯახის, ქართული კულტურის, ქართელი ქალის ამბავია.',
      significance: 'Sundance-ის გამარჯვებული, Netflix-ში',
      awards: ['Sundance 2017 — Directing Award', 'Tribeca 2017 — Jury Award'],
      tags: ['Women', 'Family', 'Contemporary', 'Tbilisi']
    },
    {
      id: 'wishing-tree',
      tmdb_id: 44217,
      title_ka: 'ნატვრის ხე',
      title_en: 'The Wishing Tree',
      year: 1976,
      director: 'თენგიზ აბულაძე',
      director_id: 'abuladze',
      decade: '1970s',
      genre_ka: 'პოეტური დრამა',
      runtime: 96,
      poster_path: null,
      description_ka: 'ქართული სოფელი, XIX საუკუნე. ახალგაზრდა გოგო, ბუნება, ადამიანური სისუსტეები. ტრილოგიის მეორე ნაწილი — "ვედრება"-სა და "მონანიება"-ს შორის. ლირიკა, სევდა, სიყვარული.',
      significance: 'ტრილოგიის გული',
      awards: ['საბჭოთა სახელმწიფო პრემია'],
      tags: ['Poetry', 'Rural', 'Soviet Era', 'Abuladze Trilogy']
    },
    {
      id: 'pirosmani',
      tmdb_id: null,
      title_ka: 'პიროსმანი',
      title_en: 'Pirosmani',
      year: 1969,
      director: 'გიორგი შენგელაია',
      director_id: 'shengelaia_giorgi',
      decade: '1960s',
      genre_ka: 'ბიოგრაფიული დრამა',
      runtime: 85,
      poster_path: null,
      description_ka: 'ნიკო ფიროსმანი — ქართველი გენიალური მხატვარი, რომელმაც სიცოცხლე სიღარიბეში გაატარა. ფილმი მის სახეს ისე ხატავს, როგორც ფიროსმანი პატარა ყაბაყებს — სიყვარულით, ირონიით, უშუალობით. ევროპული კინოს ისტორიაში.',
      significance: 'ქართული კულტურის კინოში ყველაზე ცნობილი სახე',
      awards: ['Cannes 1972 — FIPRESCI პრემია', 'Soviet State Prize'],
      tags: ['Biopic', 'Art', 'Georgian Culture', 'Golden Age']
    },
    {
      id: 'there-once-was',
      tmdb_id: null,
      title_ka: 'იყო შაშვი მგალობელი',
      title_en: 'Once Upon a Time There Was a Singing Blackbird',
      year: 1970,
      director: 'ოთარ იოსელიანი',
      director_id: 'iosseliani',
      decade: '1970s',
      genre_ka: 'კომედია · ლირიკა',
      runtime: 78,
      poster_path: null,
      description_ka: 'გია — ახალგაზრდა მუსიკოსი, რომელიც ყველა ადამიანის ხვედრს ატარებს გულში. თბილისი 36 საათის განმავლობაში. საბჭოთა ხელისუფლებამ ფილმი კრიტიკულად ჩათვალა — ეს ნიშნავდა, რომ ფილმი კარგი იყო. იოსელიანის შედევრი.',
      significance: 'ქართული ლირიკული კინოს ეტალონი',
      awards: ['ბერლინი — ვერცხლის დათვი'],
      tags: ['Comedy', 'Tbilisi', 'Soviet Era', 'Iosseliani']
    },
    {
      id: 'april',
      tmdb_id: null,
      title_ka: 'აპრილი',
      title_en: 'April',
      year: 2024,
      director: 'დეა კულუმბეგაშვილი',
      director_id: 'kulumbegashvili',
      decade: '2020s',
      genre_ka: 'დრამა · ფსიქოლოგიური',
      runtime: 130,
      poster_path: null,
      description_ka: 'სასოფლო ექიმი ნინა — კარგი ქალია. მაგრამ კარგი ქალობა ამ სოფელში საკმარისი არ არის. ვენეციის კინოფესტივალი, ჟიური სპეციალური პრემია. კულუმბეგაშვილის მეორე ფილმი — კვლავ ქალის სხეულზე, ქალის არჩევანზე, ქალის ომზე.',
      significance: 'ვენეცია 2024 — ჟიური სპეციალური პრემია',
      awards: ['ვენეცია 2024 — Special Jury Prize'],
      tags: ['New Georgian Wave', 'Feminist', 'Rural Georgia', '2024']
    },
    {
      id: 'blackbird',
      tmdb_id: null,
      title_ka: 'შაშვი შაშვია მოლურჯო',
      title_en: 'Blackbird Blackbird Blackberry',
      year: 2023,
      director: 'ელენე ნავერიანი',
      director_id: null,
      decade: '2020s',
      genre_ka: 'დრამა · ეროტიკა',
      runtime: 111,
      poster_path: null,
      description_ka: '48 წლის ეთო პირველ სიყვარულს ხვდება. ეს ფილმი ქართელი ქალის სხეულზე, სიყვარულზე, სოფლის პატრიარქალურ ზეწოლაზეა — და ყველაფერი ეს ისეა ნათქვამი, რომ ეკრანს ვეღარ მოწყვეტ. Locarno-ს კინოფესტივალი.',
      significance: 'Locarno 2023 — Jury Special Award',
      awards: ['Locarno 2023 — Jury Special Award'],
      tags: ['New Georgian Wave', 'Women', 'Rural', 'Sensual']
    },
    {
      id: 'salt-for-svanetia',
      tmdb_id: null,
      title_ka: 'სვანეთის მარილი',
      title_en: 'Salt for Svanetia',
      year: 1930,
      director: 'მიხეილ კალატოზიშვილი',
      director_id: null,
      decade: '1930s',
      genre_ka: 'ეთნოგრაფიული დოკ-დრამა',
      runtime: 54,
      poster_path: null,
      description_ka: 'სვანეთი — მაღალ მთებში ცხოვრება, მარილის გარეშე. ეს ფილმი ვიზუალური პოეზიაა, ეთნოგრაფიული დოკუმენტია და ავანგარდული ხელოვნება ერთდროულად. კალატოზიშვილი, სანამ "მფრინავი ჟუჟუნები"-ს შემქმნელი გახდებოდა, ამ ფილმს გადაიღებდა.',
      significance: 'ქართული მუნჯი კინოს შედევრი',
      awards: [],
      tags: ['Silent', 'Documentary', 'Avant-garde', 'Svaneti', 'Historical']
    },
    {
      id: 'eliso',
      tmdb_id: null,
      title_ka: 'ელისო',
      title_en: 'Eliso',
      year: 1928,
      director: 'ნიკოლოზ შენგელაია',
      director_id: null,
      decade: '1920s',
      genre_ka: 'მუნჯი ფილმი · ეპოსი',
      runtime: 85,
      poster_path: null,
      description_ka: 'ჩეჩნეთი, XIX საუკუნე. ელისო — ჩეჩენი გოგო — მეფის რუსეთის სამხედრო ოპერაციების ჩრდილში. ყველაზე მნიშვნელოვანი ქართული მუნჯი ფილმი. ნიკოლოზ შენგელაია — პოეტი, რომელმაც კინო მოიფიქრა.',
      significance: 'ქართული კინოს ფუძემდებელი ნამუშევარი',
      awards: [],
      tags: ['Silent', 'Historical', 'Epic', 'Founding Work']
    }
  ],

  // ──────────────────────────────────────────────────────
  // DECADES — contextual descriptions in Georgian
  // ──────────────────────────────────────────────────────
  decades: [
    {
      id: '1920s',
      label: '1920-იანი',
      title_ka: 'ავანგარდის ეპოქა',
      years: '1920–1929',
      description_ka: 'ქართული კინოს პირველი ოქროს ხანა. ნიკოლოზ შენგელაია, მიხეილ კალატოზიშვილი, კოტე მიქაბერიძე — ახალი თაობა, რომელმაც ევროპული ავანგარდი საქართველოს საკუთარ სახეს შეუხამა. "ელისო", "ჩემმი ბებია", "სვანეთის მარილი" — ეს ფილმები ახლაც ამაოცებს.',
      key_films: ['eliso', 'salt-for-svanetia'],
      color: '#1a1a2e'
    },
    {
      id: '1960s',
      label: '1960-იანი',
      title_ka: 'ოქროს ხანა',
      years: '1960–1969',
      description_ka: 'ქართული კინოს ყველაზე ნაყოფიერი ათწლეული. სტუდია "ქართული ფილმი" წელიწადში 60-მდე ფილმს გამოუშვებდა. პოეტური კინო, ლირიზმი, ირონია. ამ ათწლეულში ბიძინა ჩიხლაძე, ოთარ იოსელიანი, გიორგი შენგელაია — ყველა ერთდროულად.',
      key_films: ['pirosmani'],
      color: '#1a1a0e'
    },
    {
      id: '1970s',
      label: '1970-იანი',
      title_ka: 'ლირიკისა და წინააღმდეგობის ათწლეული',
      years: '1970–1979',
      description_ka: 'ტენგიზ აბულაძე ტრილოგიაზე მუშაობს. ოთარ იოსელიანი ქმნის "შაშვ მგალობელს". ლანა გოგობერიძე "პირადი საქმეების ზოგიერთ ინტერვიუს" იღებს. ნანა ჯორჯაძე იწყებს. ეს ეპოქა საბჭოთა სისტემის მიღმა ქართული ხმის ძიებაა.',
      key_films: ['there-once-was', 'wishing-tree'],
      color: '#1a0e0e'
    },
    {
      id: '1980s',
      label: '1980-იანი',
      title_ka: 'მონანიების ათწლეული',
      years: '1980–1989',
      description_ka: '"მონანიება" (1984-1987) — ეს ერთი ფილმი ათწლეულს განსაზღვრავს. ფარულად გადაღებული, ეკრანამდე სამ წელს ელოდება, გლასნოსტი ეხმარება. ნანა ჯორჯაძე კანნში "კამერა დ\'ორ"-ს იღებს "რობინზონადით". ათწლეული გამბედაობის შემოქმედებისა.',
      key_films: ['repentance'],
      color: '#0e1a0e'
    },
    {
      id: '2010s',
      label: '2010-იანი',
      title_ka: 'ახალი ტალღა',
      years: '2010–2019',
      description_ka: '"გაზაფხული", "ჩემი ბედნიერი ოჯახი", "მანდარინები", "სიმინდის კუნძული" — ქართული კინო კვლავ მსოფლიო ფესტივალებს იპყრობს. ახალი სახეები, ახალი ხმები, ახალი ქართული კინო. "ახალი ტალღა" — ეს ეტიკეტი ევროპამ შემოგვიგდო, მაგრამ ახლა ჩვენი ვართ.',
      key_films: ['in-bloom', 'tangerines', 'corn-island', 'my-happy-family'],
      color: '#0e0e1a'
    },
    {
      id: '2020s',
      label: '2020-იანი',
      title_ka: 'ახალი ხმები',
      years: '2020–დღემდე',
      description_ka: 'დეა კულუმბეგაშვილი სან-სებასტიანს იპყრობს, ელენე ნავერიანი Locarno-ში. ქართული კინო კვლავ ქალების ხმაა. სწრაფი ცვლილება ქვეყნის შიგნით — სწრაფი პასუხი ეკრანზე. ეს ათწლეული ჯერ კიდევ იწერება.',
      key_films: ['beginning', 'april', 'blackbird'],
      color: '#1a0e1a'
    }
  ],

  // ──────────────────────────────────────────────────────
  // FACTS & QUOTES
  // ──────────────────────────────────────────────────────
  facts: [
    {
      text_ka: 'ქართული კინო 1912 წელს დაიბადა — ევროპული კინოს თანამედროვედ.',
      source: null
    },
    {
      text_ka: '"ქართული კინო უცნაური ფენომენია — განსაკუთრებული, ფილოსოფიურად მსუბუქი, დახვეწილი და ამავდროულად ბავშვობის სიწმინდის შემცველი."',
      source: 'ფედერიკო ფელინი'
    },
    {
      text_ka: '"მონანიება" ფარულად გადაიღეს — 1984 წელს, ეკრანზე კი 1986-მდე ვერ გამოვიდა.',
      source: null
    },
    {
      text_ka: 'ოთარ იოსელიანი საფრანგეთში 1982 წლიდან მუშაობდა, მაგრამ ყოველთვის ქართველი დარჩა.',
      source: null
    },
    {
      text_ka: '"მანდარინები" ერთდროულად ორი ქვეყნის — საქართველოს და ესტონეთის — ოსკარის კანდიდატი გახდა. ეს პრეცედენტი კინოს ისტორიაში.',
      source: null
    },
    {
      text_ka: 'მიხეილ კალატოზიშვილი ერთადერთი საბჭოთა რეჟისორია, ვინც კანნში Palme d\'Or მოიგო (1958, "მფრინავი ჟუჟუნები").',
      source: null
    }
  ]
};

// ── HELPER FUNCTIONS ──────────────────────────────────

// Get film by TMDB ID (for enriching TMDB data with Georgian content)
function getGeorgianFilmData(tmdbId) {
  return GEORGIAN_DATA.films.find(f => f.tmdb_id === tmdbId) || null;
}

// Get all films for a decade
function getFilmsByDecade(decadeId) {
  const decade = GEORGIAN_DATA.decades.find(d => d.id === decadeId);
  if (!decade) return [];
  return decade.key_films.map(id => GEORGIAN_DATA.films.find(f => f.id === id)).filter(Boolean);
}

// Get director by ID
function getDirector(id) {
  return GEORGIAN_DATA.directors.find(d => d.id === id) || null;
}

// Get films by director
function getFilmsByDirector(directorId) {
  return GEORGIAN_DATA.films.filter(f => f.director_id === directorId);
}

// Get a random fact
function getRandomFact() {
  const facts = GEORGIAN_DATA.facts;
  return facts[Math.floor(Math.random() * facts.length)];
}

// Enrich a TMDB movie object with Georgian data
function enrichWithGeorgianData(tmdbMovie) {
  const geo = getGeorgianFilmData(tmdbMovie.id);
  if (!geo) return tmdbMovie;
  return {
    ...tmdbMovie,
    georgian: geo,
    overview_ka: geo.description_ka,
    title_ka: geo.title_ka,
    director_ka: geo.director,
    significance: geo.significance,
    awards: geo.awards
  };
}
