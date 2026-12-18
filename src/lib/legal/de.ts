import { company as c } from '#lib/company.js';
import { languageCookie, type LegalTexts } from './shared.js';

// Translated from en.ts. Have a lawyer fluent in German check it before relying on it.
const officeAddress = `${c.street}, ${c.postalCode} Belgrad, Serbien`;
const sameChanges = 'Wir können diese Richtlinie ändern. Das Datum oben auf der Seite zeigt die aktuelle Fassung.';

export const de: LegalTexts = {
	officeAddress,
	registerName: 'Serbische Agentur für Wirtschaftsregister (APR)',
	ui: {
		lastUpdated: 'Zuletzt aktualisiert:',
		companyHeading: 'Unternehmensangaben',
		navLabel: 'Rechtliches',
		name: 'Firma',
		office: 'Sitz',
		register: 'Register',
		regNumber: 'Registernummer (MB)',
		taxId: 'Steuernummer (PIB)',
		established: 'Gegründet',
		email: 'E-Mail',
		privacyEmail: 'Kontakt Datenschutz'
	},

	privacy: {
		title: 'Datenschutzerklärung',
		description: `Wie ${c.name} personenbezogene Daten auf Semberija.app erhebt, verwendet und schützt.`,
		intro:
			'Diese Erklärung beschreibt, welche personenbezogenen Daten wir erheben, wenn Sie Semberija.app nutzen, warum wir sie erheben und welche Rechte Sie haben. Wir erheben so wenig wie möglich.',
		sections: [
			{
				heading: 'Verantwortlicher',
				body: [
					`Verantwortlich für die Verarbeitung Ihrer personenbezogenen Daten ist ${c.name}, ${officeAddress} (Registernummer ${c.registrationNumber}, Steuernummer ${c.taxId}). Bei Fragen zum Datenschutz schreiben Sie an ${c.privacyEmail}.`
				]
			},
			{
				heading: 'Welche Daten wir erheben',
				body: [
					'Wir erheben Daten nur in diesen Fällen:',
					{
						list: [
							'Server-Logs. Wenn Sie eine Seite öffnen, speichert der Server Ihre IP-Adresse, Datum und Uhrzeit, die aufgerufene Seite, die Seite, von der Sie kommen, und Ihren Browsertyp. Das geschieht auf jeder Website automatisch.',
							'Anfragen, die Sie uns senden. Wenn Sie ein Formular auf dieser Website ausfüllen (Kontakt, B2B, Investitions-, Förder- oder Digitalservice-Anfrage) oder uns schreiben, erhalten wir Ihren Namen, Ihre E-Mail-Adresse und Ihre Nachricht sowie die geschäftlichen Angaben, die Sie selbst machen: Unternehmen, Funktion, Branche, Standort, Website, Telefon, Produkte und Leistungen, Angebot, Partnerschaftsinteressen und Zielmärkte. Die Formulare werden per E-Mail an unser Team gesendet.',
							'Unternehmenseinträge. Das Verzeichnis zeigt Angaben zu Unternehmen (Name, Branche, Ort und eine kurze Beschreibung), die aus öffentlich zugänglichen Quellen wie Unternehmenswebsites und öffentlichen Registern stammen oder von den Unternehmen selbst bereitgestellt wurden.',
							'Ihre Sprachwahl. Die gewählte Sprache wird in einem Cookie gespeichert (siehe Cookie-Richtlinie).'
						]
					},
					'Wir verwenden keine Analyse-, Werbe- oder Tracking-Tools und erstellen keine Besucherprofile. Wir fragen keine besonderen Kategorien personenbezogener Daten ab (etwa Gesundheitsdaten); bitte senden Sie uns solche Daten nicht.'
				]
			},
			{
				heading: 'Zwecke und Rechtsgrundlagen',
				body: [
					{
						list: [
							'Server-Logs: um die Website bereitzustellen, sie sicher zu halten und Fehler zu finden. Rechtsgrundlage: unser berechtigtes Interesse an einer sicheren, funktionierenden Website.',
							'Anfragen: um Ihnen zu antworten, Sie auf Ihren Wunsch mit dem Unternehmen oder Partner in Kontakt zu bringen, auf das sich Ihre Anfrage bezieht, und auf Ihren Wunsch ein Angebot oder einen Vertrag vorzubereiten. Rechtsgrundlage: vorvertragliche Maßnahmen auf Ihre Anfrage oder unser berechtigtes Interesse, Anfragen zu beantworten.',
							'Unternehmenseinträge: um ein regionales Unternehmensverzeichnis zu betreiben. Rechtsgrundlage: unser berechtigtes Interesse, Wirtschaftsinformationen über die Region bereitzustellen. Einträge betreffen Unternehmen; betrifft ein Eintrag eine natürliche Person (etwa einen Einzelunternehmer), kann diese jederzeit widersprechen.',
							'Gesetzliche Pflichten: wenn ein Gesetz uns verpflichtet, Daten aufzubewahren oder herauszugeben (etwa Buchführungsvorschriften). Rechtsgrundlage: Erfüllung einer rechtlichen Verpflichtung.'
						]
					},
					'Wir verarbeiten Daten nach dem serbischen Gesetz über den Schutz personenbezogener Daten (Amtsblatt der RS Nr. 87/2018) und, soweit anwendbar, nach der EU-Datenschutz-Grundverordnung (DSGVO, Verordnung (EU) 2016/679).'
				]
			},
			{
				heading: 'Wie lange wir Daten speichern',
				body: [
					{
						list: [
							'Server-Logs: kurz, nur so lange, wie es für Sicherheit und Fehleranalyse nötig ist, danach werden sie gelöscht.',
							'Anfragen: so lange, wie es für die Bearbeitung Ihrer Anfrage und die weitere Korrespondenz nötig ist, danach werden sie gelöscht, sofern kein Gesetz eine längere Aufbewahrung vorschreibt.',
							'Unternehmenseinträge: solange der Eintrag veröffentlicht ist oder bis das Unternehmen die Entfernung verlangt.',
							`Sprach-Cookie: bis zu ${languageCookie.days} Tage, auf Ihrem Gerät.`
						]
					}
				]
			},
			{
				heading: 'Wer Ihre Daten erhält',
				body: [
					'Wir verkaufen oder vermieten keine personenbezogenen Daten. Wir geben sie nur weiter an:',
					{
						list: [
							'das Unternehmen oder den Partner, auf das sich Ihre Anfrage bezieht, und nur, wenn Sie uns bitten, den Kontakt herzustellen',
							'Hosting- und E-Mail-Anbieter, die sie in unserem Auftrag und nach unseren Weisungen verarbeiten',
							'professionelle Berater (Steuerberater, Rechtsanwälte), wenn nötig',
							'Behörden, wenn das Gesetz es verlangt'
						]
					}
				]
			},
			{
				heading: 'Übermittlung außerhalb Serbiens',
				body: [
					'Unser Sitz ist in Serbien. Einige Dienstleister können Daten in anderen Ländern verarbeiten. In diesem Fall nutzen wir nur Anbieter in Ländern mit angemessenem Schutzniveau oder mit geeigneten Garantien wie Standardvertragsklauseln.'
				]
			},
			{
				heading: 'Sicherheit',
				body: [
					'Diese Website wird nur über eine verschlüsselte Verbindung (HTTPS) ausgeliefert, und wir schützen Daten mit technischen und organisatorischen Maßnahmen vor Verlust und unbefugtem Zugriff. Dennoch ist keine Übertragung über das Internet vollkommen sicher.'
				]
			},
			{
				heading: 'Ihre Rechte',
				body: [
					'Sie haben das Recht,',
					{
						list: [
							'zu erfahren, welche Daten wir über Sie haben, und eine Kopie zu erhalten',
							'unrichtige Daten berichtigen zu lassen',
							'Ihre Daten löschen zu lassen',
							'die Verarbeitung einschränken zu lassen',
							'Ihre Daten in einem übertragbaren Format zu erhalten',
							'einer Verarbeitung auf Grundlage unseres berechtigten Interesses zu widersprechen',
							'eine Einwilligung jederzeit zu widerrufen, wenn die Verarbeitung auf einer Einwilligung beruht, ohne dass die frühere Verarbeitung berührt wird'
						]
					},
					`Unternehmen können außerdem verlangen, dass wir ihren Eintrag berichtigen oder entfernen. Um eines dieser Rechte auszuüben, schreiben Sie an ${c.privacyEmail}. Wir antworten innerhalb von 30 Tagen.`
				]
			},
			{
				heading: 'Beschwerden',
				body: [
					'Sie können sich beim Beauftragten für Informationen von öffentlicher Bedeutung und den Schutz personenbezogener Daten der Republik Serbien beschweren (Bulevar kralja Aleksandra 15, Belgrad, www.poverenik.rs). Wenn Sie in Bosnien und Herzegowina leben, auch bei der Agentur für den Schutz personenbezogener Daten in Bosnien und Herzegowina (www.azlp.ba); wenn Sie in der EU leben, bei der Datenschutzaufsichtsbehörde Ihres Landes.'
				]
			},
			{
				heading: 'Kinder',
				body: ['Diese Website richtet sich nicht an Kinder unter 16 Jahren, und wir erheben wissentlich keine Daten von ihnen.']
			},
			{
				heading: 'Links zu anderen Websites',
				body: [
					'Diese Website enthält Links zu anderen Websites, auch zu anderen regionalen Plattformen. Für deren Datenschutz sind ihre Betreiber verantwortlich.'
				]
			},
			{ heading: 'Änderungen', body: [sameChanges] }
		]
	},

	cookies: {
		title: 'Cookie-Richtlinie',
		description: 'Welche Cookies Semberija.app verwendet und warum.',
		intro:
			'Cookies sind kleine Textdateien, die eine Website in Ihrem Browser speichert. Diese Website verwendet so wenige wie möglich: eines, und nur damit sie so funktioniert, wie Sie es erwarten.',
		sections: [
			{
				heading: 'Welche Cookies wir verwenden',
				body: [
					'Diese Website setzt ein Cookie:',
					{
						list: [
							`${languageCookie.name}: merkt sich die gewählte Sprache, damit Ihr nächster Besuch in dieser Sprache öffnet. Von dieser Website gesetzt (Erstanbieter-Cookie), technisch notwendig, gespeichert bis zu ${languageCookie.days} Tage.`
						]
					}
				]
			},
			{
				heading: 'Was wir nicht verwenden',
				body: [
					'Wir verwenden keine Analyse-, Werbe-, Social-Media- oder sonstigen Tracking-Cookies, und keine Dritten setzen Cookies über diese Website. Sollten wir jemals ein Cookie hinzufügen, das Ihre Einwilligung erfordert, fragen wir Sie vorher und aktualisieren diese Richtlinie.'
				]
			},
			{
				heading: 'Cookies verwalten',
				body: [
					'Sie können Cookies in den Browsereinstellungen löschen oder blockieren. Wenn Sie das Sprach-Cookie blockieren, funktioniert die Website weiterhin, merkt sich aber möglicherweise Ihre Sprache nicht.'
				]
			},
			{
				heading: 'Weitere Informationen',
				body: [
					`Wie wir mit personenbezogenen Daten umgehen, steht in der Datenschutzerklärung. Fragen: ${c.privacyEmail}.`
				]
			},
			{ heading: 'Änderungen', body: [sameChanges] }
		]
	},

	terms: {
		title: 'Nutzungsbedingungen',
		description: 'Die Regeln für die Nutzung von Semberija.app.',
		intro: `Diese Bedingungen gelten für alle, die Semberija.app nutzen, betrieben von ${c.name}. Mit der Nutzung der Website akzeptieren Sie sie.`,
		sections: [
			{
				heading: 'Über uns',
				body: [
					`${c.name}, ${officeAddress}, Registernummer ${c.registrationNumber}, Steuernummer ${c.taxId}. Kontakt: ${c.email}.`
				]
			},
			{
				heading: 'Die Plattform',
				body: [
					'Semberija.app ist eine regionale Wirtschaftsplattform für Bijeljina und die Semberija: Unternehmensverzeichnis, B2B-Vermittlung, Informationen zu Investitionsmöglichkeiten und öffentlicher Förderung, Geschäftsanfragen, Unternehmenspromotion und digitale Dienstleistungen. Sie ist kein Marktplatz: Über sie finden keine Verkäufe oder Zahlungen statt. Anfragen bearbeitet unser Team, das die Parteien in Kontakt bringt.',
					'Semberija.app ist eine unabhängige, privat entwickelte Plattform. Sie ist keine offizielle Website der Stadt Bijeljina oder einer Behörde.'
				]
			},
			{
				heading: 'Nutzung der Website',
				body: [
					'Sie dürfen diese Website für rechtmäßige private und geschäftliche Zwecke nutzen. In den Formularen müssen Sie wahrheitsgemäße Angaben machen. Nicht erlaubt ist:',
					{
						list: [
							'sie so zu nutzen, dass Gesetze verletzt oder andere geschädigt werden',
							'unbefugten Zugriff auf die Website, ihren Server oder ihre Daten zu versuchen',
							'sie zu stören oder zu überlasten, auch durch automatisierte Anfragen',
							'ihre Inhalte mit automatisierten Werkzeugen in großem Umfang zu kopieren'
						]
					}
				]
			},
			{
				heading: 'Unternehmenseinträge',
				body: [
					`Einträge stammen aus öffentlich zugänglichen Quellen oder werden von den Unternehmen bereitgestellt. Ein Eintrag wird nur dann als geprüft gekennzeichnet, wenn das Unternehmen seine Angaben bestätigt hat. Ein Eintrag ist keine Empfehlung von ${c.name}. Unternehmen können unter ${c.email} verlangen, dass wir ihren Eintrag berichtigen oder entfernen.`
				]
			},
			{
				heading: 'Werbung',
				body: [
					'Bezahlte Werbung (etwa hervorgehobene Einträge oder Banner) wird gesondert schriftlich vereinbart. Beworbene Inhalte sind keine Empfehlung.'
				]
			},
			{
				heading: 'Keine Anlage-, Finanz- oder Rechtsberatung',
				body: [
					'Informationen zu Investitionsmöglichkeiten, Förderungen, Partnerschaften und Unternehmen sind nur allgemeine Informationen, keine Finanz-, Rechts- oder Unternehmensberatung. Prüfen Sie sie selbst vor jeder geschäftlichen Entscheidung.'
				]
			},
			{
				heading: 'Geschäfte zwischen Nutzern',
				body: [
					'Vereinbarungen und Geschäfte zwischen Besuchern, Unternehmen und Partnern betreffen ausschließlich diese. Wir sind nicht Partei und nicht dafür verantwortlich, auch wenn wir den Kontakt hergestellt haben.'
				]
			},
			{
				heading: 'Inhalte und geistiges Eigentum',
				body: [
					'Alle Inhalte dieser Website (Texte, Bilder, Grafiken, Logos, Design und Code) gehören uns oder unseren Lizenzgebern und sind urheber- und markenrechtlich geschützt. Namen und Logos von Unternehmen gehören ihren Inhabern. Sie dürfen die Inhalte ansehen und Links darauf teilen. Jede andere Nutzung, einschließlich Kopieren, Bearbeiten oder erneuter Veröffentlichung, bedarf unserer schriftlichen Zustimmung.'
				]
			},
			{
				heading: 'Richtigkeit der Informationen',
				body: [
					'Wir bemühen uns, die Informationen auf dieser Website richtig und aktuell zu halten, können aber nicht garantieren, dass sie vollständig, richtig oder aktuell sind. Sie können sich ohne Ankündigung ändern.'
				]
			},
			{
				heading: 'Verfügbarkeit',
				body: [
					'Wir können die Website oder Teile davon jederzeit ändern, unterbrechen oder einstellen. Wir garantieren nicht, dass sie stets verfügbar oder fehlerfrei ist.'
				]
			},
			{
				heading: 'Haftungsbeschränkung',
				body: [
					'Soweit gesetzlich zulässig, haften wir nicht für Schäden aus der Nutzung der Website, aus dem Vertrauen auf ihre Inhalte oder aus Geschäften zwischen Nutzern. Dies beschränkt weder die Haftung für Vorsatz oder grobe Fahrlässigkeit noch Ihre Rechte nach zwingendem Verbraucherschutzrecht.'
				]
			},
			{
				heading: 'Links zu anderen Websites',
				body: [
					'Links zu anderen Websites dienen der Bequemlichkeit. Wir haben keinen Einfluss auf diese Websites und sind für ihre Inhalte nicht verantwortlich.'
				]
			},
			{
				heading: 'Datenschutz',
				body: ['Wie wir mit personenbezogenen Daten umgehen, steht in der Datenschutzerklärung und der Cookie-Richtlinie.']
			},
			{
				heading: 'Änderungen dieser Bedingungen',
				body: [
					'Wir können diese Bedingungen ändern. Die auf dieser Website veröffentlichte Fassung gilt ab ihrem Veröffentlichungsdatum, das oben angegeben ist.'
				]
			},
			{
				heading: 'Anwendbares Recht und Streitigkeiten',
				body: [
					'Für diese Bedingungen gilt das Recht der Republik Serbien. Für Streitigkeiten ist das zuständige Gericht in Belgrad zuständig. Wenn Sie Verbraucher sind, behalten Sie den Schutz der zwingenden Vorschriften des Landes, in dem Sie leben.'
				]
			}
		]
	},

	legal: {
		title: 'Impressum',
		description: `Unternehmensangaben von ${c.name}, Betreiber von Semberija.app.`,
		intro: 'Semberija.app wird betrieben von:',
		sections: [
			{
				heading: 'Unabhängige Plattform',
				body: [
					'Semberija.app ist eine unabhängige, privat entwickelte digitale Wirtschaftsplattform. Sie ist keine offizielle Website der Stadt Bijeljina oder einer Behörde.'
				]
			},
			{
				heading: 'Urheberrecht',
				body: [
					`Soweit nicht anders angegeben, gehören alle Inhalte dieser Website ${c.name}. Siehe Nutzungsbedingungen.`
				]
			},
			{
				heading: 'Kontakt',
				body: [`Allgemeine Anfragen: ${c.email}. Fragen zum Datenschutz: ${c.privacyEmail}.`]
			}
		]
	}
};
