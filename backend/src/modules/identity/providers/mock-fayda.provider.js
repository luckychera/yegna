
const MOCK_FAYDA_RECORDS = new Map([
  [
    '100000000001',
    {
      identifierType: 'fin',
      identifier: '100000000001',
      firstName: 'Abebe',
      middleName: 'Kebede',
      lastName: 'Tesfaye',
      verified: true,
    },
  ],
  [
    '100000000002',
    {
      identifierType: 'fan',
      identifier: '100000000002',
      firstName: 'Sara',
      middleName: 'Dawit',
      lastName: 'Bekele',
      verified: true,
    },
  ],
  [
    '100000000003',
    {
      identifierType: 'fin',
      identifier: '100000000003',
      firstName: 'Invitation',
      middleName: 'Test',
      lastName: 'User',
      verified: true,
    },
  ],
  [
    '100000000004',
    {
      identifierType: 'fin',
      identifier: '100000000004',
      firstName: 'Hana',
      middleName: 'Mekonnen',
      lastName: 'Bekele',
      verified: true,
    },
  ],
  [
    '100000000005',
    {
      identifierType: 'fan',
      identifier: '100000000005',
      firstName: 'Dawit',
      middleName: 'Alemu',
      lastName: 'Kebede',
      verified: true,
    },
  ],
  [
    '100000000006',
    {
      identifierType: 'fin',
      identifier: '100000000006',
      firstName: 'Meron',
      middleName: 'Tadesse',
      lastName: 'Girma',
      verified: true,
    },
  ],
  [
    '100000000007',
    {
      identifierType: 'fan',
      identifier: '100000000007',
      firstName: 'Samuel',
      middleName: 'Girma',
      lastName: 'Worku',
      verified: true,
    },
  ],
  [
    '100000000008',
    {
      identifierType: 'fin',
      identifier: '100000000008',
      firstName: 'Bethlehem',
      middleName: 'Abebe',
      lastName: 'Solomon',
      verified: true,
    },
  ],
  [
    '100000000009',
    {
      identifierType: 'fan',
      identifier: '100000000009',
      firstName: 'Natnael',
      middleName: 'Kebede',
      lastName: 'Mulugeta',
      verified: true,
    },
  ],
  [
    '100000000010',
    {
      identifierType: 'fin',
      identifier: '100000000010',
      firstName: 'Rahel',
      middleName: 'Mekonnen',
      lastName: 'Dawit',
      verified: true,
    },
  ],
  [
    '100000000011',
    {
      identifierType: 'fan',
      identifier: '100000000011',
      firstName: 'Henok',
      middleName: 'Worku',
      lastName: 'Alemu',
      verified: true,
    },
  ],
  [
    '100000000012',
    {
      identifierType: 'fin',
      identifier: '100000000012',
      firstName: 'Eden',
      middleName: 'Solomon',
      lastName: 'Tadesse',
      verified: true,
    },
  ],
  [
    '100000000013',
    {
      identifierType: 'fan',
      identifier: '100000000013',
      firstName: 'Daniel',
      middleName: 'Getachew',
      lastName: 'Bekele',
      verified: true,
    },
  ],
  [
    '100000000014',
    {
      identifierType: 'fin',
      identifier: '100000000014',
      firstName: 'Selam',
      middleName: 'Abebe',
      lastName: 'Mekonnen',
      verified: true,
    },
  ],
  [
    '100000000015',
    {
      identifierType: 'fan',
      identifier: '100000000015',
      firstName: 'Yohannes',
      middleName: 'Dawit',
      lastName: 'Tesfaye',
      verified: true,
    },
  ],
  [
    '100000000016',
    {
      identifierType: 'fin',
      identifier: '100000000016',
      firstName: 'Mimi',
      middleName: 'Kebede',
      lastName: 'Alemu',
      verified: true,
    },
  ],
  [
    '100000000017',
    {
      identifierType: 'fan',
      identifier: '100000000017',
      firstName: 'Abel',
      middleName: 'Tadesse',
      lastName: 'Girma',
      verified: true,
    },
  ],
  [
    '100000000018',
    {
      identifierType: 'fin',
      identifier: '100000000018',
      firstName: 'Tigist',
      middleName: 'Worku',
      lastName: 'Solomon',
      verified: true,
    },
  ],
  [
    '100000000019',
    {
      identifierType: 'fan',
      identifier: '100000000019',
      firstName: 'Mekdes',
      middleName: 'Alemu',
      lastName: 'Getachew',
      verified: true,
    },
  ],
  [
    '100000000020',
    {
      identifierType: 'fin',
      identifier: '100000000020',
      firstName: 'Robel',
      middleName: 'Mulugeta',
      lastName: 'Bekele',
      verified: true,
    },
  ],
  [
    '100000000021',
    {
      identifierType: 'fan',
      identifier: '100000000021',
      firstName: 'Liya',
      middleName: 'Solomon',
      lastName: 'Dawit',
      verified: true,
    },
  ],
  [
    '100000000022',
    {
      identifierType: 'fin',
      identifier: '100000000022',
      firstName: 'Fitsum',
      middleName: 'Getachew',
      lastName: 'Kebede',
      verified: true,
    },
  ],
  [
    '100000000023',
    {
      identifierType: 'fan',
      identifier: '100000000023',
      firstName: 'Martha',
      middleName: 'Girma',
      lastName: 'Tadesse',
      verified: true,
    },
  ],
  [
    '100000000024',
    {
      identifierType: 'fin',
      identifier: '100000000024',
      firstName: 'Biruk',
      middleName: 'Worku',
      lastName: 'Abebe',
      verified: true,
    },
  ],
  [
    '100000000025',
    {
      identifierType: 'fan',
      identifier: '100000000025',
      firstName: 'Saron',
      middleName: 'Mekonnen',
      lastName: 'Alemu',
      verified: true,
    },
  ],
  [
    '100000000026',
    {
      identifierType: 'fin',
      identifier: '100000000026',
      firstName: 'Nahom',
      middleName: 'Tesfaye',
      lastName: 'Solomon',
      verified: true,
    },
  ],
  [
    '100000000027',
    {
      identifierType: 'fan',
      identifier: '100000000027',
      firstName: 'Rahel',
      middleName: 'Dawit',
      lastName: 'Girma',
      verified: true,
    },
  ],
  [
    '100000000028',
    {
      identifierType: 'fin',
      identifier: '100000000028',
      firstName: 'Yared',
      middleName: 'Bekele',
      lastName: 'Worku',
      verified: true,
    },
  ],
  [
    '100000000029',
    {
      identifierType: 'fan',
      identifier: '100000000029',
      firstName: 'Almaz',
      middleName: 'Kebede',
      lastName: 'Mulugeta',
      verified: true,
    },
  ],
  [
    '100000000030',
    {
      identifierType: 'fin',
      identifier: '100000000030',
      firstName: 'Mikiyas',
      middleName: 'Alemu',
      lastName: 'Getachew',
      verified: true,
    },
  ],
]);

async function verifyIdentity({ identifier, identifierType }) {
  const record = MOCK_FAYDA_RECORDS.get(identifier);

  if (!record) {
    return {
      verified: false,
      reason: 'IDENTITY_NOT_FOUND',
    };
  }

  if (record.identifierType !== identifierType) {
    return {
      verified: false,
      reason: 'IDENTIFIER_TYPE_MISMATCH',
    };
  }

  return {
    verified: record.verified,
    provider: 'fayda',
    providerSubject: record.identifier,
    identifierType: record.identifierType,
    profile: {
      firstName: record.firstName,
      middleName: record.middleName,
      lastName: record.lastName,
    },
  };
}

module.exports = {
  verifyIdentity,
};
