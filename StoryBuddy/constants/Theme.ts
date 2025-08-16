import { TextStyle, ViewStyle } from 'react-native';

interface Colors {
  background: string;
  accent: string;
  text: string;
  inputBackground: string;
  chip1: string;
  chip2: string;
  chip3: string;
}

interface Fonts {
  baloo2: string;
  nunito: string;
}

interface Theme {
  colors: Colors;
  fonts: Fonts;
  spacing: {
    small: number;
    medium: number;
    large: number;
  };
  borderRadius: {
    small: number;
    medium: number;
    large: number;
  };
  shadows: ViewStyle;
  textVariants: {
    h1: TextStyle;
    h2: TextStyle;
    body: TextStyle;
    button: TextStyle;
  };
}

export const theme: Theme = {
  colors: {
    background: '#FFF6E9',
    accent: '#FFB347',
    text: '#333333',
    inputBackground: '#FFFFFF',
    chip1: '#FFDAA5',
    chip2: '#FFD1DC',
    chip3: '#C7CEEA',
  },
  fonts: {
    baloo2: 'Baloo2_400Regular', // Placeholder, will be loaded via expo-font
    nunito: 'Nunito_400Regular', // Placeholder, will be loaded via expo-font
  },
  spacing: {
    small: 8,
    medium: 16,
    large: 24,
  },
  borderRadius: {
    small: 4,
    medium: 8,
    large: 12,
  },
  shadows: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  textVariants: {
    h1: {
      fontFamily: 'Baloo2_400Regular',
      fontSize: 32,
      fontWeight: 'bold',
      color: '#333333',
    },
    h2: {
      fontFamily: 'Baloo2_400Regular',
      fontSize: 24,
      fontWeight: 'bold',
      color: '#333333',
    },
    body: {
      fontFamily: 'Nunito_400Regular',
      fontSize: 16,
      color: '#333333',
    },
    button: {
      fontFamily: 'Nunito_400Regular',
      fontSize: 18,
      fontWeight: 'bold',
      color: '#FFFFFF',
    },
  },
};
