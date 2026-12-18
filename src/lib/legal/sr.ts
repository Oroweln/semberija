import { company as c } from '#lib/company.js';
import { languageCookie, type LegalTexts } from './shared.js';

// Ijekavian, like the rest of the site.
const officeAddress = `${c.street}, ${c.postalCode} Beograd, Srbija`;
const sameChanges = 'Ovu politiku možemo izmijeniti. Datum na vrhu stranice pokazuje posljednju verziju.';

export const sr: LegalTexts = {
	officeAddress,
	registerName: 'Agencija za privredne registre (APR)',
	ui: {
		lastUpdated: 'Posljednje ažuriranje:',
		companyHeading: 'Podaci o kompaniji',
		navLabel: 'Pravne stranice',
		name: 'Naziv',
		office: 'Sjedište',
		register: 'Registar',
		regNumber: 'Matični broj',
		taxId: 'PIB',
		established: 'Osnovana',
		email: 'Email',
		privacyEmail: 'Kontakt za privatnost'
	},

	privacy: {
		title: 'Politika privatnosti',
		description: `Kako ${c.name} prikuplja, koristi i štiti podatke o ličnosti na platformi Semberija.app.`,
		intro:
			'Ova politika objašnjava koje podatke o ličnosti prikupljamo kada koristite Semberija.app, zašto ih prikupljamo i koja prava imate. Prikupljamo što je manje moguće.',
		sections: [
			{
				heading: 'Rukovalac podacima',
				body: [
					`Rukovalac vašim podacima o ličnosti je ${c.name}, ${officeAddress} (matični broj ${c.registrationNumber}, PIB ${c.taxId}). Za sva pitanja o privatnosti pišite na ${c.privacyEmail}.`
				]
			},
			{
				heading: 'Koje podatke prikupljamo',
				body: [
					'Podatke prikupljamo samo u sljedećim slučajevima:',
					{
						list: [
							'Serverski logovi. Kada otvorite stranicu, server bilježi vašu IP adresu, datum i vrijeme, traženu stranicu, stranicu sa koje ste došli i vrstu pregledača. To se automatski dešava na svakom sajtu.',
							'Upiti koje nam pošaljete. Ako popunite formu na ovom sajtu (kontakt, B2B, investicioni upit, upit za fondove ili za digitalne usluge) ili nam pišete, dobijamo vaše ime, email adresu i poruku, kao i poslovne podatke koje sami odlučite da navedete: kompaniju, funkciju, djelatnost, lokaciju, web stranicu, telefon, proizvode i usluge, poslovnu ponudu, partnerske interese i ciljna tržišta. Forme se našem timu šalju email-om.',
							'Profili kompanija. Direktorijum prikazuje podatke o kompanijama (naziv, djelatnost, grad i kratak opis), prikupljene iz javno dostupnih izvora, kao što su web stranice kompanija i javni registri, ili dobijene od samih kompanija.',
							'Izbor jezika. Jezik koji izaberete pamti se u kolačiću (pogledajte Politiku kolačića).'
						]
					},
					'Ne koristimo alate za analitiku, oglašavanje ni praćenje i ne pravimo profile posjetilaca. Ne tražimo posebne vrste podataka o ličnosti (na primjer, podatke o zdravlju), pa vas molimo da nam ih ne šaljete.'
				]
			},
			{
				heading: 'Svrha i pravni osnov',
				body: [
					{
						list: [
							'Serverski logovi: za prikazivanje sajta, njegovu bezbjednost i otkrivanje grešaka. Pravni osnov: naš legitimni interes da sajt radi bezbjedno i ispravno.',
							'Upiti: da bismo vam odgovorili, da vas, kada to tražite, povežemo sa kompanijom ili partnerom na koga se upit odnosi i, ako to tražite, pripremili ponudu ili ugovor. Pravni osnov: radnje preduzete na vaš zahtjev prije zaključenja ugovora, ili naš legitimni interes da odgovorimo na upite.',
							'Profili kompanija: za vođenje regionalnog poslovnog direktorijuma. Pravni osnov: naš legitimni interes da pružamo poslovne informacije o regionu. Profili se odnose na kompanije; ako se neki odnosi na fizičko lice (na primjer, preduzetnika), to lice u svakom trenutku može uložiti prigovor.',
							'Zakonske obaveze: kada zakon zahtijeva da podatke čuvamo ili dostavimo (na primjer, propisi o računovodstvu). Pravni osnov: poštovanje zakonske obaveze.'
						]
					},
					'Podatke obrađujemo u skladu sa Zakonom o zaštiti podataka o ličnosti („Službeni glasnik RS“, br. 87/2018) i, kada se primjenjuje, Opštom uredbom EU o zaštiti podataka (GDPR, Uredba (EU) 2016/679).'
				]
			},
			{
				heading: 'Koliko dugo čuvamo podatke',
				body: [
					{
						list: [
							'Serverski logovi: kratko, samo koliko je potrebno za bezbjednost i analizu grešaka, a zatim se brišu.',
							'Upiti: koliko je potrebno da odgovorimo na vaš zahtjev i na dalju prepisku, a zatim se brišu, osim ako zakon nalaže duže čuvanje.',
							'Profili kompanija: dok je profil objavljen, ili dok kompanija ne zatraži njegovo uklanjanje.',
							`Kolačić za jezik: do ${languageCookie.days} dana, na vašem uređaju.`
						]
					}
				]
			},
			{
				heading: 'Ko prima vaše podatke',
				body: [
					'Ne prodajemo i ne iznajmljujemo podatke o ličnosti. Dijelimo ih samo sa:',
					{
						list: [
							'kompanijom ili partnerom na koga se vaš upit odnosi, samo kada tražite da vas povežemo',
							'pružaocima usluga hostinga i email-a, koji ih obrađuju u naše ime i po našim uputstvima',
							'stručnim savjetnicima (računovođama, advokatima), kada je to potrebno',
							'državnim organima, kada to zakon zahtijeva'
						]
					}
				]
			},
			{
				heading: 'Prenos podataka van Srbije',
				body: [
					'Sjedište nam je u Srbiji. Neki pružaoci usluga mogu obrađivati podatke u drugim zemljama. U tom slučaju koristimo samo pružaoce iz zemalja sa odgovarajućim nivoom zaštite ili uz odgovarajuće mjere zaštite, kao što su standardne ugovorne klauzule.'
				]
			},
			{
				heading: 'Bezbjednost',
				body: [
					'Sajt se otvara isključivo preko šifrovane veze (HTTPS), a podatke od gubitka i neovlašćenog pristupa štitimo tehničkim i organizacionim mjerama. Ipak, nijedan prenos podataka preko interneta nije potpuno bezbjedan.'
				]
			},
			{
				heading: 'Vaša prava',
				body: [
					'Imate pravo da:',
					{
						list: [
							'saznate koje podatke o vama imamo i dobijete njihovu kopiju',
							'tražite ispravku netačnih podataka',
							'tražite brisanje podataka',
							'tražite ograničenje obrade',
							'dobijete svoje podatke u prenosivom obliku',
							'uložite prigovor na obradu zasnovanu na našem legitimnom interesu',
							'u svakom trenutku opozovete pristanak, kada se obrada zasniva na pristanku, bez uticaja na raniju obradu'
						]
					},
					`Kompanije mogu i da zatraže ispravku ili uklanjanje svog profila. Da biste iskoristili neko od ovih prava, pišite na ${c.privacyEmail}. Odgovaramo u roku od 30 dana.`
				]
			},
			{
				heading: 'Pritužbe',
				body: [
					'Pritužbu možete podnijeti Povereniku za informacije od javnog značaja i zaštitu podataka o ličnosti Republike Srbije (Bulevar kralja Aleksandra 15, Beograd, www.poverenik.rs). Ako živite u Bosni i Hercegovini, pritužbu možete podnijeti i Agenciji za zaštitu ličnih podataka u Bosni i Hercegovini (www.azlp.ba), a ako živite u EU, nadzornom organu u svojoj zemlji.'
				]
			},
			{
				heading: 'Djeca',
				body: ['Ovaj sajt nije namijenjen djeci mlađoj od 16 godina i svjesno ne prikupljamo njihove podatke.']
			},
			{
				heading: 'Linkovi ka drugim sajtovima',
				body: [
					'Ovaj sajt sadrži linkove ka drugim sajtovima, uključujući druge regionalne platforme. Za zaštitu privatnosti na njima odgovorni su njihovi vlasnici.'
				]
			},
			{ heading: 'Izmjene', body: [sameChanges] }
		]
	},

	cookies: {
		title: 'Politika kolačića',
		description: 'Koje kolačiće Semberija.app koristi i zašto.',
		intro:
			'Kolačići (cookies) su male tekstualne datoteke koje sajt čuva u vašem pregledaču. Ovaj sajt koristi što manje kolačića: jedan, i to samo da bi radio onako kako očekujete.',
		sections: [
			{
				heading: 'Kolačići koje koristimo',
				body: [
					'Ovaj sajt postavlja jedan kolačić:',
					{
						list: [
							`${languageCookie.name}: pamti jezik koji ste izabrali, pa se sljedeća posjeta otvara na tom jeziku. Postavlja ga ovaj sajt (kolačić prve strane), neophodan je i čuva se do ${languageCookie.days} dana.`
						]
					}
				]
			},
			{
				heading: 'Šta ne koristimo',
				body: [
					'Ne koristimo kolačiće za analitiku, oglašavanje, društvene mreže ni bilo kakvo praćenje, i nijedna treća strana ne postavlja kolačiće preko ovog sajta. Ako ikada dodamo kolačić za koji je potreban vaš pristanak, prvo ćemo ga zatražiti i ažurirati ovu politiku.'
				]
			},
			{
				heading: 'Upravljanje kolačićima',
				body: [
					'Kolačiće možete obrisati ili blokirati u podešavanjima pregledača. Ako blokirate kolačić za jezik, sajt i dalje radi, ali možda neće zapamtiti vaš jezik.'
				]
			},
			{
				heading: 'Više informacija',
				body: [
					`Kako postupamo sa podacima o ličnosti, opisano je u Politici privatnosti. Pitanja: ${c.privacyEmail}.`
				]
			},
			{ heading: 'Izmjene', body: [sameChanges] }
		]
	},

	terms: {
		title: 'Uslovi korišćenja',
		description: 'Pravila za korišćenje platforme Semberija.app.',
		intro: `Ovi uslovi važe za sve koji koriste Semberija.app, kojom upravlja ${c.name}. Korišćenjem sajta prihvatate ove uslove.`,
		sections: [
			{
				heading: 'O nama',
				body: [
					`${c.name}, ${officeAddress}, matični broj ${c.registrationNumber}, PIB ${c.taxId}. Kontakt: ${c.email}.`
				]
			},
			{
				heading: 'Platforma',
				body: [
					'Semberija.app je regionalna poslovna platforma za Bijeljinu i Semberiju: direktorijum kompanija, B2B povezivanje, informacije o investicionim prilikama i javnim fondovima, poslovni upiti, promocija kompanija i digitalne usluge. Platforma nije tržište: preko nje se ne obavljaju prodaja ni plaćanja. Upite obrađuje naš tim, koji povezuje strane.',
					'Semberija.app je nezavisna, privatno razvijena platforma. Nije zvanični portal Grada Bijeljina niti bilo kog organa javne vlasti.'
				]
			},
			{
				heading: 'Korišćenje sajta',
				body: [
					'Sajt možete koristiti u zakonite lične i poslovne svrhe. U formama morate navoditi istinite podatke. Nije dozvoljeno:',
					{
						list: [
							'koristiti ga na način koji krši zakon ili šteti drugima',
							'pokušavati neovlašćen pristup sajtu, serveru ili podacima',
							'ometati ili preopterećivati sajt, uključujući automatizovane zahtjeve',
							'masovno kopirati sadržaj automatizovanim alatima'
						]
					}
				]
			},
			{
				heading: 'Profili kompanija',
				body: [
					`Profili su prikupljeni iz javno dostupnih izvora ili ih dostavljaju same kompanije. Profil je označen kao provjeren samo kada je kompanija potvrdila svoje podatke. Profil nije preporuka niti garancija kompanije ${c.name}. Kompanije mogu zatražiti ispravku ili uklanjanje svog profila na ${c.email}.`
				]
			},
			{
				heading: 'Promocija',
				body: [
					'Plaćena promocija (na primjer, istaknuti profili ili baneri) ugovara se posebno, u pisanoj formi. Promovisani sadržaj nije preporuka.'
				]
			},
			{
				heading: 'Nije investicioni, finansijski ni pravni savjet',
				body: [
					'Informacije o investicionim prilikama, fondovima, partnerstvima i kompanijama su opšteg karaktera i nisu finansijski, pravni ni poslovni savjet. Provjerite ih sami prije svake poslovne odluke.'
				]
			},
			{
				heading: 'Poslovanje između korisnika',
				body: [
					'Dogovori i poslovi između posjetilaca, kompanija i partnera su isključivo njihova stvar. Nismo strana u njima i ne odgovaramo za njih, ni kada smo strane povezali.'
				]
			},
			{
				heading: 'Sadržaj i intelektualna svojina',
				body: [
					'Sav sadržaj na ovom sajtu (tekstovi, slike, grafika, logotipi, dizajn i kod) pripada nama ili onima koji su nam dali licencu i zaštićen je autorskim pravom i pravom žiga. Nazivi i logotipi kompanija pripadaju njihovim vlasnicima. Sadržaj možete pregledati i dijeliti linkove ka njemu. Za svako drugo korišćenje, uključujući kopiranje, izmjenu ili ponovno objavljivanje, potrebna je naša pisana saglasnost.'
				]
			},
			{
				heading: 'Tačnost informacija',
				body: [
					'Trudimo se da informacije na sajtu budu tačne i ažurne, ali ne garantujemo da su potpune, tačne ili aktuelne. Mogu se mijenjati bez najave.'
				]
			},
			{
				heading: 'Dostupnost',
				body: [
					'Sajt ili njegove dijelove možemo u svakom trenutku izmijeniti, privremeno isključiti ili ukinuti. Ne garantujemo da će uvijek biti dostupan ili bez grešaka.'
				]
			},
			{
				heading: 'Ograničenje odgovornosti',
				body: [
					'U mjeri u kojoj to zakon dozvoljava, ne odgovaramo za štetu nastalu korišćenjem sajta, oslanjanjem na njegov sadržaj ili poslovanjem između korisnika. Ovo ne ograničava odgovornost za namjerno prouzrokovanu štetu ili krajnju nepažnju, niti prava koja imate po obaveznim propisima o zaštiti potrošača.'
				]
			},
			{
				heading: 'Linkovi ka drugim sajtovima',
				body: [
					'Linkovi ka drugim sajtovima služe radi lakšeg snalaženja. Nemamo kontrolu nad tim sajtovima i ne odgovaramo za njihov sadržaj.'
				]
			},
			{
				heading: 'Privatnost',
				body: ['Kako postupamo sa podacima o ličnosti, opisano je u Politici privatnosti i Politici kolačića.']
			},
			{
				heading: 'Izmjene uslova',
				body: [
					'Ove uslove možemo izmijeniti. Verzija objavljena na sajtu važi od datuma objavljivanja, prikazanog na vrhu stranice.'
				]
			},
			{
				heading: 'Mjerodavno pravo i sporovi',
				body: [
					'Na ove uslove primjenjuje se pravo Republike Srbije. Za sporove je nadležan stvarno nadležni sud u Beogradu. Ako ste potrošač, zadržavate zaštitu koju vam pružaju obavezni propisi zemlje u kojoj živite.'
				]
			}
		]
	},

	legal: {
		title: 'Pravne informacije',
		description: `Podaci o kompaniji ${c.name}, koja upravlja platformom Semberija.app.`,
		intro: 'Platformom Semberija.app upravlja:',
		sections: [
			{
				heading: 'Nezavisna platforma',
				body: [
					'Semberija.app je nezavisna, privatno razvijena digitalna poslovna platforma. Nije zvanični portal Grada Bijeljina niti bilo kog organa javne vlasti.'
				]
			},
			{
				heading: 'Autorska prava',
				body: [
					`Ako nije drugačije navedeno, sav sadržaj na ovom sajtu pripada kompaniji ${c.name}. Pogledajte Uslove korišćenja.`
				]
			},
			{
				heading: 'Kontakt',
				body: [`Opšti upiti: ${c.email}. Pitanja o privatnosti: ${c.privacyEmail}.`]
			}
		]
	}
};
