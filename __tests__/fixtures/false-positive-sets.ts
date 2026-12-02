/**
 * Sets of values the secret check must accept, beyond the field-name corpus:
 * German compounds, non-Latin and accented names, Stripe object ids and URL
 * templates (__tests__/integrations-false-positives.test.ts). Template values
 * are built with the `at` sign joined in, so no URL with userinfo is written
 * out whole.
 */

export const GERMAN_COMPOUNDS = [
  'Neukundengewinnungsprozess',
  'Rechnungsstellungsadresse',
  'Zahlungsausfallwahrscheinlichkeit',
  'Kundenzufriedenheitsumfrage',
  'Vertragsverlaengerungsdatum',
  'Auftragseingangsbestaetigung',
  'Umsatzsteueridentifikationsnummer',
  'Geschaeftsfuehrungsentscheidung',
  'Ansprechpartnertelefonnummer',
  'Lieferantenstammdatennummer',
  'Kuendigungsfristenberechnung',
  'Mitarbeiteranzahlkategorie',
  'Jahresumsatzschaetzungswert',
  'Vertriebsgebietszuordnung',
  'Kampagnenerfolgsmessung',
  'Rechnungsempfaengerland',
  'Gesamtvertragswertschaetzung',
  'Bestandskundenbetreuung',
  'Wiedervorlagedatumsfeld',
  'Abrechnungszeitraumende',
  'Lieferscheinnummernkreis',
  'Datenschutzeinwilligungsdatum',
  'Haftungsausschlussbestaetigung',
  'Leistungsverzeichnisposition',
  'Geschaeftspartnerklassifizierung',
  'Zahlungsbedingungsschluessel',
  'Kontaktaufnahmewunschzeitpunkt',
  'Kundenlebenszykluswert',
] as const;

export const NON_LATIN_AND_ACCENTED = [
  'Дата_создания_сделки_клиента',
  'ответственный_менеджер_по_продажам',
  'ημερομηνία_δημιουργίας_πελάτη',
  'تاريخ_إنشاء_العميل_المحتمل',
  '顧客作成日時と担当営業の名前',
  '客户创建日期和销售负责人姓名',
  '고객_생성_날짜_및_영업_담당자',
  'วันที่สร้างลูกค้าและผู้รับผิดชอบ',
  'ยอดขายรวมไตรมาสที่สามปีงบประมาณ2024',
  'ชื่อบริษัทลูกค้า_customer_company_th',
  'Asiakkuudenhallintajärjestelmä',
  'asiakkaanYhteystiedotPäivitetty',
  'laskutusosoitteenPostinumero',
  'Myyntimahdollisuudenvaihe',
  'Rechnungsempfängerland',
  'fechaDeCreaciónDelContacto',
  'númeroDeIdentificaciónFiscal',
  'dateDeDernièreConnexionClient',
  'Kundenzufriedenheitsübersicht',
  'Värdeerbjudandets_Kategori',
] as const;

/** Stripe object ids, body by the length Stripe issues for each prefix. */
export function stripeIds(): string[] {
  const body = (length: number) => 'Nffr7FeUfNV2HibLkdIwHu7ixYbCsvZJz1MqCzx'.slice(0, length);
  const ids: [string, number][] = [
    ['cus', 14], ['prod', 14], ['si', 14], ['plan', 14], ['acct', 16], ['ca', 32],
    ['price', 24], ['sub', 24], ['sub_sched', 24], ['pi', 24], ['ch', 24], ['in', 24], ['ii', 24], ['pm', 24],
    ['txn', 24], ['re', 24], ['evt', 24], ['seti', 24], ['src', 24], ['card', 24], ['po', 24], ['tr', 24],
    ['pyr', 24], ['cn', 24], ['ba', 24], ['fee', 24], ['ic', 24], ['prc', 24], ['promo', 24], ['plink', 24],
    ['we', 24], ['txr', 24], ['shr', 24], ['file', 24], ['qt', 24], ['link', 24], ['il', 24], ['ili', 24],
    ['du', 24], ['dp', 24], ['trr', 24], ['py', 24], ['cbtxn', 24], ['pmc', 24], ['bpc', 24], ['bps', 24], ['ich', 24],
  ];
  return ids.map(([prefix, length]) => `${prefix}_${body(length)}`);
}

/** URL and header templates whose secret parts are placeholders. */
export function urlTemplates(): string[] {
  const at = '@';
  return [
    `https://{user}:{password}${at}api.example.test/v1`,
    `postgres://{{db_user}}:{{db_password}}${at}db.example.test:5432/app`,
    `https://user:{password}${at}api.example.test/v1`,
    `postgres://app_user:\${DB_PASSWORD}${at}db.example.test:5432/app`,
    `redis://default:\${REDIS_PASSWORD}${at}cache.example.test:6379`,
    `https://<user>:<password>${at}example.test/path`,
    `amqp://{{rabbit_user}}:<password>${at}mq.example.test`,
    ['https://hooks.slack.com', 'services', '{team_id}', '{bot_id}', '{token}'].join('/'),
    ['https://hooks.slack.com', 'services', 'T0000', 'B0000', '{{slack_webhook_token}}'].join('/'),
    'Bearer {{token}}',
    'Bearer {access_token}',
    'Bearer ${API_TOKEN}',
    ['https://hooks.zapier.com', 'hooks', 'catch', '{account_id}', '{hook_id}'].join('/'),
    ['https://discord.com', 'api', 'webhooks', '{webhook_id}', '{webhook_token}'].join('/'),
    'https://api.example.test/v1/contacts?api_key={{api_key}}',
  ];
}
