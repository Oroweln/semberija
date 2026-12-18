// Lists and keyed groups of translated text, rebuilt from the numbered keys in messages/*.json.
// The text itself lives only in messages/*.json; this file only puts it back in order.
// These are functions, not constants: m.*() reads the current request's language when called,
// so a module-level constant would freeze the first visitor's language on the server.
// When you add or remove an item in messages/*.json, add or remove its line here too.
import { m } from '#lib/paraglide/messages.js';

/** aboutPage.founder.body */
export const aboutPageFounderBody = () => ([
	m.about_page_founder_body_1(),
	m.about_page_founder_body_2(),
	m.about_page_founder_body_3(),
	m.about_page_founder_body_4(),
	m.about_page_founder_body_5()
]);

/** aboutPage.future.body */
export const aboutPageFutureBody = () => ([
	m.about_page_future_body_1(),
	m.about_page_future_body_2()
]);

/** aboutPage.intro */
export const aboutPageIntro = () => ([
	m.about_page_intro_1(),
	m.about_page_intro_2()
]);

/** aboutPage.offer.items */
export const aboutPageOfferItems = () => ([
	m.about_page_offer_items_1(),
	m.about_page_offer_items_2(),
	m.about_page_offer_items_3(),
	m.about_page_offer_items_4(),
	m.about_page_offer_items_5()
]);

/** aboutPage.platform.body */
export const aboutPagePlatformBody = () => ([
	m.about_page_platform_body_1(),
	m.about_page_platform_body_2()
]);

/** aboutPage.vision.body */
export const aboutPageVisionBody = () => ([
	m.about_page_vision_body_1(),
	m.about_page_vision_body_2(),
	m.about_page_vision_body_3()
]);

/** aboutPage.zoe.body */
export const aboutPageZoeBody = () => ([
	m.about_page_zoe_body_1(),
	m.about_page_zoe_body_2()
]);

/** aboutPage.zoe.credits */
export const aboutPageZoeCredits = () => ([
	{
		label: m.about_page_zoe_credits_1_label(),
		value: m.about_page_zoe_credits_1_value()
	},
	{
		label: m.about_page_zoe_credits_2_label(),
		value: m.about_page_zoe_credits_2_value()
	}
]);

/** advertising.benefits */
export const advertisingBenefits = () => ([
	m.advertising_benefits_1(),
	m.advertising_benefits_2(),
	m.advertising_benefits_3(),
	m.advertising_benefits_4()
]);

/** advertising.options */
export const advertisingOptions = () => ([
	{
		title: m.advertising_options_1_title(),
		desc: m.advertising_options_1_desc()
	},
	{
		title: m.advertising_options_2_title(),
		desc: m.advertising_options_2_desc()
	},
	{
		title: m.advertising_options_3_title(),
		desc: m.advertising_options_3_desc()
	},
	{
		title: m.advertising_options_4_title(),
		desc: m.advertising_options_4_desc()
	}
]);

/** b2b.items */
export const b2bItems = () => ([
	{
		title: m.b2b_items_1_title(),
		desc: m.b2b_items_1_desc(),
		highlights: [
			m.b2b_items_1_highlights_1(),
			m.b2b_items_1_highlights_2(),
			m.b2b_items_1_highlights_3()
		]
	},
	{
		title: m.b2b_items_2_title(),
		desc: m.b2b_items_2_desc(),
		highlights: [
			m.b2b_items_2_highlights_1(),
			m.b2b_items_2_highlights_2(),
			m.b2b_items_2_highlights_3()
		]
	},
	{
		title: m.b2b_items_3_title(),
		desc: m.b2b_items_3_desc(),
		highlights: [
			m.b2b_items_3_highlights_1(),
			m.b2b_items_3_highlights_2(),
			m.b2b_items_3_highlights_3()
		]
	},
	{
		title: m.b2b_items_4_title(),
		desc: m.b2b_items_4_desc(),
		highlights: [
			m.b2b_items_4_highlights_1(),
			m.b2b_items_4_highlights_2(),
			m.b2b_items_4_highlights_3()
		]
	},
	{
		title: m.b2b_items_5_title(),
		desc: m.b2b_items_5_desc(),
		highlights: [
			m.b2b_items_5_highlights_1(),
			m.b2b_items_5_highlights_2(),
			m.b2b_items_5_highlights_3()
		]
	}
]);

/** b2b.process */
export const b2bProcess = () => ([
	{
		title: m.b2b_process_1_title(),
		desc: m.b2b_process_1_desc()
	},
	{
		title: m.b2b_process_2_title(),
		desc: m.b2b_process_2_desc()
	},
	{
		title: m.b2b_process_3_title(),
		desc: m.b2b_process_3_desc()
	}
]);

/** ecosystem.sectors */
export const ecosystemSectors = (): Record<string, string> => ({
	'poljoprivreda-hrana': m.ecosystem_sectors_poljoprivreda_hrana(),
	proizvodnja: m.ecosystem_sectors_proizvodnja(),
	gradjevina: m.ecosystem_sectors_gradjevina(),
	trgovina: m.ecosystem_sectors_trgovina(),
	transport: m.ecosystem_sectors_transport(),
	it: m.ecosystem_sectors_it(),
	usluge: m.ecosystem_sectors_usluge(),
	turizam: m.ecosystem_sectors_turizam()
});

/** enquiry.hints */
export const enquiryHints = () => ({
	registracija: m.enquiry_hints_registracija(),
	preuzimanje: m.enquiry_hints_preuzimanje(),
	b2b: m.enquiry_hints_b2b(),
	oglasavanje: m.enquiry_hints_oglasavanje(),
	medjunarodna: m.enquiry_hints_medjunarodna(),
	usluge: m.enquiry_hints_usluge(),
	ostalo: m.enquiry_hints_ostalo()
});

/** enquiry.types */
export const enquiryTypes = () => ({
	registracija: m.enquiry_types_registracija(),
	preuzimanje: m.enquiry_types_preuzimanje(),
	b2b: m.enquiry_types_b2b(),
	oglasavanje: m.enquiry_types_oglasavanje(),
	medjunarodna: m.enquiry_types_medjunarodna(),
	usluge: m.enquiry_types_usluge(),
	ostalo: m.enquiry_types_ostalo()
});

/** events.types */
export const eventsTypes = () => ([
	m.events_types_1(),
	m.events_types_2(),
	m.events_types_3(),
	m.events_types_4(),
	m.events_types_5(),
	m.events_types_6()
]);

/** funding.instruments */
export const fundingInstruments = () => ([
	{
		title: m.funding_instruments_1_title(),
		desc: m.funding_instruments_1_desc()
	},
	{
		title: m.funding_instruments_2_title(),
		desc: m.funding_instruments_2_desc()
	},
	{
		title: m.funding_instruments_3_title(),
		desc: m.funding_instruments_3_desc()
	},
	{
		title: m.funding_instruments_4_title(),
		desc: m.funding_instruments_4_desc()
	},
	{
		title: m.funding_instruments_5_title(),
		desc: m.funding_instruments_5_desc()
	}
]);

/** howItWorks.steps */
export const howItWorksSteps = () => ([
	{
		title: m.how_it_works_steps_1_title(),
		desc: m.how_it_works_steps_1_desc(),
		link: m.how_it_works_steps_1_link()
	},
	{
		title: m.how_it_works_steps_2_title(),
		desc: m.how_it_works_steps_2_desc(),
		link: m.how_it_works_steps_2_link()
	},
	{
		title: m.how_it_works_steps_3_title(),
		desc: m.how_it_works_steps_3_desc(),
		link: m.how_it_works_steps_3_link()
	},
	{
		title: m.how_it_works_steps_4_title(),
		desc: m.how_it_works_steps_4_desc(),
		link: m.how_it_works_steps_4_link()
	}
]);

/** investments.categories */
export const investmentsCategories = () => ([
	{
		name: m.investments_categories_1_name(),
		desc: m.investments_categories_1_desc(),
		highlights: [
			m.investments_categories_1_highlights_1(),
			m.investments_categories_1_highlights_2(),
			m.investments_categories_1_highlights_3()
		]
	},
	{
		name: m.investments_categories_2_name(),
		desc: m.investments_categories_2_desc(),
		highlights: [
			m.investments_categories_2_highlights_1(),
			m.investments_categories_2_highlights_2(),
			m.investments_categories_2_highlights_3()
		]
	},
	{
		name: m.investments_categories_3_name(),
		desc: m.investments_categories_3_desc(),
		highlights: [
			m.investments_categories_3_highlights_1(),
			m.investments_categories_3_highlights_2(),
			m.investments_categories_3_highlights_3()
		]
	},
	{
		name: m.investments_categories_4_name(),
		desc: m.investments_categories_4_desc(),
		highlights: [
			m.investments_categories_4_highlights_1(),
			m.investments_categories_4_highlights_2(),
			m.investments_categories_4_highlights_3()
		]
	},
	{
		name: m.investments_categories_5_name(),
		desc: m.investments_categories_5_desc(),
		highlights: [
			m.investments_categories_5_highlights_1(),
			m.investments_categories_5_highlights_2(),
			m.investments_categories_5_highlights_3()
		]
	},
	{
		name: m.investments_categories_6_name(),
		desc: m.investments_categories_6_desc(),
		highlights: [
			m.investments_categories_6_highlights_1(),
			m.investments_categories_6_highlights_2(),
			m.investments_categories_6_highlights_3()
		]
	},
	{
		name: m.investments_categories_7_name(),
		desc: m.investments_categories_7_desc(),
		highlights: [
			m.investments_categories_7_highlights_1(),
			m.investments_categories_7_highlights_2(),
			m.investments_categories_7_highlights_3()
		]
	},
	{
		name: m.investments_categories_8_name(),
		desc: m.investments_categories_8_desc(),
		highlights: [
			m.investments_categories_8_highlights_1(),
			m.investments_categories_8_highlights_2(),
			m.investments_categories_8_highlights_3()
		]
	}
]);

/** joinCta.benefits */
export const joinCtaBenefits = () => ([
	m.join_cta_benefits_1(),
	m.join_cta_benefits_2(),
	m.join_cta_benefits_3(),
	m.join_cta_benefits_4()
]);

/** network.items */
export const networkItems = () => ([
	{
		title: m.network_items_1_title(),
		desc: m.network_items_1_desc()
	},
	{
		title: m.network_items_2_title(),
		desc: m.network_items_2_desc()
	},
	{
		title: m.network_items_3_title(),
		desc: m.network_items_3_desc()
	},
	{
		title: m.network_items_4_title(),
		desc: m.network_items_4_desc()
	}
]);

/** networking.types */
export const networkingTypes = () => ([
	m.networking_types_1(),
	m.networking_types_2(),
	m.networking_types_3(),
	m.networking_types_4()
]);

/** news.categories */
export const newsCategories = () => ([
	m.news_categories_1(),
	m.news_categories_2(),
	m.news_categories_3(),
	m.news_categories_4(),
	m.news_categories_5(),
	m.news_categories_6(),
	m.news_categories_7(),
	m.news_categories_8()
]);

/** opportunities.kinds */
export const opportunitiesKinds = () => ([
	{
		title: m.opportunities_kinds_1_title(),
		desc: m.opportunities_kinds_1_desc()
	},
	{
		title: m.opportunities_kinds_2_title(),
		desc: m.opportunities_kinds_2_desc()
	},
	{
		title: m.opportunities_kinds_3_title(),
		desc: m.opportunities_kinds_3_desc()
	}
]);

/** platform.benefits */
export const platformBenefits = () => ([
	{
		title: m.platform_benefits_1_title(),
		desc: m.platform_benefits_1_desc()
	},
	{
		title: m.platform_benefits_2_title(),
		desc: m.platform_benefits_2_desc()
	},
	{
		title: m.platform_benefits_3_title(),
		desc: m.platform_benefits_3_desc()
	},
	{
		title: m.platform_benefits_4_title(),
		desc: m.platform_benefits_4_desc()
	},
	{
		title: m.platform_benefits_5_title(),
		desc: m.platform_benefits_5_desc()
	},
	{
		title: m.platform_benefits_6_title(),
		desc: m.platform_benefits_6_desc()
	}
]);

/** platform.modules */
export const platformModules = () => ([
	{
		title: m.platform_modules_1_title(),
		desc: m.platform_modules_1_desc(),
		detail: m.platform_modules_1_detail(),
		cta: m.platform_modules_1_cta()
	},
	{
		title: m.platform_modules_2_title(),
		desc: m.platform_modules_2_desc(),
		detail: m.platform_modules_2_detail(),
		cta: m.platform_modules_2_cta()
	},
	{
		title: m.platform_modules_3_title(),
		desc: m.platform_modules_3_desc(),
		detail: m.platform_modules_3_detail(),
		cta: m.platform_modules_3_cta()
	},
	{
		title: m.platform_modules_4_title(),
		desc: m.platform_modules_4_desc(),
		detail: m.platform_modules_4_detail(),
		cta: m.platform_modules_4_cta()
	},
	{
		title: m.platform_modules_5_title(),
		desc: m.platform_modules_5_desc(),
		detail: m.platform_modules_5_detail(),
		cta: m.platform_modules_5_cta()
	},
	{
		title: m.platform_modules_6_title(),
		desc: m.platform_modules_6_desc(),
		detail: m.platform_modules_6_detail(),
		cta: m.platform_modules_6_cta()
	},
	{
		title: m.platform_modules_7_title(),
		desc: m.platform_modules_7_desc(),
		detail: m.platform_modules_7_detail(),
		cta: m.platform_modules_7_cta()
	},
	{
		title: m.platform_modules_8_title(),
		desc: m.platform_modules_8_desc(),
		detail: m.platform_modules_8_detail(),
		cta: m.platform_modules_8_cta()
	},
	{
		title: m.platform_modules_9_title(),
		desc: m.platform_modules_9_desc(),
		detail: m.platform_modules_9_detail(),
		cta: m.platform_modules_9_cta()
	}
]);

/** premium.items */
export const premiumItems = () => ([
	{
		title: m.premium_items_1_title(),
		desc: m.premium_items_1_desc()
	},
	{
		title: m.premium_items_2_title(),
		desc: m.premium_items_2_desc()
	},
	{
		title: m.premium_items_3_title(),
		desc: m.premium_items_3_desc()
	}
]);

/** regions.items */
export const regionsItems = (): Record<string, string> => ({
	lombardia: m.regions_items_lombardia(),
	veneto: m.regions_items_veneto(),
	ibiza: m.regions_items_ibiza(),
	liguria: m.regions_items_liguria(),
	montalcino: m.regions_items_montalcino(),
	sannio: m.regions_items_sannio(),
	fvgitalia: m.regions_items_fvgitalia()
});

/** services.items */
export const servicesItems = () => ([
	{
		title: m.services_items_1_title(),
		desc: m.services_items_1_desc(),
		highlights: [
			m.services_items_1_highlights_1(),
			m.services_items_1_highlights_2(),
			m.services_items_1_highlights_3()
		]
	},
	{
		title: m.services_items_2_title(),
		desc: m.services_items_2_desc(),
		highlights: [
			m.services_items_2_highlights_1(),
			m.services_items_2_highlights_2(),
			m.services_items_2_highlights_3()
		]
	},
	{
		title: m.services_items_3_title(),
		desc: m.services_items_3_desc(),
		highlights: [
			m.services_items_3_highlights_1(),
			m.services_items_3_highlights_2(),
			m.services_items_3_highlights_3()
		]
	},
	{
		title: m.services_items_4_title(),
		desc: m.services_items_4_desc(),
		highlights: [
			m.services_items_4_highlights_1(),
			m.services_items_4_highlights_2(),
			m.services_items_4_highlights_3()
		]
	},
	{
		title: m.services_items_5_title(),
		desc: m.services_items_5_desc(),
		highlights: [
			m.services_items_5_highlights_1(),
			m.services_items_5_highlights_2(),
			m.services_items_5_highlights_3()
		]
	},
	{
		title: m.services_items_6_title(),
		desc: m.services_items_6_desc(),
		highlights: [
			m.services_items_6_highlights_1(),
			m.services_items_6_highlights_2(),
			m.services_items_6_highlights_3()
		]
	}
]);

/** stats */
export const stats = () => ([
	{
		value: m.stats_1_value(),
		label: m.stats_1_label()
	},
	{
		value: m.stats_2_value(),
		label: m.stats_2_label()
	},
	{
		value: m.stats_3_value(),
		label: m.stats_3_label()
	},
	{
		value: m.stats_4_value(),
		label: m.stats_4_label()
	}
]);

/** ui.contact.process */
export const uiContactProcess = () => ([
	{
		title: m.ui_contact_process_1_title(),
		desc: m.ui_contact_process_1_desc()
	},
	{
		title: m.ui_contact_process_2_title(),
		desc: m.ui_contact_process_2_desc()
	},
	{
		title: m.ui_contact_process_3_title(),
		desc: m.ui_contact_process_3_desc()
	}
]);

/** ui.networkTypes */
export const uiNetworkTypes = () => ([
	m.ui_network_types_1(),
	m.ui_network_types_2(),
	m.ui_network_types_3(),
	m.ui_network_types_4(),
	m.ui_network_types_5(),
	m.ui_network_types_6()
]);

/** why.items */
export const whyItems = () => ([
	{
		icon: m.why_items_1_icon(),
		title: m.why_items_1_title(),
		desc: m.why_items_1_desc()
	},
	{
		icon: m.why_items_2_icon(),
		title: m.why_items_2_title(),
		desc: m.why_items_2_desc()
	},
	{
		icon: m.why_items_3_icon(),
		title: m.why_items_3_title(),
		desc: m.why_items_3_desc()
	},
	{
		icon: m.why_items_4_icon(),
		title: m.why_items_4_title(),
		desc: m.why_items_4_desc()
	},
	{
		icon: m.why_items_5_icon(),
		title: m.why_items_5_title(),
		desc: m.why_items_5_desc()
	}
]);
