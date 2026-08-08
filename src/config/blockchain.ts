// Polygon Amoy Testnet Configuration
export const POLYGON_AMOY_CONFIG = {
  chainId: 80002,
  chainIdHex: '0x13882',
  chainName: 'Polygon Amoy Testnet',
  nativeCurrency: {
    name: 'MATIC',
    symbol: 'MATIC',
    decimals: 18,
  },
  rpcUrls: [
    'https://rpc-amoy.polygon.technology',
    'https://polygon-amoy.drpc.org',
  ],
  blockExplorerUrls: ['https://amoy.polygonscan.com/'],
};

// USDC ERC-20 Contract on Polygon Amoy
export const USDC_CONTRACT_ADDRESS = '0x41E94Eb019C0762f9Bfcf9Fb1E58725BfB0e7582';

// Standard ERC-20 ABI required for USDC transfers
export const ERC20_ABI = [
  'function name() view returns (string)',
  'function symbol() view returns (string)',
  'function decimals() view returns (uint8)',
  'function totalSupply() view returns (uint256)',
  'function balanceOf(address owner) view returns (uint256)',
  'function transfer(address to, uint256 amount) returns (bool)',
  'function allowance(address owner, address spender) view returns (uint256)',
  'function approve(address spender, uint256 amount) returns (bool)',
  'event Transfer(address indexed from, address indexed to, uint256 value)',
];

// Sample test recipients for easy testing during demo
export const SAMPLE_RECIPIENTS = [
  {
    id: '1',
    name: 'Rajesh Kumar (Brother)',
    walletAddress: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    country: 'India',
    currencyCode: 'INR',
    flag: '🇮🇳',
  },
  {
    id: '2',
    name: 'Tariq Al-Mansoor (Business Partner)',
    walletAddress: '0x90F8bf6A479f320ead074411a4B0e7944Ea8c9C1',
    country: 'UAE (Dubai)',
    currencyCode: 'AED',
    flag: '🇦🇪',
  },
  {
    id: '3',
    name: 'Sophie Laurent (Designer)',
    walletAddress: '0x15d34AAf54267DB7D7c367839AAf71A00a2C6A65',
    country: 'France / Eurozone',
    currencyCode: 'EUR',
    flag: '🇪🇺',
  },
  {
    id: '4',
    name: 'Alex Johnson (Consultant)',
    walletAddress: '0x9965507D1a55bcC2695C58ba16FB37d819B0A4dc',
    country: 'United States',
    currencyCode: 'USD',
    flag: '🇺🇸',
  },
  {
    id: '5',
    name: 'Wei Zhang (Tech Vendor)',
    walletAddress: '0x976EA74026E726554dB657fA54763abd0C3a0aa9',
    country: 'China',
    currencyCode: 'CNY',
    flag: '🇨🇳',
  },
  {
    id: '6',
    name: 'Kenji Sato (Developer)',
    walletAddress: '0x14dC79964DA2C08b23698B3D3cc7Ca32193d9955',
    country: 'Japan',
    currencyCode: 'JPY',
    flag: '🇯🇵',
  },
  {
    id: '7',
    name: 'Min-Jun Kim (Advisor)',
    walletAddress: '0x23618e81E3f5cdF7f54C3d65f7FBc0aBf5B21E8f',
    country: 'South Korea',
    currencyCode: 'KRW',
    flag: '🇰🇷',
  },
  {
    id: '8',
    name: 'Chen Wee Tan (Partner)',
    walletAddress: '0xa0Ee7A142d267C1f36714E4a8F75612F20a79720',
    country: 'Singapore',
    currencyCode: 'SGD',
    flag: '🇸🇬',
  },
  {
    id: '9',
    name: 'Faisal Al-Saud (Supplier)',
    walletAddress: '0xBcd4042DE499D14e55001CAbB24a81d5432C510e',
    country: 'Saudi Arabia',
    currencyCode: 'SAR',
    flag: '🇸🇦',
  },
  {
    id: '10',
    name: 'Dmitry Ivanov (Collaborator)',
    walletAddress: '0x71bE63f3384f5fb98995898A86B02Fb2426c5788',
    country: 'Russia',
    currencyCode: 'RUB',
    flag: '🇷🇺',
  },
];
