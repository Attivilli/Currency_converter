const countryList = {
  AED: "AE", // United Arab Emirates Dirham — United Arab Emirates
  AFN: "AF", // Afghan Afghani — Afghanistan
  XCD: "AG", // East Caribbean Dollar — Antigua and Barbuda (and other ECCU states)
  ALL: "AL", // Albanian Lek — Albania
  AMD: "AM", // Armenian Dram — Armenia
  ANG: "AN", // Netherlands Antillean Guilder — Curaçao & Sint Maarten
  AOA: "AO", // Angolan Kwanza — Angola
  AQD: "AQ", // Antarctic Dollar (unofficial/test code) — Antarctica
  ARS: "AR", // Argentine Peso — Argentina
  AUD: "AU", // Australian Dollar — Australia
  AZN: "AZ", // Azerbaijani Manat — Azerbaijan
  BAM: "BA", // Bosnia-Herzegovina Convertible Mark — Bosnia and Herzegovina
  BBD: "BB", // Barbadian Dollar — Barbados
  BDT: "BD", // Bangladeshi Taka — Bangladesh
  XOF: "BE", // West African CFA Franc — Used in West African countries
  BGN: "BG", // Bulgarian Lev — Bulgaria
  BHD: "BH", // Bahraini Dinar — Bahrain
  BIF: "BI", // Burundian Franc — Burundi
  BMD: "BM", // Bermudian Dollar — Bermuda
  BND: "BN", // Brunei Dollar — Brunei
  BOB: "BO", // Bolivian Boliviano — Bolivia
  BRL: "BR", // Brazilian Real — Brazil
  BSD: "BS", // Bahamian Dollar — Bahamas
  NOK: "BV", // Norwegian Krone — Norway
  BWP: "BW", // Botswana Pula — Botswana
  BYR: "BY", // Belarusian Ruble (old code) — Belarus
  BZD: "BZ", // Belize Dollar — Belize
  CAD: "CA", // Canadian Dollar — Canada
  CDF: "CD", // Congolese Franc — Democratic Republic of the Congo
  XAF: "CF", // Central African CFA Franc — Central African countries
  CHF: "CH", // Swiss Franc — Switzerland
  CLP: "CL", // Chilean Peso — Chile
  CNY: "CN", // Chinese Yuan Renminbi — China
  COP: "CO", // Colombian Peso — Colombia
  CRC: "CR", // Costa Rican Colón — Costa Rica
  CUP: "CU", // Cuban Peso — Cuba
  CVE: "CV", // Cape Verdean Escudo — Cape Verde
  CYP: "CY", // Cypriot Pound (obsolete) — Cyprus
  CZK: "CZ", // Czech Koruna — Czech Republic
  DJF: "DJ", // Djiboutian Franc — Djibouti
  DKK: "DK", // Danish Krone — Denmark
  DOP: "DO", // Dominican Peso — Dominican Republic
  DZD: "DZ", // Algerian Dinar — Algeria
  ECS: "EC", // Ecuadorian Sucre (obsolete) — Ecuador
  EEK: "EE", // Estonian Kroon (obsolete) — Estonia
  EGP: "EG", // Egyptian Pound — Egypt
  ETB: "ET", // Ethiopian Birr — Ethiopia
  EUR: "FR", // Euro — Used in Eurozone countries
  FJD: "FJ", // Fijian Dollar — Fiji
  FKP: "FK", // Falkland Islands Pound — Falkland Islands
  GBP: "GB", // Pound Sterling — United Kingdom
  GEL: "GE", // Georgian Lari — Georgia
  GGP: "GG", // Guernsey Pound — Guernsey
  GHS: "GH", // Ghanaian Cedi — Ghana
  GIP: "GI", // Gibraltar Pound — Gibraltar
  GMD: "GM", // Gambian Dalasi — Gambia
  GNF: "GN", // Guinean Franc — Guinea
  GTQ: "GT", // Guatemalan Quetzal — Guatemala
  GYD: "GY", // Guyanese Dollar — Guyana
  HKD: "HK", // Hong Kong Dollar — Hong Kong
  HNL: "HN", // Honduran Lempira — Honduras
  HRK: "HR", // Croatian Kuna — Croatia (now uses Euro)
  HTG: "HT", // Haitian Gourde — Haiti
  HUF: "HU", // Hungarian Forint — Hungary
  IDR: "ID", // Indonesian Rupiah — Indonesia
  ILS: "IL", // Israeli New Shekel — Israel
  INR: "IN", // Indian Rupee — India
  IQD: "IQ", // Iraqi Dinar — Iraq
  IRR: "IR", // Iranian Rial — Iran
  ISK: "IS", // Icelandic Króna — Iceland
  JMD: "JM", // Jamaican Dollar — Jamaica
  JOD: "JO", // Jordanian Dinar — Jordan
  JPY: "JP", // Japanese Yen — Japan
  KES: "KE", // Kenyan Shilling — Kenya
  KGS: "KG", // Kyrgyzstani Som — Kyrgyzstan
  KHR: "KH", // Cambodian Riel — Cambodia
  KMF: "KM", // Comorian Franc — Comoros
  KPW: "KP", // North Korean Won — North Korea
  KRW: "KR", // South Korean Won — South Korea
  KWD: "KW", // Kuwaiti Dinar — Kuwait
  KYD: "KY", // Cayman Islands Dollar — Cayman Islands
  KZT: "KZ", // Kazakhstani Tenge — Kazakhstan
  LAK: "LA", // Lao Kip — Laos
  LBP: "LB", // Lebanese Pound — Lebanon
  LKR: "LK", // Sri Lankan Rupee — Sri Lanka
  LRD: "LR", // Liberian Dollar — Liberia
  LSL: "LS", // Lesotho Loti — Lesotho
  LTL: "LT", // Lithuanian Litas (obsolete) — Lithuania
  LVL: "LV", // Latvian Lats (obsolete) — Latvia
  LYD: "LY", // Libyan Dinar — Libya
  MAD: "MA", // Moroccan Dirham — Morocco
  MDL: "MD", // Moldovan Leu — Moldova
  MGA: "MG", // Malagasy Ariary — Madagascar
  MKD: "MK", // Macedonian Denar — North Macedonia
  MMK: "MM", // Myanmar Kyat — Myanmar
  MNT: "MN", // Mongolian Tögrög — Mongolia
  MOP: "MO", // Macanese Pataca — Macau
  MRO: "MR", // Mauritanian Ouguiya (old code) — Mauritania
  MTL: "MT", // Maltese Lira (obsolete) — Malta
  MUR: "MU", // Mauritian Rupee — Mauritius
  MVR: "MV", // Maldivian Rufiyaa — Maldives
  MWK: "MW", // Malawian Kwacha — Malawi
  MXN: "MX", // Mexican Peso — Mexico
  MYR: "MY", // Malaysian Ringgit — Malaysia
  MZN: "MZ", // Mozambican Metical — Mozambique
  NAD: "NA", // Namibian Dollar — Namibia
  XPF: "NC", // CFP Franc — Pacific territories
  NGN: "NG", // Nigerian Naira — Nigeria
  NIO: "NI", // Nicaraguan Córdoba — Nicaragua
  NPR: "NP", // Nepalese Rupee — Nepal
  NZD: "NZ", // New Zealand Dollar — New Zealand
  OMR: "OM", // Omani Rial — Oman
  PAB: "PA", // Panamanian Balboa — Panama
  PEN: "PE", // Peruvian Sol — Peru
  PGK: "PG", // Papua New Guinean Kina — Papua New Guinea
  PHP: "PH", // Philippine Peso — Philippines
  PKR: "PK", // Pakistani Rupee — Pakistan
  PLN: "PL", // Polish Złoty — Poland
  PYG: "PY", // Paraguayan Guaraní — Paraguay
  QAR: "QA", // Qatari Riyal — Qatar
  RON: "RO", // Romanian Leu — Romania
  RSD: "RS", // Serbian Dinar — Serbia
  RUB: "RU", // Russian Ruble — Russia
  RWF: "RW", // Rwandan Franc — Rwanda
  SAR: "SA", // Saudi Riyal — Saudi Arabia
  SBD: "SB", // Solomon Islands Dollar — Solomon Islands
  SCR: "SC", // Seychellois Rupee — Seychelles
  SDG: "SD", // Sudanese Pound — Sudan
  SEK: "SE", // Swedish Krona — Sweden
  SGD: "SG", // Singapore Dollar — Singapore
  SKK: "SK", // Slovak Koruna (obsolete) — Slovakia
  SLL: "SL", // Sierra Leonean Leone — Sierra Leone
  SOS: "SO", // Somali Shilling — Somalia
  SRD: "SR", // Surinamese Dollar — Suriname
  STD: "ST", // São Tomé and Príncipe Dobra (old code)
  SVC: "SV", // Salvadoran Colón — El Salvador
  SYP: "SY", // Syrian Pound — Syria
  SZL: "SZ", // Eswatini Lilangeni — Eswatini
  THB: "TH", // Thai Baht — Thailand
  TJS: "TJ", // Tajikistani Somoni — Tajikistan
  TMT: "TM", // Turkmenistani Manat — Turkmenistan
  TND: "TN", // Tunisian Dinar — Tunisia
  TOP: "TO", // Tongan Paʻanga — Tonga
  TRY: "TR", // Turkish Lira — Turkey
  TTD: "TT", // Trinidad and Tobago Dollar — Trinidad and Tobago
  TWD: "TW", // New Taiwan Dollar — Taiwan
  TZS: "TZ", // Tanzanian Shilling — Tanzania
  UAH: "UA", // Ukrainian Hryvnia — Ukraine
  UGX: "UG", // Ugandan Shilling — Uganda
  USD: "US", // United States Dollar — United States
  UYU: "UY", // Uruguayan Peso — Uruguay
  UZS: "UZ", // Uzbekistani Som — Uzbekistan
  VEF: "VE", // Venezuelan Bolívar (old code) — Venezuela
  VND: "VN", // Vietnamese Đồng — Vietnam
  VUV: "VU", // Vanuatu Vatu — Vanuatu
  YER: "YE", // Yemeni Rial — Yemen
  ZAR: "ZA", // South African Rand — South Africa
  ZMK: "ZM", // Zambian Kwacha (old code) — Zambia
  ZWD: "ZW", // Zimbabwean Dollar (old code) — Zimbabwe
};