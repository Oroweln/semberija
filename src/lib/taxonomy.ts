// Filter taxonomy for company search: 12 main industries and a country-based location list.
// Company records keep their original `category_sr`/`category_en` (shown as the subcategory)
// and their original `city` — these groups only map them for filtering.
// Labels are in messages/*.json (industry_<id>, location_<id>): industryLabel() / locationLabel().
import { m } from '#lib/paraglide/messages.js';

export type IndustryId =
	| 'poljoprivreda' | 'prehrambena' | 'proizvodnja' | 'gradjevinarstvo' | 'transport' | 'trgovina'
	| 'it' | 'energetika' | 'finansije-pravo' | 'poslovne-usluge' | 'turizam' | 'zdravstvo';
type LocationId = 'semberija' | 'republika-srpska' | CountryId;

// Functions, not strings: m.*() reads the current request's language when it's called.
const industryLabels: Record<IndustryId, () => string> = {
	poljoprivreda: m.industry_poljoprivreda,
	prehrambena: m.industry_prehrambena,
	proizvodnja: m.industry_proizvodnja,
	gradjevinarstvo: m.industry_gradjevinarstvo,
	transport: m.industry_transport,
	trgovina: m.industry_trgovina,
	it: m.industry_it,
	energetika: m.industry_energetika,
	'finansije-pravo': m.industry_finansije_pravo,
	'poslovne-usluge': m.industry_poslovne_usluge,
	turizam: m.industry_turizam,
	zdravstvo: m.industry_zdravstvo
};

const locationLabels: Record<LocationId, () => string> = {
	semberija: m.location_semberija,
	'republika-srpska': m.location_republika_srpska,
	ba: m.location_ba,
	rs: m.location_rs,
	me: m.location_me,
	hr: m.location_hr,
	si: m.location_si,
	mk: m.location_mk,
	it: m.location_it,
	de: m.location_de,
	at: m.location_at,
	ch: m.location_ch,
	cz: m.location_cz,
	sk: m.location_sk,
	es: m.location_es,
	bg: m.location_bg
};

/** Translated name of a main industry, in the current language */
export const industryLabel = (id: IndustryId) => industryLabels[id]();

/** Translated name of a location filter option, in the current language */
export const locationLabel = (id: LocationId) => locationLabels[id]();

// ─── INDUSTRIES ───
// `cats` lists the original Serbian category names that belong to each main industry.
export const industries: { id: IndustryId; cats: string[] }[] = [
	{
		id: 'poljoprivreda',
		cats: ['Poljoprivreda']
	},
	{
		id: 'prehrambena',
		cats: ['Prehrambena industrija', 'Hrana i piće']
	},
	{
		id: 'proizvodnja',
		cats: ['Industrija', 'Drvna industrija', 'Avio industrija', 'Automobilska industrija', 'Moda i tekstil']
	},
	{
		id: 'gradjevinarstvo',
		cats: ['Građevina', 'Nekretnine']
	},
	{
		id: 'transport',
		cats: ['Transport i logistika']
	},
	{
		id: 'trgovina',
		cats: ['Maloprodaja']
	},
	{
		id: 'it',
		cats: ['IT i tehnologija']
	},
	{
		id: 'energetika',
		cats: ['Energetika', 'Komunalne usluge']
	},
	{
		id: 'finansije-pravo',
		cats: ['Finansije', 'Pravne usluge']
	},
	{
		id: 'poslovne-usluge',
		cats: ['Poslovne usluge', 'Mediji', 'Mediji i eventi', 'Obrazovanje']
	},
	{
		id: 'turizam',
		cats: ['Ugostiteljstvo']
	},
	{
		id: 'zdravstvo',
		cats: ['Zdravstvo', 'Farmaceutika']
	}
];

export const industryById = (id: string) => industries.find((i) => i.id === id);

// Main industry of an original category (Serbian name)
export function industryOfCategory(categorySr: string) {
	return industries.find((i) => i.cats.includes(categorySr));
}

// ─── LOCATIONS ───
type CountryId = 'ba' | 'rs' | 'me' | 'hr' | 'si' | 'mk' | 'it' | 'de' | 'at' | 'ch' | 'cz' | 'sk' | 'es' | 'bg';

// Full place data for every `city` value used in the company records (kept for future
// city/region filtering). `entity` is the BiH entity; `semberija` marks the local area.
type Place = { country: CountryId; region?: string; entity?: 'republika-srpska'; semberija?: boolean };

const places: Record<string, Place> = {
	// Bosna i Hercegovina — Republika Srpska, Semberija
	Bijeljina: { country: 'ba', entity: 'republika-srpska', region: 'Semberija', semberija: true },
	Janja: { country: 'ba', entity: 'republika-srpska', region: 'Semberija', semberija: true },
	Dvorovi: { country: 'ba', entity: 'republika-srpska', region: 'Semberija', semberija: true },
	// Srbija
	Beograd: { country: 'rs', region: 'Beograd' },
	Kragujevac: { country: 'rs', region: 'Šumadija' },
	Vranje: { country: 'rs', region: 'Pčinjski okrug' },
	Subotica: { country: 'rs', region: 'Vojvodina' },
	'Novi Sad': { country: 'rs', region: 'Vojvodina' },
	Ruma: { country: 'rs', region: 'Vojvodina' },
	'Pančevo': { country: 'rs', region: 'Vojvodina' },
	Kikinda: { country: 'rs', region: 'Vojvodina' },
	// Italija
	Milano: { country: 'it', region: 'Lombardia' },
	Bergamo: { country: 'it', region: 'Lombardia' },
	Brescia: { country: 'it', region: 'Lombardia' },
	Como: { country: 'it', region: 'Lombardia' },
	Cisliano: { country: 'it', region: 'Lombardia' },
	'Sesto San Giovanni': { country: 'it', region: 'Lombardia' },
	Lombardia: { country: 'it', region: 'Lombardia' },
	Torino: { country: 'it', region: 'Piemonte' },
	Roma: { country: 'it', region: 'Lazio' },
	Napoli: { country: 'it', region: 'Campania' },
	'Torre Annunziata': { country: 'it', region: 'Campania' },
	'Giugliano in Campania': { country: 'it', region: 'Campania' },
	Gragnano: { country: 'it', region: 'Campania' },
	Campania: { country: 'it', region: 'Campania' },
	'Sud Italia': { country: 'it' }
};

export const placeOf = (city: string): Place | undefined => places[city];

// Location filter options, in display order. Only options with matching companies are shown.
export const locations: { id: LocationId; match: (p: Place) => boolean }[] = [
	{
		id: 'semberija',
		match: (p) => !!p.semberija
	},
	{
		id: 'republika-srpska',
		match: (p) => p.entity === 'republika-srpska'
	},
	...(['ba', 'rs', 'me', 'hr', 'si', 'mk', 'it', 'de', 'at', 'ch', 'cz', 'sk', 'es', 'bg'] as CountryId[]).map(
		(id) => ({ id, match: (p: Place) => p.country === id })
	)
];

export const locationById = (id: string) => locations.find((l) => l.id === id);

export function inLocation(city: string, locationId: string) {
	const p = places[city];
	const loc = locationById(locationId);
	return !!p && !!loc && loc.match(p);
}
